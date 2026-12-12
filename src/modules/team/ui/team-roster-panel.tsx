"use client";

import type { Dispatch, SetStateAction } from "react";
import type { TeamCapability } from "../domain/capabilities";
import type { MembershipAudit, TeamMembership } from "../domain/membership";
import { WorkspaceSkeleton } from "@/platform/ui/workspace-skeleton";

interface TeamRosterPanelProps {
  roster: TeamMembership[];
  rosterAudits: MembershipAudit[];
  rosterReady: boolean;
  selectedMemberId: string;
  onSelectedMemberChange: Dispatch<SetStateAction<string>>;
  membershipReason: string;
  onMembershipReasonChange: Dispatch<SetStateAction<string>>;
  selectedCapability: TeamCapability;
  onCapabilityChange: Dispatch<SetStateAction<TeamCapability>>;
  newMemberId: string;
  onNewMemberIdChange: Dispatch<SetStateAction<string>>;
  onMembershipChange(member: TeamMembership, action: "suspend" | "reinstate" | "revoke"): void;
  onCapabilityChangeAction(member: TeamMembership, capability: TeamCapability, action: "grant_capability" | "revoke_capability"): void;
  onAddMember(): void;
}

const capabilityOptions: TeamCapability[] = [
  "guide:author",
  "guide:review",
  "guide:publish",
  "application:review",
  "reputation:review",
  "content:moderate",
  "coaching:manage",
  "store:manage",
  "team:manage",
];

export function TeamRosterPanel({
  roster,
  rosterAudits,
  rosterReady,
  selectedMemberId,
  onSelectedMemberChange,
  membershipReason,
  onMembershipReasonChange,
  selectedCapability,
  onCapabilityChange,
  newMemberId,
  onNewMemberIdChange,
  onMembershipChange,
  onCapabilityChangeAction,
  onAddMember,
}: TeamRosterPanelProps) {
  const selected = roster.find(item => item.memberId === selectedMemberId);

  return (
    <section className="workspace-card">
      <h2>إدارة عضويات الفريق والصلاحيات</h2>
      <p>أدر أكثر من عضو من مكان واحد. كل إضافة أو تغيير حالة أو صلاحية يتطلب سبباً ويحفظ في سجل التدقيق المحلي.</p>
      {!rosterReady ? (
        <WorkspaceSkeleton label="جاري تحميل سجل الفريق..." />
      ) : (
        <>
          <div className="workspace-form-field">
            <label htmlFor="team-roster-member">العضو المحدد</label>
            <select
              id="team-roster-member"
              value={selectedMemberId}
              onChange={event => onSelectedMemberChange(event.target.value)}
            >
              {roster.map(item => (
                <option key={item.memberId} value={item.memberId}>
                  {item.memberId} · {item.status}
                </option>
              ))}
            </select>
          </div>

          {!selected ? (
            <div className="workspace-empty">اختر عضواً لإدارة عضويته.</div>
          ) : (
            <>
              <div className="workspace-notice">
                الحالة: {selected.status === "active" ? "نشط" : selected.status === "suspended" ? "معلّق" : "منتهية"}
                {" · "}الصلاحيات: {selected.capabilities.join("، ") || "لا توجد"}
              </div>
              <div className="workspace-form-field">
                <label htmlFor="membership-reason">سبب التغيير (مطلوب)</label>
                <textarea
                  id="membership-reason"
                  value={membershipReason}
                  onChange={event => onMembershipReasonChange(event.target.value)}
                />
              </div>
              <div className="workspace-review-actions">
                <button
                  className="workspace-button secondary"
                  disabled={!membershipReason.trim() || selected.status !== "active"}
                  onClick={() => onMembershipChange(selected, "suspend")}
                >
                  تعليق العضوية
                </button>
                <button
                  className="workspace-button"
                  disabled={!membershipReason.trim() || selected.status !== "suspended"}
                  onClick={() => onMembershipChange(selected, "reinstate")}
                >
                  إعادة التفعيل
                </button>
                <button
                  className="workspace-button danger"
                  disabled={!membershipReason.trim() || selected.status === "revoked"}
                  onClick={() => onMembershipChange(selected, "revoke")}
                >
                  إنهاء العضوية
                </button>
              </div>
              <div className="workspace-form-field">
                <label htmlFor="membership-capability">الصلاحية</label>
                <select
                  id="membership-capability"
                  value={selectedCapability}
                  onChange={event => onCapabilityChange(event.target.value as TeamCapability)}
                >
                  {capabilityOptions.map(value => (
                    <option key={value} value={value}>{value}</option>
                  ))}
                </select>
              </div>
              <div className="workspace-review-actions">
                <button
                  className="workspace-button"
                  disabled={!membershipReason.trim() || selected.status !== "active"}
                  onClick={() => onCapabilityChangeAction(selected, selectedCapability, "grant_capability")}
                >
                  منح الصلاحية
                </button>
                <button
                  className="workspace-button secondary"
                  disabled={!membershipReason.trim() || selected.status !== "active" || !selected.capabilities.includes(selectedCapability)}
                  onClick={() => onCapabilityChangeAction(selected, selectedCapability, "revoke_capability")}
                >
                  سحب الصلاحية
                </button>
              </div>
            </>
          )}

          <div className="workspace-subsection">
            <h3>إضافة عضو معتمد</h3>
            <div className="workspace-form-field">
              <label htmlFor="new-team-member-id">معرّف العضو</label>
              <input
                id="new-team-member-id"
                value={newMemberId}
                onChange={event => onNewMemberIdChange(event.target.value)}
                placeholder="member-id"
              />
            </div>
            <button
              className="workspace-button"
              disabled={!newMemberId.trim() || !membershipReason.trim() || roster.some(item => item.memberId === newMemberId.trim())}
              onClick={onAddMember}
            >
              إضافة عضو
            </button>
          </div>

          <div className="workspace-subsection">
            <h3>سجل التدقيق</h3>
            {rosterAudits.length === 0 ? (
              <p className="workspace-muted">لا توجد تغييرات مسجلة بعد.</p>
            ) : (
              rosterAudits.map((audit, index) => (
                <p className="workspace-muted" key={index}>
                  {audit.action} · {audit.targetMemberId} · بواسطة {audit.actorId} · {audit.reason}
                </p>
              ))
            )}
          </div>
        </>
      )}
    </section>
  );
}
