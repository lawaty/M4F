"use client";
export default function Error({error,reset}:{error:Error&{digest?:string};reset:()=>void}){
 return <main className="workspace-card" role="alert"><span className="workspace-eyebrow">M4F</span><h1>حصلت مشكلة أثناء تحميل الصفحة</h1><p>لم يتم فقدان بياناتك المحفوظة محلياً. يمكنك المحاولة مرة أخرى.</p><p className="workspace-muted">{error.digest?"رمز الخطأ: "+error.digest:"تعذر إكمال الطلب."}</p><button className="workspace-button" onClick={()=>reset()}>إعادة المحاولة</button></main>;
}
