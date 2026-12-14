import type { NotificationRepository } from "../application/notification-repository";
import type { M4FNotification } from "../domain/notification";
import { normalizeNotificationPreferences } from "../domain/preferences";
import type { BrowserStorage } from "@/platform/data/storage";
const seed: M4FNotification[] = [
 {id:"n1",memberId:"mock-member",kind:"reply",title:"رد جديد على نقاشك",body:"Omar أضاف تعليقاً على مشاركتك.",createdAt:new Date(Date.now()-12*60*1000).toISOString(),readAt:null},
 {id:"n2",memberId:"mock-member",kind:"guide_update",title:"دليل جديد متاح",body:"تم نشر دليل جديد في مكتبة M4F.",createdAt:new Date(Date.now()-60*60*1000).toISOString(),readAt:null},
 {id:"n3",memberId:"mock-member",kind:"team_application",title:"تذكير بملفك",body:"يمكنك متابعة حالة طلب فريق M4F من صفحة الفريق.",createdAt:new Date(Date.now()-24*60*60*1000).toISOString(),readAt:"أمس"},
];
const storageKey=(memberId:string)=>`m4f:notifications:${memberId}:v1`;
export class MockNotificationRepository implements NotificationRepository {
 private items = structuredClone(seed);
 constructor(private readonly storage: BrowserStorage) {}
 async list(memberId:string):Promise<M4FNotification[]> {
  try{const raw=this.storage.get(storageKey(memberId));if(raw)return structuredClone(JSON.parse(raw) as M4FNotification[]);}catch{/* use in-memory mock state */}
  return structuredClone(this.items.filter(item=>item.memberId===memberId));
 }
 async save(items:M4FNotification[]):Promise<void> {
  const memberIds=[...new Set(items.map(item=>item.memberId))];
  this.items=[...this.items.filter(item=>!memberIds.includes(item.memberId)),...structuredClone(items)];
  for(const memberId of memberIds){this.storage.set(storageKey(memberId),JSON.stringify(items.filter(item=>item.memberId===memberId)));}if(typeof window!=="undefined")window.dispatchEvent(new Event("m4f:notifications-changed"));
 }
 async add(notification:M4FNotification):Promise<void> {
  try{const raw=this.storage.get(`m4f:notification-preferences:${notification.memberId}:v1`);const preferences=normalizeNotificationPreferences(raw?JSON.parse(raw):null);if(!preferences[notification.kind])return;}catch{/* malformed preferences fall back to enabled */}
  const current=await this.list(notification.memberId);
  if(current.some(item=>item.id===notification.id))throw new Error("duplicate_notification_id");
  const next=[notification,...current];
  this.items=[...this.items.filter(item=>item.memberId!==notification.memberId),...structuredClone(next)];
  this.storage.set(storageKey(notification.memberId),JSON.stringify(next));if(typeof window!=="undefined")window.dispatchEvent(new Event("m4f:notifications-changed"));
 }
}
