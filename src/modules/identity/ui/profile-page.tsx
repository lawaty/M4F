"use client";
import { useEffect, useState } from "react";
import { useM4FData } from "@/platform/data/provider-context";
import { useRouter } from "next/navigation";
import type { MemberSummary } from "@/platform/data/contracts";
import { useDemoWorkflows } from "@/platform/demo/demo-workflows";
import { defaultProfilePrivacy, normalizeProfilePrivacy, type ProfilePrivacy } from "../domain/profile-privacy";
import {WorkspaceSkeleton} from "@/platform/ui/workspace-skeleton";
type ProfileDraft={displayName:string;bio:string;playerId:string;rank:string};
const empty:ProfileDraft={displayName:"",bio:"",playerId:"",rank:""};
export function ProfilePage(){
 const {identity}=useM4FData();
 const router=useRouter();
 const {principal}=useDemoWorkflows();
 const [member,setMember]=useState<MemberSummary|null>(null);
 const [draft,setDraft]=useState<ProfileDraft>(empty);
 const [editing,setEditing]=useState(false);
 const [message,setMessage]=useState("");
 const [ready,setReady]=useState(false);
 const [theme,setTheme]=useState("dark");
 const [privacy,setPrivacy]=useState<ProfilePrivacy>(defaultProfilePrivacy);
 const [closeConfirmation,setCloseConfirmation]=useState("");
 const [closeError,setCloseError]=useState("");
 useEffect(()=>{let live=true;identity.currentMember().then(x=>{if(live)setMember(x)}).catch(()=>{if(live)setMember(null)});try{const raw=localStorage.getItem("m4f:account");const account=raw?JSON.parse(raw):null;const profile=account?.profile||{};setDraft({displayName:profile.displayName||account?.displayName||"",bio:profile.bio||"",playerId:profile.playerId||"",rank:profile.rank||""});}catch{setDraft(empty)}setTheme(localStorage.getItem("m4f:theme")||"dark");try{const rawPrivacy=localStorage.getItem(`m4f:profile-privacy:${principal.memberId}:v1`);setPrivacy(normalizeProfilePrivacy(rawPrivacy?JSON.parse(rawPrivacy):null));}catch{setPrivacy(defaultProfilePrivacy)}setReady(true);return()=>{live=false}},[identity,principal.memberId]);
 function save(){if(!draft.displayName.trim()){setMessage("اسم العرض مطلوب.");return;}try{const raw=localStorage.getItem("m4f:account");const account=raw?JSON.parse(raw):{};const profile={...(account.profile||{}),...draft};localStorage.setItem("m4f:account",JSON.stringify({...account,displayName:draft.displayName.trim(),profile}));localStorage.setItem(`m4f:public-profile:${principal.memberId}:v1`,JSON.stringify({...profile,privacy}));setDraft(profile);setEditing(false);setMessage("تم حفظ التغييرات في ملف العرض التجريبي.");}catch{setMessage("تعذر حفظ التغييرات على هذا المتصفح.");}}
 function signOut(){localStorage.removeItem("m4f:session");window.dispatchEvent(new Event("m4f:session-changed"));router.push("/login");}
 function changeTheme(value:string){setTheme(value);localStorage.setItem("m4f:theme",value);window.dispatchEvent(new Event("m4f:preferences-changed"));}
 function savePrivacy(next:ProfilePrivacy){setPrivacy(next);try{localStorage.setItem(`m4f:profile-privacy:${principal.memberId}:v1`,JSON.stringify(next));localStorage.setItem(`m4f:public-profile:${principal.memberId}:v1`,JSON.stringify({...draft,privacy:next}));setMessage("تم حفظ إعدادات الخصوصية على هذا المتصفح.");}catch{setMessage("تعذر حفظ إعدادات الخصوصية.");}}
 function closeAccount(){if(closeConfirmation!=="حذف حسابي"){setCloseError("اكتب «حذف حسابي» لتأكيد حذف بيانات العرض التجريبي.");return;}const keys=Array.from({length:localStorage.length},(_,index)=>localStorage.key(index)).filter((key):key is string=>Boolean(key&&key.startsWith("m4f:")));for(const key of keys)localStorage.removeItem(key);window.location.assign("/register");}

 if(!ready)return <WorkspaceSkeleton label="جاري تحميل الملف..."/>;
 if(!principal.authenticated)return <div className="workspace-empty">سجّل الدخول لعرض ملفك وإعداداتك. <a href="/login">تسجيل الدخول</a></div>;
 return <>
  <header className="workspace-page-header"><div><span className="workspace-eyebrow">YOUR ACCOUNT</span><h1>ملفك الشخصي</h1><p>معلوماتك العامة وإعدادات تجربتك.</p></div><button className="workspace-button" onClick={()=>setEditing(v=>!v)}>{editing?"إلغاء التعديل":"تعديل الملف"}</button></header>
  <section className="workspace-card"><div className="workspace-list-item"><span className="workspace-avatar">{(draft.displayName||member?.displayName||"م").slice(0,1)}</span><div><b>{draft.displayName||member?.displayName||"عضو M4F"}</b><small>{member?.handle||"@player"} · {member?.membershipLabel||"عضو في المجتمع"}</small></div></div>
   {editing?<><div className="workspace-form-field"><label htmlFor="profile-name">اسم العرض</label><input id="profile-name" value={draft.displayName} onChange={e=>setDraft(v=>({...v,displayName:e.target.value}))}/></div><div className="workspace-form-field"><label htmlFor="profile-bio">نبذة عامة</label><textarea id="profile-bio" value={draft.bio} onChange={e=>setDraft(v=>({...v,bio:e.target.value}))}/></div><div className="workspace-form-field"><label htmlFor="profile-player">MLBB Player ID (تعريف ذاتي)</label><input id="profile-player" value={draft.playerId} onChange={e=>setDraft(v=>({...v,playerId:e.target.value}))}/></div><div className="workspace-form-field"><label htmlFor="profile-rank">الرتبة المعلنة (غير موثقة)</label><input id="profile-rank" value={draft.rank} onChange={e=>setDraft(v=>({...v,rank:e.target.value}))}/></div><button className="workspace-button" onClick={save}>حفظ الملف</button></>:<><p>{draft.bio||"أضف نبذة قصيرة تعرّف اللاعبين بك."}</p><div className="workspace-list-item"><div><b>بيانات اللعبة</b><small>{draft.playerId?"Player ID: "+draft.playerId:"لم تتم إضافة Player ID"} · {draft.rank||"لم تحدد الرتبة"}</small></div><span className="workspace-tag">بيانات ذاتية</span></div></>}
  </section>
  <section className="workspace-card"><h2>إعدادات الحساب</h2><div className="workspace-form-field"><label htmlFor="profile-visibility">ظهور الملف العام</label><select id="profile-visibility" value={privacy.visibility} onChange={e=>savePrivacy({...privacy,visibility:e.target.value==="private"?"private":"public"})}><option value="public">عام — يمكن للاعبين رؤية الملف والمنشورات العامة</option><option value="private">خاص — يظهر لصاحب الحساب فقط</option></select></div><div className="workspace-form-field"><label><input type="checkbox" checked={privacy.showPlayerId} onChange={e=>savePrivacy({...privacy,showPlayerId:e.target.checked})}/> السماح بإظهار Player ID في الملف العام</label><label><input type="checkbox" checked={privacy.showRank} onChange={e=>savePrivacy({...privacy,showRank:e.target.checked})}/> السماح بإظهار الرتبة المعلنة في الملف العام</label></div><div className="workspace-form-field"><label htmlFor="profile-theme">المظهر</label><select id="profile-theme" value={theme} onChange={e=>changeTheme(e.target.value)}><option value="system">حسب الجهاز</option><option value="dark">داكن</option><option value="light">فاتح</option></select></div><div className="workspace-list-item"><div><b>اللغة</b><small>العربية هي اللغة المتاحة حالياً؛ دعم الواجهة الإنجليزية قيد التنفيذ.</small></div><span className="workspace-tag">العربية</span></div><div className="workspace-list-item"><div><b>البريد الإلكتروني</b><small>لا يتم عرض البريد ضمن الملف العام.</small></div><span className="workspace-tag">خاص</span></div><button className="workspace-button secondary" onClick={signOut}>تسجيل الخروج</button></section>
  <section className="workspace-card"><h2>حذف الحساب وبيانات العرض</h2><p>هذا الإجراء يحذف بيانات M4F المخزنة محلياً في هذا المتصفح فقط. لا يوجد حساب خادمي أو حذف مركزي في هذه النسخة.</p><div className="workspace-form-field"><label htmlFor="close-account-confirm">اكتب «حذف حسابي» للتأكيد</label><input id="close-account-confirm" value={closeConfirmation} onChange={e=>setCloseConfirmation(e.target.value)}/></div><button className="workspace-button danger" onClick={closeAccount}>حذف بيانات الحساب المحلية</button>{closeError&&<p role="alert" className="auth-error">{closeError}</p>}</section>
  {message&&<p role="status" className="workspace-notice">{message}</p>}
 </>;
}
