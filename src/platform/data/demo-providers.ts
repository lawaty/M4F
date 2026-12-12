import type { M4FDataProviders } from "./contracts";
const member={id:"demo-member",displayName:"Lawaty",handle:"@lawaty",avatarInitials:"ل",membershipLabel:"عضو في المجتمع"};
export const demoProviders:M4FDataProviders={
 identity:{async currentMember(){return member}},
 community:{async feed(){return [
 {id:"p1",intent:"general",contentType:"funny",title:"لما تقول للتيم آخر ماتش وبعدها تخسروا بالـ comeback 😂",excerpt:"الـ Lord كان في صفنا... تقريباً.",author:{...member,displayName:"Omar Khaled",avatarInitials:"O"},topic:"ميمز",publishedAt:"منذ ١٢ دقيقة",responseCount:24,likesCount:86,mediaUrl:"https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200&auto=format&fit=crop&q=85",mediaAlt:"Gaming setup with colorful lighting"},
 {id:"p2",intent:"general",contentType:"highlight",title:"الـ Savage دي كانت آخر حاجة متوقعة 🔥",excerpt:"توقيت الدخول مع الـ Retribution خلّى الفايت يتحسم في ثانية.",author:{...member,displayName:"Nero",avatarInitials:"N",membershipLabel:"M4F Expert Team Member"},topic:"Highlights",publishedAt:"منذ ٤٥ دقيقة",responseCount:18,likesCount:142,mediaUrl:"https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&auto=format&fit=crop&q=85",mediaAlt:"Esports arena and gaming stage",isVideo:false,hero:"Ling",rank:"Mythical Glory"},
 {id:"p3",intent:"question",contentType:"gameplay",title:"محتاج رأيكم في الـ rotation دي",excerpt:"كنت بلعب Jungle وحاولت أسيب الـ Turtle عشان أضغط على الـ Gold Lane. القرار صح؟",author:{...member,displayName:"M7md",avatarInitials:"M"},topic:"Jungle",publishedAt:"منذ ساعة",responseCount:32,likesCount:47,mediaUrl:"https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&auto=format&fit=crop&q=85",mediaAlt:"Competitive gaming event",hero:"Fredrinn",rank:"Mythic"},
 {id:"p4",intent:"analysis_share",contentType:"guide",title:"3 حاجات تراجعها قبل ما تبدأ Ranked",excerpt:"راجع الـ draft، اعرف win condition، ومتدخلش fight من غير ما تبص على minimap.",author:{...member,displayName:"M4F Academy",avatarInitials:"M"},topic:"Tips",publishedAt:"منذ ساعتين",responseCount:12,likesCount:65}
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
