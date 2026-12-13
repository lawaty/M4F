"use client";

import { useEffect, useState } from "react";
import type { TeamGovernanceRepository } from "../application/team-governance-repository";
import type { ReputationDecision } from "../domain/reputation";
import type { MembershipAudit, TeamMembership } from "../domain/membership";

export function useTeamGovernanceData(
  repository: TeamGovernanceRepository,
  membership: TeamMembership,
  onError: (message: string) => void,
) {
  const [reputationDecisions, setReputationDecisions] = useState<ReputationDecision[]>([]);
  const [reputationReady, setReputationReady] = useState(false);
  const [reputationLoadError, setReputationLoadError] = useState(false);
  const [roster, setRoster] = useState<TeamMembership[]>([]);
  const [rosterAudits, setRosterAudits] = useState<MembershipAudit[]>([]);
  const [rosterReady, setRosterReady] = useState(false);
  const [rosterStored, setRosterStored] = useState(false);
  const [rosterLoadError, setRosterLoadError] = useState(false);
  const [reputationSaveError, setReputationSaveError] = useState(false);
  const [rosterSaveError, setRosterSaveError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    setReputationReady(false);
    setReputationLoadError(false);
    try {
      setReputationDecisions(repository.reputationDecisions());
    } catch {
      setReputationLoadError(true);
    }
    setReputationReady(true);
  }, [repository, retryCount]);

  useEffect(() => {
    if (!reputationReady || reputationLoadError) return;
    try {
      repository.saveReputationDecisions(reputationDecisions);
      setReputationSaveError(false);
    } catch {
      setReputationSaveError(true);
      onError("تعذر حفظ سجل قرارات السمعة محلياً.");
    }
  }, [reputationDecisions, reputationReady, reputationLoadError, repository, onError]);

  useEffect(() => {
    setRosterReady(false);
    setRosterLoadError(false);
    try {
      const saved = repository.roster(membership);
      setRoster(saved.members);
      setRosterStored(saved.persisted);
      setRosterAudits(saved.audits);
    } catch {
      setRosterLoadError(true);
    }
    setRosterReady(true);
  }, [membership, repository, retryCount]);

  useEffect(() => {
    if (!rosterReady || rosterLoadError) return;
    if (!rosterStored) setRoster([membership]);
  }, [membership, rosterReady, rosterStored, rosterLoadError]);

  useEffect(() => {
    if (!rosterReady || rosterLoadError) return;
    try {
      repository.saveRoster(roster, rosterAudits);
      setRosterStored(true);
      setRosterSaveError(false);
    } catch {
      setRosterSaveError(true);
      onError("تعذر حفظ سجل الفريق محلياً.");
    }
  }, [roster, rosterAudits, rosterReady, rosterLoadError, repository, onError]);

  return {
    reputationDecisions,
    setReputationDecisions,
    roster,
    setRoster,
    rosterAudits,
    setRosterAudits,
    rosterReady,
    loadError: reputationLoadError || rosterLoadError,
    saveError: reputationSaveError || rosterSaveError,
    retry: () => {
      setReputationReady(false);
      setRosterReady(false);
      setReputationLoadError(false);
      setRosterLoadError(false);
      setReputationSaveError(false);
      setRosterSaveError(false);
      setRetryCount((value) => value + 1);
    },
  };
}
