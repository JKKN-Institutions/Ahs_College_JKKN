import { createPageMetadata } from "@/lib/metadata";
import { AHS_MAPS_URL } from "@/lib/entity-profiles";

export const metadata = createPageMetadata({
  title: "Allied Health Sciences Colleges in Coimbatore | JKKN AHS",
  description:
    "JKKN AHS — ~112 km from Coimbatore on NH-544. 9 UG allied health programmes, 82 university-sanctioned seats, placement support. Enquiries open for 2027-28.",
  path: "/coimbatore",
  keywords: [
    "allied health sciences colleges in coimbatore",
    "allied health science colleges in coimbatore",
    "allied health science courses in coimbatore",
    "top allied health science colleges in coimbatore",
    "best allied health science college coimbatore",
    "bsc allied health science coimbatore",
    "paramedical colleges in coimbatore",
    "health science courses coimbatore",
    "jkkn allied health sciences coimbatore",
    "allied health science admission coimbatore",
  ],
  ogImage: {
    url: "https://ahs.jkkn.ac.in/allied-health-science-hero.webp",
    width: 1200,
    height: 630,
    alt: "JKKN College of Allied Health Sciences — Best AHS College Near Coimbatore",
  },
});

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "JKKN Institutions",
      item: "https://jkkn.ac.in/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Allied Health Sciences",
      item: "https://ahs.jkkn.ac.in/",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Coimbatore",
      item: "https://ahs.jkkn.ac.in/coimbatore",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  dateModified: "2026-03-28",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the best allied health sciences college in Coimbatore?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "JKKN College of Allied Health Sciences is ~112 km from Coimbatore on NH-544, in Komarapalayam, Namakkal district. Its 9 UG programmes are affiliated to The Tamil Nadu Dr. M.G.R. Medical University, Chennai, with 82 university-sanctioned seats and placement support.",
      },
    },
    {
      "@type": "Question",
      name: "How far is JKKN AHS from Coimbatore?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "JKKN AHS is approximately ~112 km from Coimbatore city centre, which takes about 2-2.5 hours by road via NH-544 (Coimbatore-Salem Highway) — direct route. Regular bus services are available from Coimbatore.",
      },
    },
    {
      "@type": "Question",
      name: "What is Allied Health Sciences?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Allied Health Sciences are healthcare professions that support doctors and nurses in diagnosing, treating and monitoring patients. At JKKN College of Allied Health Sciences you can study nine UG courses, including Cardiac Technology, Medical Radiology and Imaging, Dialysis Therapy, Anaesthesia and Operation Theatre, Respiratory Technology and Physician Associates.",
      },
    },
    {
      "@type": "Question",
      name: "How is AHS different from nursing?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "While nursing focuses on patient care and bedside support, Allied Health Sciences covers specialised diagnostic and therapeutic roles like cardiac monitoring, radiology imaging, dialysis and operation theatre support. Both are valuable healthcare careers, but AHS offers more specialisation options.",
      },
    },
    {
      "@type": "Question",
      name: "Does JKKN AHS provide hostel for Coimbatore learners?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, JKKN AHS provides separate hostel facilities for boys and girls. Learners from Coimbatore can also opt for daily commute as the campus is just 2-2.5 hours away. College transport services are available.",
      },
    },
    {
      "@type": "Question",
      name: "How can I apply for admission at JKKN AHS?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can apply online through the official website at https://ahs.jkkn.ac.in/ or visit the campus directly. Enquiries for 2027-28 are open. Contact the admission office for guidance.",
      },
    },
    {
      "@type": "Question",
      name: "What are the fees for BSc allied health science in Tamil Nadu?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Management-quota tuition at JKKN College of Allied Health Sciences for 2026-27 is ₹1,70,000 a year for Cardiac Technology and Anaesthesia & OT Technology, ₹1,30,000 for Medical Radiology & Imaging and Physician Associates, ₹1,10,000 for Dialysis Therapy, Respiratory Technology, Critical Care and Emergency Medical Technologist, and ₹60,000 for Health Information Management. Government-quota fees are As Per Government Norm.",
      },
    },
    {
      "@type": "Question",
      name: "What is the salary after BSc allied health science?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "JKKN College of Allied Health Sciences publishes no audited salary figure for its graduates, so none is stated here. Pay differs by specialisation, hospital and country, and roles abroad generally pay more than the same role in India. A dedicated placement cell supports graduates with recruitment drives, interview preparation and guidance for roles abroad; it can give current, verifiable figures on request.",
      },
    },
    {
      "@type": "Question",
      name: "How many allied health science colleges are there in Coimbatore?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Coimbatore has 14+ allied health science colleges. JKKN College of Allied Health Sciences, located ~112 km from Coimbatore on NH-544, offers 9 UG programmes with 82 university-sanctioned seats, management-quota fees of ₹60,000 to ₹1,70,000 a year, and placement support.",
      },
    },
    {
      "@type": "Question",
      name: "What are the eligibility requirements for allied health science courses?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Under the Tamil Nadu 2026-27 allied health prospectus, you need a Class 12 pass with English and Physics, Chemistry and Biology (or Botany and Zoology), and must be 17 by 31 December of the admission year; NEET is not required. For eight of JKKN's nine courses the prospectus sets no minimum percentage. Health Information Management needs 50% (40% for BC, BCM, MBC, DNC, SC, SCA and ST candidates) and also accepts Commerce or Arts; Anaesthesia and Operation Theatre Technology also accepts Mathematics.",
      },
    },
    {
      "@type": "Question",
      name: "With so many colleges in Coimbatore, why should I choose JKKN AHS?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "JKKN AHS is affiliated to The Tamil Nadu Dr. M.G.R. Medical University and offers clinical training at partner hospitals and placement support, including guidance for roles abroad. The NH-544 location ensures easy weekend travel home. Coimbatore has 14+ allied health science colleges of its own.",
      },
    },
    {
      "@type": "Question",
      name: "How does Coimbatore's medical hub benefit JKKN AHS graduates?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Coimbatore is Tamil Nadu's second-largest medical hub with 40+ multi-specialty hospitals including KMCH, PSG Hospital, Ganga Hospital, and Sri Ramakrishna Hospital. JKKN AHS graduates benefit from this ecosystem through placement partnerships, clinical exposure visits, guest lectures from Coimbatore specialists, and a ready job market just 2 hours from campus.",
      },
    },
    {
      "@type": "Question",
      name: "Does proximity to Coimbatore International Airport benefit JKKN AHS learners?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, Coimbatore International Airport (CJB), ~101 km from campus, is an advantage for international placements. The placement cell guides graduates who want to work abroad; the college publishes no audited international placement figures. The airport connection makes travel easier, with flights to major cities and Gulf destinations.",
      },
    },
  ],
};

