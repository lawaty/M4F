export function WorkspaceSkeleton({label="جاري التحميل…",rows=3}:{label?:string;rows?:number}){
 return <div aria-busy="true" aria-label={label}>
  <p className="workspace-loading-label">{label}</p>
  {Array.from({length:rows},(_,index)=><div className="workspace-skeleton-card" key={index}>
   <span className="workspace-skeleton workspace-skeleton-line medium"/>
   <span className="workspace-skeleton workspace-skeleton-line long"/>
   <span className="workspace-skeleton workspace-skeleton-line short"/>
  </div>)}
 </div>;
}
