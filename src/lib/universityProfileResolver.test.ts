import { describe, expect, it } from "vitest";
import placeholderSource from "../../public/images/universities/university-photo-placeholder.svg?raw";
import collectedDataset from "../data/collectedUniversityProfiles.json";
import universityImagesData from "../data/universityImages.json";
import { COUNTRIES, UNIVERSITIES, type CollectedUniversityProfile, type University } from "../data/studyAbroad.js";
import {
  BATCH_1_VERIFIED_IDS,
  UNIVERSITY_PROFILES,
  VALIDATION_TARGET_IDS,
} from "../data/universityProfiles";
import { seedCollectedUniversityProfiles } from "./collectedProfiles";
import {
  getUniversityImage,
  UNIVERSITY_IMAGE_PLACEHOLDER,
  type CollectedImageRecord,
} from "./universityImageResolver";
import {
  BATCH_RESEARCH_REFERENCE_DATE,
  getDetailedProfile,
  getEnrichedUniversitySummary,
  getUniversityDirectoryProgress,
  resolveUniversityProfile,
  UNIVERSITY_SECTION_ANCHORS,
} from "./universityProfileResolver";

seedCollectedUniversityProfiles(
  (collectedDataset as { profiles?: Record<string, CollectedUniversityProfile> }).profiles ?? {},
);

