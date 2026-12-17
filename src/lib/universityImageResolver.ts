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

const imagesFile = universityImagesData as unknown as UniversityImagesFile;
const imagesMap = new Map<string, CollectedImageRecord>(
  Object.entries(imagesFile.images ?? {}),
);

const REGIONAL_FALLBACK_IMAGES: Record<string, string> = {
  usa: "/src/assets/images/campus_north_america_1797017168558.jpg",
  uk: "/src/assets/images/campus_uk_ireland_1797017169657.jpg",
  canada: "/src/assets/images/campus_north_america_1797017168558.jpg",
  australia: "/src/assets/images/campus_oceania_anz_1797017169227.jpg",
  germany: "/src/assets/images/campus_europe_continental_1797017168994.jpg",
  france: "/src/assets/images/campus_europe_continental_1797017168994.jpg",
  netherlands: "/src/assets/images/campus_europe_continental_1797017168994.jpg",
  italy: "/src/assets/images/campus_europe_continental_1797017168994.jpg",
  ireland: "/src/assets/images/campus_uk_ireland_1797017169657.jpg",
  sweden: "/src/assets/images/campus_europe_continental_1797017168994.jpg",
  norway: "/src/assets/images/campus_europe_continental_1797017168994.jpg",
  belgium: "/src/assets/images/campus_europe_continental_1797017168994.jpg",
  spain: "/src/assets/images/campus_europe_continental_1797017168994.jpg",
  poland: "/src/assets/images/campus_europe_continental_1797017168994.jpg",
  latvia: "/src/assets/images/campus_europe_continental_1797017168994.jpg",
  malaysia: "/src/assets/images/campus_asia_hub_1797017168814.jpg",
  singapore: "/src/assets/images/campus_asia_hub_1797017168814.jpg",
  uae: "/src/assets/images/campus_middle_east_uae_1797017169908.jpg",
};

export function getUniversityImage(universityId: string, countryId: string): {
  src: string;
  author?: string;
  license?: string;
  sourceUrl?: string;
  isWikimedia: boolean;
} {
  const verified = imagesMap.get(universityId);
  if (verified) {
    return {
      src: verified.src,
      author: verified.author,
      license: verified.license,
      sourceUrl: verified.sourceUrl,
      isWikimedia: true,
    };
  }

  const fallback =
    REGIONAL_FALLBACK_IMAGES[countryId] ??
    "/src/assets/images/study-abroad/campus-hero.jpg";

  return {
    src: fallback,
    isWikimedia: false,
  };
}
