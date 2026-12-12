import type { NotificationRepository } from "../application/notification-repository";
import type { M4FNotification } from "../domain/notification";
const seed: M4FNotification[] = [
 {id:"n1",memberId:"demo-member",kind:"reply",title:"رد جديد على نقاشك",body:"Omar أضاف تعليقاً على مشاركتك.",createdAt:"منذ ١٢ دقيقة",readAt:null},
 {id:"n2",memberId:"demo-member",kind:"guide_update",title:"دليل جديد متاح",body:"تم نشر دليل جديد في مكتبة M4F.",createdAt:"منذ ساعة",readAt:null},
 {id:"n3",memberId:"demo-member",kind:"team_application",title:"تذكير بملفك",body:"يمكنك متابعة حالة طلب فريق M4F من صفحة الفريق.",createdAt:"أمس",readAt:"أمس"},
];
export class DemoNotificationRepository implements NotificationRepository {
 private items = structuredClone(seed);
 async list(memberId:string){return structuredClone(this.items.filter(item=>item.memberId===memberId));}
 async save(items:M4FNotification[]){this.items=structuredClone(items);}
}
