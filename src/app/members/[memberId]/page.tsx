import {PublicMemberPage} from "@/modules/identity/ui/public-member-page";
import {MOCK_MEMBER_DIRECTORY} from "@/modules/identity/infrastructure/mock-member-directory";

export function generateStaticParams(){
 return MOCK_MEMBER_DIRECTORY.map(({id})=>({memberId:id}));
}

export default async function Page({params}:{params:Promise<{memberId:string}>}){const {memberId}=await params;return <PublicMemberPage memberId={memberId}/>}
