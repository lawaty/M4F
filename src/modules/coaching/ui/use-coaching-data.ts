"use client";

import { useEffect, useState } from "react";

import type { BenefitSummary, CoachingOffering } from "@/platform/data/contracts";
import { useM4FData } from "@/platform/data/provider-context";
import { useCoachingWorkflows } from "@/platform/demo/demo-workflows";
import type { CoachingRequest } from "../domain/coaching-request";

export function useCoachingData() {
  const { coaching, benefits } = useM4FData();
  const { coachingRequests } = useCoachingWorkflows();

  const [offerings, setOfferings] = useState<CoachingOffering[] | null>(null);
  const [benefitItems, setBenefitItems] = useState<BenefitSummary[] | null>(null);
  const [benefitError, setBenefitError] = useState(false);
  const [offeringsError, setOfferingsError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [requests, setRequests] = useState<CoachingRequest[]>([]);
  const [requestsLoaded, setRequestsLoaded] = useState(false);
  const [requestPersistenceError, setRequestPersistenceError] = useState(false);

  useEffect(() => {
    let active = true;
    setOfferingsError(false);
    setOfferings(null);

    coaching.offerings()
      .then((result) => {
        if (active) setOfferings(result);
      })
      .catch(() => {
        if (active) {
          setOfferingsError(true);
          setOfferings([]);
        }
      });

    return () => {
      active = false;
    };
  }, [coaching, retryCount]);

  useEffect(() => {
    let active = true;
    setBenefitError(false);
    setBenefitItems(null);

    benefits.summary()
      .then((result) => {
        if (active) setBenefitItems(result);
      })
      .catch(() => {
        if (active) setBenefitError(true);
      });

    return () => {
      active = false;
    };
  }, [benefits]);

  useEffect(() => {
    try {
      setRequests(coachingRequests.list());
      setRequestPersistenceError(false);
    } catch {
      setRequests([]);
      setRequestPersistenceError(true);
    }
    setRequestsLoaded(true);
  }, [coachingRequests]);

  useEffect(() => {
    if (!requestsLoaded) return;

    try {
      coachingRequests.save(requests);
      setRequestPersistenceError(false);
    } catch {
      setRequestPersistenceError(true);
    }
  }, [coachingRequests, requests, requestsLoaded]);

  return {
    offerings,
    benefitItems,
    benefitError,
    offeringsError,
    retryOfferings: () => setRetryCount((current) => current + 1),
    requests,
    setRequests,
    requestsLoaded,
    requestPersistenceError,
  };
}
