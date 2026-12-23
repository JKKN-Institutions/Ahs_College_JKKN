/**
 * Claims in MyJKKN posts that do not match this site's own official pages (2026-12-23).
 *
 * The posts live in MyJKKN, so the wording is corrected when a post is read. Only exact phrases are changed:
 * - marks: the Tamil Nadu allied prospectus 2026-27 (G.O. (D) No.710) sets a minimum only for Health Information Management
 * - NAAC: the A grade (CGPA 3.01) belongs to J.K.K. Nattraja Dental College & Hospital; there is no A+
 * - placements: /placements says no audited rate, recruiter count or salary figure is published
 * - apply link: www.jkkn.ac.in/apply does not open
 * Order matters: longer phrases come before the shorter ones they contain.
 */
type Pair = readonly [from: string, to: string];

const HIM = 'Health Information Management: 50% (40% for BC, BCM, MBC, DNC, SC, SCA and ST)';
const NO_MINIMUM = `no minimum percentage under the TN allied prospectus 2026-27, except ${HIM}`;
const NO_MINIMUM_CELL = `<strong>No minimum percentage</strong> under the TN allied prospectus 2026-27, except ${HIM}`;
const NAAC_HOLDER =
  'NAAC A grade, held by J.K.K. Nattraja Dental College &amp; Hospital, the institution the university lists these courses under';
const NO_FIGURES =
  'The college publishes <strong>no audited placement rate, recruiter count or salary figure</strong>; the placement cell can share current, verifiable numbers on request.';
const NO_FIGURES_PLAIN =
  'The college publishes no audited placement rate or salary figure; the placement cell can share current, verifiable numbers on request.';
const OUTCOMES = `<strong>Outcomes</strong> — ${NO_FIGURES}`;

// Pieces the posts repeat
const PAY = '<strong>highest Rs 7.5 LPA</strong>, <strong>average Rs 3.2 LPA</strong>, <strong>100+ recruiters</strong>';
const PACKAGES = 'a <strong>highest package of Rs 7.5 LPA</strong>, an <strong>average of Rs 3.2 LPA</strong>, and <strong>100+ recruiters</strong>';
const NAMES = ' including Apollo, MIOT, Fortis, Kauvery, SRL, Thyrocare and Dr. Lal PathLabs';
const RECORDS = '<strong>95% placement</strong>, average <strong>Rs 3.2 LPA</strong>, highest <strong>Rs 7.5 LPA</strong>';
const OWN = "<strong>Outcomes, as the college's own published figures</strong> — ";
const APPLY_FORM = 'https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=ahs.jkkn.ac.in&amp;utm_campaign=blog';

