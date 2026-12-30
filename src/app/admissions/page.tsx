// Admissions hub, new layout 2026-12-30 (user's OK): the enquiry form in the first screen, one course table with
// both quotas, every block visible at once (36 blocks used to stay at opacity 0 until they were scrolled to), and
// the course list once instead of twice. Server component: FAQ is <details>, so every answer stays in the HTML.
// AhsEnquiryForm is the frozen form (scripts/ahs_form_guard.py in the SEO project) and is used here unchanged.
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, ChevronRight, Home, Mail, MapPin, Phone } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import AhsEnquiryForm from "@/components/lead/AhsEnquiryForm";
import EnquiryButton from "@/components/lead/EnquiryButton";
import { DEFAULT_PROGRAMME_BY_PAGE } from "@/lib/ahs-programmes";
import { nodeText } from "@/lib/node-text";
import { siteConfig } from "@/lib/site-config";
import AskFeeButton from "./AskFeeButton";

// These four describe THIS page. They lived in layout.tsx, which also wraps
// /admissions/<course>, so every child page carried this page's breadcrumb, its HowTo,
// its WebPage node and a FAQPage of ten questions it never rendered.
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "JKKN Institutions", "item": "https://jkkn.ac.in/" },
    { "@type": "ListItem", "position": 2, "name": "Allied Health Sciences", "item": "https://ahs.jkkn.ac.in/" },
    { "@type": "ListItem", "position": 3, "name": "Admission 2027-28", "item": "https://ahs.jkkn.ac.in/admissions" }
  ]
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to Apply for BSc Allied Health Sciences at JKKN College Tamil Nadu",
  "description": "Step-by-step guide to apply for BSc Allied Health Sciences admission 2027-28 at JKKN College, Komarapalayam, Tamil Nadu.",
  "totalTime": "PT30M",
  "estimatedCost": {
    "@type": "MonetaryAmount",
    "currency": "INR",
    "value": "60000"
  },
  "step": [
    {
      "@type": "HowToStep",
      "position": 1,
      "name": "Check Eligibility",
      "text": "Verify you have completed Plus Two with English and Physics, Chemistry and Biology (or Botany and Zoology). Under the Tamil Nadu 2026-27 allied prospectus only Health Information Management has a minimum: 50 percent, or 40 percent for BC, BCM, MBC, DNC, SC, SCA and ST candidates.",
      "url": "https://ahs.jkkn.ac.in/admissions#eligibility"
    },
    {
      "@type": "HowToStep",
      "position": 2,
      "name": "Choose Your Program",
      "text": "Select from 9 UG Allied Health Sciences programs including Cardiac Technology, Dialysis Therapy Technology, Medical Radiology and Imaging Technology, Anaesthesia and Operation Theatre Technology, Respiratory Technology, Physician Associates, Critical Care, Health Information Management, and Emergency Medical Technologist (Paramedic).",
      "url": "https://ahs.jkkn.ac.in/admissions#programs"
    },
    {
      "@type": "HowToStep",
      "position": 3,
      "name": "Apply Online",
      "text": "Complete the online application form at https://www.jkkn.ai/apply/jkkn-admission-2026 with personal details, academic records, and program preference.",
      "url": "https://www.jkkn.ai/apply/jkkn-admission-2026"
    },
    {
      "@type": "HowToStep",
      "position": 4,
      "name": "Upload Documents",
      "text": "Upload scanned copies of 10th and 12th marksheets, transfer certificate, community certificate, passport photos, and Aadhaar card.",
      "url": "https://ahs.jkkn.ac.in/admissions#documents"
    },
    {
      "@type": "HowToStep",
      "position": 5,
      "name": "Attend Counseling",
      "text": "Attend the admission counseling session where original documents are verified and seat is allotted based on merit.",
      "url": "https://ahs.jkkn.ac.in/admissions#process"
    },
    {
      "@type": "HowToStep",
      "position": 6,
      "name": "Complete Fee Payment",
      "text": "Government Quota (GQ) fees are As Per Government Norm. Management Quota (MQ) annual fees range from 60000 to 170000 rupees per year depending on the program. Installment options and scholarship assistance are available.",
      "url": "https://ahs.jkkn.ac.in/admissions#programs"
    }
  ]
};

