"use client";

interface TeamOnboardingPanelProps {
  active: boolean;
  acceptedConduct: boolean;
  onAcceptedConductChange(value: boolean): void;
  onActivate(): void;
}

export function TeamOnboardingPanel({
  active,
  acceptedConduct,
  onAcceptedConductChange,
  onActivate,
}: TeamOnboardingPanelProps) {
  if (active) {
    return <section className="workspace-card"><h2>أهلاً بك كعضو في فريق M4F</h2><p>عضويتك مفعّلة. لا توجد صلاحيات خاصة ممنوحة تلقائياً؛ تُدار كل صلاحية بصورة مستقلة.</p><span className="workspace-tag">عضو فريق نشط</span></section>;
  }

  return <section className="workspace-card"><h2>مرحباً بك في فريق M4F</h2><p>تمت الموافقة على طلبك. قبل تفعيل عضويتك، راجع مسؤوليات الفريق وقواعد السلوك. ستبدأ عضويتك بصلاحيات محددة فقط، ويمكن منح صلاحيات إضافية عند الحاجة.</p><ul><li>المساهمة باحترام وشفافية.</li><li>الالتزام بمراجعة المحتوى والأدلة عند تكليفك.</li><li>عدم مشاركة بيانات الأعضاء أو معلومات المراجعة الخاصة.</li></ul><label className="auth-check"><input type="checkbox" checked={acceptedConduct} onChange={event=>onAcceptedConductChange(event.target.checked)}/> أوافق على قواعد السلوك ومسؤوليات فريق M4F.</label><button className="workspace-button" disabled={!acceptedConduct} onClick={onActivate}>تفعيل العضوية</button></section>;
}
