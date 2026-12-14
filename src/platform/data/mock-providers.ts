import { mockBrowserStorage } from "./mock-storage";
import { BrowserProfileSettingsRepository } from "@/modules/identity/infrastructure/browser-profile-settings-repository";
import { BrowserIdentityAuthRepository } from "@/modules/identity/infrastructure/browser-identity-auth-repository";
import { BrowserNotificationPreferencesRepository } from "@/modules/notifications/infrastructure/browser-notification-preferences-repository";
import { BrowserAppearancePreferencesRepository } from "@/platform/preferences/browser-appearance-preferences";
import type { M4FDataProviders } from "./contracts";
import { DEMO_MEMBER_DIRECTORY } from "@/modules/identity/infrastructure/demo-member-directory";
const member={id:"demo-member",displayName:"M4F Member",handle:"@member",avatarInitials:"ل",membershipLabel:"عضو في المجتمع"};
const browserStorage = mockBrowserStorage;
const seededMockProviders:M4FDataProviders={
 storage:browserStorage,
 profileSettings:new BrowserProfileSettingsRepository(browserStorage),
 notificationPreferences:new BrowserNotificationPreferencesRepository(browserStorage),
 appearance:new BrowserAppearancePreferencesRepository(browserStorage),
 auth:new BrowserIdentityAuthRepository(browserStorage),
 identity:{async currentMember(){return member},async directory(){return DEMO_MEMBER_DIRECTORY.map(item=>({...item}))}},
 community:{async feed(){return [
 {id:"p1",intent:"general",contentType:"funny",title:"لما تقول للتيم آخر ماتش وبعدها تخسروا بالـ comeback 😂",excerpt:"الـ Lord كان في صفنا... تقريباً.",author:{...member,displayName:"Omar Khaled",avatarInitials:"O"},topic:"ميمز",publishedAt:"منذ ١٢ دقيقة",responseCount:24,likesCount:86,mediaUrl:"https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200&auto=format&fit=crop&q=85",mediaAlt:"Gaming setup with colorful lighting"},
 {id:"p2",intent:"general",contentType:"highlight",title:"الـ Savage دي كانت آخر حاجة متوقعة 🔥",excerpt:"توقيت الدخول مع الـ Retribution خلّى الفايت يتحسم في ثانية.",author:{...member,displayName:"Nero",avatarInitials:"N",membershipLabel:"M4F Expert Team Member"},topic:"Highlights",publishedAt:"منذ ٤٥ دقيقة",responseCount:18,likesCount:142,mediaUrl:"https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&auto=format&fit=crop&q=85",mediaAlt:"Esports arena and gaming stage",isVideo:false,hero:"Ling",rank:"Mythical Glory"},
 {id:"p3",intent:"question",contentType:"gameplay",title:"محتاج رأيكم في الـ rotation دي",excerpt:"كنت بلعب Jungle وحاولت أسيب الـ Turtle عشان أضغط على الـ Gold Lane. القرار صح؟",author:{...member,displayName:"M7md",avatarInitials:"M"},topic:"Jungle",publishedAt:"منذ ساعة",responseCount:32,likesCount:47,mediaUrl:"https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&auto=format&fit=crop&q=85",mediaAlt:"Competitive gaming event",hero:"Fredrinn",rank:"Mythic"},
 {id:"p4",intent:"analysis_share",contentType:"guide",title:"3 حاجات تراجعها قبل ما تبدأ Ranked",excerpt:"راجع الـ draft، اعرف win condition، ومتدخلش fight من غير ما تبص على minimap.",author:{...member,displayName:"M4F Academy",avatarInitials:"M"},topic:"Tips",publishedAt:"منذ ساعتين",responseCount:12,likesCount:65}
 ]}},
 guides:{async publishedGuides(){return [
 {id:"g1",title:"دليل الـ Jungle الشامل",summary:"من أول مسار للـ Clear لحد التحكم في أهداف الخريطة والـ Tempo.",body:"## قبل بداية المباراة\n\nحدد أولوية المسارات بناءً على الـ Draft: هل لديك مسار قادر على التحرك أولاً؟ وهل يحتاج الـ Gold Lane إلى حماية مبكرة؟ لا تحفظ مساراً واحداً لكل مباراة.\n\n## أول دورة للـ Jungle\n\nابدأ من المعسكر الذي يمنحك أفضل توقيت للوصول إلى هدفك الأول. راقب الـ minimap باستمرار، ولا تضحِّ بوقت طويل لمطاردة لاعب هارب إذا كان ذلك سيؤخر مستوى أو هدفاً مهماً.\n\n## التحكم في الأهداف\n\nقبل Turtle أو Lord، ادفع الموجات القريبة ونسّق مع المسارات القادرة على التحرك. ادخل الهدف عندما تملك أفضلية عددية أو رؤية، ولا تبدأه لمجرد ظهوره.\n\n## بعد كل مواجهة\n\nاسأل نفسك: ما الهدف التالي؟ برج، موجة، غابة الخصم، أم إعادة تمركز؟ تحويل الفوز في الاشتباك إلى مكسب على الخريطة هو ما يصنع الفارق.",author:"M4F Expert Team",reviewedBy:"M4F Guide Review Team",revision:1,category:"Jungle",readingMinutes:12,status:"published"},
 {id:"g2",title:"إدارة موجات الـ Minions",summary:"افهم الـ wave state واستخدمه لصناعة فرص على الخريطة.",body:"## لماذا تهم الموجات؟\n\nالموجة تحدد متى يستطيع اللاعب مغادرة مساره دون خسارة موارد أو برج. قبل التحرك، افحص موقع الموجة وحالة المسار المقابل.\n\n## الدفع البطيء والسريع\n\nالدفع البطيء يبني موجة أكبر ويجعل الخصم مشغولاً تحت البرج. الدفع السريع يفتح نافذة قصيرة للتحرك أو العودة. اختر ما يخدم هدفك، لا ما يبدو أسرع فقط.\n\n## اربط الموجة بالهدف\n\nقبل Turtle أو غزو الغابة، حاول أن تجعل المسارات القريبة قادرة على التحرك أولاً. إذا كانت الموجة متجهة نحو برجك، فقد تكون الأولوية في الدفاع لا في الاشتباك.",author:"M4F Expert Team",reviewedBy:"M4F Guide Review Team",revision:1,category:"Macro",readingMinutes:8,status:"published"},
 {id:"g3",title:"فهم الـ Draft والـ Counter Picks",summary:"أساسيات بناء تشكيلة متوازنة وقراءة اختيارات الخصم.",body:"## ابدأ بخطة الفريق\n\nقبل اختيار البطل، اسأل ما الذي تحتاجه التشكيلة: بدء القتال، حماية الخلفية، ضرر مستمر، أو قدرة على التقاط الأهداف. لا تختزل التوازن في اختيار خمسة أدوار مختلفة.\n\n## اقرأ التآزر\n\nابحث عن مهارات تكمل بعضها: تحكم جماعي يتبعه ضرر، أو أدوات حماية تسمح للـ Carry بالاستمرار. راقب أيضاً مدى اعتماد الفريق على مهارة نهائية واحدة.\n\n## اختر الـ Counter بوعي\n\nالـ Counter ليس اسماً في قائمة. قيّم مدى سهولة تنفيذ المواجهة، خبرتك بالبطل، وتوافقه مع خطة الفريق. اختيار مريح ومتناسق قد يكون أفضل من Counter نظري لا تتقنه.\n\n## بعد الـ Draft\n\nحدد win condition واضحة: من يحتاج الموارد؟ أي مسار يجب أن يحافظ على الضغط؟ وما المواجهة التي يجب تجنبها؟",author:"M4F Expert Team",reviewedBy:"M4F Guide Review Team",revision:1,category:"Draft",readingMinutes:10,status:"published"}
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
 {id:"community-knowledge",title:"المجتمع والمعرفة",description:"مراجعة محتوى المجتمع، المساهمة في الأدلة والدروس الرسمية، والإبلاغ عن المحتوى الذي يحتاج مراجعة."},
 {id:"coaching",title:"مساعدة اللاعبين والتدريب",description:"مشاركة المعرفة ومساندة اللاعبين في تطوير مستواهم."},
 {id:"store",title:"إدارة المتجر والطلبات",description:"إدارة عروض الأسعار والطلبات ومتابعة عمليات التنفيذ."}
 ]}}
};


