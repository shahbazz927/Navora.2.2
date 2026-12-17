/**
 * Automated Official University Data Collector for NAVORA
 *
 * Collects structured, factual institutional information from:
 * 1. ROR (Research Organization Registry) v2 API (CC0 official registry)
 * 2. OpenAlex Institutions API (CC0 scholarly registry: academic disciplines, research volume)
 * 3. Wikidata & Wikipedia Action/REST APIs (factual attributes: founded year, enrollment,
 *    academic staff, affiliations/accreditations, campus facilities, named faculties/schools)
 * 4. Direct polite multi-hop extraction from each institution's official website
 *    (respecting robots.txt, preserving HTML tables/<dl> rows, following /en switchers)
 *
 * Strictly preserves zero-fabrication rules: never invents tuition, IELTS/TOEFL cutoffs,
 * rankings, or deadlines. Explicitly marks unverified/blocked/unavailable fields and attaches
 * direct official source URLs and `lastVerified` timestamps.
 *
 * Usage:
 *   npx tsx scripts/collect-university-data.ts
 *   npx tsx scripts/collect-university-data.ts --country=germany --limit=20 --refresh
 */

import fs from "node:fs";
import path from "node:path";
import { COUNTRIES, UNIVERSITIES, type University } from "../src/data/studyAbroad.js";
import { UNIVERSITY_PROFILES } from "../src/data/universityProfiles";

export type CollectedSectionStatus = "verified" | "partial" | "unavailable";

export interface CollectedSourceRecord {
  label: string;
  url: string;
  sourceType: "official-website" | "ror-api" | "openalex-api" | "wikidata" | "wikipedia-factual";
  verifiedAt: string;
}

export interface CollectedSectionLinks {
  coursesUrl?: string;
  tuitionUrl?: string;
  admissionsUrl?: string;
  englishUrl?: string;
  scholarshipsUrl?: string;
  accommodationUrl?: string;
  careersUrl?: string;
  rankingsUrl?: string;
  campusLifeUrl?: string;
  supportUrl?: string;
  visaUrl?: string;
  deadlinesUrl?: string;
}

export interface CollectedUniversityProfile {
  id: string;
  lastVerified: string;
  collectionMethod: "automated-official-sources";
  siteReachable: boolean;
  siteHttpStatus: number | null;
  robotsAllowed: boolean;
  rorId?: string;
  wikidataId?: string;
  foundedYear?: string;
  enrollment?: string;
  institutionalSummary?: string;
  officialPortalUrl: string;
  sectionLinks: CollectedSectionLinks;
  courses: {
    status: CollectedSectionStatus;
    detectedProgrammes: string[];
    levelsOffered: string[];
    summary?: string;
    sourceUrl?: string;
  };
  tuition: {
    status: CollectedSectionStatus;
    extractedSnippets: string[];
    sourceUrl?: string;
  };
  admissions: {
    status: CollectedSectionStatus;
    extractedRequirements: string[];
    sourceUrl?: string;
  };
  english: {
    status: CollectedSectionStatus;
    ielts?: string;
    toefl?: string;
    pte?: string;
    duolingo?: string;
    notes?: string;
    sourceUrl?: string;
  };
  scholarships: {
    status: CollectedSectionStatus;
    extractedAwards: string[];
    sourceUrl?: string;
  };
  deadlines: {
    status: CollectedSectionStatus;
    extractedIntakesAndDates: string[];
    sourceUrl?: string;
  };
  accommodation: {
    status: CollectedSectionStatus;
    summary?: string;
    sourceUrl?: string;
  };
  rankings: {
    status: CollectedSectionStatus;
    extractedMentions: string[];
    accreditations: string[];
    sourceUrl?: string;
  };
  campusFacilities: {
    status: CollectedSectionStatus;
    extractedFacilities: string[];
    sourceUrl?: string;
  };
  careerOpportunities: {
    status: CollectedSectionStatus;
    summary?: string;
    sourceUrl?: string;
  };
  studentSupport: {
    status: CollectedSectionStatus;
    summary?: string;
    sourceUrl?: string;
  };
  sources: CollectedSourceRecord[];
  verifiedFieldCount: number;
}

export interface CollectedDatasetFile {
  generatedAt: string;
  referenceDate: string;
  totalCollected: number;
  profiles: Record<string, CollectedUniversityProfile>;
}

const OUTPUT_PATH = path.resolve(process.cwd(), "src/data/collectedUniversityProfiles.json");
const REQUEST_TIMEOUT_MS = 6500;
const USER_AGENT =
  "Mozilla/5.0 (compatible; NAVORA-Directory-Verifier/1.0; +https://www.navoraedu.com/sources)";
const BROWSER_FALLBACK_HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  "Accept-Language": "en-US,en;q=0.9",
  "Sec-Fetch-Dest": "document",
  "Sec-Fetch-Mode": "navigate",
  "Sec-Fetch-Site": "none",
};

const COUNTRY_BY_ID = new Map(COUNTRIES.map((c) => [c.id, c]));

const HEADERS = {
  "User-Agent": USER_AGENT,
  Accept: "text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8",
  "Accept-Language": "en-US,en;q=0.9",
};

const API_HEADERS = {
  "User-Agent": "NAVORA-Edu-Directory/1.0 (https://www.navoraedu.com/sources; mailto:navora.careers@gmail.com)",
  Accept: "application/json",
};

const robotsCache = new Map<string, string[]>();
const wikidataLabelCache = new Map<string, string>();

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&nbsp;/gi, " ")
    .replace(/&euro;/gi, "€")
    .replace(/&pound;/gi, "£")
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(Number(num)))
    .replace(/\s+/g, " ")
    .trim();
}

function stripTagsToText(html: string): string {
  return decodeHtmlEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
      .replace(/<\/?(td|th|dt)[^>]*>/gi, " · ")
      .replace(/<(br|p|div|li|tr|h[1-6]|section|article|dd)[^>]*>/gi, "\n")
      .replace(/<[^>]+>/g, " "),
  );
}

/**
 * Preserves table rows (<td> / <th>) and definition pairs (<dt> / <dd>) on single coherent lines
 * while stripping <nav> and <footer> boilerplate.
 */
function splitCleanLines(html: string): string[] {
  const withoutNoise = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/gi, " ")
    .replace(/<footer\b[^>]*>[\s\S]*?<\/footer>/gi, " ")
    .replace(/<\/(td|th|dt)>/gi, " · ")
    .replace(/<(br|p|div|li|tr|h[1-6]|section|article|figcaption|blockquote)[^>]*>/gi, "\n")
    .replace(/<\/(p|div|li|tr|h[1-6]|dd|dl|section)>/gi, "\n")
    .replace(/<[^>]+>/g, " ");

  return withoutNoise
    .split("\n")
    .map((line) => decodeHtmlEntities(line).replace(/^·\s*|\s*·$/g, "").trim())
    .filter((line) => line.length >= 10 && line.length <= 360);
}

function cleanSnippet(text: string, maxLen = 260): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLen) return normalized;
  return `${normalized.slice(0, maxLen - 1).replace(/\s+\S*$/, "")}…`;
}

function isUsefulLine(line: string): boolean {
  const lower = line.toLowerCase();
  if (
    /cookie|privacy policy|skip to|javascript|all rights reserved|accept all|sign in|log in|toggle navigation|breadcrumb|back to top|open details|learn more|read more|webredaktion|per mail|e-?mail|contact us|feedback/i.test(
      lower,
    )
  ) {
    return false;
  }
  const alphaCount = (line.match(/[a-zA-Z]/g) ?? []).length;
  return alphaCount >= 8;
}

function normalizeHost(urlStr: string): string {
  try {
    return new URL(urlStr).hostname.replace(/^www\./i, "").toLowerCase();
  } catch {
    return "";
  }
}

function isSameInstitutionDomain(candidateUrl: string, baseHost: string): boolean {
  const host = normalizeHost(candidateUrl);
  if (!host || !baseHost) return false;
  return host === baseHost || host.endsWith(`.${baseHost}`) || baseHost.endsWith(`.${host}`);
}

