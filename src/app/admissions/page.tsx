"use client";

import EnquirySection from "@/components/lead/EnquirySection";
import React, { useState } from 'react';
import { nodeText } from "@/lib/node-text";
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Breadcrumb } from '@/components/Breadcrumb';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '@/lib/site-config';
import {
    GraduationCap, TrendingUp, IndianRupee, Award, Hospital, Clock,
    CheckCircle2, FileText, Phone, Mail, MapPin, ArrowRight,
    Plus, Minus, AlertTriangle, Globe, Sparkles, Users,
    ClipboardList, Upload, UserCheck, Calendar, CreditCard,
    BookOpen, IdCard, Camera, Shield, Heart, Building2,
    Stethoscope, ChevronRight
} from 'lucide-react';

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

export default function AdmissionPage() {

    return (
        <div className="min-h-screen flex flex-col bg-[#fbfbee]">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />
            <Navbar />

            <main className="flex-grow pt-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Breadcrumb items={[
                        { label: 'Home', href: '/' },
                        { label: 'Admission 2027-28' }
                    ]} />
                </div>
                <HeroSection />
                <HighlightsSection />
                <ProgramsFeesSection />
                <EligibilitySection />
                <AdmissionProcessSection />
                <DocumentsSection />
                <ImportantDatesSection />
                <ScholarshipsSection />
                <WhyChooseSection />
                <FAQSection />
                <CTASection />
                <CrossLinksSection />
                {/* Enquiry form (user's call 2026-11-13): an admission page with no form of its own. */}
                <EnquirySection sourcePage="admissions" />
            </main>

            <Footer />
        </div>
    );
}

