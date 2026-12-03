// Management-quota fee per year (2026-27) for each AHS course, uniform and hospital training included.
// One source for the fee table on /fee-structure and the "Fee and training" line on the 9 course pages.
// Numbers: the college fee sheet, the same as mqFeeNumeric in admission-courses.ts.
export const COURSE_ANNUAL_FEE: Record<string, number> = {
  "cardiac-technology": 170000,
  "dialysis-technology": 110000,
  "radiology-imaging-technology": 130000,
  "operation-theatre-anaesthesia": 170000,
  "respiratory-therapy": 110000,
  "physician-assistant": 130000,
  "critical-care-technology": 110000,
  "medical-record-science": 60000,
  "accident-emergency-care": 110000,
};

// The partner hospitals the college names on /placements (user decision 2026-11-21).
export const PARTNER_HOSPITALS =
  "Senthil Multispeciality, Lotus, Erode Medical Center and Olirum Erode Foundation";
