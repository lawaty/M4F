import type { MembershipAudit } from "@/modules/team/domain/membership";
import type {
  TeamWorkflowRepository,
  TeamWorkflowSnapshot,
} from "../application/team-workflow-repository";

const STORAGE_KEY = "m4f:team-workflows:v1";
const LEGACY_GOVERNANCE_KEY = "m4f:team-governance:v1";

export class BrowserTeamWorkflowRepository implements TeamWorkflowRepository {
  load(): TeamWorkflowSnapshot | null {
    if (typeof window === "undefined") return null;

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const saved = raw ? (JSON.parse(raw) as TeamWorkflowSnapshot) : {};

      if (!Array.isArray(saved.teamOnboardedMemberIds)) {
        const legacyRaw = localStorage.getItem(LEGACY_GOVERNANCE_KEY);
        if (legacyRaw) {
          const legacy = JSON.parse(legacyRaw) as {
            membership?: TeamWorkflowSnapshot["membership"];
            membershipAudits?: MembershipAudit[];
            membershipAudit?: MembershipAudit | null;
          };
          if (legacy.membership?.memberId === "demo-expert") {
            saved.membership = legacy.membership;
          }
          saved.membershipAudits =
            legacy.membershipAudits ??
            (legacy.membershipAudit ? [legacy.membershipAudit] : []);
        }
      }

      return saved;
    } catch {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Storage may be unavailable or read-only.
      }
      return null;
    }
  }

  save(snapshot: TeamWorkflowSnapshot): void {
    if (typeof window === "undefined") return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    } catch {
      // Browser-local demo persistence is best-effort.
    }
  }
}
