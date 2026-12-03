import type { CourseQuickFacts } from "@/lib/course-quick-facts";
import { PARTNER_HOSPITALS } from "@/lib/course-fee-and-training";

/**
 * Short "course details" answer near the top of an AHS course page: a plain-words meaning line,
 * then one 40-60 word paragraph with duration, eligibility, JKKN seats and the Tamil Nadu list
 * count, and a jump link to the page's own "colleges in Tamil Nadu" section. Facts come from
 * src/lib/course-quick-facts.ts, which reads the course list files.
 */
export function CourseQuickAnswer({ facts }: { facts: CourseQuickFacts }) {
  const govtText = facts.govt > 0 ? `, ${facts.govt} government` : ", all self-financing";
  // The section this jumps to names the government colleges and counts the rest (user decision
  // 2026-09-24), so the button must not promise "all N colleges" (GL6-398, 2026-12-01).
  const listText =
    facts.govt > 0 ? `See the ${facts.govt} government colleges and seats` : "See the Tamil Nadu college count";
  return (
    <section id="course-details" aria-labelledby="course-details-heading" className="px-4 pb-8 scroll-mt-24">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl border border-[#0b6d41]/15 shadow-sm p-5 md:p-7">
        <h2 id="course-details-heading" className="text-xl md:text-2xl font-black text-[#0b6d41] mb-3">
          {facts.heading} course details
        </h2>
        <p className="text-gray-900 text-base leading-relaxed mb-3">
          <strong>In simple words:</strong> {facts.meaning}
        </p>
        <p className="text-gray-900 text-base leading-relaxed">
          At JKKN College of Allied Health Sciences, Komarapalayam, {facts.shortName} runs 3 years plus a 1-year
          internship under the TN Dr. M.G.R. Medical University. Eligibility: {facts.eligibility} JKKN has{" "}
          {facts.seats} seats; {facts.total} Tamil Nadu colleges offer it (university list {facts.listYear})
          {govtText}.
        </p>
        <p className="text-gray-900 text-base leading-relaxed mt-3">
          <strong>Fee and training:</strong> The management quota fee is ₹{facts.feePerYear.toLocaleString("en-IN")} a
          year (2026-27), with uniform and hospital training included. The government quota fee is as per government
          norms. Learners train at partner hospitals including {PARTNER_HOSPITALS}.
        </p>
        <a
          href={`#${facts.listAnchor}`}
          className="inline-block mt-4 px-5 py-2.5 rounded-full bg-[#0b6d41] text-white text-sm font-bold hover:bg-[#095c37] transition-colors"
        >
          {listText}
        </a>
      </div>
    </section>
  );
}