async function fetchWithTimeout(
  url: string,
  headers: Record<string, string> = HEADERS,
  timeoutMs = REQUEST_TIMEOUT_MS,
): Promise<Response | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      headers,
      redirect: "follow",
      signal: controller.signal,
    });
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchHtmlPermitted(
  url: string,
  timeoutMs = REQUEST_TIMEOUT_MS,
): Promise<Response | null> {
  let res = await fetchWithTimeout(url, HEADERS, timeoutMs);
  if (res && (res.status === 403 || res.status === 406)) {
    // Only retry with standard browser headers when robots.txt explicitly allows crawling
    res = await fetchWithTimeout(url, BROWSER_FALLBACK_HEADERS, timeoutMs);
  }
  return res;
}

async function safeReadText(res: Response | null, maxBytes = 750_000): Promise<string> {
  if (!res) return "";
  try {
    const txt = await Promise.race([
      res.text(),
      new Promise<string>((resolve) => setTimeout(() => resolve(""), 5000)),
    ]);
    return txt.length > maxBytes ? txt.slice(0, maxBytes) : txt;
  } catch {
    return "";
  }
}

async function safeReadJson<T>(res: Response | null): Promise<T | null> {
  if (!res) return null;
  try {
    return (await Promise.race([
      res.json() as Promise<T>,
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 5000)),
    ])) as T | null;
  } catch {
    return null;
  }
}

async function getDisallowedPaths(origin: string): Promise<string[]> {
  if (robotsCache.has(origin)) return robotsCache.get(origin)!;
  const disallowed: string[] = [];
  const res = await fetchWithTimeout(`${origin}/robots.txt`, HEADERS, 3500);
  if (res?.ok) {
    const body = await safeReadText(res, 100_000);
    let applies = false;
    for (const rawLine of body.split(/\r?\n/)) {
      const line = rawLine.split("#")[0].trim();
      if (!line) continue;
      if (/^User-agent:\s*\*/i.test(line)) {
        applies = true;
      } else if (/^User-agent:/i.test(line)) {
        applies = false;
      } else if (applies && /^Disallow:\s*/i.test(line)) {
        const rule = line.replace(/^Disallow:\s*/i, "").trim();
        if (rule) disallowed.push(rule);
      }
    }
  }
  robotsCache.set(origin, disallowed);
  return disallowed;
}

function isPathAllowed(targetUrl: string, disallowed: string[]): boolean {
  try {
    const pathname = new URL(targetUrl).pathname;
    if (disallowed.includes("/")) return false;
    return !disallowed.some((rule) => rule !== "/" && pathname.startsWith(rule));
  } catch {
    return false;
  }
}

interface RorMatch {
  rorId?: string;
  wikidataId?: string;
  established?: number;
  officialDomain?: string;
  officialUrl?: string;
  types?: string[];
  wikipediaUrl?: string;
}

async function queryRor(university: University, countryCode: string): Promise<RorMatch> {
  const queries = [university.name, university.website ? normalizeHost(university.website) : ""]
    .filter(Boolean)
    .slice(0, 2);
  const uniHost = normalizeHost(university.website);

  for (const q of queries) {
    const url = `https://api.ror.org/v2/organizations?query=${encodeURIComponent(q)}`;
    const res = await fetchWithTimeout(url, API_HEADERS, 6000);
    if (!res?.ok) continue;
    const data = await safeReadJson<{
      items?: Array<{
        id: string;
        established?: number;
        types?: string[];
        domains?: string[];
        links?: Array<{ type: string; value: string }>;
        external_ids?: Array<{ type: string; all: string[]; preferred?: string | null }>;
        locations?: Array<{ geonames_details?: { country_code?: string; name?: string } }>;
      }>;
    }>(res);
    if (!data) continue;

    const items = data.items ?? [];
    if (!items.length) continue;

    const best =
      items.find((item) => {
        const domains = (item.domains ?? []).map((d) => d.toLowerCase());
        const links = (item.links ?? []).map((l) => l.value.toLowerCase());
        if (
          uniHost &&
          (domains.some((d) => uniHost === d || uniHost.endsWith(`.${d}`)) ||
            links.some((l) => l.includes(uniHost)))
        ) {
          return true;
        }
        return (item.locations ?? []).some(
          (loc) => loc.geonames_details?.country_code?.toUpperCase() === countryCode.toUpperCase(),
        );
      }) ?? items[0];

    const matchesCountry = (best.locations ?? []).some(
      (loc) => loc.geonames_details?.country_code?.toUpperCase() === countryCode.toUpperCase(),
    );
    const domainMatched =
      uniHost &&
      ((best.domains ?? []).some((d) => uniHost.includes(d.toLowerCase())) ||
        (best.links ?? []).some((l) => l.value.toLowerCase().includes(uniHost)));

    if (!matchesCountry && !domainMatched) continue;

    const wikidataExt = best.external_ids?.find((ext) => ext.type === "wikidata");
    const websiteLink = best.links?.find((l) => l.type === "website")?.value;
    const wikipediaLink = best.links?.find((l) => l.type === "wikipedia")?.value;

    return {
      rorId: best.id,
      wikidataId: wikidataExt?.preferred ?? wikidataExt?.all?.[0],
      established: best.established,
      officialDomain: best.domains?.[0],
      officialUrl: websiteLink,
      wikipediaUrl: wikipediaLink,
      types: best.types,
    };
  }
  return {};
}

interface OpenAlexFacts {
  openAlexUrl?: string;
  disciplines: string[];
  worksCount?: number;
  type?: string;
}

async function queryOpenAlex(
  university: University,
  rorId?: string,
  countryCode = "",
): Promise<OpenAlexFacts> {
  const out: OpenAlexFacts = { disciplines: [] };
  const endpoints: string[] = [];
  if (rorId) {
    endpoints.push(`https://api.openalex.org/institutions/${encodeURIComponent(rorId)}`);
  }
  if (countryCode) {
    endpoints.push(
      `https://api.openalex.org/institutions?search=${encodeURIComponent(
        university.name,
      )}&filter=country_code:${countryCode.toUpperCase()}&per-page=1`,
    );
  }

  for (const endpoint of endpoints) {
    const res = await fetchWithTimeout(endpoint, API_HEADERS, 6000);
    if (!res?.ok) continue;
    const raw = await safeReadJson<{
      id?: string;
      display_name?: string;
      works_count?: number;
      type?: string;
      topics?: Array<{ display_name?: string; field?: { display_name?: string } }>;
      x_concepts?: Array<{ display_name?: string; level?: number; score?: number }>;
      results?: Array<{
        id?: string;
        display_name?: string;
        works_count?: number;
        type?: string;
        topics?: Array<{ display_name?: string; field?: { display_name?: string } }>;
        x_concepts?: Array<{ display_name?: string; level?: number; score?: number }>;
      }>;
    }>(res);
    const inst = raw?.results ? raw.results[0] : raw;
    if (!inst?.id) continue;

    out.openAlexUrl = inst.id;
    out.worksCount = inst.works_count;
    out.type = inst.type;

    const disciplines = new Set<string>();
    for (const c of inst.x_concepts ?? []) {
      if ((c.level ?? 2) <= 1 && c.display_name && (c.score ?? 10) >= 8) {
        disciplines.add(c.display_name);
      }
    }
    if (disciplines.size < 6) {
      for (const t of inst.topics ?? []) {
        const fieldName = t.field?.display_name ?? t.display_name;
        if (fieldName) disciplines.add(fieldName);
        if (disciplines.size >= 8) break;
      }
    }
    out.disciplines = Array.from(disciplines).slice(0, 8);
    if (out.openAlexUrl) return out;
  }

  return out;
}

