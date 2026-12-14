"use client";

import { useEffect, useState } from "react";

import type { BenefitSummary, CoachingOffering } from "@/platform/data/contracts";
import { useM4FData } from "@/platform/data/provider-context";
import { useCoachingWorkflows } from "@/platform/application/workflow-contexts";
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
  const [requestsLoadError, setRequestsLoadError] = useState(false);
  const [requestRetry, setRequestRetry] = useState(0);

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
    let active = true;
    setRequestsLoaded(false);
    setRequestsLoadError(false);
    try {
      const saved = coachingRequests.list();
      if (active) {
        setRequests(saved);
        setRequestPersistenceError(false);
        setRequestsLoadError(false);
      }
    } catch {
      if (active) {
        setRequests([]);
        setRequestsLoadError(true);
      }
    }
    if (active) setRequestsLoaded(true);
    return () => { active = false; };
  }, [coachingRequests, requestRetry]);

  useEffect(() => {
    if (!requestsLoaded || requestsLoadError) return;

    try {
      coachingRequests.save(requests);
      setRequestPersistenceError(false);
    } catch {
      setRequestPersistenceError(true);
    }
  }, [coachingRequests, requests, requestsLoaded, requestsLoadError]);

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
    requestsLoadError,
    retryRequests: () => setRequestRetry((current) => current + 1),
  };
}
