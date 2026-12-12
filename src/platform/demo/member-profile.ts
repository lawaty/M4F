const accountKey="m4f:account";

export function readDemoDisplayName(memberId:string,fallback=memberId):string{
 if(typeof window==="undefined")return fallback;
 try{
  const publicProfile=localStorage.getItem(`m4f:public-profile:${memberId}:v1`);
  if(publicProfile){const profile=JSON.parse(publicProfile) as {displayName?:unknown};if(typeof profile.displayName==="string"&&profile.displayName.trim())return profile.displayName.trim();}
  if(memberId==="demo-member"){
   const raw=localStorage.getItem(accountKey);
   if(raw){const account=JSON.parse(raw) as {displayName?:unknown;profile?:{displayName?:unknown}};const name=account.profile?.displayName??account.displayName;if(typeof name==="string"&&name.trim())return name.trim();}
  }
 }catch{/* Fall back to the stable demo identity when local profile data is unavailable. */}
 return fallback;
}
