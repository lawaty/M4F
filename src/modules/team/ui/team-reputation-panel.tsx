"use client";

import type { ReputationDecision } from "../domain/reputation";

interface TeamReputationPanelProps {
  memberId: string;
  onMemberIdChange(value: string): void;
  evidence: string;
  onEvidenceChange(value: string): void;
  reason: string;
  onReasonChange(value: string): void;
  decisions: ReputationDecision[];
  reversalReasons: Record<string, string>;
  onReversalReasonChange(id: string, value: string): void;
  onIssue(): void;
  onReverse(decision: ReputationDecision, reason: string): void;
}

export function TeamReputationPanel({
  memberId,
  onMemberIdChange,
  evidence,
  onEvidenceChange,
  reason,
  onReasonChange,
  decisions,
  reversalReasons,
  onReversalReasonChange,
  onIssue,
  onReverse,
}: TeamReputationPanelProps) {
  return   <section className="workspace-card"><h2>قرار سمعة بمراجعة بشرية</h2><p>لا توجد عقوبة تلقائية بسبب عدم الإعجاب أو الاختلاف. أي قرار يتطلب دليلاً وسبباً ومراجعاً مخولاً.</p><div className="workspace-form-field"><label htmlFor="reputation-member">معرّف العضو محل المراجعة</label><input id="reputation-member" value={memberId} onChange={e=>onMemberIdChange(e.target.value)}/></div><div className="workspace-form-field"><label htmlFor="reputation-evidence">الدليل</label><textarea id="reputation-evidence" value={evidence} onChange={e=>onEvidenceChange(e.target.value)}/></div><div className="workspace-form-field"><label htmlFor="reputation-reason">السبب</label><textarea id="reputation-reason" value={reason} onChange={e=>onReasonChange(e.target.value)}/></div><button className="workspace-button danger" disabled={!memberId.trim()||!evidence.trim()||!reason.trim()} onClick={()=>issuePenalty(memberId,evidence,reason)}>تسجيل قرار يدوي</button>{decisions.length>0&&<div className="workspace-subsection"><h3>سجل قرارات السمعة</h3>{decisions.map(decision=>{const reversalReason=reversalReasons[decision.id]||"";return <article className="workspace-list-item" key={decision.id}><div><b>العضو: {decision.memberId}</b><small>قرار بواسطة {decision.reviewerId}: {decision.reason}</small>{decision.reversedAt&&<small>تم عكسه بواسطة {decision.reversedBy}: {decision.reversalReason}</small>}</div>{!decision.reversedAt&&<div className="workspace-review-panel"><label htmlFor={"reputation-reversal-"+decision.id}>سبب عكس القرار</label><textarea id={"reputation-reversal-"+decision.id} value={reversalReason} onChange={e=>onReversalReasonChange(decision.id,e.target.value)}/><button className="workspace-button secondary" disabled={!reversalReason.trim()} onClick={()=>onReverse(decision,reversalReason)}>عكس القرار</button></div>}</article>})}</div>}</section>};
}