const ADMISSION_FAQS: { q: string; a: React.ReactNode }[] = [
        {
            q: "What are the eligibility criteria for BSc Allied Health Sciences at JKKN?",
            a: "Candidates must have completed +2 with English and Physics, Chemistry and Biology (or Botany and Zoology). Under the Tamil Nadu 2026-27 allied prospectus there is no minimum percentage except for Health Information Management: 50% for OC and 40% for BC, BCM, MBC, DNC, SC, SCA and ST. Anaesthesia and Operation Theatre Technology also accepts Mathematics, and Health Information Management also accepts Commerce or Arts. Age should be 17 years or above as on 31st December of the admission year."
        },
        {
            q: "Is NEET required for Allied Health Sciences admission?",
            a: "No. NEET is not needed for allied health (paramedical) degree courses in Tamil Nadu: the state's 2026-27 prospectus asks for Plus Two marks, not a NEET score. JKKN College of Allied Health Sciences admits on the same rule, through counselling for government quota seats and directly for management quota seats."
        },
        {
            q: "How do I get an allied health seat through counselling in Tamil Nadu?",
            a: "Government quota seats are filled by the state Selection Committee's allied health counselling, on Plus Two marks. Apply on the Selection Committee's website when its notification opens. Management quota seats are filled by the college: apply online or call the JKKN admission office."
        },
        {
            q: "What is the fee range for BSc AHS programs?",
            a: "Government Quota (GQ) fees are As Per Government Norm. Management Quota (MQ) annual fees range from ₹60,000 (Health Information Management) to ₹1,70,000 (Cardiac & Operation Theatre Technology) depending on the specialization. Fee payment can be made in installments. Government scholarships and JKKN merit scholarships are available to reduce the financial burden."
        },
        {
            q: "How many programs does JKKN AHS College offer?",
            a: "JKKN offers 9 UG Allied Health Sciences programs: Cardiac Technology, Dialysis Therapy Technology, Medical Radiology and Imaging Technology, Anaesthesia and Operation Theatre, Respiratory Technology, Physician Associate, Critical Care Technology, Health Information Management, and Emergency Medical Technologist (Paramedic)."
        },
        {
            q: "What is the course duration for BSc Allied Health Sciences?",
            a: "All BSc Allied Health Sciences programs are 4-year courses — 3 years of academic study followed by 1 year of mandatory clinical internship at partnered hospitals. The degree is awarded by TN Dr. MGR Medical University."
        },
        {
            q: "What documents are needed for admission?",
            a: "You need 10th and 12th marksheets, transfer certificate, community certificate, income certificate, 6 passport-size photos, Aadhaar card, medical fitness certificate, conduct certificate, and migration certificate (if from another state/university)."
        },
        {
            q: "Are scholarships available for AHS Learners?",
            a: "Yes, the following scholarships are available for AHS Learners: (1) Trust Scholarship (Merit Based) — ₹5,000–₹10,000/year for BC/MBC/DNC/BCM category Learners. (2) Tamil Pudhalvan scheme (Government of Tamil Nadu) — ₹1,000/month for boys who studied Class 6–12 in Tamil Medium Government or Government-Aided Schools. Installment payment options and education loan assistance are also available."
        },
        {
            q: "What is the placement record at JKKN AHS?",
            a: <>JKKN has a dedicated placement cell; no average package is published, because none is audited. The cell runs recruitment drives with partner hospitals and guides graduates who want to work abroad; it can share current, verifiable figures on request. <Link href="/placements" className="text-[#0b6d41] font-semibold hover:underline">View full placement record</Link>.</>
        },
        {
            q: "Can NRI learners apply for admission?",
            a: "Yes, NRI candidates are eligible for BSc Allied Health Sciences programs. They need to have completed equivalent qualification with PCB subjects. Additional documents like passport copy and NRI certificate may be required."
        },
        {
            q: "How do I apply for JKKN AHS admission 2027-28?",
            a: "You can apply online at https://www.jkkn.ai/apply/jkkn-admission-2026 or visit the campus at Komarapalayam, Namakkal, Tamil Nadu 638183. For admission enquiries, call 93458 55001 or email ahsincharge@jkkn.ac.in."
        },
    ];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  // Derived from ADMISSION_FAQS, the array the accordion renders. These were two
  // separate arrays and nine of the ten declared answers were absent from the page.
  "mainEntity": ADMISSION_FAQS.map((f) => ({
    "@type": "Question",
    "name": f.q,
    "acceptedAnswer": { "@type": "Answer", "text": nodeText(f.a) },
  })),
};

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Allied Health Sciences Admission 2027-28 | JKKN, Tamil Nadu",
  "url": "https://ahs.jkkn.ac.in/admissions",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": [".faq-answer", "h1", "h2"]
  }
};

