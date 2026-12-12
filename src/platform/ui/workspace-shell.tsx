"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import type {ReactNode} from "react";
const navigation=[{href:"/workspace/community",label:"المجتمع",icon:"◈"},{href:"/workspace/guides",label:"الأدلة الرسمية",icon:"▤"},{href:"/workspace/benefits",label:"مزاياك وتقدمك",icon:"✳"},{href:"/workspace/coaching",label:"التدريب",icon:"◎"},{href:"/workspace/store",label:"المتجر",icon:"▣"},{href:"/workspace/team",label:"فريق M4F",icon:"✦"}];
export function WorkspaceShell({children}:{children:ReactNode}){
 const pathname=usePathname();
 return <div className="workspace" dir="rtl">
  <header className="workspace-header"><Link href="/" className="workspace-brand"><span>M</span><b>M4F</b></Link><div className="workspace-search">⌕ <span>ابحث عن لاعب، موضوع، أو دليل...</span></div><div className="workspace-header-actions"><button aria-label="الإشعارات">♧</button><button aria-label="الرسائل">✉</button><Link href="/workspace/profile" className="workspace-avatar">ل</Link></div></header>
  <div className="workspace-grid"><aside className="workspace-sidebar"><div className="workspace-member"><span className="workspace-avatar">ل</span><div><b>Lawaty</b><small>عضو في المجتمع</small></div></div><span className="workspace-nav-label">مساحتك</span>{navigation.map(item=><Link key={item.href} href={item.href} className={pathname===item.href?"workspace-nav active":"workspace-nav"}><span>{item.icon}</span>{item.label}</Link>)}<div className="workspace-sidebar-note"><b>كل مساهمة بتفرق</b><p>شارك معرفتك وساعد لاعبين تانيين يتطوروا.</p><Link href="/workspace/benefits">اعرف مزاياك ←</Link></div><Link className="workspace-profile-link" href="/workspace/profile">إعدادات وملفك الشخصي</Link></aside><main className="workspace-main">{children}</main><aside className="workspace-aside"><section className="workspace-aside-card"><b>مواضيع تستحق المتابعة</b><p>Jungle · Macro · Ranked · Draft Strategy</p><Link href="/workspace/community">استكشف المجتمع ←</Link></section><section className="workspace-aside-card"><b>محتاج مساعدة؟</b><p>راجع الأدلة الرسمية أو تواصل مع فريق M4F.</p><Link href="/workspace/guides">مكتبة الأدلة ←</Link></section></aside></div>
 </div>
}
