import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Scholarships for 2027-28 Admission | JKKN Allied Health",
  description: "Scholarships available for BSc Allied Health Sciences learners at JKKN College — Trust Scholarship and Tamil Pudhalvan scheme details for 2027-28 admission.",
  path: "/scholarships",
  keywords: [
    "JKKN AHS scholarship 2027",
    "allied health science scholarship tamilnadu",
    "naan mudhalvan scholarship allied health",
    "trust scholarship jkkn",
    "BC MBC scholarship allied health sciences",
    "allied health science financial aid tamilnadu",
    "jkkn college scholarship",
    "bsc allied health scholarship komarapalayam",
  ],
});

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "JKKN Institutions", "item": "https://jkkn.ac.in/" },
    { "@type": "ListItem", "position": 2, "name": "Allied Health Sciences", "item": "https://ahs.jkkn.ac.in/" },
    { "@type": "ListItem", "position": 3, "name": "Scholarships", "item": "https://ahs.jkkn.ac.in/scholarships" }
  ]
};

export default function ScholarshipsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {children}
    </>
  );
}
