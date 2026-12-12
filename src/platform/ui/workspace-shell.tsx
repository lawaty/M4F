"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useState,type ReactNode} from "react";
import {NotificationsPopover} from "@/modules/notifications/ui/notifications-popover";
import {useDemoWorkflows} from "@/platform/demo/demo-workflows";
import {readDemoDisplayName} from "@/platform/demo/member-profile";
const navigation=[{href:"/",label:"المجتمع",icon:"◈"},{href:"/explore",label:"اكتشف",icon:"⌕"},{href:"/saved",label:"المحفوظات",icon:"☆"},{href:"/guides",label:"الأدلة الرسمية",icon:"▤"},{href:"/benefits",label:"مزاياك وتقدمك",icon:"✳"},{href:"/coaching",label:"التدريب",icon:"◎"},{href:"/store",label:"المتجر",icon:"▣"},{href:"/team",label:"فريق M4F",icon:"✦"}];
type Theme="light"|"dark"|"system";
function resolveTheme(theme:Theme){if(theme!=="system")return theme;return window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";}
export function WorkspaceShell({children}:{children:ReactNode}){
 const pathname=usePathname();
 const {principal}=useDemoWorkflows();
 const [theme,setTheme]=useState<Theme>("dark");
 const [displayName,setDisplayName]=useState("زائر");
 useEffect(()=>{const refresh=()=>setDisplayName(principal.authenticated?readDemoDisplayName(principal.memberId,principal.memberId==="demo-member"?"Lawaty":principal.memberId):"زائر");refresh();window.addEventListener("m4f:profile-changed",refresh);window.addEventListener("storage",refresh);return()=>{window.removeEventListener("m4f:profile-changed",refresh);window.removeEventListener("storage",refresh);};},[principal.authenticated,principal.memberId]);
 useEffect(()=>{
  const apply=()=>{try{const stored=(localStorage.getItem("m4f:theme")||"dark") as Theme;const safe:Theme=["light","dark","system"].includes(stored)?stored:"dark";setTheme(resolveTheme(safe));document.documentElement.dataset.theme=resolveTheme(safe);}catch{document.documentElement.dataset.theme="dark";}};
  const media=window.matchMedia("(prefers-color-scheme: light)");apply();window.addEventListener("m4f:preferences-changed",apply);media.addEventListener("change",apply);return()=>{window.removeEventListener("m4f:preferences-changed",apply);media.removeEventListener("change",apply);};
 },[]);
 return <div className="workspace" dir="rtl" data-theme={theme}>
  <a className="workspace-skip-link" href="#main-content">تخطي إلى المحتوى</a>
  <header className="workspace-header"><Link href="/" className="workspace-brand"><span>M</span><b>M4F</b></Link><Link href="/explore" className="workspace-search">⌕ <span>ابحث عن لاعب، موضوع، أو دليل...</span></Link><div className="workspace-header-actions"><NotificationsPopover/><Link href={principal.authenticated?"/profile":"/login?next="+encodeURIComponent(pathname||"/")} aria-label={principal.authenticated?"الملف الشخصي":"تسجيل الدخول"} className="workspace-avatar">{principal.authenticated?(principal.memberId==="demo-member"?"ل":principal.memberId.slice(0,1).toUpperCase()):"↗"}</Link></div></header>
  <div className="workspace-grid"><aside className="workspace-sidebar"><div className="workspace-member"><span className="workspace-avatar">{principal.authenticated?(principal.memberId==="demo-member"?"ل":principal.memberId.slice(0,1).toUpperCase()):"ز"}</span><div><b>{displayName}</b><small>{principal.authenticated?"عضو في المجتمع":"تصفّح كمستخدم زائر"}</small></div></div><span className="workspace-nav-label">مساحتك</span><nav className="workspace-primary-navigation" aria-label="التنقل الرئيسي">{navigation.map(item=><Link key={item.href} href={item.href} aria-current={pathname===item.href?"page":undefined} className={pathname===item.href?"workspace-nav active":"workspace-nav"}><span aria-hidden="true">{item.icon}</span>{item.label}</Link>)}</nav><div className="workspace-sidebar-note"><b>كل مساهمة بتفرق</b><p>شارك لحظاتك ومعرفتك وساعد لاعبين تانيين.</p><Link href="/benefits">اعرف مزاياك ←</Link></div><Link className="workspace-profile-link" href={principal.authenticated?"/profile":"/login?next="+encodeURIComponent(pathname||"/")}>{principal.authenticated?"إعدادات وملفك الشخصي":"تسجيل الدخول أو إنشاء حساب"}</Link></aside><main id="main-content" tabIndex={-1} className="workspace-main">{children}</main><aside className="workspace-aside" aria-label="معلومات ومساعدة"><section className="workspace-aside-card"><b>مواضيع تستحق المتابعة</b><p>Jungle · Macro · Ranked · Draft Strategy</p><Link href="/">استكشف المجتمع ←</Link></section><section className="workspace-aside-card"><b>محتاج مساعدة؟</b><p>راجع الأدلة الرسمية أو تواصل مع فريق M4F.</p><Link href="/guides">مكتبة الأدلة ←</Link></section></aside></div>
 </div>
}