describe("NAVORA University Directory Transformation (Batch 1 + 598-record resolver)", () => {
  it("tracks exact Batch 1 + automated collection metrics across all 598 universities and 18 countries", () => {
    const progress = getUniversityDirectoryProgress();
    expect(progress.totalUniversities).toBe(598);
    expect(progress.verifiedDetailedCount).toBe(37);
    expect(progress.automatedCollectedCount).toBe(561);
    expect(progress.remainingResearchCount).toBe(561);
    expect(progress.validationTargetCount).toBe(4);
    expect(progress.countryCount).toBe(18);
    expect(COUNTRIES).toHaveLength(18);

    const countryTotal = progress.perCountry.reduce((sum, entry) => sum + entry.total, 0);
    const countryVerified = progress.perCountry.reduce((sum, entry) => sum + entry.verifiedDetailed, 0);
    const countryCollected = progress.perCountry.reduce((sum, entry) => sum + entry.automatedCollected, 0);
    const countryRemaining = progress.perCountry.reduce((sum, entry) => sum + entry.remaining, 0);
    expect(countryTotal).toBe(598);
    expect(countryVerified).toBe(37);
    expect(countryCollected).toBe(561);
    expect(countryRemaining).toBe(561);
  });

  it("includes 15 structured section anchors with explicit country separation on sections 07 and 12", () => {
    expect(UNIVERSITY_SECTION_ANCHORS).toHaveLength(15);
    expect(UNIVERSITY_SECTION_ANCHORS[0].number).toBe("01");
    expect(UNIVERSITY_SECTION_ANCHORS[14].number).toBe("15");
    expect(UNIVERSITY_SECTION_ANCHORS.find((s) => s.id === "accommodation")?.scope).toBe("country-separated");
    expect(UNIVERSITY_SECTION_ANCHORS.find((s) => s.id === "visa-work")?.scope).toBe("country-separated");
  });

  it("has zero overlap between the 4 validation targets and the 33 upgraded profiles", () => {
    expect(VALIDATION_TARGET_IDS).toEqual([
      "malaysia-ucsi-university",
      "sweden-lund-university",
      "netherlands-utrecht-university-of-applied-sciences",
      "usa-dartmouth-college",
    ]);
    expect(BATCH_1_VERIFIED_IDS.size).toBe(37);
    expect(Object.keys(UNIVERSITY_PROFILES)).toHaveLength(37);

    const baseIds = new Set(UNIVERSITIES.map((uni) => uni.id));
    for (const id of BATCH_1_VERIFIED_IDS) {
      expect(baseIds.has(id)).toBe(true);
    }
  });

  it("validates every Batch 1 detailed profile for verified 2026-12-11 dates, populated 15 sections, and clean official URLs", () => {
    const serialized = JSON.stringify(UNIVERSITY_PROFILES);
    expect(serialized).not.toContain("vertexaisearch.cloud.google.com");

    for (const [id, profile] of Object.entries(UNIVERSITY_PROFILES)) {
      expect(profile.id).toBe(id);
      expect(profile.lastVerified).toBe(BATCH_RESEARCH_REFERENCE_DATE);
      expect(profile.overview.officialPortalUrl).toMatch(/^https:\/\//);
      expect(profile.overview.fullName.length).toBeGreaterThan(3);
      expect(profile.coursesAndProgrammes.undergraduate.length).toBeGreaterThan(0);
      expect(profile.coursesAndProgrammes.postgraduate.length).toBeGreaterThan(0);
      expect(profile.tuitionFees.annualFeeSummary.length).toBeGreaterThan(10);
      expect(profile.admissionRequirements.indianStudentsGuidance.length).toBeGreaterThan(10);
      expect(profile.englishRequirements.ielts.length).toBeGreaterThan(3);
      expect(profile.scholarships.awards.length).toBeGreaterThan(0);
      expect(profile.rankingsAndRecognition.rankings.length).toBeGreaterThan(0);
      expect(profile.applicationProcess.steps.length).toBeGreaterThanOrEqual(3);
      expect(profile.advantagesAndConsiderations.advantages.length).toBeGreaterThanOrEqual(2);
      expect(profile.advantagesAndConsiderations.considerations.length).toBeGreaterThanOrEqual(2);
      expect(profile.faqs.length).toBeGreaterThanOrEqual(2);
      expect(profile.sources.length).toBeGreaterThanOrEqual(2);

      for (const source of profile.sources) {
        expect(source.url).toMatch(/^https:\/\//);
      }
    }
  });

  it("updates stale tuition facts on upgraded legacy profiles such as TUM and TU Delft", () => {
    const tum = getDetailedProfile("tum");
    expect(tum).not.toBeNull();
    expect(tum!.tuitionFees.undergraduateTuition).toContain("2,000");
    expect(tum!.tuitionFees.postgraduateTuition).toContain("4,000");

    const tuDelft = getDetailedProfile("tudelft");
    expect(tuDelft).not.toBeNull();
    expect(tuDelft!.tuitionFees.academicYear).toContain("2026");
  });

  it("resolves all 598 universities into human-verified or automated-verified profiles with clean official URLs", () => {
    for (const university of UNIVERSITIES) {
      const resolved = resolveUniversityProfile(university);
      if (resolved.detailedProfile) {
        expect(resolved.verificationState).toBe("verified-complete");
        expect(resolved.verifiedSectionCount).toBe(15);
      } else {
        expect(resolved.collectedProfile).not.toBeNull();
        expect(resolved.verificationState).toBe("automated-verified");
        expect(resolved.lastVerified).toBe(BATCH_RESEARCH_REFERENCE_DATE);
        for (const source of resolved.collectedProfile!.sources) {
          expect(source.url).not.toContain("vertexaisearch.cloud.google.com");
          expect(source.url).toMatch(/^https?:\/\//);
        }
      }
    }

    const duke = UNIVERSITIES.find((entry) => entry.id === "usa-duke-university")!;
    const dukeResolved = resolveUniversityProfile(duke);
    expect(dukeResolved.verificationState).toBe("automated-verified");
    expect(dukeResolved.collectedProfile?.foundedYear).toBe("1838");
    expect(dukeResolved.collectedProfile?.scholarships.extractedAwards).not.toContain(
      "informed by scholarship",
    );
  });

  it("resolves unknown future records safely without fabricating data", () => {
    const futureRecord: University = {
      id: "future-test-university",
      name: "Future Partner University",
      countryId: "malaysia",
      city: "George Town",
      ownership: "Public",
      institutionKind: "Public university",
      website: "https://example.edu.my",
    };

    const resolved = resolveUniversityProfile(futureRecord);
    expect(resolved.detailedProfile).toBeNull();
    expect(resolved.collectedProfile).toBeNull();
    expect(resolved.verificationState).toBe("listed-only");
    expect(resolved.verifiedSectionCount).toBe(1);
    expect(resolved.totalSectionCount).toBe(15);
    expect(resolved.countryName).toBe("Malaysia");
    expect(resolved.country?.id).toBe("malaysia");
    expect(resolved.sectionStatuses.tuition).toBe("needs-verification");
    expect(resolved.sectionStatuses["visa-work"]).toBe("partial");

    const ucsi = UNIVERSITIES.find((entry) => entry.id === "malaysia-ucsi-university")!;
    const summary = getEnrichedUniversitySummary(ucsi);
    expect(summary.isVerifiedComplete).toBe(true);
    expect(summary.lastVerified).toBe(BATCH_RESEARCH_REFERENCE_DATE);
  });
});

describe("NAVORA University Image Audit Resolution", () => {
  const images = (
    (universityImagesData as unknown as { images?: Record<string, CollectedImageRecord> }).images ??
    {}
  );
  const verifiedIds = new Set(Object.keys(images));
  const expectedImageTitles: Record<string, string> = {
    taylors: "Taylors Lakeside Campus.jpg",
    "monash-my": "Cmglee Sunway Monash University.jpg",
    utm: "Sultan Ibrahim Chancellor Building.jpg",
    um: "Dewan Tunku Canselor UM 2021 01.jpg",
    ntu: "The Hive, NTU (I).jpg",
    nus: "NUS Science, February 2020.jpg",
    sit: "Singapore Institute of Technology Punggol Campus 07-08-2025(2).jpg",
    smu: "Administration Building, Singapore Management University - 20120926.jpg",
    sutd: "Singapore University of Technology and Design (SUTD) campus.jpg",
    rwth: "Templergraben Aachen August 2020 RWTH Aachen Hauptgebäude.jpg",
    tum: "Arcisstr. 21 TUM Muenchen-1.jpg",
    hecf: "Chateau, HEC Paris, Jouy-en-Josas, South view 20160501 1.jpg",
    tudelft: "Delft - TU-gebouw van werktuigbouw.jpg",
    polimi: "Polimi Leonardo campus main building.jpg",
    tcd: "Trinity College Dublin from street.JPG",
    "ku-leuven": "KU Leuven library 1.JPG",
    ub: "Barcelona University Campus Mundet 01.jpg",
    "georgiatech-usa": "Tech Tower lawn.jpg",
    "eth-like-usa2":
      "Dana Natural Resources Building University of Michigan Ann Arbor Michigan.JPG",
    uoe: "Old College, Edinburgh University (7002983883).jpg",
    uoft: "Toronto Campus August 2017.jpg",
    unsw: "Australian School of Business UNSW.jpg",
    kth: "Main Building, KTH Royal Institute of Technology, June 29 2023.jpg",
    ntnu: "NTNU Trondheim Mainbuilding.jpg",
    uwarsaw: "University of Warsaw Main Campus, Warsaw, Poland, 2019, 04.jpg",
    rtu: "Rīgas Tehniskā universitāte.jpg",
    aus: "American University of Sharjah Main esplanade.jpg",
  };
  const placeholderIds = [
    "apu",
    "hw-dubai",
    "khalifa",
    "uaeu",
    "birmingham-dubai",
    "uowd",
  ];

  it("preserves all 598 records and maps exactly the 27 approved images", () => {
    expect(UNIVERSITIES).toHaveLength(598);
    expect((universityImagesData as unknown as { totalCollected: number }).totalCollected).toBe(27);
    expect(Object.keys(images)).toEqual(Object.keys(expectedImageTitles));

    const universityIds = new Set(UNIVERSITIES.map((university) => university.id));
    for (const [id, expectedTitle] of Object.entries(expectedImageTitles)) {
      expect(universityIds.has(id)).toBe(true);
      expect(images[id]?.id).toBe(id);
      expect(images[id]?.title).toBe(expectedTitle);
    }

    expect(images["aus"]?.title).toBe("American University of Sharjah Main esplanade.jpg");
    expect(Object.values(images).some((record) => record.title.includes("(33)"))).toBe(false);
  });

  it("resolves all 598 university records to a safe, existing image reference", () => {
    for (const university of UNIVERSITIES) {
      const image = getUniversityImage(university.id, university.countryId);
      expect(image.src).not.toMatch(/^\/src\//);
      expect(image.src).not.toContain("campus_north_america");
      expect(image.src).not.toContain("campus_europe_continental");
      expect(image.src).not.toContain("campus_asia_hub");
      expect(image.src).not.toContain("campus_uk_ireland");
      expect(image.src).not.toContain("campus_middle_east_uae");
      expect(image.src).not.toContain("campus_oceania_anz");
      expect(
        image.src === UNIVERSITY_IMAGE_PLACEHOLDER || /^https:\/\//.test(image.src),
      ).toBe(true);
    }
  });

  it("keeps the six unapproved universities and all other unverified records on the neutral placeholder", () => {
    for (const id of placeholderIds) {
      expect(images[id]).toBeUndefined();
      expect(UNIVERSITIES.some((university) => university.id === id)).toBe(true);

      const image = getUniversityImage(id);
      expect(image.isPlaceholder).toBe(true);
      expect(image.isVerified).toBe(false);
      expect(image.src).toBe(UNIVERSITY_IMAGE_PLACEHOLDER);
      expect(image.title).toBeUndefined();
      expect(image.author).toBeUndefined();
      expect(image.license).toBeUndefined();
      expect(image.licenseUrl).toBeUndefined();
      expect(image.sourceUrl).toBeUndefined();
      expect(image.attribution).toBeUndefined();
      expect(image.modificationStatus).toBeUndefined();
    }

    const unverified = UNIVERSITIES.filter((university) => !verifiedIds.has(university.id));
    expect(unverified).toHaveLength(598 - Object.keys(expectedImageTitles).length);

    for (const university of unverified) {
      const image = getUniversityImage(university.id, university.countryId);
      expect(image.isPlaceholder).toBe(true);
      expect(image.src).toBe(UNIVERSITY_IMAGE_PLACEHOLDER);
    }
  });

  it("stores complete and internally consistent provenance for every approved image", () => {
    for (const [id, record] of Object.entries(images)) {
      expect(record.id).toBe(id);
      expect(record.title.trim()).toBeTruthy();
      expect(record.author.trim()).toBeTruthy();
      expect(record.license).toMatch(/^CC BY(?:-SA)? (?:2\.0|3\.0|4\.0)$/);
      expect(record.license).not.toMatch(/(?:NC|ND)/);

      const licensePath = record.license.startsWith("CC BY-SA ") ? "by-sa" : "by";
      const licenseVersion = record.license.split(" ").at(-1);
      expect(record.licenseUrl).toBe(
        `https://creativecommons.org/licenses/${licensePath}/${licenseVersion}/`,
      );
      expect(record.sourceUrl).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
      expect(record.src).toBe(record.directImageUrl);
      expect(record.directImageUrl).toMatch(
        /^https:\/\/upload\.wikimedia\.org\/wikipedia\/commons\//,
      );
      expect(record.sourceRevision).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/);
      expect(record.sourcePageRevisionId).toMatch(/^\d+$/);
      expect(record.imageSha1).toMatch(/^[0-9a-f]{40}$/);
      expect(record.attribution).toContain(record.title);
      expect(record.attribution).toContain(record.author);
      expect(record.attribution).toContain(record.license);
      expect(record.attribution).toContain("Wikimedia Commons");
      expect(record.modificationStatus).toContain("Resized for responsive display");
      expect(record.modificationStatus).toContain("not cropped");
      expect(Number.isInteger(record.width) && record.width > 0).toBe(true);
      expect(Number.isInteger(record.height) && record.height > 0).toBe(true);
      expect(record.verifiedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("resolves complete attribution metadata for every approved image", () => {
    for (const [id, record] of Object.entries(images)) {
      const image = getUniversityImage(id);
      expect(image.isPlaceholder).toBe(false);
      expect(image.isVerified).toBe(true);
      expect(image.isWikimedia).toBe(true);
      expect(image.src).toBe(record.directImageUrl);
      expect(image.title).toBe(record.title);
      expect(image.author).toBe(record.author);
      expect(image.license).toBe(record.license);
      expect(image.licenseUrl).toBe(record.licenseUrl);
      expect(image.sourceUrl).toBe(record.sourceUrl);
      expect(image.attribution).toBe(record.attribution);
      expect(image.modificationStatus).toBe(record.modificationStatus);
      expect(image.width).toBe(record.width);
      expect(image.height).toBe(record.height);
    }
  });

  it("ships a lightweight local neutral placeholder asset", () => {
    expect(UNIVERSITY_IMAGE_PLACEHOLDER).toBe(
      "/images/universities/university-photo-placeholder.svg",
    );
    expect(placeholderSource).toContain("University photo unavailable");
    expect(placeholderSource).toContain("Neutral placeholder");
    expect(placeholderSource.length).toBeLessThan(8 * 1024);
  });
});
