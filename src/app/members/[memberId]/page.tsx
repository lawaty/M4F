import {PublicMemberPage} from "@/modules/identity/ui/public-member-page";
export default async function Page({params}:{params:Promise<{memberId:string}>}){const {memberId}=await params;return <PublicMemberPage memberId={decodeURIComponent(memberId)}/>}
