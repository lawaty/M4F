"use client";
import type { ReactNode } from "react";
import { safeReturnPath } from "../domain/return-path";

export async function digest(value:string){const bytes=new TextEncoder().encode(value);const hash=await crypto.subtle.digest("SHA-256",bytes);return Array.from(new Uint8Array(hash)).map(x=>x.toString(16).padStart(2,"0")).join("");}
export const MOCK_VERIFICATION_TTL_MS=10*60*1000;
export function requestedReturnPath(){return safeReturnPath(new URLSearchParams(window.location.search).get("next"));}
export const MOCK_RESEND_COOLDOWN_MS=30*1000;
export function createMockVerificationCode(){const random=new Uint32Array(1);crypto.getRandomValues(random);return String(random[0]%1000000).padStart(6,"0");}

export function AuthField({label,children}:{label:string;children:ReactNode}){return <label className="onboarding-field">{label}{children}</label>}
export function AuthFrame({eyebrow,title,description,children}:{eyebrow:string;title:string;description:string;children?:ReactNode}){return <div className="auth-frame"><div className="onboarding-brand"><span>M</span>M4F</div><section className="onboarding-panel"><div className="workspace-eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p>{children}</section></div>}


