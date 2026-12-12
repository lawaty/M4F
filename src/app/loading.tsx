export default function Loading(){
 return <div aria-label="جاري تحميل الصفحة" aria-busy="true">
  <p className="workspace-loading-label">جاري التحميل…</p>
  <div className="workspace-skeleton-card"><span className="workspace-skeleton workspace-skeleton-line short"/><span className="workspace-skeleton workspace-skeleton-line long"/><span className="workspace-skeleton workspace-skeleton-line medium"/><span className="workspace-skeleton workspace-skeleton-block"/></div>
  <div className="workspace-skeleton-card"><span className="workspace-skeleton workspace-skeleton-line medium"/><span className="workspace-skeleton workspace-skeleton-line long"/><span className="workspace-skeleton workspace-skeleton-line short"/></div>
 </div>;
}
