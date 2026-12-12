"use client";

import {useEffect,useState} from "react";
import {useRouter} from "next/navigation";
import { completeOnboarding, moveOnboarding, restoreOnboardingProgress, updateOnboardingProfile, type OnboardingProfile } from "@/modules/identity/domain/onboarding";
import { safeReturnPath } from "@/modules/identity/domain/return-path";
import { useDemoWorkflows } from "@/platform/demo/demo-workflows";

type SetupData=OnboardingProfile;
const empty:SetupData={displayName:"",bio:"",language:"ar",playerId:"",server:"",roles:[],heroes:[],rank:"",goals:[],topics:[],experience:"",confidence:""};
const steps=["هويتك كلاعب","حساب Mobile Legends","أهدافك واهتماماتك","خبرتك","راجع بياناتك"];
const roles=["Jungler","Mid Lane","Gold Lane","EXP Lane","Roamer"];
const heroes=["Fanny","Ling","Lancelot","Joy","Fredrinn","Valentina","Beatrix","Mathilda","Chou","Tigreal"];
const goals=["تحسين الميكانيكس","تعلم أبطال جدد","فهم الـ Draft","تطوير الـ Macro والـ Rotation","اللعب ضمن فريق","الحصول على Coaching","مشاركة خبرتي"];
const topics=["Jungle","Mid Lane","Gold Lane","EXP Lane","Roam","Draft","Macro","Ranked","Team Play","Esports"];

