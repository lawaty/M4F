"use client";

import { useEffect, useState } from "react";
import type { TeamGovernanceRepository } from "../application/team-governance-repository";
import type { ReputationDecision } from "../domain/reputation";
import type { MembershipAudit, TeamMembership } from "../domain/membership";

export function useTeamGovernanceData(
  repository: TeamGovernanceRepository,
  membership: TeamMembership,
  onError(message: string): void,
) {
  const [reputationDecisions, setReputationDecisions] = useState<ReputationDecision[]>([]);
  const [roster, setRoster] = useState<TeamMembership[]>([]);
  const [rosterAudits, setRosterAudits] = useState<MembershipAudit[]>([]);
  const [rosterReady, setRosterReady] = useState(false);
  const [rosterStored, setRosterStored] = useState(false);

  useEffect(() => {
    try {
      setReputationDecisions(repository.reputationDecisions());
    } catch {
      setReputationDecisions([]);
    }
  }, [repository]);

  useEffect(() => {
    try {
      repository.saveReputationDecisions(reputationDecisions);
    } catch {
      onError("تعذر حفظ سجل قرارات السمعة محلياً.");
    }
  }, [reputationDecisions, repository, onError]);

  useEffect(() => {
    if (rosterReady) {
      if (!rosterStored) setRoster([membership]);
      return;
    }

    try {
      const saved = repository.roster(membership);
      setRoster(saved.members);
      setRosterStored(saved.persisted);
      setRosterAudits(saved.audits);
    } catch {
      setRoster([membership]);
      setRosterAudits([]);
      setRosterStored(false);
    }
    setRosterReady(true);
  }, [membership, rosterReady, rosterStored, repository]);

  useEffect(() => {
    if (!rosterReady) return;
    try {
      repository.saveRoster(roster, rosterAudits);
      setRosterStored(true);
    } catch {
      onError("تعذر حفظ سجل الفريق محلياً.");
    }
  }, [roster, rosterAudits, rosterReady, repository, onError]);

  return {
    reputationDecisions,
    setReputationDecisions,
    roster,
    setRoster,
    rosterAudits,
    setRosterAudits,
    rosterReady,
  };
}
