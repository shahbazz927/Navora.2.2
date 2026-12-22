import universityImagesData from "../data/universityImages.json";

export interface CollectedImageRecord {
  id: string;
  src: string;
  sourceUrl: string;
  license: string;
  author: string;
  title: string;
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
  author?: string;
  license?: string;
  sourceUrl?: string;
  isWikimedia: boolean;
  isVerified: boolean;
  isPlaceholder: boolean;
}

const imagesFile = universityImagesData as unknown as UniversityImagesFile;
const imagesMap = new Map<string, CollectedImageRecord>(
  Object.entries(imagesFile.images ?? {}),
);

function hasVerifiedProvenance(record: CollectedImageRecord | undefined): record is CollectedImageRecord {
  if (!record) return false;
  return Boolean(
    record.src?.trim() &&
      record.sourceUrl?.trim() &&
      record.license?.trim() &&
      record.author?.trim() &&
      record.verifiedAt?.trim(),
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
      author: verified.author,
      license: verified.license,
      sourceUrl: verified.sourceUrl,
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