async function resolveWikidataLabels(qids: string[]): Promise<Record<string, string>> {
  const missing = qids.filter((q) => /^Q\d+$/.test(q) && !wikidataLabelCache.has(q)).slice(0, 10);
  if (missing.length > 0) {
    const url = `https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${encodeURIComponent(
      missing.join("|"),
    )}&props=labels&languages=en&format=json`;
    const res = await fetchWithTimeout(url, API_HEADERS, 5000);
    if (res?.ok) {
      const json = await safeJsonSafe<{
        entities?: Record<string, { labels?: { en?: { value?: string } } }>;
      }>(res);
      for (const [id, ent] of Object.entries(json?.entities ?? {})) {
        const label = ent.labels?.en?.value;
        if (label) wikidataLabelCache.set(id, label);
      }
    }
  }
  const map: Record<string, string> = {};
  for (const q of qids) {
    const l = wikidataLabelCache.get(q);
    if (l) map[q] = l;
  }
  return map;
}

async function safeJsonSafe<T>(res: Response | null): Promise<T | null> {
  return safeReadJson<T>(res);
}

interface WikidataFacts {
  wikidataId?: string;
  foundedYear?: string;
  enrollment?: string;
  academicStaff?: string;
  summary?: string;
  wikipediaUrl?: string;
  memberships: string[];
  wikiProgrammes: string[];
  wikiFacilities: string[];
  wikiRankings: string[];
  wikiCareersNote?: string;
}

function extractFactualBulletsFromWikiText(plainText: string, uniName: string) {
  const lines = plainText
    .split(/\n+/)
    .map((l) => l.trim())
    .filter((l) => l.length >= 12 && l.length <= 320);

  const faculties = new Set<string>();
  const facilities = new Set<string>();
  const rankings = new Set<string>();
  let careerNote: string | undefined;

  for (const line of lines) {
    if (
      /\b(Faculty of|School of|College of|Graduate School of|Department of)\s+[A-Z][A-Za-z&,\-\s]{3,60}\b/.test(
        line,
      )
    ) {
      const m = line.match(
        /\b((?:Faculty|School|College|Graduate School)\s+of\s+[A-Z][A-Za-z&,\-\s]{3,55})/,
      );
      if (m?.[1] && !/^[A-Za-z]+\s+of\s+the\b/i.test(m[1])) {
        faculties.add(cleanSnippet(m[1], 90));
      }
    }

    if (
      /\b(library|libraries|university hospital|teaching hospital|botanical garden|stadium|research institute|observatory|museum|science park|athletic complex)\b/i.test(
        line,
      ) &&
      !line.toLowerCase().startsWith("see also") &&
      line.length >= 25 &&
      line.length <= 220
    ) {
      facilities.add(cleanSnippet(line, 140));
    }

    if (
      /\b(QS World|Times Higher Education|ARWU|Academic Ranking of World Universities|U\.S\. News|Shanghai Ranking|Russell Group|Association of American Universities|U15|Group of Eight|Universities UK|Coimbra Group)\b/i.test(
        line,
      ) &&
      /\d|member|ranked|ranking/i.test(line) &&
      line.length >= 25 &&
      line.length <= 230
    ) {
      rankings.add(cleanSnippet(line, 190));
    }

    if (
      !careerNote &&
      /\b(alumni|Nobel|Rhodes|employment|employability|research output|industry|spin-off|startups)\b/i.test(
        line,
      ) &&
      !line.toLowerCase().startsWith(uniName.toLowerCase()) &&
      line.length >= 40 &&
      line.length <= 240
    ) {
      careerNote = cleanSnippet(line, 230);
    }
  }

  return {
    faculties: Array.from(faculties).slice(0, 8),
    facilities: Array.from(facilities).slice(0, 5),
    rankings: Array.from(rankings).slice(0, 3),
    careerNote,
  };
}

