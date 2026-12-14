import type { CommunityDataProvider } from "@/platform/data/contracts";

const member = {
  id: "mock-member",
  displayName: "M4F Member",
  handle: "@member",
  avatarInitials: "ل",
  membershipLabel: "عضو في المجتمع",
};

export const mockCommunityDataProvider: CommunityDataProvider = {
  async feed() {
    return [
 {id:"p1",intent:"general",contentType:"funny",title:"لما تقول للتيم آخر ماتش وبعدها تخسروا بالـ comeback 😂",excerpt:"الـ Lord كان في صفنا... تقريباً.",author:{...member,displayName:"Omar Khaled",avatarInitials:"O"},topic:"ميمز",publishedAt:"منذ ١٢ دقيقة",responseCount:24,likesCount:86,mediaUrl:"https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200&auto=format&fit=crop&q=85",mediaAlt:"Gaming setup with colorful lighting"},
 {id:"p2",intent:"general",contentType:"highlight",title:"الـ Savage دي كانت آخر حاجة متوقعة 🔥",excerpt:"توقيت الدخول مع الـ Retribution خلّى الفايت يتحسم في ثانية.",author:{...member,displayName:"Nero",avatarInitials:"N",membershipLabel:"M4F Expert Team Member"},topic:"Highlights",publishedAt:"منذ ٤٥ دقيقة",responseCount:18,likesCount:142,mediaUrl:"https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&auto=format&fit=crop&q=85",mediaAlt:"Esports arena and gaming stage",isVideo:false,hero:"Ling",rank:"Mythical Glory"},
 {id:"p3",intent:"question",contentType:"gameplay",title:"محتاج رأيكم في الـ rotation دي",excerpt:"كنت بلعب Jungle وحاولت أسيب الـ Turtle عشان أضغط على الـ Gold Lane. القرار صح؟",author:{...member,displayName:"M7md",avatarInitials:"M"},topic:"Jungle",publishedAt:"منذ ساعة",responseCount:32,likesCount:47,mediaUrl:"https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&auto=format&fit=crop&q=85",mediaAlt:"Competitive gaming event",hero:"Fredrinn",rank:"Mythic"},
 {id:"p4",intent:"analysis_share",contentType:"guide",title:"3 حاجات تراجعها قبل ما تبدأ Ranked",excerpt:"راجع الـ draft، اعرف win condition، ومتدخلش fight من غير ما تبص على minimap.",author:{...member,displayName:"M4F Academy",avatarInitials:"M"},topic:"Tips",publishedAt:"منذ ساعتين",responseCount:12,likesCount:65}
    ];
  },
};
