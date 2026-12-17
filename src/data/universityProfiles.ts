import type { UniversityDetailedProfile } from "./studyAbroad";
import { PROFILES_VALIDATION } from "./universityProfiles/profilesValidation";
import { PROFILES_NORTH_AMERICA_UK_AUS } from "./universityProfiles/profilesNorthAmericaUkAus";
import { PROFILES_EUROPE_WEST_SOUTH } from "./universityProfiles/profilesEuropeWestSouth";
import { PROFILES_EUROPE_NORTH_EAST } from "./universityProfiles/profilesEuropeNorthEast";
import { PROFILES_MALAYSIA } from "./universityProfiles/profilesMalaysia";
import { PROFILES_SINGAPORE } from "./universityProfiles/profilesSingapore";
import { PROFILES_UAE } from "./universityProfiles/profilesUae";

export const VALIDATION_TARGET_IDS = Object.keys(PROFILES_VALIDATION);

export const UNIVERSITY_PROFILES: Record<string, UniversityDetailedProfile> = {
  ...PROFILES_VALIDATION,
  ...PROFILES_NORTH_AMERICA_UK_AUS,
  ...PROFILES_EUROPE_WEST_SOUTH,
  ...PROFILES_EUROPE_NORTH_EAST,
  ...PROFILES_MALAYSIA,
  ...PROFILES_SINGAPORE,
  ...PROFILES_UAE,
};

export const BATCH_1_VERIFIED_IDS = new Set<string>(Object.keys(UNIVERSITY_PROFILES));