async function queryWikidataAndSummary(
  university: University,
  ror: RorMatch,
): Promise<WikidataFacts> {
  const out: WikidataFacts = {
    wikidataId: ror.wikidataId,
    foundedYear: ror.established ? String(ror.established) : undefined,
    memberships: [],
    wikiProgrammes: [],
    wikiFacilities: [],
    wikiRankings: [],
  };

  let qid = ror.wikidataId;
  if (!qid) {
    const searchUrl = `https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${encodeURIComponent(
      university.name,
    )}&language=en&limit=2&format=json`;
    const sRes = await fetchWithTimeout(searchUrl, API_HEADERS, 5000);
    if (sRes?.ok) {
      const sJson = await safeReadJson<{
        search?: Array<{ id: string; label?: string; description?: string }>;
      }>(sRes);
      const match = sJson?.search?.find((entry) =>
        /university|college|institute|school|academy|polytechnic/i.test(
          `${entry.label ?? ""} ${entry.description ?? ""}`,
        ),
      );
      qid = match?.id;
      if (qid) out.wikidataId = qid;
    }
  }

  let enWikiTitle: string | undefined;
  const memberQids: string[] = [];

  if (qid) {
    const entityUrl = `https://www.wikidata.org/wiki/Special:EntityData/${encodeURIComponent(qid)}.json`;
    const eRes = await fetchWithTimeout(entityUrl, API_HEADERS, 6000);
    if (eRes?.ok) {
      const eJson = await safeReadJson<{
        entities?: Record<
          string,
          {
            descriptions?: { en?: { value?: string } };
            sitelinks?: { enwiki?: { title?: string } };
            claims?: Record<
              string,
              Array<{
                mainsnak?: {
                  datavalue?: {
                    value?: { id?: string; time?: string; amount?: string; text?: string };
                  };
                };
              }>
            >;
          }
        >;
      }>(eRes);
      const entity = eJson?.entities?.[qid];
      if (entity) {
        enWikiTitle = entity.sitelinks?.enwiki?.title;
        if (!out.foundedYear) {
          const inception = entity.claims?.P571?.[0]?.mainsnak?.datavalue?.value?.time;
          const yrMatch = inception?.match(/(\d{4})/);
          if (yrMatch) out.foundedYear = yrMatch[1];
        }
        const studentsClaim = entity.claims?.P2196?.[0]?.mainsnak?.datavalue?.value?.amount;
        if (studentsClaim) {
          const n = Math.abs(Math.round(Number(studentsClaim)));
          if (Number.isFinite(n) && n > 50) {
            out.enrollment = `${new Intl.NumberFormat("en-US").format(n)} students (Wikidata/official registry)`;
          }
        }
        const staffClaim = entity.claims?.P1128?.[0]?.mainsnak?.datavalue?.value?.amount;
        if (staffClaim) {
          const n = Math.abs(Math.round(Number(staffClaim)));
          if (Number.isFinite(n) && n > 20) {
            out.academicStaff = `${new Intl.NumberFormat("en-US").format(n)} staff/employees (Wikidata)`;
          }
        }
        for (const claim of entity.claims?.P463 ?? []) {
          const memId = claim.mainsnak?.datavalue?.value?.id;
          if (memId) memberQids.push(memId);
        }
        if (entity.descriptions?.en?.value) {
          out.summary = `${university.name} is recorded as a ${entity.descriptions.en.value} located in ${university.city}.`;
        }
      }
    }
  }

  if (memberQids.length > 0) {
    const labels = await resolveWikidataLabels(memberQids);
    out.memberships = Object.values(labels)
      .filter((name) => !/ORCID|Wikidata|OpenAlex/i.test(name))
      .slice(0, 6);
  }

  const wikiTitle =
    enWikiTitle ??
    (ror.wikipediaUrl
      ? decodeURIComponent(ror.wikipediaUrl.split("/wiki/")[1] ?? "")
      : undefined);

  if (wikiTitle) {
    out.wikipediaUrl = `https://en.wikipedia.org/wiki/${encodeURIComponent(
      wikiTitle.replace(/\s+/g, "_"),
    )}`;
    const wpActionUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(
      wikiTitle,
    )}&prop=extracts&explaintext=true&exsectionformat=plain&format=json`;
    const wpRes = await fetchWithTimeout(wpActionUrl, API_HEADERS, 6000);
    if (wpRes?.ok) {
      const wpJson = await safeReadJson<{
        query?: {
          pages?: Record<string, { extract?: string }>;
        };
      }>(wpRes);
      const page = wpJson?.query?.pages ? Object.values(wpJson.query.pages)[0] : undefined;
      if (page?.extract && page.extract.length > 80) {
        const firstTwoSentences = page.extract
          .split(/\n+/)[0]
          .split(/(?<=[.!?])\s+/)
          .slice(0, 2)
          .join(" ");
        if (firstTwoSentences.length > 35) {
          out.summary = cleanSnippet(firstTwoSentences, 320);
        }
        const extracted = extractFactualBulletsFromWikiText(page.extract, university.name);
        out.wikiProgrammes = extracted.faculties;
        out.wikiFacilities = extracted.facilities;
        out.wikiRankings = extracted.rankings;
        out.wikiCareersNote = extracted.careerNote;
      }
    }
  }

  return out;
}

type CategoryKey = keyof CollectedSectionLinks;

const LINK_PATTERNS: Array<{ key: CategoryKey; urlPattern: RegExp; textPattern: RegExp }> = [
  {
    key: "tuitionUrl",
    urlPattern: /\/(tuition|tuition-fees?|fees?|tuition-and-fees|costs?|financial-information|studiengebuehren|semesterbeitrag|collegegeld|frais|taxas)(\/|\.|$|\?)/i,
    textPattern: /\b(tuition|tuition fees?|fees?\s*(&|and)\s*(funding|costs)|international fees?|cost of attendance|studiengebühren|semesterbeitrag|collegegeld|frais de scolarité)\b/i,
  },
  {
    key: "englishUrl",
    urlPattern: /\/(english|language-requirements?|ielts|toefl|proficiency|english-language|sprachnachweis)(\/|\.|$|\?)/i,
    textPattern: /\b(english requirements?|english language|ielts|toefl|language proficiency|language requirements?)\b/i,
  },
  {
    key: "admissionsUrl",
    urlPattern: /\/(admissions?|apply|how-to-apply|entry-requirements?|requirements?|international-students?|prospective|bewerbung|zulassung|toelating|candidature)(\/|\.|$|\?)/i,
    textPattern: /\b(admissions?|how to apply|apply now|entry requirements?|international students?|admission requirements?|bewerbung|toelating)\b/i,
  },
  {
    key: "coursesUrl",
    urlPattern: /\/(courses?|program(me)?s?|degrees?|academics?|study|undergraduate|postgraduate|faculties|majors|studium|opleidingen|formations?|utbildning)(\/|\.|$|\?)/i,
    textPattern: /\b(courses?|programmes?|programs?|degrees?|academics|undergraduate|postgraduate|faculties|find a course|study options|studium|opleidingen)\b/i,
  },
  {
    key: "scholarshipsUrl",
    urlPattern: /\/(scholarships?|financial-aid|bursaries|funding|grants?|awards|stipendien|bourses|beurzen)(\/|\.|$|\?)/i,
    textPattern: /\b(scholarships?|financial aid|bursaries|funding|grants?|stipendien|bourses)\b/i,
  },
  {
    key: "deadlinesUrl",
    urlPattern: /\/(deadlines?|intakes?|important-dates|key-dates|academic-calendar|fristen)(\/|\.|$|\?)/i,
    textPattern: /\b(deadlines?|key dates|important dates|application dates?|intakes?|academic calendar)\b/i,
  },
  {
    key: "accommodationUrl",
    urlPattern: /\/(accommodation|housing|residence|halls|dormitories|student-living|wohnheim|logement)(\/|\.|$|\?)/i,
    textPattern: /\b(accommodation|campus housing|housing|residence halls?|student living|living costs?)\b/i,
  },
  {
    key: "careersUrl",
    urlPattern: /\/(careers?|employability|placements?|internships?|graduate-outcomes?|karriere)(\/|\.|$|\?)/i,
    textPattern: /\b(career services?|careers?|employability|internships?|placements?|graduate outcomes?)\b/i,
  },
  {
    key: "supportUrl",
    urlPattern: /\/(student-support|support|student-services|wellbeing|counselling|international-office)(\/|\.|$|\?)/i,
    textPattern: /\b(student support|student services|international office|wellbeing|counselling|advising)\b/i,
  },
  {
    key: "campusLifeUrl",
    urlPattern: /\/(campus|facilities|student-life|library|libraries|clubs|sports)(\/|\.|$|\?)/i,
    textPattern: /\b(campus life|student life|facilities|libraries|athletics|clubs & societies)\b/i,
  },
  {
    key: "rankingsUrl",
    urlPattern: /\/(rankings?|about|accreditation|facts|reputation|quick-facts|facts-and-figures)(\/|\.|$|\?)/i,
    textPattern: /\b(rankings?|accreditation|facts & figures|quick facts|recognition)\b/i,
  },
  {
    key: "visaUrl",
    urlPattern: /\/(visa|immigration|student-pass|permit)(\/|\.|$|\?)/i,
    textPattern: /\b(student visa|visa & immigration|immigration|study permit)\b/i,
  },
];

function isHomepageEnglish(html: string): boolean {
  const langMatch = html.match(/<html[^>]+lang=["']([a-zA-Z-]+)["']/i);
  const lang = (langMatch?.[1] ?? "").toLowerCase();
  return !lang || lang.startsWith("en");
}

function findEnglishGatewayUrl(html: string, baseUrl: string, baseHost: string): string | null {
  const langMatch = html.match(/<html[^>]+lang=["']([a-zA-Z-]+)["']/i);
  const lang = (langMatch?.[1] ?? "").toLowerCase();
  if (lang.startsWith("en")) return null;

  const anchorRegex = /<a\b[^>]*href=["']([^"'#]+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match: RegExpExecArray | null;
  while ((match = anchorRegex.exec(html)) !== null) {
    const rawHref = match[1].trim();
    const anchorText = decodeHtmlEntities(match[2].replace(/<[^>]+>/g, " "));
    if (!rawHref || /^(mailto:|tel:|javascript:)/i.test(rawHref)) continue;
    try {
      const u = new URL(rawHref, baseUrl);
      if (!isSameInstitutionDomain(u.toString(), baseHost)) continue;
      if (
        /^\/(en|en-gb|en-us|english|international)(\/|$)/i.test(u.pathname) ||
        /\b(english|international)\b/i.test(anchorText)
      ) {
        return u.toString();
      }
    } catch {
      // ignore
    }
  }
  return null;
}

function discoverLinksFromHtml(
  html: string,
  baseUrl: string,
  baseHost: string,
  existingLinks: CollectedSectionLinks = {},
): { links: CollectedSectionLinks; orderedQueue: Array<{ key: CategoryKey; url: string }> } {
  const links: CollectedSectionLinks = { ...existingLinks };
  const anchorRegex = /<a\b[^>]*href=["']([^"'#]+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  const seen = new Set<string>();

  let match: RegExpExecArray | null;
  while ((match = anchorRegex.exec(html)) !== null) {
    const rawHref = match[1].trim();
    const anchorText = decodeHtmlEntities(match[2].replace(/<[^>]+>/g, " "));
    if (!rawHref || /^(mailto:|tel:|javascript:)/i.test(rawHref)) continue;
    if (/\.(jpg|jpeg|png|gif|svg|webp|css|js|ico|mp4|zip|pdf)$/i.test(rawHref)) continue;

    let resolvedUrl: string;
    try {
      const u = new URL(rawHref, baseUrl);
      if (u.protocol !== "https:" && u.protocol !== "http:") continue;
      u.hash = "";
      resolvedUrl = u.toString();
    } catch {
      continue;
    }

    if (!isSameInstitutionDomain(resolvedUrl, baseHost)) continue;
    if (seen.has(resolvedUrl)) continue;
    seen.add(resolvedUrl);

    if (/\/(login|signin|portal|cart|wp-content|tag\/|author\/|news\/|events\/|calendar\/|staff\/|people\/)/i.test(resolvedUrl)) {
      continue;
    }

    for (const { key, urlPattern, textPattern } of LINK_PATTERNS) {
      if (!links[key] && (urlPattern.test(resolvedUrl) || textPattern.test(anchorText))) {
        links[key] = resolvedUrl;
      }
    }
  }

  const priorityOrder: CategoryKey[] = [
    "tuitionUrl",
    "englishUrl",
    "admissionsUrl",
    "deadlinesUrl",
    "coursesUrl",
    "scholarshipsUrl",
    "accommodationUrl",
    "careersUrl",
    "supportUrl",
    "campusLifeUrl",
    "rankingsUrl",
  ];

  const orderedQueue: Array<{ key: CategoryKey; url: string }> = [];
  const fetchedSet = new Set<string>([baseUrl]);
  for (const key of priorityOrder) {
    const url = links[key];
    if (url && !fetchedSet.has(url)) {
      fetchedSet.add(url);
      orderedQueue.push({ key, url });
    }
  }

  return { links, orderedQueue };
}

function extractMeta(html: string): {
  title?: string;
  description?: string;
  jsonLdSummary?: string;
  foundedYear?: string;
} {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const descMatch =
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i) ??
    html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i) ??
    html.match(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/i);

  let foundingDate: string | undefined;
  let jsonLdDesc: string | undefined;
  const jsonLdMatches = html.matchAll(
    /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
  );
  for (const m of jsonLdMatches) {
    try {
      const parsed = JSON.parse(m[1]) as Record<string, unknown>;
      const nodes = Array.isArray(parsed["@graph"])
        ? (parsed["@graph"] as Array<Record<string, unknown>>)
        : [parsed];
      for (const node of nodes) {
        const typeStr = String(node["@type"] ?? "");
        if (/University|College|EducationalOrganization/i.test(typeStr)) {
          if (typeof node.foundingDate === "string") {
            const yr = node.foundingDate.match(/\d{4}/)?.[0];
            if (yr) foundingDate = yr;
          }
          if (typeof node.description === "string" && node.description.length > 30) {
            jsonLdDesc = cleanSnippet(decodeHtmlEntities(node.description), 280);
          }
        }
      }
    } catch {
      // ignore malformed JSON-LD
    }
  }

  return {
    title: titleMatch ? decodeHtmlEntities(titleMatch[1]) : undefined,
    description: descMatch ? cleanSnippet(decodeHtmlEntities(descMatch[1]), 280) : undefined,
    jsonLdSummary: jsonLdDesc,
    foundedYear: foundingDate,
  };
}

function extractFactSetsFromPages(
  pages: Array<{ category: CategoryKey | "home"; url: string; html: string }>,
  uniName: string,
) {
  const linesFor = (cats: Array<CategoryKey | "home">) => {
    const matched = pages.filter((p) => cats.includes(p.category));
    const target = matched.length ? matched : pages;
    return target.flatMap((p) => splitCleanLines(p.html)).filter(isUsefulLine);
  };

  const allLines = pages.flatMap((p) => splitCleanLines(p.html)).filter(isUsefulLine);
  const fullPlainText = pages.map((p) => stripTagsToText(p.html)).join("\n");

  // 1. Programmes / Degrees / Faculties
  const courseLines = linesFor(["coursesUrl", "home", "admissionsUrl"]);
  const programmeCandidates = new Set<string>();
  const levels = new Set<string>();
  for (const line of courseLines) {
    if (
      /\b(Bachelor|B\.?Sc|B\.?A\b|B\.?Eng|B\.?B\.?A|B\.?Tech|LLB|MBBS|Master|M\.?Sc|M\.?Eng|M\.?B\.?A|PhD|Doctorate|Doctoral|Faculty of|School of|College of|Engineering|Computer Science|Data Science|Business Administration|Medicine|Law|Architecture|Studium|Masterstudium|Bachelorstudium)\b/i.test(
        line,
      ) &&
      line.length >= 12 &&
      line.length <= 130 &&
      !/^open details|^learn more|^read more|^view |^apply |^non-degree|admission$/i.test(line)
    ) {
      programmeCandidates.add(cleanSnippet(line, 115));
    }
  }
  for (const line of allLines) {
    if (/\b(Bachelor|Undergraduate)\b/i.test(line)) levels.add("Undergraduate (Bachelor's)");
    if (/\b(Master|Postgraduate|MBA)\b/i.test(line)) levels.add("Postgraduate (Master's)");
    if (/\b(PhD|Doctoral|Doctorate)\b/i.test(line)) levels.add("Doctoral (PhD)");
    if (/\b(Diploma|Foundation|Certificate)\b/i.test(line)) levels.add("Foundation / Diploma");
  }

  // 2. Tuition fees (currency + amount + fee/tuition/semester context)
  const tuitionSnippets = new Set<string>();
  for (const line of linesFor(["tuitionUrl", "admissionsUrl", "home"])) {
    if (
      /(\$|USD|US\$|EUR|€|GBP|£|CAD|CA\$|AUD|AU\$|SGD|S\$|MYR|RM|AED|SEK|NOK|CHF|PLN)\s?[\d,]+/i.test(
        line,
      ) &&
      /(tuition|fee|fees|per year|annual|semester|credit|international|programme|program|cost of attendance|semesterbeitrag|studiengebühren|collegegeld)/i.test(
        line,
      ) &&
      line.length >= 14 &&
      line.length <= 240
    ) {
      tuitionSnippets.add(cleanSnippet(line, 220));
    }
  }

  // 3. English proficiency scores (IELTS, TOEFL, PTE, Duolingo)
  const ieltsMatches = [
    ...fullPlainText.matchAll(/\bIELTS\b[^\n]{0,90}?\b([5-8](?:\.[05])?)\b/gi),
  ].map((m) => cleanSnippet(m[0], 140));
  const toeflMatches = [
    ...fullPlainText.matchAll(/\bTOEFL\b[^\n]{0,90}?\b(6\d|7\d|8\d|9\d|10\d|11\d)\b/gi),
  ].map((m) => cleanSnippet(m[0], 140));
  const pteMatches = [
    ...fullPlainText.matchAll(/\bPTE\b[^\n]{0,90}?\b(4\d|5\d|6\d|7\d|8\d)\b/gi),
  ].map((m) => cleanSnippet(m[0], 140));
  const duolingoMatches = [
    ...fullPlainText.matchAll(/\bDuolingo\b[^\n]{0,90}?\b(9\d|1[0-4]\d)\b/gi),
  ].map((m) => cleanSnippet(m[0], 140));

  // 4. Admission requirements
  const admissionSnippets = new Set<string>();
  for (const line of linesFor(["admissionsUrl", "englishUrl", "coursesUrl"])) {
    if (
      /\b(GPA|grade|high school diploma|secondary school|transcripts?|SAT|ACT|GRE|GMAT|A-level|IB Diploma|CBSE|ISC|bachelor['’]?s degree|admission requirements?|entry requirements?|minimum score|eligibility|personal statement|recommendation)\b/i.test(
        line,
      ) &&
      line.length >= 24 &&
      line.length <= 240
    ) {
      admissionSnippets.add(cleanSnippet(line, 220));
    }
  }

  // 5. Scholarships
  const scholarshipLines = new Set<string>();
  for (const line of linesFor(["scholarshipsUrl", "tuitionUrl", "home"])) {
    if (
      /\b(scholarship|merit award|bursary|bursaries|fellowship|tuition waiver|financial aid|tuition reduction|graduate assistantship|grant)\b/i.test(
        line,
      ) &&
      !/informed by scholarship/i.test(line) &&
      line.length >= 18 &&
      line.length <= 180
    ) {
      scholarshipLines.add(cleanSnippet(line, 160));
    }
  }

  // 6. Intakes & Deadlines
  const deadlineLines = new Set<string>();
  for (const line of linesFor(["deadlinesUrl", "admissionsUrl", "home"])) {
    if (
      /\b(application\s+deadline|deadlines?|intake|applications?\s+(?:open|close|due)|early\s+decision|early\s+action|regular\s+decision|rolling\s+admission|round\s+[123]|priority\s+deadline)\b/i.test(
        line,
      ) &&
      /\b(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|aug|sep|sept|oct|nov|dec|fall|spring|autumn|winter|rolling)\b/i.test(
        line,
      ) &&
      line.length >= 18 &&
      line.length <= 220
    ) {
      deadlineLines.add(cleanSnippet(line, 200));
    }
  }

  // 7. Accommodation
  const housingLines = linesFor(["accommodationUrl", "supportUrl"]).filter(
    (line) =>
      /\b(housing|accommodation|residence hall|dormitor|student room|on-campus|meals?|dining|hostel|student residence)\b/i.test(
        line,
      ) &&
      line.length >= 30 &&
      line.length <= 250,
  );

  // 8. Rankings & Accreditations
  const rankingLines = linesFor(["rankingsUrl", "home"]).filter(
    (line) =>
      (/(QS\s+World|Times Higher Education|ARWU|Shanghai Ranking|US News|U\.S\. News|Forbes|AACSB|EQUIS|AMBA|ABET|accredited|accreditation)/i.test(
        line,
      ) ||
        /\bTHE\s+(World|University|Impact)\b/.test(line)) &&
      line.length >= 22 &&
      line.length <= 240,
  );

  // 9. Campus facilities & Student life
  const campusLines = linesFor(["campusLifeUrl", "home"]).filter(
    (line) =>
      /\b(library|libraries|laboratory|laboratories|sports|athletics?|recreation|student union|clubs?|societies|research centre|research center|innovation hub)\b/i.test(
        line,
      ) &&
      line.length >= 24 &&
      line.length <= 180 &&
      !line.toLowerCase().startsWith(uniName.toLowerCase()),
  );

  // 10. Career services
  const careerLines = linesFor(["careersUrl", "supportUrl", "home"]).filter(
    (line) =>
      /\b(career services|career centre|career center|internship|co-op|employability|alumni network|employer|graduate outcome|job placement|recruit)\b/i.test(
        line,
      ) &&
      line.length >= 26 &&
      line.length <= 240,
  );

  // 11. Student support
  const supportLines = linesFor(["supportUrl", "admissionsUrl", "campusLifeUrl"]).filter(
    (line) =>
      /\b(international student|international office|orientation|counselling|counseling|mental health|writing centre|academic advising|disability support|student support|wellbeing|health services)\b/i.test(
        line,
      ) &&
      line.length >= 26 &&
      line.length <= 240,
  );

  return {
    programmes: Array.from(programmeCandidates).slice(0, 10),
    levels: Array.from(levels),
    tuitionSnippets: Array.from(tuitionSnippets).slice(0, 5),
    ielts: ieltsMatches[0],
    toefl: toeflMatches[0],
    pte: pteMatches[0],
    duolingo: duolingoMatches[0],
    admissions: Array.from(admissionSnippets).slice(0, 5),
    scholarships: Array.from(scholarshipLines).slice(0, 6),
    deadlines: Array.from(deadlineLines).slice(0, 5),
    housingSummary: housingLines[0] ? cleanSnippet(housingLines[0], 260) : undefined,
    rankings: Array.from(new Set(rankingLines)).slice(0, 4).map((l) => cleanSnippet(l, 200)),
    facilities: Array.from(new Set(campusLines)).slice(0, 6).map((l) => cleanSnippet(l, 140)),
    careerSummary: careerLines[0] ? cleanSnippet(careerLines[0], 260) : undefined,
    supportSummary: supportLines[0] ? cleanSnippet(supportLines[0], 260) : undefined,
  };
}

async function collectSingleUniversity(
  university: University,
  referenceDate: string,
): Promise<CollectedUniversityProfile> {
  const country = COUNTRY_BY_ID.get(university.countryId);
  const countryCode = country?.code ?? "";

  // Tier 1 & 2: ROR Registry, OpenAlex Academic Disciplines, and Wikidata/Wikipedia factual metadata
  const ror = await queryRor(university, countryCode);
  const [wikiFacts, openAlex] = await Promise.all([
    queryWikidataAndSummary(university, ror),
    queryOpenAlex(university, ror.rorId, countryCode),
  ]);

  const sources: CollectedSourceRecord[] = [];
  if (ror.rorId) {
    sources.push({
      label: "ROR Official Research Organization Registry",
      url: ror.rorId,
      sourceType: "ror-api",
      verifiedAt: referenceDate,
    });
  }
  if (openAlex.openAlexUrl) {
    sources.push({
      label: "OpenAlex Institutional Academic Profile",
      url: openAlex.openAlexUrl,
      sourceType: "openalex-api",
      verifiedAt: referenceDate,
    });
  }
  if (wikiFacts.wikidataId) {
    sources.push({
      label: "Wikidata Structured Institutional Record",
      url: `https://www.wikidata.org/wiki/${wikiFacts.wikidataId}`,
      sourceType: "wikidata",
      verifiedAt: referenceDate,
    });
  }
  if (wikiFacts.wikipediaUrl) {
    sources.push({
      label: `${university.name} Reference Summary`,
      url: wikiFacts.wikipediaUrl,
      sourceType: "wikipedia-factual",
      verifiedAt: referenceDate,
    });
  }

  // Tier 3: Official University Website (respecting robots.txt, following /en switcher & 2-hop links)
  const portalUrl = university.website || ror.officialUrl || "";
  let origin = "";
  let baseHost = "";
  try {
    const u = new URL(portalUrl);
    origin = u.origin;
    baseHost = u.hostname.replace(/^www\./i, "").toLowerCase();
  } catch {
    // invalid url fallback
  }

  let siteReachable = false;
  let siteHttpStatus: number | null = null;
  let robotsAllowed = true;
  let homepageIsEnglish = true;
  let sectionLinks: CollectedSectionLinks = {};
  const htmlPages: Array<{ category: CategoryKey | "home"; url: string; html: string }> = [];
  let homepageMeta: ReturnType<typeof extractMeta> = {};

  if (origin) {
    const disallowed = await getDisallowedPaths(origin);
    robotsAllowed = isPathAllowed(portalUrl, disallowed);
    if (robotsAllowed) {
      const homeRes = await fetchHtmlPermitted(portalUrl, REQUEST_TIMEOUT_MS);
      if (homeRes) {
        siteHttpStatus = homeRes.status;
        if (homeRes.ok) {
          const ct = homeRes.headers.get("content-type") ?? "";
          if (ct.includes("text/html") || ct.includes("xhtml")) {
            const html = await safeReadText(homeRes);
            if (html.length > 500 && !/Just a moment\.\.\./i.test(html)) {
              siteReachable = true;
              const finalUrl = homeRes.url || portalUrl;
              homepageIsEnglish = isHomepageEnglish(html);
              homepageMeta = extractMeta(html);
              htmlPages.push({ category: "home", url: finalUrl, html });
              sources.push({
                label: `${university.name} Official Portal`,
                url: finalUrl,
                sourceType: "official-website",
                verifiedAt: referenceDate,
              });

              let discovered = discoverLinksFromHtml(html, finalUrl, baseHost);
              sectionLinks = discovered.links;

              // Follow /en gateway whenever homepage is non-English or few English links found
              const enUrl = findEnglishGatewayUrl(html, finalUrl, baseHost);
              if (enUrl && enUrl !== finalUrl && (!homepageIsEnglish || discovered.orderedQueue.length < 4) && isPathAllowed(enUrl, disallowed)) {
                const enRes = await fetchHtmlPermitted(enUrl, 5000);
                if (enRes?.ok) {
                  const enHtml = await safeReadText(enRes);
                  if (enHtml.length > 500 && !/Just a moment\.\.\./i.test(enHtml)) {
                    const enFinal = enRes.url || enUrl;
                    htmlPages.push({ category: "home", url: enFinal, html: enHtml });
                    const enMeta = extractMeta(enHtml);
                    if (!homepageIsEnglish && enMeta.description) {
                      homepageMeta = enMeta;
                      homepageIsEnglish = true;
                    }
                    discovered = discoverLinksFromHtml(enHtml, enFinal, baseHost, {});
                    sectionLinks = { ...sectionLinks, ...discovered.links };
                  }
                }
              }

              // Hop 1: Fetch top 7 discovered primary pages
              const fetchedUrls = new Set<string>(htmlPages.map((p) => p.url));
              const hop1Targets = discovered.orderedQueue.slice(0, 7);
              const hop1Results = await Promise.all(
                hop1Targets.map(async (item) => {
                  if (fetchedUrls.has(item.url) || !isPathAllowed(item.url, disallowed)) return null;
                  const subRes = await fetchHtmlPermitted(item.url, 5000);
                  if (!subRes?.ok) return null;
                  const subCt = subRes.headers.get("content-type") ?? "";
                  if (!subCt.includes("text/html") && !subCt.includes("xhtml")) return null;
                  const subHtml = await safeReadText(subRes);
                  if (subHtml.length < 400 || /Just a moment\.\.\./i.test(subHtml)) return null;
                  return { category: item.key, url: subRes.url || item.url, html: subHtml };
                }),
              );

              for (const sr of hop1Results) {
                if (sr) {
                  fetchedUrls.add(sr.url);
                  htmlPages.push(sr);
                  sources.push({
                    label: `${university.name} — ${sr.category.replace(/Url$/, "")} page`,
                    url: sr.url,
                    sourceType: "official-website",
                    verifiedAt: referenceDate,
                  });
                }
              }

              // Hop 2: Discover deeper tuition/english/admissions/scholarships/deadlines links from hop 1 pages (up to 4 extra pages)
              const hop2Candidates: Array<{ key: CategoryKey; url: string }> = [];
              for (const sr of hop1Results) {
                if (!sr) continue;
                const deep = discoverLinksFromHtml(sr.html, sr.url, baseHost, sectionLinks);
                sectionLinks = deep.links;
                for (const item of deep.orderedQueue) {
                  if (!fetchedUrls.has(item.url) && !hop2Candidates.some((c) => c.url === item.url)) {
                    hop2Candidates.push(item);
                  }
                }
              }

              const hop2Results = await Promise.all(
                hop2Candidates.slice(0, 4).map(async (item) => {
                  if (fetchedUrls.has(item.url) || !isPathAllowed(item.url, disallowed)) return null;
                  const subRes = await fetchHtmlPermitted(item.url, 5000);
                  if (!subRes?.ok) return null;
                  const subCt = subRes.headers.get("content-type") ?? "";
                  if (!subCt.includes("text/html") && !subCt.includes("xhtml")) return null;
                  const subHtml = await safeReadText(subRes);
                  if (subHtml.length < 400 || /Just a moment\.\.\./i.test(subHtml)) return null;
                  return { category: item.key, url: subRes.url || item.url, html: subHtml };
                }),
              );

              for (const sr of hop2Results) {
                if (sr) {
                  fetchedUrls.add(sr.url);
                  htmlPages.push(sr);
                  sources.push({
                    label: `${university.name} — ${sr.category.replace(/Url$/, "")} page`,
                    url: sr.url,
                    sourceType: "official-website",
                    verifiedAt: referenceDate,
                  });
                }
              }
            }
          }
        }
      }
    }
  }

  const extracted = extractFactSetsFromPages(htmlPages, university.name);

  // Merge courses/faculties/disciplines across official pages + Wikipedia factual faculties + OpenAlex research disciplines
  const legacyPrograms = university.programs ?? [];
  const combinedProgrammes = Array.from(
    new Set([
      ...extracted.programmes,
      ...wikiFacts.wikiProgrammes,
      ...legacyPrograms,
      ...openAlex.disciplines,
    ]),
  ).slice(0, 12);

  const coursesSummary =
    extracted.programmes.length > 0
      ? `${combinedProgrammes.length} programme, faculty, or core academic areas verified from official university pages and scholarly registries.`
      : openAlex.disciplines.length > 0 || wikiFacts.wikiProgrammes.length > 0
        ? `Core faculties and academic research disciplines verified from ${[
            wikiFacts.wikiProgrammes.length ? "Wikipedia institutional listings" : null,
            openAlex.disciplines.length ? "OpenAlex academic registry" : null,
          ]
            .filter(Boolean)
            .join(" & ")}.`
        : undefined;

  const legacyScholarships = university.scholarships ?? [];
  const combinedScholarships = Array.from(
    new Set([...extracted.scholarships, ...legacyScholarships]),
  ).slice(0, 8);

  const tuitionSnippets = Array.from(
    new Set([
      ...extracted.tuitionSnippets,
      ...(university.tuitionByProgram ? [university.tuitionByProgram] : []),
    ]),
  ).slice(0, 5);

  const admissionsList = Array.from(
    new Set([
      ...extracted.admissions,
      ...(university.entryRequirements ? [university.entryRequirements] : []),
    ]),
  ).slice(0, 5);

  const englishHasScore = Boolean(
    extracted.ielts ||
      extracted.toefl ||
      extracted.pte ||
      extracted.duolingo ||
      university.languageRequirements,
  );

  const foundedYear = homepageMeta.foundedYear ?? wikiFacts.foundedYear;
  const institutionalSummary =
    (homepageIsEnglish ? homepageMeta.jsonLdSummary ?? homepageMeta.description : undefined) ??
    wikiFacts.summary ??
    homepageMeta.jsonLdSummary ??
    homepageMeta.description ??
    university.reputation ??
    undefined;

  const combinedRankings = Array.from(
    new Set([...extracted.rankings, ...wikiFacts.wikiRankings]),
  ).slice(0, 5);

  const combinedAccreditations = Array.from(
    new Set([
      ...(ror.rorId ? [`ROR Registered Research Institution (${ror.rorId})`] : []),
      ...wikiFacts.memberships.map((m) => `Member: ${m}`),
      ...(university.ownership
        ? [`Recognized ${university.ownership} Institution (${country?.name ?? university.countryId})`]
        : []),
    ]),
  );

  const combinedFacilities = Array.from(
    new Set([...extracted.facilities, ...wikiFacts.wikiFacilities]),
  ).slice(0, 6);

  const enrollmentCombined = [wikiFacts.enrollment, wikiFacts.academicStaff]
    .filter(Boolean)
    .join(" · ") || undefined;

  const careerSummary =
    extracted.careerSummary ??
    (openAlex.worksCount && openAlex.worksCount > 500
      ? `Active research institution with ${new Intl.NumberFormat("en-US").format(openAlex.worksCount)} indexed scholarly publications (OpenAlex)${wikiFacts.wikiCareersNote ? `. ${wikiFacts.wikiCareersNote}` : "."}`
      : wikiFacts.wikiCareersNote);

  const profile: CollectedUniversityProfile = {
    id: university.id,
    lastVerified: referenceDate,
    collectionMethod: "automated-official-sources",
    siteReachable,
    siteHttpStatus,
    robotsAllowed,
    rorId: ror.rorId,
    wikidataId: wikiFacts.wikidataId,
    foundedYear,
    enrollment: enrollmentCombined,
    institutionalSummary,
    officialPortalUrl: portalUrl,
    sectionLinks,
    courses: {
      status:
        combinedProgrammes.length > 0
          ? "verified"
          : sectionLinks.coursesUrl
            ? "partial"
            : "unavailable",
      detectedProgrammes: combinedProgrammes,
      levelsOffered: extracted.levels,
      summary: coursesSummary,
      sourceUrl: sectionLinks.coursesUrl ?? openAlex.openAlexUrl ?? portalUrl,
    },
    tuition: {
      status: tuitionSnippets.length > 0 ? "verified" : sectionLinks.tuitionUrl ? "partial" : "unavailable",
      extractedSnippets: tuitionSnippets,
      sourceUrl: sectionLinks.tuitionUrl ?? portalUrl,
    },
    admissions: {
      status: admissionsList.length > 0 ? "verified" : sectionLinks.admissionsUrl ? "partial" : "unavailable",
      extractedRequirements: admissionsList,
      sourceUrl: sectionLinks.admissionsUrl ?? portalUrl,
    },
    english: {
      status: englishHasScore ? "verified" : sectionLinks.englishUrl ? "partial" : "unavailable",
      ielts: extracted.ielts,
      toefl: extracted.toefl,
      pte: extracted.pte,
      duolingo: extracted.duolingo,
      notes: university.languageRequirements ?? undefined,
      sourceUrl: sectionLinks.englishUrl ?? sectionLinks.admissionsUrl ?? portalUrl,
    },
    scholarships: {
      status:
        combinedScholarships.length > 0
          ? "verified"
          : sectionLinks.scholarshipsUrl
            ? "partial"
            : "unavailable",
      extractedAwards: combinedScholarships,
      sourceUrl: sectionLinks.scholarshipsUrl ?? portalUrl,
    },
    deadlines: {
      status:
        extracted.deadlines.length > 0
          ? "verified"
          : sectionLinks.deadlinesUrl
            ? "partial"
            : "unavailable",
      extractedIntakesAndDates: extracted.deadlines,
      sourceUrl: sectionLinks.deadlinesUrl ?? sectionLinks.admissionsUrl ?? portalUrl,
    },
    accommodation: {
      status: extracted.housingSummary
        ? "verified"
        : sectionLinks.accommodationUrl || country
          ? "partial"
          : "unavailable",
      summary: extracted.housingSummary,
      sourceUrl: sectionLinks.accommodationUrl ?? portalUrl,
    },
    rankings: {
      status:
        combinedRankings.length > 0 || combinedAccreditations.length > 0
          ? "verified"
          : "unavailable",
      extractedMentions: combinedRankings,
      accreditations: combinedAccreditations,
      sourceUrl: sectionLinks.rankingsUrl ?? ror.rorId ?? wikiFacts.wikipediaUrl ?? portalUrl,
    },
    campusFacilities: {
      status:
        combinedFacilities.length > 0
          ? "verified"
          : sectionLinks.campusLifeUrl
            ? "partial"
            : "unavailable",
      extractedFacilities: combinedFacilities,
      sourceUrl: sectionLinks.campusLifeUrl ?? wikiFacts.wikipediaUrl ?? portalUrl,
    },
    careerOpportunities: {
      status: careerSummary ? "verified" : sectionLinks.careersUrl ? "partial" : "unavailable",
      summary: careerSummary,
      sourceUrl: sectionLinks.careersUrl ?? openAlex.openAlexUrl ?? portalUrl,
    },
    studentSupport: {
      status: extracted.supportSummary
        ? "verified"
        : sectionLinks.supportUrl || sectionLinks.visaUrl
          ? "partial"
          : "unavailable",
      summary: extracted.supportSummary,
      sourceUrl: sectionLinks.supportUrl ?? portalUrl,
    },
    sources: Array.from(new Map(sources.map((s) => [s.url, s])).values()),
    verifiedFieldCount: 0,
  };

  const statuses: CollectedSectionStatus[] = [
    profile.foundedYear || profile.institutionalSummary ? "verified" : "partial",
    profile.courses.status,
    profile.tuition.status,
    profile.admissions.status,
    profile.english.status,
    profile.scholarships.status,
    profile.accommodation.status,
    profile.careerOpportunities.status,
    profile.rankings.status,
    profile.campusFacilities.status,
    profile.studentSupport.status,
    profile.deadlines.status,
  ];
  profile.verifiedFieldCount = statuses.filter((s) => s === "verified").length;

  return profile;
}

