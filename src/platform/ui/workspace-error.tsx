export function WorkspaceError({message="تعذر تحميل البيانات.",onRetry}:{message?:string;onRetry?:()=>void}){
 return <div className="workspace-empty" role="alert"><span>{message}</span>{onRetry&&<button type="button" className="workspace-button secondary" onClick={onRetry}>إعادة المحاولة</button>}</div>;
}