export const OFFICIAL_FACT_PHRASES: readonly Pair[] = [
  // placements
  ['The college publishes a <strong>95% placement rate</strong> across programmes — its own published figure, <strong>not independently audited</strong>.', NO_FIGURES],
  ['The college publishes a <strong>95% placement rate</strong> across its programmes — its own published figure, <strong>not independently audited</strong>.', NO_FIGURES],
  [`${OWN}a <strong>95% placement rate</strong>, ${PAY}${NAMES}. <strong>Not independently audited</strong> — ask which year and how many graduates.`, OUTCOMES],
  [`${OWN}a <strong>95% placement rate</strong>, ${PAY}${NAMES}. <strong>Not independently audited.</strong>`, OUTCOMES],
  [`${OWN}<strong>95% placement</strong>, ${PAY}. <strong>Not independently audited</strong> — ask us the year and the graduate count on the visit.`, OUTCOMES],
  [`${OWN}a <strong>95% placement rate</strong>, <strong>highest package Rs 7.5 LPA</strong>, <strong>average Rs 3.2 LPA</strong>, <strong>100+ recruiters</strong>${NAMES}. These are <strong>not independently audited</strong>; interrogate them as you would anyone else's.`, OUTCOMES],
  [`<strong>Outcomes, as its own published figures</strong> — <strong>95% placement rate</strong>, ${PAY}${NAMES}. <strong>Not independently audited.</strong>`, OUTCOMES],
  [`<strong>Outcomes</strong> — a <strong>95% placement rate</strong>, ${PAY}. These are <strong>the college's own published figures and are not independently audited</strong>. Ask us the year and the graduate count.`, OUTCOMES],
  [`<strong>Outcomes.</strong> The college publishes a <strong>95% placement rate</strong>, ${PACKAGES}${NAMES}. Those are the institution's own published figures and are <strong>not independently audited</strong> — ask which year they refer to and how many graduates they cover.`, `<strong>Outcomes.</strong> ${NO_FIGURES}`],
  [`What the college publishes about its own graduates: a <strong>95% placement rate</strong>, ${PACKAGES}${NAMES}. These are <strong>the institution's own published figures and are not independently audited</strong> — ask which year they refer to and how many graduates they cover.`, NO_FIGURES],
  [`What the college publishes about outcomes: a <strong>95% placement rate</strong>, ${PAY} — its own published figures, <strong>not independently audited</strong>.`, NO_FIGURES],
  ['The college publishes a <strong>95% placement rate</strong>, <strong>highest Rs 7.5 LPA</strong>, <strong>average Rs 3.2 LPA</strong> and <strong>100+ recruiters</strong> — its own published figures, <strong>not independently audited</strong>.', NO_FIGURES],
  [`The college publishes a <strong>95% placement rate</strong>, <strong>highest Rs 7.5 LPA</strong>, <strong>average Rs 3.2 LPA</strong> and <strong>100+ recruiters</strong>${NAMES}. These are <strong>fleet-wide figures across all nine programmes</strong>, the institution's own published numbers, <strong>not independently audited</strong>.`, NO_FIGURES],
  ['<strong>Placement:</strong> <strong>95%</strong>, average <strong>Rs 3.2 LPA</strong>, highest <strong>Rs 7.5 LPA</strong> — see', '<strong>Placement:</strong> no audited rate or salary figure is published; the placement cell can share current numbers — see'],
  [`<strong>What JKKN publishes as its own figure:</strong> the college records ${RECORDS} — see`, `<strong>What JKKN publishes on placements:</strong> no audited rate or salary figure; the placement cell can share current, verifiable numbers — see`],
  [`<strong>What JKKN publishes about itself:</strong> ${RECORDS}.`, `<strong>What JKKN publishes on placements:</strong> no audited rate or salary figure; the placement cell can share current, verifiable numbers on request.`],
  [`<strong>What the college publishes:</strong> JKKN College of Allied Health Sciences records ${RECORDS} — see`, `<strong>What the college publishes:</strong> no audited placement rate or salary figure; the placement cell can share current, verifiable numbers — see`],
  [`<strong>College-published:</strong> JKKN College of Allied Health Sciences records ${RECORDS} — see`, `<strong>Placements:</strong> the college publishes no audited rate or salary figure; the placement cell can share current, verifiable numbers — see`],
  [`is <strong>NAAC A+</strong> accredited and affiliated to The Tamil Nadu Dr. M.G.R. Medical University, and records ${RECORDS} — see`, 'is affiliated to The Tamil Nadu Dr. M.G.R. Medical University. It publishes no audited placement rate or salary figure; the placement cell can share current, verifiable numbers — see'],
  [`JKKN College of Allied Health Sciences records ${RECORDS} — see`, 'JKKN College of Allied Health Sciences publishes no audited placement rate or salary figure; its placement cell can share current, verifiable numbers — see'],
  ['<strong>What we publish as our own figure:</strong> JKKN College of Allied Health Sciences records <strong>95% placement</strong>, with an <strong>average of Rs 3.2 LPA</strong> and a <strong>highest of Rs 7.5 LPA</strong> — our own placement record, for our own graduates.', `<strong>What we publish:</strong> ${NO_FIGURES}`],
  ['<strong>What JKKN publishes as its own figure:</strong> the college records <strong>95% placement</strong>, with an <strong>average of Rs 3.2 LPA</strong> and a <strong>highest of Rs 7.5 LPA</strong>.', `<strong>What JKKN publishes on placements:</strong> ${NO_FIGURES}`],
  ["JKKN College of Allied Health Sciences' own published record is 95% placement, average Rs 3.2 LPA, highest Rs 7.5 LPA.", NO_FIGURES_PLAIN],
  ['What the college publishes: the college records 95% placement, average Rs 3.2 LPA and highest Rs 7.5 LPA.', NO_FIGURES_PLAIN],
  ['What the college publishes: JKKN College of Allied Health Sciences records 95% placement, average Rs 3.2 LPA and highest Rs 7.5 LPA.', NO_FIGURES_PLAIN],
  ['College-published: the college records 95% placement, average Rs 3.2 LPA and highest Rs 7.5 LPA across its programmes.', NO_FIGURES_PLAIN],
  ['College-published: the college records 95% placement, average Rs 3.2 LPA, highest Rs 7.5 LPA.', NO_FIGURES_PLAIN],
  ['JKKN records 95% placement, average Rs 3.2 LPA and highest Rs 7.5 LPA.', 'JKKN publishes no audited placement rate or salary figure; its placement cell can share current, verifiable numbers on request.'],
  ['Placement is 95% (average Rs 3.2 LPA, highest Rs 7.5 LPA).', NO_FIGURES_PLAIN],
  ['92% placement record in 2025, with average package ₹3.4 LPA for fresh graduates', 'Placement cell support; no audited placement rate or salary figure is published'],

  // NAAC
  ['<strong>NAAC A+ accredited</strong>, affiliated to', `<strong>${NAAC_HOLDER}</strong>. Affiliated to`],
  ['NAAC A+ accredited, affiliated to', `${NAAC_HOLDER}. Affiliated to`],
  ['</strong>, is <strong>NAAC A+</strong> accredited and affiliated to', '</strong>, and is affiliated to'],
  ['is <strong>NAAC A+</strong> accredited and affiliated to', 'is affiliated to'],
  ['<strong>NAAC A+</strong> accredited, affiliated to', 'Affiliated to'],
  ['<strong>NAAC A+</strong>', NAAC_HOLDER],
  ['<strong>Accreditation:</strong> NAAC A+.', `<strong>Accreditation:</strong> ${NAAC_HOLDER}.`],

  // minimum marks
  ['with a minimum 50% aggregate (40% SC/ST, 45% OBC), aged 17 to 25.', 'aged 17 to 25, with no minimum percentage under the TN allied prospectus 2026-27.'],
  ['<strong>Clear the eligibility floor</strong> — 50% aggregate (40% SC/ST, 45% OBC), PCB subjects,', '<strong>Check the eligibility</strong> — a +2 pass with PCB subjects,'],
  ['The floor is <strong>50%</strong> (40% SC/ST, 45% OBC). It is a hard eligibility bar, not a guideline.', `You can still apply: there is ${NO_MINIMUM}.`],
  ['The minimum is <strong>50%</strong> (40% SC/ST, 45% OBC). It is a hard eligibility floor, not a guideline.', 'You can still apply: the TN allied prospectus 2026-27 sets no minimum percentage for this course.'],
  ['with eligibility of 12th PCB at a minimum 50% aggregate, or 40% for SC/ST and 45% for OBC.', `with eligibility of a 12th pass with PCB. There is ${NO_MINIMUM}.`],
  ['with a minimum 50% aggregate, or 40% for SC/ST and 45% for OBC.', `with ${NO_MINIMUM}.`],
  ['<strong>Marks.</strong> Minimum 50% aggregate, 40% for SC/ST, 45% for OBC.', `<strong>Marks.</strong> There is ${NO_MINIMUM}.`],
  ['<strong>minimum eligibility</strong> — 50% aggregate, or 40% SC/ST and 45% OBC.', `<strong>minimum eligibility</strong> — a +2 pass with PCB. There is ${NO_MINIMUM}.`],
  ['<strong>Minimum 50% aggregate</strong> — <strong>40%</strong> for SC/ST, <strong>45%</strong> for OBC.', `${NO_MINIMUM_CELL}.`],
  ['<strong>Minimum 50% aggregate</strong> — <strong>40%</strong> SC/ST, <strong>45%</strong> OBC.', `${NO_MINIMUM_CELL}.`],
  ['minimum <strong>50%</strong> aggregate (<strong>40%</strong> SC/ST, <strong>45%</strong> OBC)', NO_MINIMUM],
  ['minimum <strong>50%</strong> (<strong>40%</strong> SC/ST, <strong>45%</strong> OBC)', NO_MINIMUM],
  ['minimum <strong>50% aggregate</strong> (40% SC/ST, 45% OBC)', NO_MINIMUM],
  ['minimum 50% aggregate (40% SC/ST, 45% OBC)', NO_MINIMUM],
  ['<strong>50%</strong> (<strong>40%</strong> SC/ST, <strong>45%</strong> OBC)', NO_MINIMUM_CELL],
  ['<strong>50%</strong> (40% SC/ST, 45% OBC)', NO_MINIMUM_CELL],
  ['<strong>50% aggregate</strong> (40% SC/ST, 45% OBC)', '<strong>No minimum percentage</strong> under the TN allied prospectus 2026-27'],
  ['clearing the eligibility floor', 'meeting the eligibility rules'],
  ['wrong subject combination, or an aggregate below the floor.', 'wrong subject combination, or below 50% for Health Information Management.'],
  ['alongside the 12th PCB and minimum-marks requirements', 'alongside the 12th PCB requirement'],
  ['if claiming the SC/ST or OBC relaxation', 'if claiming a reserved category'],

  // word counts printed in two quick answers that are now a different length
  ['<strong>Quick answer (52 words):</strong> B.Sc Physician Assistant', '<strong>Quick answer:</strong> B.Sc Physician Assistant'],
  ['<strong>Quick answer (54 words):</strong> Allied health earnings', '<strong>Quick answer:</strong> Allied health earnings'],

  // apply link
  ['href="https://www.jkkn.ac.in/apply"', `href="${APPLY_FORM}"`],
  ['>https://www.jkkn.ac.in/apply<', '>the JKKN online application form<'],

  // search description of the age-limit post (over 160 letters once the date was corrected)
  ['dated to 31 December 2026. Who that includes, who it excludes, and what the alternatives are if you are over it.', 'dated to 31 December of the admission year. Who it includes, who it excludes, and the options after 25.'],
];

interface FactPost {
  title: string;
  excerpt: string | null;
  content: string;
  seo: { title: string; description: string | null };
}

/** The same post with its marks, NAAC, placement and apply-link wording matched to the official pages. */
export function withOfficialFacts<T extends FactPost>(post: T): T {
  const fix = <S extends string | null>(text: S): S =>
    (text === null ? text : OFFICIAL_FACT_PHRASES.reduce<string>((out, [from, to]) => out.split(from).join(to), text)) as S;
  return {
    ...post,
    title: fix(post.title),
    excerpt: fix(post.excerpt),
    content: fix(post.content),
    seo: { ...post.seo, title: fix(post.seo.title), description: fix(post.seo.description) },
  };
}