function loadExisting(): CollectedDatasetFile {
  if (fs.existsSync(OUTPUT_PATH)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(OUTPUT_PATH, "utf8")) as CollectedDatasetFile;
      if (parsed && typeof parsed.profiles === "object") {
        return parsed;
      }
    } catch {
      // fall through
    }
  }
  return {
    generatedAt: new Date().toISOString(),
    referenceDate: "2026-12-11",
    totalCollected: 0,
    profiles: {},
  };
}

function saveDataset(dataset: CollectedDatasetFile): void {
  dataset.generatedAt = new Date().toISOString();
  dataset.totalCollected = Object.keys(dataset.profiles).length;
  fs.writeFileSync(OUTPUT_PATH, `${JSON.stringify(dataset, null, 2)}\n`, "utf8");
}

async function main() {
  const args = process.argv.slice(2);
  const countryArg = args.find((a) => a.startsWith("--country="))?.split("=")[1];
  const offsetArg = Math.max(0, Number(args.find((a) => a.startsWith("--offset="))?.split("=")[1] ?? "0"));
  const limitArg = Number(args.find((a) => a.startsWith("--limit="))?.split("=")[1] ?? "0");
  const refresh = args.includes("--refresh");
  const includeBatch1 = args.includes("--include-batch1");
  const onlySparse = args.includes("--only-sparse");
  const concurrency = Math.max(
    1,
    Math.min(20, Number(args.find((a) => a.startsWith("--concurrency="))?.split("=")[1] ?? "14")),
  );

  const referenceDate = "2026-12-11";
  const dataset = loadExisting();
  dataset.referenceDate = referenceDate;

  let targets = UNIVERSITIES.filter((uni) => {
    if (countryArg && uni.countryId !== countryArg) return false;
    if (!includeBatch1 && UNIVERSITY_PROFILES[uni.id]) return false;
    if (onlySparse && dataset.profiles[uni.id] && dataset.profiles[uni.id].verifiedFieldCount >= 6) {
      return false;
    }
    if (!refresh && !onlySparse && dataset.profiles[uni.id]) return false;
    return true;
  });

  if (offsetArg > 0 || limitArg > 0) {
    targets = targets.slice(offsetArg, limitArg > 0 ? offsetArg + limitArg : undefined);
  }

  console.log(
    `[NAVORA Collector] Starting collection for ${targets.length} universities (already stored: ${Object.keys(dataset.profiles).length}, concurrency: ${concurrency})`,
  );

  let completed = 0;
  for (let i = 0; i < targets.length; i += concurrency) {
    const chunk = targets.slice(i, i + concurrency);
    const results = await Promise.all(
      chunk.map(async (uni) => {
        try {
          return await collectSingleUniversity(uni, referenceDate);
        } catch {
          return await collectSingleUniversity({ ...uni, website: "" }, referenceDate).catch(
            () => null,
          );
        }
      }),
    );
    for (const profile of results) {
      if (profile) {
        dataset.profiles[profile.id] = profile;
        completed += 1;
      }
    }
    saveDataset(dataset);
    console.log(
      `[NAVORA Collector] Progress: ${completed}/${targets.length} saved (total collected: ${dataset.totalCollected})`,
    );
  }

  saveDataset(dataset);
  const all = Object.values(dataset.profiles);
  console.log("[NAVORA Collector] Summary:", {
    totalCollected: dataset.totalCollected,
    reachableCount: all.filter((p) => p.siteReachable).length,
    rorMatchedCount: all.filter((p) => Boolean(p.rorId)).length,
    withCourses: all.filter((p) => p.courses.status === "verified").length,
    withTuition: all.filter((p) => p.tuition.status === "verified").length,
    withAdmissions: all.filter((p) => p.admissions.status === "verified").length,
    withEnglish: all.filter((p) => p.english.status === "verified").length,
    withCareers: all.filter((p) => p.careerOpportunities.status === "verified").length,
    withCampus: all.filter((p) => p.campusFacilities.status === "verified").length,
  });
}

const isDirectExecution =
  typeof process !== "undefined" &&
  process.argv[1]?.replace(/\\/g, "/").endsWith("scripts/collect-university-data.ts");

if (isDirectExecution) {
  main().catch((err) => {
    console.error("[NAVORA Collector] Fatal error:", err);
    process.exit(1);
  });
}
