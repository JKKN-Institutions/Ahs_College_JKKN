// Official Tamil Nadu sources for B.Sc allied and healthcare UG admission, shared by the course pages'
// "colleges in Tamil Nadu" sections and their FAQs. Every value below was read from the official page
// or PDF on 2026-12-01 (GL6-398 in the SEO project); nothing here is estimated.
//
// - Seat list: Selection Committee, Directorate of Medical Education and Research, Chennai -
//   "Tentative vacancy position for B.Sc. Nursing, B.Pharm, BASLP, BPO, Allied and Healthcare UG
//   degree courses 2026-2027 session on 29-08-2026" (government colleges, ESI college).
// - University list: The Tamil Nadu Dr. M.G.R. Medical University, "AHS Courses - Affiliated Colleges /
//   Institutions for the Academic Year 2025-26" - still the list on the university's affiliation page.
// - Prospectus: allied and healthcare UG degree courses for government colleges and government quota
//   seats in self-financing colleges, 2026-2027 session (G.O. (D) No.710, Health and Family Welfare
//   (PME-2) Department, 18-06-2026): application fee, window, and how the merit list is made.

export const TN_ALLIED_SEAT_LIST_2026_27 = {
  label: "Selection Committee 2026-27 government seat list (29-08-2026)",
  date: "29-08-2026",
  url: "https://tnmedicalselection.net/news/29082026042500.pdf",
};

export const TNMGRMU_AHS_LIST_PDF = {
  label: "University list of all affiliated AHS colleges and courses, 2025-26",
  url: "https://www.tnmgrmu.ac.in/wp-content/uploads/2026/09/FINALAHSWEBSITEUPDATIONsep72026.pdf",
};

export const TN_ALLIED_PROSPECTUS_2026_27 = {
  order: "G.O. (D) No.710, 18-06-2026",
  website: "tnmedicalselection.net",
  applicationFee: "₹500",
  feeExempt: "SC / SCA / ST",
  // Notification 21-06-2026; last date 03-07-2026, extended by the Selection Committee to 12-07-2026.
  applicationWindow: "21-06-2026 to 12-07-2026 (the last date was extended from 03-07-2026)",
};

/**
 * Checks a course's government-college table against the 2026-27 seat list, college code by college
 * code, and throws at build time if they differ - so a page can never say "same as 2026-27" when it
 * is not.
 */
export function assertSameAsSeatList2026(
  course: string,
  rows: { code: string; seats: number }[],
  seatList: Record<string, number>,
) {
  const listed = Object.entries(seatList);
  if (listed.length !== rows.length) {
    throw new Error(`${course}: ${rows.length} government colleges in the table, ${listed.length} on the 2026-27 seat list`);
  }
  for (const r of rows) {
    if (seatList[r.code] !== r.seats) {
      throw new Error(`${course}: college ${r.code} has ${r.seats} seats in the table, ${seatList[r.code]} on the 2026-27 seat list`);
    }
  }
}