export type MockProviderName =
  | "identity"
  | "community"
  | "guides"
  | "benefits"
  | "coaching"
  | "store"
  | "team";

export type MockProviderOutcome =
  | "success"
  | "empty"
  | "partial"
  | "delayed"
  | "error"
  | "denied";

export type MockProviderOutcomes = Partial<Record<MockProviderName, MockProviderOutcome>>;

async function runMockRead<T>(
  provider: MockProviderName,
  load: () => Promise<T>,
  outcomes: MockProviderOutcomes,
): Promise<T> {
  const outcome = outcomes[provider] ?? "success";
  if (outcome === "error") throw new Error("mock_adapter_unavailable");
  if (outcome === "denied") throw new Error("mock_adapter_access_denied");
  if (outcome === "delayed") {
    await new Promise((resolve) => setTimeout(resolve, 350));
  }

  const value = await load();
  if (outcome === "empty") return (Array.isArray(value) ? [] : null) as unknown as T;
  if (outcome === "partial" && Array.isArray(value)) {
    return value.slice(0, Math.max(1, Math.ceil(value.length / 2))) as unknown as T;
  }
  return value;
}

/**
 * Builds deterministic mock read adapters for application data and state testing.
 * The default composition uses successful seeded fixtures; tests and preview
 * harnesses can inject empty, partial, delayed, failed, or denied outcomes.
 */
export function createMockProviders(
  outcomes: MockProviderOutcomes = {},
): M4FDataProviders {
  return {
    ...seededMockProviders,
    identity: {
      currentMember: () => runMockRead("identity", () => seededMockProviders.identity.currentMember(), outcomes),
      directory: () => runMockRead("identity", () => seededMockProviders.identity.directory(), outcomes),
    },
    community: {
      feed: () => runMockRead("community", () => seededMockProviders.community.feed(), outcomes),
    },
    guides: {
      publishedGuides: () => runMockRead("guides", () => seededMockProviders.guides.publishedGuides(), outcomes),
    },
    benefits: {
      summary: () => runMockRead("benefits", () => seededMockProviders.benefits.summary(), outcomes),
    },
    coaching: {
      offerings: () => runMockRead("coaching", () => seededMockProviders.coaching.offerings(), outcomes),
    },
    store: {
      catalogue: () => runMockRead("store", () => seededMockProviders.store.catalogue(), outcomes),
    },
    team: {
      contributionPaths: () => runMockRead("team", () => seededMockProviders.team.contributionPaths(), outcomes),
    },
  };
}

export const mockProviders: M4FDataProviders = createMockProviders();
