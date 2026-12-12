import type { M4FDataProviders } from "./contracts";
const member = {id:"demo-member",displayName:"Lawaty",handle:"@lawaty",avatarInitials:"ل",membershipLabel:"عضو في المجتمع"};
export const demoProviders:M4FDataProviders = {
 identity:{async currentMember(){return member}},
 community:{async feed(){return [
 {id:"p1",intent:"question",title:"إزاي أتعامل مع ضغط الـ Invade وأنا بلعب Jungle؟",excerpt:"بلاحظ إن الفريق المنافس بيضغط من أول دقيقة، وبخسر الـ Retribution قبل أول Turtle. إيه أفضل طريقة أقرأ بيها الوضع؟",author:{...member,displayName:"Omar Khaled",avatarInitials:"O"},topic:"Jungle",publishedAt:"منذ ١٢ دقيقة",responseCount:24},
 {id:"p2",intent:"analysis_share",title:"قراءة الخريطة أهم من سرعة تنفيذ الـ Rotation",excerpt:"٣ مواقف من ماتشات Ranked بتوضح إمتى نسيب الـ Lane وإمتى نكمل ضغط.",author:{...member,displayName:"Nero",avatarInitials:"N",membershipLabel:"M4F Expert Team Member"},topic:"Macro",publishedAt:"منذ ٤٥ دقيقة",responseCount:18},
 {id:"p3",intent:"discussion",title:"إيه أكتر قرار بيضيع الـ Turtle في أول ٨ دقائق؟",excerpt:"خلينا نقارن بين ضغط الـ Mid وتأمين الـ river قبل الهدف.",author:{...member,displayName:"M7md",avatarInitials:"M"},topic:"Ranked",publishedAt:"منذ ساعة",responseCount:32}
 ]}},
 guides:{async publishedGuides(){return [
 {id:"g1",title:"دليل الـ Jungle الشامل",summary:"من أول مسار للـ Clear لحد التحكم في أهداف الخريطة والـ Tempo.",category:"Jungle",readingMinutes:12,status:"published"},
 {id:"g2",title:"إدارة موجات الـ Minions",summary:"افهم الـ wave state واستخدمه لصناعة فرص على الخريطة.",category:"Macro",readingMinutes:8,status:"published"},
 {id:"g3",title:"فهم الـ Draft والـ Counter Picks",summary:"أساسيات بناء تشكيلة متوازنة وقراءة اختيارات الخصم.",category:"Draft",readingMinutes:10,status:"published"}
 ]}},
 benefits:{async summary(){return [
 {id:"store",title:"مزايا المتجر",description:"أي خصومات مؤهلة ستظهر عند مراجعة الطلب.",availability:"not_configured"},
 {id:"coaching",title:"مزايا التدريب",description:"فرص تدريب مرتبطة بأهليتك عند توفرها.",availability:"not_configured"},
 {id:"community",title:"خصائص المجتمع",description:"مزايا إضافية عند تفعيل قواعد الاستحقاق.",availability:"not_configured"}
 ]}},
 coaching:{async offerings(){return [
 {id:"c1",title:"تحليل Gameplay",description:"جلسة فردية لمراجعة قراراتك داخل المباراة.",format:"جلسة فردية"},
 {id:"c2",title:"Macro & Decision Making",description:"تطوير قراءة الخريطة وتوقيت التحركات.",format:"جلسة فردية"},
 {id:"c3",title:"تطوير دورك الأساسي",description:"خطة تعلم مرتبطة بالـ Role والـ Heroes.",format:"خطة مخصصة"}
 ]}},
 store:{async catalogue(){return [
 {id:"s1",name:"Diamond Pack",description:"باقة Diamonds لحساب Mobile Legends.",priceLabel:"السعر عند اختيار المنتج",category:"Diamonds"},
 {id:"s2",name:"Weekly Diamond Pass",description:"اشتراك أسبوعي داخل اللعبة.",priceLabel:"السعر عند اختيار المنتج",category:"Pass"},
 {id:"s3",name:"Twilight Pass",description:"محتوى ومزايا داخل اللعبة.",priceLabel:"السعر عند اختيار المنتج",category:"Special"}
 ]}},
 team:{async contributionPaths(){return [
 {id:"author",title:"إعداد الأدلة الرسمية",description:"تحويل الخبرة العملية إلى أدلة واضحة قابلة للمراجعة."},
 {id:"review",title:"مراجعة محتوى المجتمع",description:"مساعدة المجتمع على الوصول لمحتوى دقيق ومفيد."},
 {id:"coach",title:"مساعدة اللاعبين والتدريب",description:"مشاركة المعرفة ومساندة اللاعبين في تطوير مستواهم."}
 ]}}
};
