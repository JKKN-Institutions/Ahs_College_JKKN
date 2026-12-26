// The course cards high on the homepage ("Which course are you looking for?").
//
// WHY (2026-12-26). GA4 + CRM, 2026-11-13..12-24: the homepage had 415 views and 4 leads. On a 375 px phone the first course
// link sat 2.0 screens down, as plain text.
//
// WHICH COURSES. All 9 degrees, most asked for first (CRM website leads 2026, read 2026-12-26). They open the course pages and not
// /admissions/<course>: there the enquiry form is about 3 phone screens down, here it would be 14 or more.

export type HomeCourseIcon = "heart" | "syringe" | "scan" | "monitor" | "file" | "ambulance" | "stethoscope" | "wind" | "droplets"
export type HomeCourse = { label: string; hint: string; href: string; icon: HomeCourseIcon }

export const HOME_COURSES: ReadonlyArray<HomeCourse> = [
  { label: "Cardiac", hint: "B.Sc", href: "/cardiac-technology", icon: "heart" },
  { label: "OT & Anaesthesia", hint: "B.AOTT", href: "/operation-theatre-anaesthesia", icon: "syringe" },
  { label: "Radiology", hint: "B.MRIT", href: "/radiology-imaging-technology", icon: "scan" },
  { label: "Critical Care", hint: "B.Sc", href: "/critical-care-technology", icon: "monitor" },
  { label: "Medical Records", hint: "B.Sc HIM", href: "/medical-record-science", icon: "file" },
  { label: "Emergency", hint: "Paramedic", href: "/accident-emergency-care", icon: "ambulance" },
  { label: "Physician Associate", hint: "B.PA", href: "/physician-assistant", icon: "stethoscope" },
  { label: "Respiratory", hint: "B.RT", href: "/respiratory-therapy", icon: "wind" },
  { label: "Dialysis", hint: "B.DTT", href: "/dialysis-technology", icon: "droplets" },
]
