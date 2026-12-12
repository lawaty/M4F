import Link from "next/link";

export default function NotFound(){
  return <main className="workspace-card"><span className="workspace-eyebrow">404 · M4F</span><h1>الصفحة دي مش موجودة</h1><p>قد يكون الرابط غير صحيح أو أن المحتوى لم يعد متاحاً.</p><Link className="workspace-button" href="/">العودة للمجتمع</Link></main>;
}
