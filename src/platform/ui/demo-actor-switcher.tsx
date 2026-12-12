"use client";

import { useTeamWorkflows, type DemoScenario } from "@/platform/demo/demo-workflows";

const actors: Record<DemoScenario, string> = {
  visitor: "زائر",
  unverified: "حساب غير مؤكد",
  member: "عضو عادي",
  "team-member": "عضو فريق بلا صلاحيات",
  "guide-author": "كاتب أدلة",
  "application-reviewer": "مراجع طلبات",
  "applicant-02": "متقدم 02",
  "applicant-03": "متقدم 03",
  "guide-reviewer": "مراجع أدلة",
  "guide-publisher": "ناشر أدلة",
  "reputation-reviewer": "مراجع سمعة",
  moderator: "مشرف محتوى",
  coach: "مسؤول تدريب",
  "store-manager": "مسؤول متجر",
  administrator: "مدير المنصة",
};

export function DemoActorSwitcher() {
  const { scenario, selectScenario } = useTeamWorkflows();

  return (
    <label className="workspace-demo-actor">
      <span>تجربة</span>
      <select
        aria-label="تغيير شخصية العرض التجريبي"
        value={scenario}
        onChange={(event) => selectScenario(event.target.value as DemoScenario)}
      >
        {Object.entries(actors).map(([value, label]) => (
          <option key={value} value={value}>{label}</option>
        ))}
      </select>
    </label>
  );
}
