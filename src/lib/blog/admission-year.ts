/**
 * Admission-cycle wording for posts written in MyJKKN (2026-12-23), same idea as the Dental, Pharmacy and Nursing sites.
 *
 * The posts live in MyJKKN, so the wording is corrected when a post is read. Only exact phrases that name the
 * admission cycle move to 2027. The age rule is measured on 31 December of the admission year, so its date loses the
 * year. "Published / Last updated" dates and the "as of mid-2026" pay table stay as they are.
 * Posts published from this day on are left alone: their writers already know the cycle.
 */
type Pair = readonly [from: string, to: string];

const WRITTEN_BEFORE = '2026-12-23';

export const ADMISSION_YEAR_PHRASES: readonly Pair[] = [
  ['admissions for 2026-27', 'admissions for 2027-28'],
  ['applications open for 2026?', 'applications open for 2027?'],
  ['publish 2026 admission dates', 'publish 2027 admission dates'],
  // age rule
  ['31 December 2026', '31 December of the admission year'],
  ['at any point during 2026', 'at any point during that year'],
  ['turn 26 during 2026', 'turn 26 during that year'],
  // career guides
  ['Career, Salary & Future (2026)', 'Career, Salary & Future (2027)'],
  ['Career, Salary & Scope (2026)', 'Career, Salary & Scope (2027)'],
  ['Why 2026 Is the Best Time', 'Why 2027 Is the Best Time'],
  ['Career in India 2026', 'Career in India 2027'],
  ['Career Guide India 2026', 'Career Guide India 2027'],
  ['Career Roadmap India 2026', 'Career Roadmap India 2027'],
  ['Future in India (2026 Complete', 'Future in India (2027 Complete'],
  ['Cardiac Care Matters in 2026', 'Cardiac Care Matters in 2027'],
  ['Radiology Is Booming in 2026', 'Radiology Is Booming in 2027'],
  ['figure quoted in 2026 is', 'figure quoted in 2027 is'],
];

interface YearPost {
  title: string;
  excerpt: string | null;
  published_at: string | null;
  content: string;
  seo: { title: string; description: string | null };
}

/** The same post with its admission wording moved to 2027. */
export function withAdmissionYear<T extends YearPost>(post: T): T {
  if (post.published_at && post.published_at >= WRITTEN_BEFORE) return post;
  const fix = <S extends string | null>(text: S): S =>
    (text === null ? text : ADMISSION_YEAR_PHRASES.reduce<string>((out, [from, to]) => out.split(from).join(to), text)) as S;
  return {
    ...post,
    title: fix(post.title),
    excerpt: fix(post.excerpt),
    content: fix(post.content),
    seo: { ...post.seo, title: fix(post.seo.title), description: fix(post.seo.description) },
  };
}
