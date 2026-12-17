import type { Job } from "../types";
import { normalise } from "../lib/text";
import { getJobsForDegree } from "./questionBank";

const COURSE_STOPWORDS = new Set([
  "the",
  "and",
  "for",
  "with",
  "degree",
  "programme",
  "programs",
  "bachelor",
  "integrated",
  "general",
  "honours",
  "hons",
  "year",
  "five",
  "four",
  "three",
]);

function courseTokens(courseName: string): string[] {
  return Array.from(
    new Set(
      normalise(courseName)
        .split(/[\s/]+/)
        .map((token) => token.replace(/[^a-z0-9]/g, ""))
        .filter((token) => token.length >= 3 && !COURSE_STOPWORDS.has(token)),
    ),
  );
}

export interface Class12CourseLike {
  degreeId: string;
  courseName: string;
}

export function getMappedJobsForCourse(course: Class12CourseLike): Job[] {
  const jobs = getJobsForDegree(course.degreeId);
  const tokens = courseTokens(course.courseName);
  if (!tokens.length) return jobs;

  return jobs
    .map((job, index) => {
      const role = normalise(job.role);
      const spec = normalise(job.spec_tags.join(" "));
      let score = 0;
      for (const token of tokens) {
        if (role.includes(token)) score += 3;
        else if (spec.includes(token)) score += 2;
      }
      return { job, index, score };
    })
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((entry) => entry.job);
}
