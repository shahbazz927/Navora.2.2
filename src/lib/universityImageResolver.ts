import universityImagesData from "../data/universityImages.json";

export interface CollectedImageRecord {
  id: string;
  title: string;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
  src: string;
  directImageUrl: string;
  sourceRevision: string;
  sourcePageRevisionId: string;
  imageSha1: string;
  attribution: string;
  modificationStatus: string;
  width: number;
  height: number;
  verifiedAt: string;
}

interface UniversityImagesFile {
  generatedAt: string;
  referenceDate: string;
  totalCollected: number;
  images: Record<string, CollectedImageRecord>;
}

export const UNIVERSITY_IMAGE_PLACEHOLDER =
  "/images/universities/university-photo-placeholder.svg";

export interface UniversityImageResolution {
  src: string;
  title?: string;
  author?: string;
  license?: string;
  licenseUrl?: string;
  sourceUrl?: string;
  attribution?: string;
  modificationStatus?: string;
  width?: number;
  height?: number;
  isWikimedia: boolean;
  isVerified: boolean;
  isPlaceholder: boolean;
}

const imagesFile = universityImagesData as unknown as UniversityImagesFile;
const imagesMap = new Map<string, CollectedImageRecord>(
  Object.entries(imagesFile.images ?? {}),
);

function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

function hasVerifiedProvenance(
  record: CollectedImageRecord | undefined,
): record is CollectedImageRecord {
  if (!record) return false;
  return Boolean(
    record.title?.trim() &&
      record.author?.trim() &&
      record.license?.trim() &&
      record.licenseUrl?.trim() &&
      record.sourceUrl?.trim() &&
      record.src?.trim() &&
      record.directImageUrl?.trim() &&
      record.sourceRevision?.trim() &&
      record.attribution?.trim() &&
      record.modificationStatus?.trim() &&
      record.verifiedAt?.trim() &&
      isHttpsUrl(record.src) &&
      isHttpsUrl(record.directImageUrl) &&
      isHttpsUrl(record.sourceUrl) &&
      isHttpsUrl(record.licenseUrl),
  );
}

export function getUniversityImage(
  universityId: string,
  _countryId?: string,
): UniversityImageResolution {
  const verified = imagesMap.get(universityId);
  if (hasVerifiedProvenance(verified)) {
    return {
      src: verified.src,
      title: verified.title,
      author: verified.author,
      license: verified.license,
      licenseUrl: verified.licenseUrl,
      sourceUrl: verified.sourceUrl,
      attribution: verified.attribution,
      modificationStatus: verified.modificationStatus,
      width: verified.width,
      height: verified.height,
      isWikimedia: true,
      isVerified: true,
      isPlaceholder: false,
    };
  }

  return {
    src: UNIVERSITY_IMAGE_PLACEHOLDER,
    isWikimedia: false,
    isVerified: false,
    isPlaceholder: true,
  };
}
