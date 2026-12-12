import type { IdentityAuthRepository } from "@/modules/identity/application/identity-auth-repository";
import type { ProfileSettingsRepository } from "@/modules/identity/application/profile-settings-repository";
import type { NotificationPreferencesRepository } from "@/modules/notifications/application/notification-preferences-repository";
import type { AppearancePreferencesRepository } from "@/platform/preferences/appearance-preferences";
import type { BrowserStorage } from "./storage";
export type MemberSummary = { id:string; displayName:string; handle:string; avatarInitials:string; membershipLabel:string };
export type CommunityContentType = "funny"|"gameplay"|"highlight"|"guide"|"general";
export type CommunityIntent = "general"|"question"|"discussion"|"analysis_request"|"analysis_share";
export type CommunityFeedItem = {
 id:string; intent:CommunityIntent; contentType:CommunityContentType;
 title:string; excerpt:string; author:MemberSummary; topic:string; topics?:string[]; publishedAt:string;
 responseCount:number; likesCount:number; mediaUrl?:string; mediaAlt?:string; isVideo?:boolean;
 hero?:string; rank?:string;
};
export type OfficialGuide = { id:string; title:string; summary:string; body?:string; author?:string; reviewedBy?:string; revision?:number; patchVersion?:string; topics?:string[]; hero?:string; role?:string; reviewedAt?:string; isOutdated?:boolean; category:string; readingMinutes:number; status:"published"|"in_review" };
export type BenefitSummary = { id:string; title:string; description:string; availability:"available"|"locked"|"not_configured" };
export type CoachingOffering = { id:string; title:string; description:string; format:string };
export type StoreProduct = { id:string; name:string; description:string; priceLabel:string; category:string };
export type TeamPath = { id:string; title:string; description:string };
export interface IdentityDataProvider { currentMember():Promise<MemberSummary|null>; directory():Promise<MemberSummary[]> }
export interface CommunityDataProvider { feed():Promise<CommunityFeedItem[]> }
export interface GuidesDataProvider { publishedGuides():Promise<OfficialGuide[]> }
export interface BenefitsDataProvider { summary():Promise<BenefitSummary[]> }
export interface CoachingDataProvider { offerings():Promise<CoachingOffering[]> }
export interface StoreDataProvider { catalogue():Promise<StoreProduct[]> }
export interface TeamDataProvider { contributionPaths():Promise<TeamPath[]> }
export type M4FDataProviders = { storage: BrowserStorage; profileSettings: ProfileSettingsRepository; notificationPreferences: NotificationPreferencesRepository; appearance: AppearancePreferencesRepository; auth: IdentityAuthRepository; identity:IdentityDataProvider; community:CommunityDataProvider; guides:GuidesDataProvider; benefits:BenefitsDataProvider; coaching:CoachingDataProvider; store:StoreDataProvider; team:TeamDataProvider };
