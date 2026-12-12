import { LocalBrowserStorage } from "./local-browser-storage";

/** One browser-storage adapter shared by read providers and workflow repositories. */
export const demoBrowserStorage = new LocalBrowserStorage();
