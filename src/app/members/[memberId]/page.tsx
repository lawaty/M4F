import {PublicMemberPage} from "@/modules/identity/ui/public-member-page";
import {DEMO_MEMBER_DIRECTORY} from "@/modules/identity/infrastructure/demo-member-directory";

export function generateStaticParams(){
 return DEMO_MEMBER_DIRECTORY.map(({id})=>({memberId:id}));
}

export default async function Page({params}:{params:Promise<{memberId:string}>}){const {memberId}=await params;return <PublicMemberPage memberId={memberId}/>}