const HERO_FACTS = [
  "9 courses, 82 seats",
  "NEET not needed: admission on +2 marks",
  "3 years + 1 year internship",
  "Management quota fee: ₹60,000 to ₹1,70,000 a year",
];

// Management-quota fee a year; same figures as /fee-structure. Change both together.
const PROGRAMS = [
  { name: "B.Sc Cardiac Technology", duration: "3+1 Years", fee: "₹1,70,000", seats: "7", href: "/cardiac-technology" },
  { name: "Bachelor of Dialysis Therapy Technology (B.DTT)", duration: "3+1 Years", fee: "₹1,10,000", seats: "5", href: "/dialysis-technology" },
  { name: "Bachelor of Medical Radiology and Imaging Technology (B.MRIT)", duration: "3+1 Years", fee: "₹1,30,000", seats: "5", href: "/radiology-imaging-technology" },
  { name: "Bachelor of Anaesthesia and Operation Theatre Technology (B.AOTT)", duration: "3+1 Years", fee: "₹1,70,000", seats: "10", href: "/operation-theatre-anaesthesia" },
  { name: "Bachelor of Respiratory Technology (B.RT)", duration: "3+1 Years", fee: "₹1,10,000", seats: "10", href: "/respiratory-therapy" },
  { name: "Bachelor of Physician Associates (B.PA)", duration: "3+1 Years", fee: "₹1,30,000", seats: "10", href: "/physician-assistant" },
  { name: "B.Sc Critical Care Technology", duration: "3+1 Years", fee: "₹1,10,000", seats: "10", href: "/critical-care-technology" },
  { name: "Bachelor of Science in Health Information Management (B.Sc. HIM)", duration: "3+1 Years", fee: "₹60,000", seats: "15", href: "/medical-record-science" },
  { name: "Bachelor of Emergency Medical Technologist (Paramedic)", duration: "3+1 Years", fee: "₹1,10,000", seats: "10", href: "/accident-emergency-care" },
];

const ACADEMIC = [
  "Passed +2 or equivalent from a recognized board",
  "Physics, Chemistry and Biology (or Botany and Zoology) as core subjects. Anaesthesia and Operation Theatre also accepts Mathematics; Health Information Management also accepts Commerce or Arts",
  "English as a compulsory subject in +2",
];

const ADDITIONAL = [
  "Age: 17 years or above as on 31st December of the admission year",
  "NEET score is NOT mandatory — merit-based admission",
  "NRI and international candidates are eligible",
  "Medical fitness certificate from registered practitioner",
];

const STEPS = [
  { step: 1, title: "Check Eligibility", desc: "Verify your +2 marks and subject requirements" },
  { step: 2, title: "Apply Online", desc: "Send the enquiry form on this page, or fill the full application at jkkn.ai/apply/jkkn-admission-2026" },
  { step: 3, title: "Upload Documents", desc: "Submit scanned copies of all required documents" },
  { step: 4, title: "Verification", desc: "Original documents verified by admission office" },
  { step: 5, title: "Counseling", desc: "Attend merit-based counseling and seat allotment" },
  { step: 6, title: "Fee Payment", desc: "Pay admission fees and complete enrollment" },
];

const DOCUMENTS = [
  { name: "10th Marksheet", desc: "Original + 2 photocopies" },
  { name: "12th Marksheet", desc: "Original + 2 photocopies" },
  { name: "Transfer Certificate", desc: "From last attended institution" },
  { name: "Community Certificate", desc: "For category-based reservation" },
  { name: "Income Certificate", desc: "For scholarship eligibility" },
  { name: "Passport Photos", desc: "6 recent passport-size photos" },
  { name: "Aadhaar Card", desc: "Original + photocopy" },
  { name: "Medical Fitness Certificate", desc: "From a registered practitioner" },
  { name: "Conduct Certificate", desc: "From last attended institution" },
  { name: "Migration Certificate", desc: "If from other state/university" },
];