export default function OnboardingPage(){
 const router=useRouter();
 const {onboarding,principal}=useDemoWorkflows();
 const [step,setStep]=useState(0);
 const [data,setData]=useState<SetupData>(empty);
 const [ready,setReady]=useState(false);
 useEffect(()=>{if(localStorage.getItem("m4f:session")!=="demo"){router.replace("/register");return;}try{const saved=localStorage.getItem("m4f:onboarding");const restored=restoreOnboardingProgress(saved);setData({...empty,...restored.profile});setStep(restored.step);if(!saved){const account=localStorage.getItem("m4f:account");if(account){const parsedAccount=JSON.parse(account) as {displayName?:string};setData(current=>({...current,displayName:parsedAccount.displayName||""}));}}}catch{}setReady(true);},[]);
 useEffect(()=>{if(ready){localStorage.setItem("m4f:onboarding",JSON.stringify({step,data}));void onboarding.save(principal.memberId,{step,profile:data,completedAt:null});}},[step,data,ready,onboarding,principal.memberId]);
 function update<K extends keyof SetupData>(key:K,value:SetupData[K]){setData(current=>updateOnboardingProfile({step,profile:current,completedAt:null},{[key]:value} as Partial<OnboardingProfile>).profile);}
 function toggle(key:"roles"|"heroes"|"goals"|"topics",value:string){setData(current=>({...current,[key]:current[key].includes(value)?current[key].filter(item=>item!==value):[...current[key],value]}));}
 function next(){const next=moveOnboarding({step,profile:data,completedAt:null},"next");setStep(next.step);}
 function finish(){const progress=completeOnboarding({step,profile:data,completedAt:null},new Date().toISOString());const completion={...progress.profile,completedAt:progress.completedAt};void onboarding.complete(principal.memberId,progress);localStorage.setItem("m4f:onboarding-complete",JSON.stringify(completion));const account=localStorage.getItem("m4f:account");if(account){const parsed=JSON.parse(account);localStorage.setItem("m4f:account",JSON.stringify({...parsed,profile:completion}));}localStorage.setItem(`m4f:public-profile:${principal.memberId}:v1`,JSON.stringify({...completion,privacy:{visibility:"public",showPlayerId:false,showRank:false}}));localStorage.setItem("m4f:session","demo");window.dispatchEvent(new Event("m4f:session-changed"));localStorage.removeItem("m4f:onboarding");const returnTo=localStorage.getItem("m4f:return-to");localStorage.removeItem("m4f:return-to");router.push(safeReturnPath(returnTo));}
 if(!ready)return <div className="onboarding-frame"><p>جاري استعادة تقدمك...</p></div>;
 return <main className="onboarding-frame">
  <header className="onboarding-top"><div className="onboarding-brand"><span>M</span>M4F</div><button className="onboarding-skip" onClick={()=>router.push("/")}>الخروج والحفظ للمتابعة لاحقاً</button></header>
  <div className="workspace-eyebrow">إعداد حساب اللاعب · الخطوة {step+1} من 5</div><div className="onboarding-progress"><span style={{width:(((step+1)/5)*100)+"%"}}/></div>
  <div className="onboarding-layout"><section className="onboarding-panel">
   {step===0&&<><h1>خلّي المجتمع يعرفك.</h1><p>ابدأ بالأساسيات. تقدر تعدّل بياناتك في أي وقت.</p>
    <div className="onboarding-field"><label htmlFor="displayName">اسم العرض *</label><input id="displayName" value={data.displayName} onChange={e=>update("displayName",e.target.value)} placeholder="الاسم اللي هيظهر للاعبين"/></div>
    <div className="onboarding-field"><label htmlFor="bio">نبذة قصيرة (اختياري)</label><textarea id="bio" value={data.bio} onChange={e=>update("bio",e.target.value)} placeholder="بتحب تلعب إيه؟ وإيه اللي يميز أسلوبك؟"/></div>
    <div className="onboarding-field"><label>لغة المحتوى المفضلة</label><div className="onboarding-options"><button className={data.language==="ar"?"onboarding-option active":"onboarding-option"} onClick={()=>update("language","ar")}>العربية</button><button className={data.language==="en"?"onboarding-option active":"onboarding-option"} onClick={()=>update("language","en")}>English</button></div></div><p className="workspace-muted">اسم العرض والنبذة يظهران في ملفك العام. لا تشارك بيانات شخصية حساسة.</p></>}
   {step===1&&<><h1>عرّفنا على حسابك في MLBB.</h1><p>الخطوة دي اختيارية. البيانات المدخلة هنا تعريف ذاتي وليست إثبات ملكية أو توثيقاً للحساب.</p>
    <div className="onboarding-field"><label htmlFor="player-id">Player ID</label><input id="player-id" inputMode="numeric" value={data.playerId} onChange={e=>update("playerId",e.target.value)} placeholder="مثال: 123456789"/></div><div className="onboarding-field"><label htmlFor="server-id">Server / Zone ID</label><input id="server-id" inputMode="numeric" value={data.server} onChange={e=>update("server",e.target.value)} placeholder="مثال: 1234"/></div>
    <div className="onboarding-field"><label>أدوارك الأساسية</label><div className="onboarding-options">{roles.map(x=><button key={x} className={data.roles.includes(x)?"onboarding-option active":"onboarding-option"} aria-pressed={data.roles.includes(x)} onClick={()=>toggle("roles",x)}>{x}</button>)}</div></div>
    <div className="onboarding-field"><label>الأبطال اللي بتلعب بيهم</label><div className="onboarding-options">{heroes.map(x=><button key={x} className={data.heroes.includes(x)?"onboarding-option active":"onboarding-option"} aria-pressed={data.heroes.includes(x)} onClick={()=>toggle("heroes",x)}>{x}</button>)}</div></div>
    <div className="onboarding-field"><label>الرتبة الحالية (اختياري)</label><select value={data.rank} onChange={e=>update("rank",e.target.value)}><option value="">لم أحدد</option>{["Warrior","Elite","Master","Grandmaster","Epic","Legend","Mythic","Mythical Honor","Mythical Glory","Mythical Immortal"].map(x=><option key={x}>{x}</option>)}</select></div><p className="workspace-muted">الحالة: بيانات ذاتية غير موثّقة. لا يوجد ربط أو تحقق فعلي من Moonton في هذه النسخة.</p></>}
   {step===2&&<><h1>إيه اللي حابب تطوره؟</h1><p>اختياراتك تساعدنا نعرض لك محتوى أقرب لاهتماماتك. مش بتأثر على السمعة أو المزايا.</p>
    <div className="onboarding-field"><label>أهدافك</label><div className="onboarding-options">{goals.map(x=><button key={x} className={data.goals.includes(x)?"onboarding-option active":"onboarding-option"} aria-pressed={data.goals.includes(x)} onClick={()=>toggle("goals",x)}>{x}</button>)}</div></div>
    <div className="onboarding-field"><label>مواضيع تهمك تتابعها</label><div className="onboarding-options">{topics.map(x=><button key={x} className={data.topics.includes(x)?"onboarding-option active":"onboarding-option"} aria-pressed={data.topics.includes(x)} onClick={()=>toggle("topics",x)}>{x}</button>)}</div></div></>}
   {step===3&&<><h1>شاركنا خبرتك — لو حابب.</h1><p>المعلومات دي اختيارية وتساعد في فهم اهتماماتك فقط. الرتبة أو الخبرة المعلنة لا تمنح اعتماداً أو عضوية في فريق M4F.</p>
    <div className="onboarding-field"><label>مستوى خبرتك (اختياري)</label><select value={data.experience} onChange={e=>update("experience",e.target.value)}><option value="">أفضل عدم التحديد</option><option>لسه بتعلم</option><option>بلعب بشكل منتظم</option><option>لاعب Ranked متمرس</option><option>تنافسي / فريق</option></select></div><div className="onboarding-field"><label>إيه الجوانب اللي واثق فيها؟</label><textarea value={data.confidence} onChange={e=>update("confidence",e.target.value)} placeholder="مثلاً: Jungle pathing، Draft، Shot calling..."/></div></>}
   {step===4&&<><h1>راجع ملفك قبل ما تبدأ.</h1><p>تقدر تعدّل كل البيانات دي لاحقاً من ملفك الشخصي.</p><div className="onboarding-review">
    <div><b>هويتك</b><p>{data.displayName||"لم تضف اسم عرض"} · {data.language==="ar"?"العربية":"English"}</p><p>{data.bio||"لم تضف نبذة شخصية"}</p><button onClick={()=>setStep(0)}>تعديل</button></div>
    <div><b>حساب اللعبة</b><p>{data.playerId?"ID: "+data.playerId+" · Server: "+(data.server||"غير محدد"):"لم تتم إضافة بيانات اللعبة"}</p><p>{[...data.roles,...data.heroes].join(" · ")||"لم تحدد أدواراً أو أبطالاً"}</p><button onClick={()=>setStep(1)}>تعديل</button></div>
    <div><b>أهدافك واهتماماتك</b><p>{[...data.goals,...data.topics].join(" · ")||"لم تحدد اهتمامات بعد"}</p><button onClick={()=>setStep(2)}>تعديل</button></div>
    <div><b>خبرتك</b><p>{data.experience||"لم تضف معلومات خبرة"}</p><p>{data.confidence||"لم تحدد جوانب خبرتك"}</p><button onClick={()=>setStep(3)}>تعديل</button></div></div><p className="workspace-muted">يمكنك إنهاء الإعداد الآن حتى لو تركت بعض الحقول الاختيارية فارغة.</p></>}
   <div className="onboarding-footer"><button className="onboarding-skip" onClick={()=>step===0?router.push("/"):setStep(moveOnboarding({step,profile:data,completedAt:null},"previous").step)}>{step===0?"إلغاء":"رجوع"}</button>{step===4?<button className="workspace-button" onClick={finish} disabled={!data.displayName.trim()}>إنهاء والانتقال للمجتمع</button>:<div style={{display:"flex",gap:10}}>{(step===1||step===3)&&<button className="onboarding-skip" onClick={()=>setStep(moveOnboarding({step,profile:data,completedAt:null},"skip").step)}>تخطي الخطوة</button>}<button className="workspace-button" onClick={next} disabled={step===0&&!data.displayName.trim()}>متابعة ←</button></div>}</div>
  </section><aside className="onboarding-aside"><h3>ملفك بيتكوّن خطوة بخطوة</h3><p>تقدر تتخطى المعلومات الاختيارية وترجع لها بعدين.</p><ul className="onboarding-step-list">{steps.map((x,i)=><li key={x} className={i===step?"active":i<step?"done":""}>{i<step?"✓":i+1} · {x}</li>)}</ul><p>البيانات الذاتية لا تعني توثيق حساب اللعبة أو اعتماد الخبرة أو القبول في فريق M4F.</p></aside></div>
 </main>;
}