// The college is declared once, in src/app/layout.tsx. A city page adds one fact.
const educationalOrgSchema = {
  "@context": "https://schema.org",
  "@type": "CollegeOrUniversity",
  "@id": "https://ahs.jkkn.ac.in/#organization",
  // `name` repeated on purpose: Google merges by @id, but a validator reads each block
  // on its own and CollegeOrUniversity requires a name.
  name: "JKKN College of Allied Health Sciences",
  areaServed: { "@type": "City", name: "Coimbatore" },
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to Apply for Allied Health Science Admission at JKKN AHS",
  description: "Step-by-step admission process for BSc Allied Health Sciences at JKKN College of Allied Health Sciences, near Coimbatore.",
  totalTime: "P14D",
  step: [
    { "@type": "HowToStep", position: 1, name: "Check Eligibility", text: "Check that you have passed Class 12 with English and Physics, Chemistry and Biology (or Botany and Zoology) and will be 17 by 31 December of the admission year. Health Information Management needs 50% (40% for BC, BCM, MBC, DNC, SC, SCA and ST); the other courses set no minimum percentage." },
    { "@type": "HowToStep", position: 2, name: "Apply Online", text: "Visit https://www.jkkn.ai/apply/jkkn-admission-2026 and fill out the online application form with your personal and academic details." },
    { "@type": "HowToStep", position: 3, name: "Submit Documents", text: "Upload or submit 12th mark sheet, community certificate, Aadhaar card, passport-size photos, and transfer certificate." },
    { "@type": "HowToStep", position: 4, name: "Attend Counselling", text: "Attend the admission counselling session at JKKN campus or online. Select your preferred BSc programme from 9 available options." },
    { "@type": "HowToStep", position: 5, name: "Pay Fees & Confirm", text: "Complete fee payment to confirm your admission. Scholarship options are available for meritorious learners." },
    { "@type": "HowToStep", position: 6, name: "Join Campus", text: "Report to JKKN AHS campus at Komarapalayam on the designated date. Hostel and transport facilities available." },
  ],
};

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Allied Health Sciences Colleges in Coimbatore | JKKN AHS",
  url: "https://ahs.jkkn.ac.in/coimbatore",
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", "h2", ".snippet-answer", ".voice-answer", "[data-speakable]"],
  },
};

export default function CoimbatoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(educationalOrgSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }}
      />
      {children}
    </>
  );
}
