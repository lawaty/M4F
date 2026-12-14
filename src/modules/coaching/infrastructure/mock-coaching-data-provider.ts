import type { CoachingDataProvider } from "@/platform/data/contracts";

export const mockCoachingDataProvider: CoachingDataProvider = {
  async offerings() {
    return [
 {id:"c1",title:"تحليل Gameplay",description:"جلسة فردية لمراجعة قراراتك داخل المباراة.",format:"جلسة فردية"},
 {id:"c2",title:"Macro & Decision Making",description:"تطوير قراءة الخريطة وتوقيت التحركات.",format:"جلسة فردية"},
 {id:"c3",title:"تطوير دورك الأساسي",description:"خطة تعلم مرتبطة بالـ Role والـ Heroes.",format:"خطة مخصصة"}
    ];
  },
};
