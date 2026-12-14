"use client";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useM4FData } from "@/platform/data/provider-context";
import { activateAccount, isValidEmailAddress } from "../domain/account";
import { AuthField, AuthFrame, createMockVerificationCode, MOCK_RESEND_COOLDOWN_MS, MOCK_VERIFICATION_TTL_MS, requestedReturnPath } from "./auth-shared";

export function VerifyPage(){
 const { auth } = useM4FData();
 const router=useRouter();
 const [code,setCode]=useState("");
 const [error,setError]=useState("");
 const [notice,setNotice]=useState("");
 const [email,setEmail]=useState("");
 const [mockCode,setMockCode]=useState("");
 const [now,setNow]=useState(0);
 const [resendAvailableAt,setResendAvailableAt]=useState(0);
 const [pendingState,setPendingState]=useState<"loading"|"available"|"missing">("loading");
 useEffect(()=>{const destination=requestedReturnPath();if(destination!=="/")auth.saveReturnTo(destination);const pending=auth.pendingAccount();setPendingState(pending?"available":"missing");setEmail(pending?.email||"");const verification=auth.verification();setMockCode(verification.code);setResendAvailableAt(verification.resendAfter);setNow(Date.now());const interval=window.setInterval(()=>setNow(Date.now()),1000);return()=>window.clearInterval(interval);},[auth]);
 function rotateCode(){const previous=auth.verification().code;let next=createMockVerificationCode();while(next===previous)next=createMockVerificationCode();const availableAt=Date.now()+MOCK_RESEND_COOLDOWN_MS;auth.saveVerification({code:next,expiresAt:Date.now()+MOCK_VERIFICATION_TTL_MS,resendAfter:availableAt});setResendAvailableAt(availableAt);setMockCode(next);setCode("");}
 function verify(){const pending=auth.pendingAccount();if(!pending){router.push("/register");return;}const verification=auth.verification();if(Date.now()>=verification.expiresAt){setError("انتهت صلاحية الكود. اطلب كوداً جديداً.");return;}if(code!==verification.code){setError("الكود غير صحيح. تحقق منه وحاول مرة أخرى.");return;}try{const active=activateAccount({id:pending.email,displayName:pending.displayName,email:pending.email,status:"unverified"});auth.saveAccount({...pending,verified:active.status==="active"});auth.clearPendingAccount();auth.clearVerification();auth.saveSession();window.dispatchEvent(new Event("m4f:session-changed"));router.push("/onboarding");}catch{setError("تعذر إكمال التحقق. ارجع للتسجيل وابدأ المحاولة من جديد.");}}
 function changeEmail(e:FormEvent){e.preventDefault();setError("");const normalized=email.trim().toLowerCase();if(!isValidEmailAddress(normalized)){setError("اكتب بريداً إلكترونياً صالحاً.");return;}try{const pending=auth.pendingAccount();if(!pending){router.push("/register");return;}const existing=auth.account();if(existing?.email?.trim().toLowerCase()===normalized){setError("هذا البريد مرتبط بحساب موجود بالفعل. استخدم بريداً آخر.");return;}auth.savePendingAccount({...pending,email:normalized});rotateCode();setNotice("تم تحديث البريد وإنشاء رمز جديد. الرمز السابق لم يعد صالحاً.");}catch{setError("تعذر تحديث البريد على هذا المتصفح.");}}
 function resend(){if(!auth.pendingAccount()){router.push("/register");return;}if(Date.now()<auth.verification().resendAfter){setError("انتظر انتهاء مهلة إعادة الإرسال قبل طلب رمز جديد.");return;}try{rotateCode();setError("");setNotice("تم إنشاء رمز تحقق محلي جديد صالح لمدة 10 دقائق.");}catch{setError("تعذر حفظ رمز تحقق جديد. حاول مرة أخرى.");}}
 if(pendingState==="loading")return <AuthFrame eyebrow="تأكيد البريد الإلكتروني" title="جاري استعادة خطوة التحقق" description="لحظة واحدة..."/>;
 if(pendingState==="missing")return <AuthFrame eyebrow="تأكيد البريد الإلكتروني" title="لا يوجد حساب بانتظار التحقق" description="ابدأ التسجيل أولاً، أو سجّل الدخول إذا كان لديك حساب بالفعل."><p className="workspace-notice">رمز التحقق مرتبط بطلب تسجيل محفوظ على هذا المتصفح فقط.</p><p className="auth-foot"><a href="/register">إنشاء حساب جديد</a></p><p className="auth-foot"><a href="/login">تسجيل الدخول</a></p></AuthFrame>;
 return <AuthFrame eyebrow="تأكيد البريد الإلكتروني" title="خطوة أخيرة قبل البداية" description="أكد بريدك الإلكتروني لإكمال إنشاء الحساب.">
  <AuthField label="كود التحقق"><input inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,"").slice(0,6))} placeholder="000000"/></AuthField>
  <div className="auth-mock-code">رمز التحقق المحلي: <b>{mockCode||"—"}</b></div>
  {error&&<p role="alert" className="auth-error">{error}</p>}{notice&&<p role="status" className="workspace-notice">{notice}</p>}
  <button className="workspace-button auth-submit" onClick={verify} disabled={code.length!==6}>تأكيد البريد</button>
  <div className="workspace-review-panel"><h2>لم يصلك الرمز؟</h2><p>يمكنك إصدار رمز جديد أو تصحيح البريد قبل إكمال التحقق.</p><button className="onboarding-skip" onClick={resend} disabled={now<resendAvailableAt}>{now<resendAvailableAt?`إعادة إرسال الرمز بعد ${Math.ceil((resendAvailableAt-now)/1000)} ث`:"إعادة إرسال الرمز"}</button>
   <form onSubmit={changeEmail}><AuthField label="تغيير البريد الإلكتروني"><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="you@example.com"/></AuthField><button className="workspace-button secondary">تحديث البريد وإصدار رمز جديد</button></form>
  </div>
  <p className="auth-mock-note">هذه محاكاة محلية: لا يتم إرسال بريد إلكتروني. الرموز عشوائية، وتُعرض هنا للاختبار، وتنتهي صلاحيتها بعد 10 دقائق، مع مهلة 30 ثانية بين طلبات إعادة الإرسال.</p>
 </AuthFrame>;
}

