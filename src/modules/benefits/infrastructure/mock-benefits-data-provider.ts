import type { BenefitsDataProvider } from "@/platform/data/contracts";

export const mockBenefitsDataProvider: BenefitsDataProvider = {
  async summary() {
    return [
 {id:"store",title:"مزايا المتجر",description:"أي خصومات مؤهلة ستظهر عند مراجعة الطلب.",availability:"not_configured"},
 {id:"coaching",title:"مزايا التدريب",description:"فرص تدريب مرتبطة بأهليتك عند توفرها.",availability:"not_configured"},
 {id:"community",title:"خصائص المجتمع",description:"مزايا إضافية عند تفعيل قواعد الاستحقاق.",availability:"not_configured"}
    ];
  },
};