// Dates are the Tamil Nadu Selection Committee's own: window from the 2026-27 prospectus and its extension notice,
// allotment dates from the notice titles on tnmedicalselection.net (home page re-read 30 December 2026: nothing for
// 2027-28 yet).
const DATES = [
  { event: "2027-28 government-quota counselling", date: "Not announced yet (checked 30 Dec 2026)" },
  { event: "2026-27 online application", date: "21 June to 12 July 2026" },
  { event: "2026-27 seat allotment lists", date: "3 and 21 September, 27 and 29 October 2026; stray list 11 November" },
  { event: "Classes for 2027-28", date: "As per your allotment order or JKKN admission letter" },
  { event: "Management-quota admission at JKKN", date: "Enquiries open for 2027-28" },
];

const SCHOLARSHIPS = [
  {
    title: "Trust Scholarship (Merit Based)",
    desc: "Available for BC/MBC/DNC/BCM category AHS Learners based on academic merit. Applicable across all Allied Health Sciences branches.",
    highlights: ["₹5,000 – ₹10,000 per year", "Merit Quota & General Quota", "All AHS branches eligible"],
  },
  {
    title: "Tamil Pudhalvan Scheme",
    desc: "Government of Tamil Nadu scheme for boys of all communities who studied in Tamil Medium Government or Government-Aided Schools from Class 6 to 12.",
    highlights: ["₹1,000 per month", "For boys", "Tamil Medium Govt / Govt Aided School (Class 6–12)"],
  },
  {
    title: "Financial Support",
    desc: "Flexible payment options and education loan assistance to ensure no deserving Learner is denied quality healthcare education.",
    highlights: ["Installment payment facility", "Education loan assistance", "Contact admissions for details"],
  },
];

const USPS: { title: string; desc: ReactNode }[] = [
  { title: "70+ Year Legacy", desc: "Part of JKKN Educational Institutions with over 70 years of excellence in education across 10 institutions." },
  { title: "Partner Hospital Training", desc: "Clinical postings at partner hospitals during the course and the one-year internship. The admission office can give the current list in writing." },
  { title: "Placement Support", desc: "Dedicated placement cell running recruitment drives with partner hospitals and guiding graduates who want to work abroad." },
  { title: "Global Opportunities", desc: "The placement cell guides graduates who want to work abroad. The college publishes no audited international placement figures." },
  { title: "University Affiliated", desc: <>{"Affiliated to The Tamil Nadu Dr. M.G.R. Medical University, Chennai. The university lists these courses under J.K.K. Nattraja Dental College & Hospital (code 825), an institution NAAC accredited with an A grade. AISHE code C-49058. "}<Link href="/approvals" className="font-semibold text-[#0b6d41] underline underline-offset-2">Approvals and official data</Link></> },
  { title: "Clinical Exposure", desc: "2000+ hours of hands-on clinical training across partnered hospitals with expert supervision." },
];

const FACILITIES = [
  { name: "Learning Lab", href: "/lab" },
  { name: "Learning Commons", href: "/library" },
  { name: "Learning Studio", href: "/classroom" },
  { name: "Hostel", href: "/hostel" },
  { name: "Transport", href: "/transport" },
  { name: "Food Court", href: "/food-court" },
  { name: "Wi-Fi Campus", href: "/wifi" },
  { name: "Ambulance Service", href: "/ambulance-service" },
  { name: "Bank & Post Office", href: "/bank-post-office" },
  { name: "Contact Us", href: "/contact" },
];

const WRAP = "mx-auto max-w-[1240px] px-4 md:px-6";
const BAND = "py-10 lg:py-16";
const H2 = "text-balance text-[25px] font-bold leading-[1.25] text-[#0b6d41] lg:text-[34px]";
const H3 = "text-[17px] font-semibold leading-snug text-[#032816]";
const BODY = "text-[15.5px] leading-[1.6] text-[#46564d] lg:text-base";
const SMALL = "text-sm leading-relaxed text-[#46564d]";
const CARD = "rounded-2xl border border-[#d9e7df] bg-white p-4 md:p-5";
const CELL = "px-4 py-3 align-middle max-lg:block max-lg:p-0";
const LINK = "font-semibold text-[#0b6d41] underline underline-offset-2";

