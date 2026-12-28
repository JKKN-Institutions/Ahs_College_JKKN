import type { CourseQuickFacts } from "@/lib/course-quick-facts";

/**
 * The four facts right under the heading of an AHS course page: duration, eligibility, fee, JKKN seats.
 *
 * WHY (2026-12-28, user's OK). People reach these pages by searching "... course details" (Search Console,
 * 2026-05-01..08-31 and 2026-11-13..12-24), but the details sat 1.7-2.0 phone screens down and the enquiry
 * form 2.9-3.4. Both now sit at the top. Same data as CourseQuickAnswer below (src/lib/course-quick-facts.ts),
 * so the two can never disagree. The admission pages add one more row, the government counselling dates.
 */
export function CourseTopFacts({ facts, counselling }: { facts: CourseQuickFacts; counselling?: string }) {
  const rows: [string, string][] = [
    ["Duration", "3 years + 1 year internship"],
    ["Eligibility", facts.eligibility],
    [
      "Management quota fee 2026-27",
      `₹${facts.feePerYear.toLocaleString("en-IN")} a year. Government quota: As Per Government Norm`,
    ],
    ["JKKN seats", String(facts.seats)],
  ];
  if (counselling) rows.push(["Government counselling", counselling]);
  return (
    <ul className="rounded-2xl border border-[#0b6d41]/20 bg-white px-4 py-3 text-[15px] leading-normal text-gray-900 sm:text-base">
      {rows.map(([label, value]) => (
        <li key={label} className="py-[3px]">
          <strong className="text-[#0b6d41]">{label}:</strong> {value}
        </li>
      ))}
    </ul>
  );
}
