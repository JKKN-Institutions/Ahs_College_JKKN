import {
  TN_ALLIED_SEAT_LIST_2026_27,
  TNMGRMU_AHS_LIST_PDF,
  TN_ALLIED_PROSPECTUS_2026_27,
} from "@/lib/tn-allied-admission-2026-27";

// Shared by the course pages' "colleges in Tamil Nadu" sections (GL6-398, 2026-12-01): how a
// government seat is allotted under the 2026-27 prospectus, and buttons to the two official lists.
// Plain server-rendered HTML so a crawler reads every line.

/** "How a government seat is allotted" - the 2026-27 prospectus rules, the same for every allied UG course. */
export function GovtSeatHowTo({ course }: { course: string }) {
  const p = TN_ALLIED_PROSPECTUS_2026_27;
  return (
    <div className="mt-8 rounded-2xl border border-[#0b6d41]/15 bg-[#f0f7f2] p-5">
      <h3 className="text-xl font-bold text-[#0b6d41] mb-3">How a government {course} seat is allotted</h3>
      <ul className="list-disc pl-5 space-y-2 text-gray-800 text-sm leading-relaxed">
        <li>
          Apply online to the Tamil Nadu Selection Committee ({p.website}). For 2026-27 the window was{" "}
          {p.applicationWindow}; the application fee was {p.applicationFee}, and {p.feeExempt} candidates were
          exempt.
        </li>
        <li>
          Rank: your Biology percentage (or Botany and Zoology together) plus your Physics and Chemistry
          percentage taken together - a total out of 200, after marks from different boards are normalised. NEET
          is not used and there is no fixed cut-off: seats go in rank order under the reservation rule, so the
          last mark admitted changes every year and by community.
        </li>
        <li>
          Online counselling fills government seats in government colleges and government-quota seats in
          self-financing colleges. The government-college fee is As Per Government Norm.
        </li>
      </ul>
      <p className="text-xs text-gray-500 mt-3">
        Source: Tamil Nadu prospectus for allied and healthcare UG degree courses 2026-27 ({p.order}).
      </p>
    </div>
  );
}

const BUTTON =
  "inline-flex items-center min-h-[44px] px-5 py-2.5 rounded-xl border-2 border-[#0b6d41] text-[#0b6d41] text-sm font-bold hover:bg-[#0b6d41] hover:text-white transition-colors";

/** Buttons to the Selection Committee's 2026-27 seat list and the university's full list of colleges. */
export function OfficialListButtons() {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <a href={TN_ALLIED_SEAT_LIST_2026_27.url} target="_blank" rel="noopener noreferrer" className={BUTTON}>
        {TN_ALLIED_SEAT_LIST_2026_27.label} (PDF)
      </a>
      <a href={TNMGRMU_AHS_LIST_PDF.url} target="_blank" rel="noopener noreferrer" className={BUTTON}>
        {TNMGRMU_AHS_LIST_PDF.label} (PDF)
      </a>
    </div>
  );
}