function Ticks({ items }: { items: string[] }) {
  return (
    <ul className={`mt-2 grid gap-2 ${BODY}`}>
      {items.map((t) => (
        <li key={t} className="flex gap-2.5">
          <Check aria-hidden="true" className="mt-1 h-[18px] w-[18px] shrink-0 text-[#0b6d41]" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export default function AdmissionPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />
      <Navbar />

      <main className="flex-1">
        <section className="bg-[#0b6d41] bg-gradient-to-br from-[#0b6d41] via-[#085231] to-[#0b6d41] pb-9 pt-1 text-white lg:pb-14 lg:pt-5">
          <div className={WRAP}>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm">
                <li>
                  <Link href="/" className="inline-flex min-h-[44px] items-center gap-1.5 hover:underline">
                    <Home aria-hidden="true" className="h-3.5 w-3.5" />
                    Home
                  </Link>
                </li>
                <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
                <li aria-current="page" className="font-semibold">Admission 2027-28</li>
              </ol>
            </nav>
            <div className="mt-1 lg:grid lg:grid-cols-[1fr_minmax(0,540px)] lg:gap-14">
              <div className="lg:pt-6">
                <span className="mb-3.5 inline-block rounded-full bg-white/15 px-4 py-1.5 text-[13.5px] font-semibold">Admission Enquiries Open for 2027-28</span>
                <h1 className="text-balance text-[32px] font-bold leading-[1.18] text-white lg:text-[46px]">
                  Allied Health Sciences Admission <span className="whitespace-nowrap text-[#ffde59]">2027-28</span>
                </h1>
                <ul className="mt-4 grid gap-2 text-[15.5px] font-medium lg:mt-5 lg:gap-2.5 lg:text-lg">
                  {HERO_FACTS.map((t) => (
                    <li key={t} className="flex gap-2.5">
                      <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#ffde59] lg:mt-1" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              {/* The same white card as the home page hero. */}
              <div id="enquiry" className="mt-6 rounded-[20px] bg-white p-5 text-foreground shadow-[0_18px_40px_rgba(3,40,22,0.35)] lg:mt-0 lg:p-7">
                <h2 className="mb-4 text-xl font-bold leading-snug text-[#032816] lg:text-2xl">Get course fee and admission details</h2>
                <AhsEnquiryForm sourcePage="admissions-top" compact bare />
              </div>
            </div>
          </div>
        </section>

        <section id="programs" className={`scroll-mt-20 bg-[#f1f8f4] ${BAND}`}>
          <div className={WRAP}>
            <h2 className={H2}>Programs &amp; Fee Structure</h2>
            <div className="mt-4 overflow-hidden rounded-2xl border border-[#d9e7df] bg-white lg:mt-5">
              {/* One table. Under lg each row is a card: name, years and seats on the left, fee on the right. */}
              <table className="w-full border-collapse text-left text-[15.5px] text-[#46564d] max-lg:block">
                <thead className="bg-[#dff1e7] text-[15px] text-[#064a2a] max-lg:sr-only">
                  <tr>
                    {["Program", "Duration", "Seats", "Government quota", "Management quota", "Details"].map((t) => (
                      <th key={t} scope="col" className="px-4 py-3 font-semibold">{t}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="max-lg:block">
                  {PROGRAMS.map((p) => (
                    <tr key={p.href} className="border-t border-[#d9e7df] max-lg:relative max-lg:block max-lg:px-4 max-lg:pb-3 max-lg:pt-3.5 max-lg:first:border-t-0">
                      <th scope="row" className={`${CELL} max-lg:pr-[104px] lg:w-[36%]`}>
                        <Link href={p.href} className={`block ${H3} hover:text-[#0b6d41]`}>{p.name}</Link>
                      </th>
                      <td className={`${CELL} max-lg:!inline max-lg:text-sm max-lg:after:content-[',_'] lg:whitespace-nowrap`}>{p.duration}</td>
                      <td className={`${CELL} max-lg:!inline max-lg:text-sm`}>{p.seats}<span className="lg:hidden"> seats</span></td>
                      <td className={`${CELL} max-lg:pr-[104px] max-lg:text-sm`}><span className="lg:hidden">Government quota: </span>As Per Government Norm</td>
                      <td className={`${CELL} max-lg:absolute max-lg:right-4 max-lg:top-3.5 max-lg:text-right`}>
                        <span className="block text-[17px] font-bold leading-snug text-[#0b6d41]">{p.fee}</span>
                        <span className="block text-sm">a year</span>
                      </td>
                      <td className={`${CELL} max-lg:mt-1.5 lg:whitespace-nowrap`}>
                        <span className="flex items-center gap-5">
                          <Link href={p.href} aria-label={`View details of ${p.name}`} className={`inline-flex min-h-[44px] items-center ${LINK}`}>View Details</Link>
                          <AskFeeButton
                            course={p.name}
                            programmeId={DEFAULT_PROGRAMME_BY_PAGE[p.href.slice(1)]}
                            fallbackHref={siteConfig.admissionFormUrl}
                            className="inline-flex min-h-[44px] items-center rounded-full bg-[#0b6d41] px-5 text-[15px] font-semibold text-white hover:bg-[#085231]"
                          />
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={`mt-3 ${SMALL}`}>
              Fee shown is management quota, a year. Duration 3+1 years = 3 years of study and 1 year of internship. All programs are affiliated to The Tamil Nadu Dr. M.G.R. Medical University, Chennai.{" "}
              <Link href="/fee-structure" className={LINK}>See the full fee structure</Link>.
            </p>
          </div>
        </section>

        <section id="eligibility" className={`scroll-mt-20 ${BAND}`}>
          <div className={WRAP}>
            <h2 className={H2}>Eligibility Criteria</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2 lg:mt-5 lg:gap-4">
              <div className={CARD}>
                <h3 className={H3}>Academic Requirements</h3>
                <Ticks items={ACADEMIC} />
              </div>
              <div className={CARD}>
                <h3 className={H3}>Additional Requirements</h3>
                <Ticks items={ADDITIONAL} />
              </div>
            </div>
            <p className={`mt-4 ${BODY}`}>
              <strong className="font-semibold text-[#032816]">Minimum marks as per the TN allied prospectus 2026-27:</strong> a pass for 8 courses, all categories. Health Information Management: 50% for OC, 40% for BC / MBC / SC / ST.
            </p>
          </div>
        </section>

        <section id="process" className={`scroll-mt-20 bg-[#f1f8f4] ${BAND}`}>
          <div className={WRAP}>
            <h2 className={H2}>Admission Process</h2>
            <ol className="mt-4 grid gap-3 md:grid-cols-2 lg:mt-5 lg:grid-cols-3 lg:gap-4">
              {STEPS.map((s) => (
                <li key={s.step} className={`${CARD} flex gap-3.5`}>
                  <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0b6d41] font-bold text-white">{s.step}</span>
                  <div className="min-w-0">
                    <h3 className={H3}>{s.title}</h3>
                    <p className={`mt-1 break-words ${BODY}`}>{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={BAND}>
          <div className={`${WRAP} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
            <div>
              <h2 className={H2}>Important Dates</h2>
              <dl className="mt-2">
                {DATES.map((d) => (
                  <div key={d.event} className="border-t border-[#d9e7df] py-3 first:border-t-0">
                    <dt className={H3}>{d.event}</dt>
                    <dd className={BODY}>{d.date}</dd>
                  </div>
                ))}
              </dl>
              <p className={`mt-2 ${SMALL}`}>
                Dates subject to change. Contact the admission office at <a href={`tel:${siteConfig.phone}`} className={LINK}>{siteConfig.phone}</a> for the latest schedule. Official dates: tnmedicalselection.net.
              </p>
            </div>
            <div>
              <h2 className={H2}>Scholarships &amp; Fee Support</h2>
              <div className="mt-4 grid gap-3">
                {SCHOLARSHIPS.map((s) => (
                  <div key={s.title} className={CARD}>
                    <h3 className={H3}>{s.title}</h3>
                    <p className={`mt-1 ${BODY}`}>{s.desc}</p>
                    <Ticks items={s.highlights} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="documents" className={`scroll-mt-20 bg-[#f1f8f4] ${BAND}`}>
          <div className={WRAP}>
            <h2 className={H2}>Required Documents</h2>
            <p className={`mt-2 ${BODY}`}>Keep these documents ready before applying.</p>
            <ul className="mt-4 grid gap-x-7 gap-y-3 md:grid-cols-2 lg:grid-cols-5 lg:gap-y-5">
              {DOCUMENTS.map((d) => (
                <li key={d.name} className="flex gap-2.5">
                  <Check aria-hidden="true" className="mt-1 h-[18px] w-[18px] shrink-0 text-[#0b6d41]" />
                  <div className={BODY}><strong className="block font-semibold text-[#032816]">{d.name}</strong>{d.desc}</div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={BAND}>
          <div className={WRAP}>
            <h2 className={H2}>Why Choose JKKN?</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2 lg:mt-5 lg:grid-cols-3 lg:gap-4">
              {USPS.map((u) => (
                <div key={u.title} className={CARD}>
                  <h3 className={H3}>{u.title}</h3>
                  <p className={`mt-1 ${BODY}`}>{u.desc}</p>
                </div>
              ))}
            </div>
            <h2 className="mt-8 text-lg font-bold text-[#032816] lg:text-xl">Campus Facilities</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {FACILITIES.map((f) => (
                <li key={f.href}>
                  <Link href={f.href} className="inline-flex min-h-[44px] items-center rounded-full border border-[#9bc1ad] bg-white px-4 text-sm font-semibold text-[#0b6d41] hover:bg-[#f1f8f4]">{f.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="faq" className={`scroll-mt-20 bg-[#f1f8f4] ${BAND}`}>
          <div className={`${WRAP} lg:grid lg:grid-cols-[340px_1fr] lg:gap-16`}>
            <h2 className={H2}>Frequently Asked Questions</h2>
            <div className="mt-2 lg:mt-0">
              {ADMISSION_FAQS.map((f) => (
                <details key={f.q} className="group border-b border-[#d9e7df]">
                  <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-2 [&::-webkit-details-marker]:hidden">
                    <h3 className="text-[15.5px] font-semibold leading-snug text-[#032816] lg:text-base">{f.q}</h3>
                    <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-[#0b6d41] transition-transform group-open:rotate-180" />
                  </summary>
                  <div className={`faq-answer break-words pb-4 ${BODY}`}>{f.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={BAND}>
          <div className={WRAP}>
            <div className="grid gap-6 rounded-[20px] bg-[#0b6d41] px-5 py-7 text-white md:px-8 lg:grid-cols-[1fr_auto] lg:items-center lg:px-11 lg:py-10">
              <div>
                <h2 className="text-balance text-[25px] font-bold leading-[1.25] text-white lg:text-[34px]">Ready to Begin Your Healthcare Career?</h2>
                <p className="mt-2 text-[15.5px] leading-relaxed lg:text-base">Join 9 UG Allied Health Sciences programs at JKKN College. Enquiries are open for the 2027-28 batch.</p>
                <ul className="mt-2 text-[15.5px] lg:text-base">
                  <li className="flex items-center gap-2.5">
                    <Phone aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-[#ffde59]" />
                    <a href={`tel:${siteConfig.phone}`} className="inline-flex min-h-[44px] items-center font-semibold underline underline-offset-2">{siteConfig.phone}</a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Mail aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-[#ffde59]" />
                    <a href={`mailto:${siteConfig.email}`} className="inline-flex min-h-[44px] items-center font-semibold underline underline-offset-2">{siteConfig.email}</a>
                  </li>
                  <li className="flex gap-2.5 pt-2">
                    <MapPin aria-hidden="true" className="mt-1 h-[18px] w-[18px] shrink-0 text-[#ffde59]" />
                    <span>JKKN College of Allied Health Sciences, NH-544, Komarapalayam, Namakkal, Tamil Nadu 638183</span>
                  </li>
                </ul>
              </div>
              <div className="grid gap-3 lg:w-[320px]">
                <EnquiryButton
                  sourcePage="admissions"
                  fallbackHref={siteConfig.admissionFormUrl}
                  fallbackLabel="Apply Now"
                  className="flex min-h-[52px] items-center justify-center rounded-xl bg-[#ffde59] px-5 text-center font-bold text-[#032816] hover:bg-[#e6c64d]"
                >
                  Get Fee &amp; Admission Details
                </EnquiryButton>
                <a href={siteConfig.admissionFormUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white px-5 text-center font-semibold hover:bg-white/10">
                  Apply Now <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