// 1. Hero Section
function HeroSection() {
    return (
        <section className="bg-gradient-to-br from-[#0b6d41] via-[#085231] to-[#042d1a] text-white py-16 md:py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5"></div>
            <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
                <span className="inline-block text-[#ffde59] font-bold tracking-widest uppercase text-xs mb-4 px-4 py-1.5 bg-white/10 rounded-full">
                    Admission 2027-28
                </span>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight">
                    Shape Your Future in<br />
                    <span className="text-[#ffde59]">Allied Health Sciences</span>
                </h1>
                <p className="text-white/90 text-base sm:text-lg md:text-xl max-w-3xl mx-auto mb-8 leading-relaxed">
                    9 Programs &bull; 82 Seats &bull; Placement Support &bull; TN Dr. MGR Medical University
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                        href={siteConfig.admissionFormUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-4 bg-white text-[#0b6d41] rounded-full font-bold shadow-lg hover:bg-[#ffde59] hover:text-[#042d1a] transition-all transform hover:-translate-y-1 inline-flex items-center justify-center gap-2 text-sm sm:text-base"
                    >
                        Apply Now <ArrowRight className="w-4 h-4" />
                    </a>
                    <a
                        href={`tel:${siteConfig.phone}`}
                        className="px-8 py-4 border-2 border-white/40 text-white rounded-full font-bold hover:bg-white/10 transition-all inline-flex items-center justify-center gap-2 text-sm sm:text-base"
                    >
                        <Phone className="w-4 h-4" /> Call Admissions
                    </a>
                </div>
            </div>
        </section>
    );
}

// 2. Highlights Section
function HighlightsSection() {
    const highlights = [
        { value: "9", label: "Programs", icon: <GraduationCap className="w-5 h-5" /> },
        { value: "₹60K-1.7L", label: "Annual Fees (MQ)", icon: <IndianRupee className="w-5 h-5" /> },
        { value: "82", label: "Sanctioned Seats", icon: <Award className="w-5 h-5" /> },
        { value: "2019", label: "Established", icon: <Sparkles className="w-5 h-5" /> },
        { value: "3+1 Yr", label: "Duration", icon: <Clock className="w-5 h-5" /> },
    ];

    return (
        <section className="relative z-20 -mt-8 px-4 pb-8">
            <h2 className="sr-only">Admission Highlights</h2>
            <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
                {highlights.map((item, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08 }}
                        className="bg-white rounded-2xl shadow-xl p-5 flex flex-col items-center text-center border-b-4 border-[#0b6d41]"
                    >
                        <div className="w-10 h-10 bg-[#0b6d41]/10 rounded-full flex items-center justify-center text-[#0b6d41] mb-2">
                            {item.icon}
                        </div>
                        <div className="text-xl md:text-2xl font-black text-[#0b6d41]">{item.value}</div>
                        <div className="text-xs font-bold text-gray-600 uppercase tracking-wider">{item.label}</div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

// 3. Programs & Fees Section
function ProgramsFeesSection() {
    const programs = [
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

    return (
        <section id="programs" className="py-16 md:py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <span className="text-[#0b6d41] font-bold tracking-widest uppercase text-xs mb-2 p-1 bg-[#0b6d41]/10 w-fit rounded inline-block">9 Specializations</span>
                    <h2 className="text-3xl md:text-4xl font-black text-[#0b6d41] mt-2">Programs & Fee Structure</h2>
                    <p className="text-gray-600 mt-3 max-w-2xl mx-auto text-sm sm:text-base">
                        All programs are affiliated to The Tamil Nadu Dr. M.G.R. Medical University, Chennai
                    </p>
                </div>

                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-[#0b6d41] text-white">
                                <th className="text-left py-4 px-6 rounded-tl-xl font-bold text-sm">Program</th>
                                <th className="text-center py-4 px-4 font-bold text-sm">Duration</th>
                                <th className="text-center py-4 px-4 font-bold text-sm">Annual Fee (MQ)</th>
                                <th className="text-center py-4 px-4 font-bold text-sm">Sanctioned Seats</th>
                                <th className="text-center py-4 px-6 rounded-tr-xl font-bold text-sm">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {programs.map((prog, i) => (
                                <tr key={i} className={`border-b border-gray-100 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'} hover:bg-[#0b6d41]/5 transition-colors`}>
                                    <td className="py-4 px-6">
                                        <Link href={prog.href} className="font-semibold text-gray-900 hover:text-[#0b6d41] transition-colors text-sm">
                                            {prog.name}
                                        </Link>
                                    </td>
                                    <td className="py-4 px-4 text-center text-sm text-gray-600">{prog.duration}</td>
                                    <td className="py-4 px-4 text-center font-bold text-[#0b6d41] text-sm">{prog.fee}</td>
                                    <td className="py-4 px-4 text-center text-sm text-gray-600">{prog.seats}</td>
                                    <td className="py-4 px-6 text-center">
                                        <div className="flex gap-2 justify-center">
                                            <Link href={prog.href} className="text-xs font-bold text-[#0b6d41] hover:underline">
                                                View Details
                                            </Link>
                                            <span className="text-gray-300">|</span>
                                            <a
                                                href={siteConfig.admissionFormUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-xs font-bold text-[#0b6d41] hover:underline"
                                            >
                                                Apply
                                            </a>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Mobile Cards */}
                <div className="md:hidden space-y-3">
                    {programs.map((prog, i) => (
                        <div key={i} className="bg-white rounded-xl border-l-4 border-[#0b6d41] shadow-sm p-4">
                            <Link href={prog.href} className="font-bold text-[#0b6d41] text-sm mb-2 block hover:underline">
                                {prog.name}
                            </Link>
                            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600 mb-3">
                                <span>{prog.duration}</span>
                                <span className="font-bold text-[#0b6d41]">{prog.fee}/yr</span>
                                <span>Seats: {prog.seats}</span>
                            </div>
                            <div className="flex gap-3">
                                <Link href={prog.href} className="text-xs font-bold text-[#0b6d41] hover:underline">
                                    View Details →
                                </Link>
                                <a
                                    href={siteConfig.admissionFormUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs font-bold text-white bg-[#0b6d41] px-3 py-1 rounded-full hover:bg-[#085231] transition-colors"
                                >
                                    Apply Now
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// 4. Eligibility Section
function EligibilitySection() {
    return (
        <section id="eligibility" className="py-16 md:py-20 bg-[#fbfbee]">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <span className="text-[#0b6d41] font-bold tracking-widest uppercase text-xs mb-2 p-1 bg-[#0b6d41]/5 rounded shadow-sm inline-block">Who Can Apply</span>
                    <h2 className="text-3xl md:text-4xl font-black text-[#0b6d41] mt-2">Eligibility Criteria</h2>
                    <p className="text-gray-600 mt-3 text-sm sm:text-base">Requirements to apply for BSc Allied Health Sciences programs</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    <div className="bg-white p-8 rounded-[2rem] shadow-xl border-l-[6px] border-[#ffde59]">
                        <h3 className="text-xl font-bold text-[#0b6d41] mb-6 flex items-center gap-3">
                            <Sparkles className="w-6 h-6 text-[#ffde59]" /> Academic Requirements
                        </h3>
                        <ul className="space-y-4">
                            {[
                                "Passed +2 or equivalent from a recognized board",
                                "Physics, Chemistry and Biology (or Botany and Zoology) as core subjects. Anaesthesia and Operation Theatre also accepts Mathematics; Health Information Management also accepts Commerce or Arts",
                                "English as a compulsory subject in +2",
                                "Minimum marks as per the TN allied prospectus 2026-27 (see below)"
                            ].map((item, i) => (
                                <li key={i} className="flex gap-3 text-gray-700">
                                    <CheckCircle2 className="w-5 h-5 text-[#0b6d41] shrink-0 mt-0.5" />
                                    <span className="text-sm">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="bg-white p-8 rounded-[2rem] shadow-xl border-l-[6px] border-[#0b6d41]">
                        <h3 className="text-xl font-bold text-[#0b6d41] mb-6 flex items-center gap-3">
                            <FileText className="w-6 h-6 text-[#0b6d41]" /> Additional Requirements
                        </h3>
                        <ul className="space-y-4">
                            {[
                                "Age: 17 years or above as on 31st December of the admission year",
                                "NEET score is NOT mandatory — merit-based admission",
                                "NRI and international candidates are eligible",
                                "Medical fitness certificate from registered practitioner"
                            ].map((item, i) => (
                                <li key={i} className="flex gap-3 text-gray-700">
                                    <CheckCircle2 className="w-5 h-5 text-[#0b6d41] shrink-0 mt-0.5" />
                                    <span className="text-sm">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Category Cutoff Badges */}
                <div className="flex flex-wrap justify-center gap-4 mt-10">
                    {[
                        { category: "8 courses, all categories", cutoff: "Pass", color: "bg-[#0b6d41]" },
                        { category: "Health Information Management, OC", cutoff: "50%", color: "bg-[#085231]" },
                        { category: "HIM, BC / MBC / SC / ST", cutoff: "40%", color: "bg-[#042d1a]" },
                    ].map((item, i) => (
                        <div key={i} className={`${item.color} text-white px-6 py-3 rounded-full font-bold text-sm flex items-center gap-2`}>
                            <span>{item.category}</span>
                            <span className="bg-white/20 px-3 py-0.5 rounded-full text-xs">{item.cutoff}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// 5. Admission Process Section
function AdmissionProcessSection() {
    const steps = [
        { step: 1, title: "Check Eligibility", desc: "Verify your +2 marks and subject requirements", icon: <ClipboardList className="w-5 h-5" /> },
        { step: 2, title: "Apply Online", desc: "Complete the application form at https://www.jkkn.ai/apply/jkkn-admission-2026", icon: <FileText className="w-5 h-5" /> },
        { step: 3, title: "Upload Documents", desc: "Submit scanned copies of all required documents", icon: <Upload className="w-5 h-5" /> },
        { step: 4, title: "Verification", desc: "Original documents verified by admission office", icon: <UserCheck className="w-5 h-5" /> },
        { step: 5, title: "Counseling", desc: "Attend merit-based counseling and seat allotment", icon: <Users className="w-5 h-5" /> },
        { step: 6, title: "Fee Payment", desc: "Pay admission fees and complete enrollment", icon: <CreditCard className="w-5 h-5" /> },
    ];

    return (
        <section id="process" className="py-16 md:py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <span className="text-[#0b6d41] font-bold tracking-widest uppercase text-xs mb-2 p-1 bg-[#0b6d41]/10 w-fit rounded inline-block">Step by Step</span>
                    <h2 className="text-3xl md:text-4xl font-black text-[#0b6d41] mt-2">Admission Process</h2>
                    <p className="text-gray-600 mt-3 text-sm sm:text-base">Simple 6-step process to join JKKN Allied Health Sciences</p>
                </div>

                {/* Desktop: Horizontal Stepper */}
                <div className="hidden md:block">
                    <div className="relative max-w-6xl mx-auto">
                        {/* Connecting Line */}
                        <div className="absolute top-10 left-[8%] right-[8%] h-0.5 border-t-2 border-dashed border-[#0b6d41]/30"></div>

                        <div className="grid grid-cols-6 gap-4">
                            {steps.map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex flex-col items-center text-center relative z-10"
                                >
                                    <div className="w-20 h-20 rounded-full bg-[#0b6d41] text-white flex items-center justify-center shadow-lg ring-4 ring-white mb-4">
                                        {item.icon}
                                    </div>
                                    <h4 className="font-bold text-[#0b6d41] text-sm mb-1">{item.title}</h4>
                                    <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Mobile: Vertical Timeline */}
                <div className="md:hidden max-w-md mx-auto">
                    <div className="relative">
                        {/* Vertical Line */}
                        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-[#0b6d41]/20"></div>

                        <div className="space-y-6">
                            {steps.map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.08 }}
                                    className="flex gap-4 relative"
                                >
                                    <div className="w-12 h-12 rounded-full bg-[#0b6d41] text-white flex items-center justify-center shadow-md shrink-0 z-10 text-sm font-bold">
                                        {item.step}
                                    </div>
                                    <div className="pt-2">
                                        <h4 className="font-bold text-[#0b6d41] text-sm">{item.title}</h4>
                                        <p className="text-xs text-gray-600 mt-1">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

// 6. Documents Section
function DocumentsSection() {
    const documents = [
        { name: "10th Marksheet", desc: "Original + 2 photocopies", icon: <BookOpen className="w-5 h-5" /> },
        { name: "12th Marksheet", desc: "Original + 2 photocopies", icon: <BookOpen className="w-5 h-5" /> },
        { name: "Transfer Certificate", desc: "From last attended institution", icon: <FileText className="w-5 h-5" /> },
        { name: "Community Certificate", desc: "For category-based reservation", icon: <IdCard className="w-5 h-5" /> },
        { name: "Income Certificate", desc: "For scholarship eligibility", icon: <FileText className="w-5 h-5" /> },
        { name: "Passport Photos", desc: "6 recent passport-size photos", icon: <Camera className="w-5 h-5" /> },
        { name: "Aadhaar Card", desc: "Original + photocopy", icon: <IdCard className="w-5 h-5" /> },
        { name: "Medical Fitness Certificate", desc: "From a registered practitioner", icon: <Heart className="w-5 h-5" /> },
        { name: "Conduct Certificate", desc: "From last attended institution", icon: <Shield className="w-5 h-5" /> },
        { name: "Migration Certificate", desc: "If from other state/university", icon: <FileText className="w-5 h-5" /> },
    ];

    return (
        <section id="documents" className="py-16 md:py-20 bg-[#fbfbee]">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <span className="text-[#0b6d41] font-bold tracking-widest uppercase text-xs mb-2 p-1 bg-[#0b6d41]/5 rounded shadow-sm inline-block">Checklist</span>
                    <h2 className="text-3xl md:text-4xl font-black text-[#0b6d41] mt-2">Required Documents</h2>
                    <p className="text-gray-600 mt-3 text-sm sm:text-base">Keep these documents ready before applying</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
                    {documents.map((doc, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05 }}
                            className="bg-white rounded-xl p-4 flex items-start gap-3 shadow-sm border border-gray-100 hover:shadow-md hover:border-[#0b6d41]/20 transition-all"
                        >
                            <div className="w-10 h-10 bg-[#0b6d41]/10 rounded-lg flex items-center justify-center text-[#0b6d41] shrink-0">
                                {doc.icon}
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 text-sm">{doc.name}</h4>
                                <p className="text-xs text-gray-500 mt-0.5">{doc.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// 7. Important Dates Section
function ImportantDatesSection() {
    // 2026-12-23: was four "To Be Announced" rows (one an "Early Bird Deadline" the college never set) and "Classes
    // Commence August 2026". The dates are the Tamil Nadu Selection Committee's own: window from the 2026-27
    // prospectus and its extension notice, allotment dates from the notice titles on tnmedicalselection.net.
    const dates = [
        { event: "2027-28 government-quota counselling", date: "Not announced yet (checked 23 Dec 2026)" },
        { event: "2026-27 online application", date: "21 June to 12 July 2026" },
        { event: "2026-27 seat allotment lists", date: "3 and 21 September, 27 and 29 October 2026; stray list 11 November" },
        { event: "Classes for 2027-28", date: "As per your allotment order or JKKN admission letter" },
        { event: "Management-quota admission at JKKN", date: "Enquiries open for 2027-28" },
    ];

    return (
        <section className="py-16 md:py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4">
                <div className="text-center mb-12">
                    <span className="text-[#0b6d41] font-bold tracking-widest uppercase text-xs mb-2 p-1 bg-[#0b6d41]/10 w-fit rounded inline-block">Admission 2027-28</span>
                    <h2 className="text-3xl md:text-4xl font-black text-[#0b6d41] mt-2">Important Dates</h2>
                </div>

                {/* Warning Banner */}
                <div className="bg-[#ffde59]/20 border border-[#ffde59] rounded-xl p-4 mb-8 flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-[#b8860b] shrink-0 mt-0.5" />
                    <div>
                        <p className="text-sm font-bold text-[#b8860b]">Dates subject to change</p>
                        <p className="text-xs text-[#b8860b]/80 mt-1">
                            Contact the admission office at <a href={`tel:${siteConfig.phone}`} className="underline font-bold">{siteConfig.phone}</a> for the latest schedule. Official dates: tnmedicalselection.net.
                        </p>
                    </div>
                </div>

                <div className="space-y-4">
                    {dates.map((item, i) => (
                        <div key={i} className="bg-[#fbfbee] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 border border-gray-100">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 shrink-0 bg-[#0b6d41] rounded-full flex items-center justify-center text-white font-bold text-sm">
                                    {i + 1}
                                </div>
                                <span className="font-semibold text-gray-900 text-sm">{item.event}</span>
                            </div>
                            <span className="text-sm font-bold text-[#0b6d41] sm:text-right">
                                {item.date}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// 8. Scholarships Section
function ScholarshipsSection() {
    const scholarships = [
        {
            title: "Trust Scholarship (Merit Based)",
            desc: "Available for BC/MBC/DNC/BCM category AHS Learners based on academic merit. Applicable across all Allied Health Sciences branches.",
            highlights: ["₹5,000 – ₹10,000 per year", "Merit Quota & General Quota", "All AHS branches eligible"],
            color: "border-[#0b6d41]",
            icon: <Building2 className="w-6 h-6" />
        },
        {
            title: "Tamil Pudhalvan Scheme",
            desc: "Government of Tamil Nadu scheme for boys of all communities who studied in Tamil Medium Government or Government-Aided Schools from Class 6 to 12.",
            highlights: ["₹1,000 per month", "For boys", "Tamil Medium Govt / Govt Aided School (Class 6–12)"],
            color: "border-[#ffde59]",
            icon: <Award className="w-6 h-6" />
        },
        {
            title: "Financial Support",
            desc: "Flexible payment options and education loan assistance to ensure no deserving Learner is denied quality healthcare education.",
            highlights: ["Installment payment facility", "Education loan assistance", "Contact admissions for details"],
            color: "border-[#085231]",
            icon: <Heart className="w-6 h-6" />
        },
    ];

    return (
        <section className="py-16 md:py-20 bg-[#fbfbee]">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <span className="text-[#0b6d41] font-bold tracking-widest uppercase text-xs mb-2 p-1 bg-[#0b6d41]/5 rounded shadow-sm inline-block">Financial Aid</span>
                    <h2 className="text-3xl md:text-4xl font-black text-[#0b6d41] mt-2">Scholarships & Fee Support</h2>
                    <p className="text-gray-600 mt-3 text-sm sm:text-base">Making quality healthcare education accessible to all</p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {scholarships.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={`bg-white p-6 rounded-2xl shadow-md border-t-4 ${item.color} hover:shadow-xl transition-all`}
                        >
                            <div className="w-12 h-12 bg-[#0b6d41]/10 rounded-xl flex items-center justify-center text-[#0b6d41] mb-4">
                                {item.icon}
                            </div>
                            <h3 className="text-lg font-bold text-[#0b6d41] mb-3">{item.title}</h3>
                            <p className="text-sm text-gray-600 mb-4 leading-relaxed">{item.desc}</p>
                            <ul className="space-y-2">
                                {item.highlights.map((h, j) => (
                                    <li key={j} className="flex items-center gap-2 text-xs text-gray-700">
                                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0b6d41] shrink-0" />
                                        {h}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// 9. Why Choose Section
function WhyChooseSection() {
    const usps = [
        { title: "70+ Year Legacy", desc: "Part of JKKN Educational Institutions with over 70 years of excellence in education across 10 institutions.", icon: <Award className="w-6 h-6" /> },
        { title: "Partner Hospital Training", desc: "Clinical postings at partner hospitals during the course and the one-year internship. The admission office can give the current list in writing.", icon: <Hospital className="w-6 h-6" /> },
        { title: "Placement Support", desc: "Dedicated placement cell running recruitment drives with partner hospitals and guiding graduates who want to work abroad.", icon: <TrendingUp className="w-6 h-6" /> },
        { title: "Global Opportunities", desc: "The placement cell guides graduates who want to work abroad. The college publishes no audited international placement figures.", icon: <Globe className="w-6 h-6" /> },
        { title: "University Affiliated", desc: <>{"Affiliated to The Tamil Nadu Dr. M.G.R. Medical University, Chennai. The university lists these courses under J.K.K. Nattraja Dental College & Hospital (code 825), an institution NAAC accredited with an A grade. AISHE code C-49058. "}<Link href="/approvals" className="text-[#0b6d41] font-semibold hover:underline">Approvals and official data</Link></>, icon: <Sparkles className="w-6 h-6" /> },
        { title: "Clinical Exposure", desc: "2000+ hours of hands-on clinical training across partnered hospitals with expert supervision.", icon: <Stethoscope className="w-6 h-6" /> },
    ];

    return (
        <section className="py-16 md:py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <span className="text-[#0b6d41] font-bold tracking-widest uppercase text-xs mb-2 p-1 bg-[#0b6d41]/10 w-fit rounded inline-block">The JKKN Advantage</span>
                    <h2 className="text-3xl md:text-4xl font-black text-[#0b6d41] mt-2">Why Choose JKKN?</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {usps.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.08 }}
                            className="bg-[#fbfbee] rounded-2xl p-6 border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all"
                        >
                            <div className="w-12 h-12 bg-[#0b6d41] rounded-xl flex items-center justify-center text-white mb-4">
                                {item.icon}
                            </div>
                            <h3 className="text-lg font-bold text-[#0b6d41] mb-2">{item.title}</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// 10. FAQ Section
function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

        const faqs = ADMISSION_FAQS;
    return (
        <section className="py-16 md:py-20 bg-[#fbfbee]">
            <div className="max-w-3xl mx-auto px-4">
                <div className="text-center mb-12">
                    <span className="text-[#0b6d41] font-bold tracking-widest uppercase text-xs mb-2 p-1 bg-[#0b6d41]/5 rounded shadow-sm inline-block">Admission Queries</span>
                    <h2 className="text-3xl md:text-4xl font-black text-[#0b6d41] mt-2">Frequently Asked Questions</h2>
                </div>

                <div className="space-y-3">
                    {faqs.map((faq, i) => (
                        <div key={i} className="border border-gray-200 rounded-2xl overflow-hidden bg-white">
                            <h3 className="m-0 text-base">
                                <button
                                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                    aria-expanded={openIndex === i}
                                    className="w-full flex justify-between items-center p-5 text-left hover:bg-gray-50 transition-colors"
                                >
                                    <span className="font-bold text-[#0b6d41] text-sm pr-4">{faq.q}</span>
                                    {openIndex === i ? <Minus className="w-5 h-5 text-[#ffde59] shrink-0" /> : <Plus className="w-5 h-5 text-gray-400 shrink-0" />}
                                </button>
                            </h3>
                            <div className={`faq-answer p-5 pt-0 text-gray-600 text-sm leading-relaxed ${openIndex === i ? "" : "hidden"}`}>
                                            {faq.a}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// 11. CTA Section
function CTASection() {
    return (
        <section className="bg-gradient-to-br from-[#0b6d41] via-[#085231] to-[#042d1a] py-16 text-white">
            <div className="max-w-5xl mx-auto px-4 text-center">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-4">
                    Ready to Begin Your Healthcare Career?
                </h2>
                <p className="text-white/80 mb-8 max-w-2xl mx-auto text-sm sm:text-base">
                    Join 9 UG Allied Health Sciences programs at JKKN College. Enquiries are open for the 2027-28 batch.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                    <a
                        href={siteConfig.admissionFormUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-4 bg-white text-[#0b6d41] rounded-full font-bold shadow-lg hover:bg-[#ffde59] hover:text-[#042d1a] transition-all inline-flex items-center justify-center gap-2 text-sm sm:text-base"
                    >
                        Apply Now <ArrowRight className="w-4 h-4" />
                    </a>
                    <a
                        href={`tel:${siteConfig.phone}`}
                        className="px-8 py-4 border-2 border-white/40 rounded-full font-bold hover:bg-white/10 transition-all inline-flex items-center justify-center gap-2 text-sm sm:text-base"
                    >
                        <Phone className="w-4 h-4" /> {siteConfig.phone}
                    </a>
                    <a
                        href={`mailto:${siteConfig.email}`}
                        className="px-8 py-4 border-2 border-white/40 rounded-full font-bold hover:bg-white/10 transition-all inline-flex items-center justify-center gap-2 text-sm sm:text-base"
                    >
                        <Mail className="w-4 h-4" /> Email Us
                    </a>
                </div>

                <div className="flex items-center justify-center gap-2 text-white/60 text-xs sm:text-sm">
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span>JKKN College of Allied Health Sciences, NH-544, Komarapalayam, Namakkal, Tamil Nadu 638183</span>
                </div>
            </div>
        </section>
    );
}

// 12. Cross Links Section
function CrossLinksSection() {
    const programs = [
        { name: "Cardiac Technology", href: "/cardiac-technology" },
        { name: "Dialysis Therapy Technology", href: "/dialysis-technology" },
        { name: "Medical Radiology and Imaging", href: "/radiology-imaging-technology" },
        { name: "Anaesthesia & OT", href: "/operation-theatre-anaesthesia" },
        { name: "Respiratory Technology", href: "/respiratory-therapy" },
        { name: "Physician Associate", href: "/physician-assistant" },
        { name: "Critical Care", href: "/critical-care-technology" },
        { name: "Health Information Management", href: "/medical-record-science" },
        { name: "Emergency Medical Technologist", href: "/accident-emergency-care" },
    ];

    const facilities = [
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

    return (
        <section className="py-12 px-4 bg-gray-50">
            <div className="max-w-6xl mx-auto space-y-10">
                {/* Programs */}
                <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#0b6d41] mb-4">Explore Our Programs</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                        {programs.map((p) => (
                            <Link
                                key={p.href}
                                href={p.href}
                                className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100 hover:shadow-md hover:border-[#0b6d41]/30 transition-all"
                            >
                                <p className="text-sm font-semibold text-gray-800">{p.name}</p>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Facilities */}
                <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#0b6d41] mb-4">Campus Facilities</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                        {facilities.map((f) => (
                            <Link
                                key={f.href}
                                href={f.href}
                                className="text-center py-3 px-2 rounded-xl bg-[#f0f7f2] hover:bg-[#d4eadc] transition-colors text-sm font-medium text-[#0b6d41]"
                            >
                                {f.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
