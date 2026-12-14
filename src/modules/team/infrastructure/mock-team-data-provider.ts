import type { TeamDataProvider } from "@/platform/data/contracts";

export const mockTeamDataProvider: TeamDataProvider = {
  async contributionPaths() {
    return [
 {id:"community-knowledge",title:"المجتمع والمعرفة",description:"مراجعة محتوى المجتمع، المساهمة في الأدلة والدروس الرسمية، والإبلاغ عن المحتوى الذي يحتاج مراجعة."},
 {id:"coaching",title:"مساعدة اللاعبين والتدريب",description:"مشاركة المعرفة ومساندة اللاعبين في تطوير مستواهم."},
 {id:"store",title:"إدارة المتجر والطلبات",description:"إدارة عروض الأسعار والطلبات ومتابعة عمليات التنفيذ."}
    ];
  },
};
