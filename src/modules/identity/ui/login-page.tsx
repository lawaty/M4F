"use client";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useM4FData } from "@/platform/data/provider-context";
import { safeReturnPath } from "../domain/return-path";
import { checkLoginThrottle, recordLoginFailure } from "../domain/login-throttle";
import { AuthField, AuthFrame, digest, requestedReturnPath } from "./auth-shared";

export function LoginPage(){
 const { auth } = useM4FData();
 const router=useRouter();useEffect(()=>{const destination=requestedReturnPath();if(destination!=="/")auth.saveReturnTo(destination);},[auth]);const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [error,setError]=useState("");
 async function submit(e:React.FormEvent){e.preventDefault();try{const throttle=checkLoginThrottle(auth.loginThrottle(),Date.now());if(throttle.status==="locked"){setError("تم إيقاف المحاولات مؤقتاً. حاول بعد "+Math.ceil(throttle.retryAfterMs/1000)+" ثانية.");return;}const account=auth.account();const submittedHash=await digest(password);const valid=Boolean(account&&account.email.trim().toLowerCase()===email.trim().toLowerCase()&&account.passwordHash===submittedHash);if(!valid){const next=recordLoginFailure(throttle.state,Date.now());auth.saveLoginThrottle(next);setError(next.lockedUntil>Date.now()?"تم إيقاف المحاولات لمدة دقيقة بعد محاولات غير ناجحة.":"البريد الإلكتروني أو كلمة المرور غير صحيحة.");return;}auth.clearLoginThrottle();const returnPath=requestedReturnPath();if(returnPath!=="/")auth.saveReturnTo(returnPath);const destination=safeReturnPath(auth.returnTo());const completed=auth.onboardingComplete();if(completed)auth.clearReturnTo();auth.saveSession();window.dispatchEvent(new Event("m4f:session-changed"));router.push(completed?destination:"/onboarding");}catch{setError("تعذر إكمال تسجيل الدخول على هذا المتصفح. تحقق من مساحة التخزين وحاول مرة أخرى.");}}
 return <AuthFrame eyebrow="مرحباً بعودتك" title="سجّل دخولك" description="ارجع لمجتمعك وتابع آخر المشاركات."><form onSubmit={submit}><AuthField label="البريد الإلكتروني"><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></AuthField><AuthField label="كلمة المرور"><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></AuthField>{error&&<p role="alert" className="auth-error">{error}</p>}<button className="workspace-button auth-submit">تسجيل الدخول</button></form><p className="auth-mock-note">محاكاة محلية: تُوقف المحاولات لمدة دقيقة بعد خمس محاولات غير ناجحة.</p><p className="auth-foot"><a href="/forgot-password">نسيت كلمة المرور؟</a></p><p className="auth-foot">لسه معندكش حساب؟ <a href="/register">إنشاء حساب</a></p><p className="auth-mock-note">تسجيل الدخول الحالي محاكاة محلية على هذا المتصفح؛ المصادقة الإنتاجية تتطلب خدمة هوية خلفية.</p></AuthFrame>;
}

