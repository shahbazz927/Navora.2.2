import type { CollectedUniversityProfile } from "../data/studyAbroad.js";

let collectedCache: Record<string, CollectedUniversityProfile> = {};
let loadPromise: Promise<Record<string, CollectedUniversityProfile>> | null = null;
let loaded = false;

function sanitizeAwards(awards: string[]): string[] {
  return awards.filter(
    (item) =>
      !/informed by scholarship/i.test(item) &&
      item.length >= 16 &&
      item.length <= 180,
  );
}

function normalizeProfile(profile: CollectedUniversityProfile): CollectedUniversityProfile {
  const cleanedAwards = sanitizeAwards(profile.scholarships?.extractedAwards ?? []);
  const scholarshipsStatus =
    cleanedAwards.length > 0
      ? "verified"
      : profile.sectionLinks?.scholarshipsUrl
        ? "partial"
        : "unavailable";

  return {
    ...profile,
    scholarships: {
      ...profile.scholarships,
      status: scholarshipsStatus,
      extractedAwards: cleanedAwards,
    },
  };
}

export function seedCollectedUniversityProfiles(
  profiles: Record<string, CollectedUniversityProfile>,
): void {
  const normalized: Record<string, CollectedUniversityProfile> = {};
  for (const [id, profile] of Object.entries(profiles)) {
    normalized[id] = normalizeProfile(profile);
  }
  collectedCache = normalized;
  loaded = true;
}

export function getCollectedUniversityProfile(
  universityId: string,
): CollectedUniversityProfile | null {
  return collectedCache[universityId] ?? null;
}

export function hasLoadedCollectedProfiles(): boolean {
  return loaded;
}

export function getAllCollectedUniversityProfiles(): Record<string, CollectedUniversityProfile> {
  return collectedCache;
}

export async function loadCollectedUniversityProfiles(): Promise<
  Record<string, CollectedUniversityProfile>
> {
  if (loaded) return collectedCache;
  if (!loadPromise) {
    loadPromise = import("../data/collectedUniversityProfiles.json")
      .then((mod) => {
        const raw = (mod.default ?? mod) as {
          profiles?: Record<string, CollectedUniversityProfile>;
        };
        if (raw?.profiles) {
          seedCollectedUniversityProfiles(raw.profiles);
        } else {
          loaded = true;
        }
        return collectedCache;
      })
      .catch(() => {
        loaded = true;
        return collectedCache;
      });
  }
  return loadPromise;
}
