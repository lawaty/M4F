import { mockBrowserStorage } from "./mock-storage";
import { BrowserProfileSettingsRepository } from "@/modules/identity/infrastructure/browser-profile-settings-repository";
import { BrowserIdentityAuthRepository } from "@/modules/identity/infrastructure/browser-identity-auth-repository";
import { BrowserNotificationPreferencesRepository } from "@/modules/notifications/infrastructure/browser-notification-preferences-repository";
import { BrowserAppearancePreferencesRepository } from "@/platform/preferences/browser-appearance-preferences";
import type { M4FDataProviders } from "./contracts";
import type { BrowserStorage } from "./storage";
import { mockIdentityDataProvider } from "@/modules/identity/infrastructure/mock-identity-data-provider";
import { mockCommunityDataProvider } from "@/modules/community/infrastructure/mock-community-data-provider";
import { mockGuidesDataProvider } from "@/modules/knowledge/infrastructure/mock-guides-data-provider";
import { mockBenefitsDataProvider } from "@/modules/benefits/infrastructure/mock-benefits-data-provider";
import { mockCoachingDataProvider } from "@/modules/coaching/infrastructure/mock-coaching-data-provider";
import { mockStoreDataProvider } from "@/modules/store/infrastructure/mock-store-data-provider";
import { mockTeamDataProvider } from "@/modules/team/infrastructure/mock-team-data-provider";

function createSeededMockProviders(storage: BrowserStorage): M4FDataProviders {
  return {
    storage,
    profileSettings: new BrowserProfileSettingsRepository(storage),
    notificationPreferences: new BrowserNotificationPreferencesRepository(storage),
    appearance: new BrowserAppearancePreferencesRepository(storage),
    auth: new BrowserIdentityAuthRepository(storage),
    identity: mockIdentityDataProvider,
    community: mockCommunityDataProvider,
    guides: mockGuidesDataProvider,
    benefits: mockBenefitsDataProvider,
    coaching: mockCoachingDataProvider,
    store: mockStoreDataProvider,
    team: mockTeamDataProvider,
  };
}
export type MockProviderName =
  | "identity"
  | "community"
  | "guides"
  | "benefits"
  | "coaching"
  | "store"
  | "team";

export type MockProviderOutcome =
  | "success"
  | "empty"
  | "partial"
  | "delayed"
  | "error"
  | "denied";

export type MockProviderOutcomes = Partial<Record<MockProviderName, MockProviderOutcome>>;

async function runMockRead<T>(
  provider: MockProviderName,
  load: () => Promise<T>,
  outcomes: MockProviderOutcomes,
): Promise<T> {
  const outcome = outcomes[provider] ?? "success";
  if (outcome === "error") throw new Error("mock_adapter_unavailable");
  if (outcome === "denied") throw new Error("mock_adapter_access_denied");
  if (outcome === "delayed") {
    await new Promise((resolve) => setTimeout(resolve, 350));
  }

  const value = await load();
  if (outcome === "empty") return (Array.isArray(value) ? [] : null) as unknown as T;
  if (outcome === "partial" && Array.isArray(value)) {
    return value.slice(0, Math.max(1, Math.ceil(value.length / 2))) as unknown as T;
  }
  return value;
}

/**
 * Builds deterministic mock read adapters for application data and state testing.
 * The default composition uses successful seeded fixtures; tests and preview
 * harnesses can inject empty, partial, delayed, failed, or denied outcomes.
 */
export function createMockProviders(
  outcomes: MockProviderOutcomes = {},
  storage: BrowserStorage = mockBrowserStorage,
): M4FDataProviders {
  const seededMockProviders = createSeededMockProviders(storage);
  return {
    ...seededMockProviders,
    identity: {
      currentMember: () => runMockRead("identity", () => seededMockProviders.identity.currentMember(), outcomes),
      directory: () => runMockRead("identity", () => seededMockProviders.identity.directory(), outcomes),
    },
    community: {
      feed: () => runMockRead("community", () => seededMockProviders.community.feed(), outcomes),
    },
    guides: {
      publishedGuides: () => runMockRead("guides", () => seededMockProviders.guides.publishedGuides(), outcomes),
    },
    benefits: {
      summary: () => runMockRead("benefits", () => seededMockProviders.benefits.summary(), outcomes),
    },
    coaching: {
      offerings: () => runMockRead("coaching", () => seededMockProviders.coaching.offerings(), outcomes),
    },
    store: {
      catalogue: () => runMockRead("store", () => seededMockProviders.store.catalogue(), outcomes),
    },
    team: {
      contributionPaths: () => runMockRead("team", () => seededMockProviders.team.contributionPaths(), outcomes),
    },
  };
}

export const mockProviders: M4FDataProviders = createMockProviders();
