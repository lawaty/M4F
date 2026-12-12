import Link from "next/link";

const highlights = [
  { label: "المجتمع", title: "اتعلم من لاعبين شبهك", description: "منشورات، تجارب، وتحليلات تساعدك تفهم اللعبة بشكل أعمق." },
  { label: "التطوير", title: "طوّر مستواك بخطوات واضحة", description: "اكتشف خبرات اللاعبين والمدربين واستفد من المعرفة العملية." },
  { label: "المتجر", title: "كل احتياجاتك في مكان واحد", description: "تجربة شحن منظمة مرتبطة بحسابك ومزايا عضويتك." },
];

const feed = [
  { category: "تحليل", title: "إمتى تختار تلعب حول الـ Gold Lane؟", author: "Kairo", meta: "تحليل تكتيكي · منذ ١٥ دقيقة", replies: "١٨ رد" },
  { category: "نقاش", title: "إيه أكتر قرار بيضيع الـ Turtle في أول ٨ دقائق؟", author: "M7md", meta: "اللعب التنافسي · منذ ساعة", replies: "٣٢ رد" },
  { category: "دليل", title: "أساسيات الـ Rotation للـ Roam في الموسم الحالي", author: "Nero", meta: "دليل لاعبين · منذ ٣ ساعات", replies: "١٢ رد" },
];

export default function HomePage() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <Link className="brand" href="/" aria-label="M4F home"><span className="brand-mark">M</span><span>M4F</span></Link>
        <nav className="desktop-nav" aria-label="التنقل الرئيسي">
          <Link className="active" href="/community">المجتمع</Link>
          <span className="nav-upcoming">التدريب <small>قريباً</small></span>
          <span className="nav-upcoming">المتجر <small>قريباً</small></span>
        </nav>
        <div className="top-actions"><button className="icon-button" aria-label="تغيير اللغة" disabled>ع</button><span className="login-link">تسجيل الدخول · قريباً</span><span className="primary-button small upcoming-button">الانضمام قريباً</span></div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><span className="status-dot" /> مجتمع لاعبي Mobile Legends</span>
          <h1>اللعب بيجمعنا.<br /><span>والتطور بيبدأ هنا.</span></h1>
          <p>مساحة للاعبين اللي عايزين يفهموا اللعبة أكتر، يشاركوا خبراتهم، ويتطوروا مع مجتمع بيحب المنافسة.</p>
          <div className="hero-actions"><Link className="primary-button" href="/community">ابدأ رحلتك <span aria-hidden="true">←</span></Link><Link className="text-button" href="/community">استكشف المجتمع</Link><Link className="text-button" href="/workspace/community">ادخل إلى M4F ↗</Link></div>
          <div className="hero-proof"><div className="avatar-stack"><span>م</span><span>س</span><span>ع</span><span>+</span></div><span>مكانك وسط لاعبين بيساعدوا بعض</span></div>
        </div>
        <div className="hero-art" aria-label="M4F player community graphic">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="hero-emblem"><span className="emblem-top">MOBILE LEGENDS</span><strong>M4F</strong><span className="emblem-bottom">PLAY · LEARN · IMPROVE</span></div>
          <span className="floating-tag tag-one">KNOWLEDGE <b>↗</b></span><span className="floating-tag tag-two">TEAM PLAY <b>✦</b></span><span className="floating-tag tag-three">LEVEL UP <b>↑</b></span>
        </div>
      </section>

      <section className="highlights" aria-label="مميزات المنصة">
        {highlights.map((item, index) => <article className="highlight-card" key={item.label}><span className="card-index">0{index + 1} / {item.label}</span><h2>{item.title}</h2><p>{item.description}</p><span className="card-arrow">↗</span></article>)}
      </section>

      <section className="community-section" id="community">
        <div className="section-heading"><div><span className="eyebrow">لقطة من المجتمع</span><h2>المعرفة بتكبر <span>بالمشاركة.</span></h2></div><Link className="text-button" href="/community">كل المنشورات <span aria-hidden="true">←</span></Link></div>
        <p className="feed-preview-note">معاينة توضيحية — افتح المجتمع لمشاهدة المنشورات والتفاعلات الفعلية في النسخة التجريبية.</p><div className="feed-list">{feed.map((item) => <article className="feed-item" key={item.title}><div className="feed-category">{item.category}</div><div className="feed-main"><h3>{item.title}</h3><p>{item.author} <span>·</span> {item.meta}</p></div><span className="feed-replies">{item.replies}</span><span className="feed-arrow">↗</span></article>)}</div>
      </section>

      <footer className="footer"><Link className="brand" href="/"><span className="brand-mark">M</span><span>M4F</span></Link><span>مجتمع اللاعبين. مساحة للتطور.</span><span>© M4F</span></footer>
    </main>
  );
}
