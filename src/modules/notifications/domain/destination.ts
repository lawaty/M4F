import type { M4FNotification } from "./notification";
import { safeReturnPath } from "@/modules/identity/domain/return-path";

export function notificationDestination(item: M4FNotification): string {
  if (item.targetPath) return safeReturnPath(item.targetPath);
  if (item.kind === "guide_update") return "/guides";
  if (item.kind === "team_application") return "/team";
  if (item.kind === "order_update") return "/store";
  if (item.kind === "reply" || item.kind === "accepted_answer") return "/";
  return "/profile";
}
