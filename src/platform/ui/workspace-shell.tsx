"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useState,type ReactNode} from "react";
const navigation=[{href:"/",label:"المجتمع",icon:"◈"},{href:"/explore",label:"اكتشف",icon:"⌕"},{href:"/saved",label:"المحفوظات",icon:"☆"},{href:"/notifications",label:"الإشعارات",icon:"♧"},{href:"/guides",label:"الأدلة الرسمية",icon:"▤"},{href:"/benefits",label:"مزاياك وتقدمك",icon:"✳"},{href:"/coaching",label:"التدريب",icon:"◎"},{href:"/store",label:"المتجر",icon:"▣"},{href:"/team",label:"فريق M4F",icon:"✦"}];
type Theme="light"|"dark"|"system";
function resolveTheme(theme:Theme){if(theme!=="system")return theme;return window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";}
export function WorkspaceShell({children}:{children:ReactNode}){
 const pathname=usePathname();
 const [theme,setTheme]=useState<Theme>("dark");
 useEffect(()=>{
  const apply=()=>{try{const stored=(localStorage.getItem("m4f:theme")||"dark") as Theme;const safe:Theme=["light","dark","system"].includes(stored)?stored:"dark";setTheme(resolveTheme(safe));document.documentElement.dataset.theme=resolveTheme(safe);}catch{document.documentElement.dataset.theme="dark";}};
  apply();window.addEventListener("m4f:preferences-changed",apply);return()=>window.removeEventListener("m4f:preferences-changed",apply);
 },[]);
 return <div className="workspace" dir="rtl" data-theme={theme}>
  <header className="workspace-header"><Link href="/" className="workspace-brand"><span>M</span><b>M4F</b></Link><Link href="/explore" className="workspace-search">⌕ <span>ابحث عن لاعب، موضوع، أو دليل...</span></Link><div className="workspace-header-actions"><Link href="/notifications" aria-label="الإشعارات">♧</Link><Link href="/profile" aria-label="الملف الشخصي" className="workspace-avatar">ل</Link></div></header>
  <div className="workspace-grid"><aside className="workspace-sidebar"><div className="workspace-member"><span className="workspace-avatar">ل</span><div><b>Lawaty</b><small>عضو في المجتمع</small></div></div><span className="workspace-nav-label">مساحتك</span>{navigation.map(item=><Link key={item.href} href={item.href} className={pathname===item.href?"workspace-nav active":"workspace-nav"}><span>{item.icon}</span>{item.label}</Link>)}<div className="workspace-sidebar-note"><b>كل مساهمة بتفرق</b><p>شارك لحظاتك ومعرفتك وساعد لاعبين تانيين.</p><Link href="/benefits">اعرف مزاياك ←</Link></div><Link className="workspace-profile-link" href="/profile">إعدادات وملفك الشخصي</Link></aside><main className="workspace-main">{children}</main><aside className="workspace-aside"><section className="workspace-aside-card"><b>مواضيع تستحق المتابعة</b><p>Jungle · Macro · Ranked · Draft Strategy</p><Link href="/">استكشف المجتمع ←</Link></section><section className="workspace-aside-card"><b>محتاج مساعدة؟</b><p>راجع الأدلة الرسمية أو تواصل مع فريق M4F.</p><Link href="/guides">مكتبة الأدلة ←</Link></section></aside></div>
 </div>
}
