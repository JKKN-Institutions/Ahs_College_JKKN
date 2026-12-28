"use client";

import React, { useState } from 'react';
import { COURSE_FAQS } from "@/lib/course-faqs";
import Image from 'next/image';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { siteConfig } from '@/lib/site-config';
import {
    Clock, Users, Building2, Activity, ArrowRight, CheckCircle2,
    Download, Calendar, Laptop, Sparkles, Heart,
    Stethoscope, FileText, ChevronDown, Plus, Minus, UserCheck,
    Shield, Syringe, ClipboardList, UserCog, Microscope, HeartPulse
} from 'lucide-react';
import { Breadcrumb } from '@/components/Breadcrumb';
import AhsEnquiryForm from "@/components/lead/AhsEnquiryForm";
import { DEFAULT_PROGRAMME_BY_PAGE } from "@/lib/ahs-programmes";
import { PaCollegesTamilNadu } from "@/components/PaCollegesTamilNadu";
import { CourseQuickAnswer } from "@/components/CourseQuickAnswer";
import { CourseTopFacts } from "@/components/CourseTopFacts";
import { COURSE_QUICK_FACTS } from "@/lib/course-quick-facts";

const QUICK_FACTS = COURSE_QUICK_FACTS["physician-assistant"];

export default function PhysicianAssistant() {
    return (
        <div className="min-h-screen flex flex-col bg-[#fbfbee]">
            <Navbar />

            <main className="flex-grow pt-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
                    <Breadcrumb items={[
                        { label: 'Home', href: '/' },
                        { label: 'Departments', href: '/departments' },
                        { label: 'Physician Associate' }
                    ]} />
                </div>
                {/* The compact, course-selected form (tagged physician-assistant-top; lead option #4, 2026-11-10) moved from
                    under the course answer box into the hero on 2026-12-28, user's OK. AhsEnquiryForm itself is
                    unchanged, and #enquiry-form below is kept as it is. */}
                <HeroSection>
                    <div className="w-full max-w-xl mx-auto bg-[#0b6d41] rounded-xl sm:rounded-2xl p-3 sm:p-6">
                        <h2 className="mb-3 px-1 sm:px-0 sm:mb-4 text-xl sm:text-2xl font-bold text-white leading-snug">
                            {`Get ${QUICK_FACTS.heading} Fee & Admission Details`}
                        </h2>
                        <AhsEnquiryForm sourcePage="physician-assistant-top" defaultProgrammeId={DEFAULT_PROGRAMME_BY_PAGE["physician-assistant"]} compact />
                    </div>
                </HeroSection>
                <StatsSection />
                <CourseQuickAnswer facts={QUICK_FACTS} />
                <AboutSection />
                <EligibilitySection />
                <SyllabusSection />
                <CareerSection />
                <FacilitiesSection />
                <AdmissionProcessSection />
                <PaCollegesTamilNadu />
                <FAQSection />
                <CTASection />
                {/* City Pages Cross-Links */}
                <section className="py-12 px-4 md:px-8 lg:px-16 bg-[#f0f7f2]">
                  <div className="max-w-6xl mx-auto">
                    <h2 className="text-xl font-semibold text-[#0b6d41] mb-2">
                      Accessible from Nearby Cities
                    </h2>
                    <p className="text-sm text-gray-600 mb-6">
                      JKKN College is well-connected via NH-544 from major Tamil Nadu cities
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                      <Link href="/erode" className="px-4 py-3 bg-white rounded-xl border border-gray-100 text-sm font-medium text-gray-700 hover:border-[#0b6d41] hover:text-[#0b6d41] transition-colors text-center">Erode (~18 km)</Link>
                      <Link href="/namakkal" className="px-4 py-3 bg-white rounded-xl border border-gray-100 text-sm font-medium text-gray-700 hover:border-[#0b6d41] hover:text-[#0b6d41] transition-colors text-center">Namakkal district</Link>
                      <Link href="/salem" className="px-4 py-3 bg-white rounded-xl border border-gray-100 text-sm font-medium text-gray-700 hover:border-[#0b6d41] hover:text-[#0b6d41] transition-colors text-center">Salem (~57 km)</Link>
                      <Link href="/tiruppur" className="px-4 py-3 bg-white rounded-xl border border-gray-100 text-sm font-medium text-gray-700 hover:border-[#0b6d41] hover:text-[#0b6d41] transition-colors text-center">Tiruppur (~67 km)</Link>
                      <Link href="/coimbatore" className="px-4 py-3 bg-white rounded-xl border border-gray-100 text-sm font-medium text-gray-700 hover:border-[#0b6d41] hover:text-[#0b6d41] transition-colors text-center">Coimbatore (~112 km)</Link>
                    </div>
                  </div>
                </section>
                {/* Internal Cross-Links */}
                <section className="py-12 px-4 md:px-8 lg:px-16 bg-white/50">
                  <div className="max-w-6xl mx-auto">
                    <h2 className="text-xl font-semibold text-[#0b6d41] mb-6">Campus Facilities for Learners</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                      <a href="/lab" className="px-4 py-3 bg-white rounded-xl border border-gray-100 text-sm font-medium text-gray-700 hover:border-[#0b6d41] hover:text-[#0b6d41] transition-colors text-center">Learning Labs</a>
                      <a href="/library" className="px-4 py-3 bg-white rounded-xl border border-gray-100 text-sm font-medium text-gray-700 hover:border-[#0b6d41] hover:text-[#0b6d41] transition-colors text-center">Learning Commons</a>
                      <a href="/classroom" className="px-4 py-3 bg-white rounded-xl border border-gray-100 text-sm font-medium text-gray-700 hover:border-[#0b6d41] hover:text-[#0b6d41] transition-colors text-center">Learning Studios</a>
                      <a href="/hostel" className="px-4 py-3 bg-white rounded-xl border border-gray-100 text-sm font-medium text-gray-700 hover:border-[#0b6d41] hover:text-[#0b6d41] transition-colors text-center">Hostel</a>
                      <a href="/transport" className="px-4 py-3 bg-white rounded-xl border border-gray-100 text-sm font-medium text-gray-700 hover:border-[#0b6d41] hover:text-[#0b6d41] transition-colors text-center">Transport</a>
                      <a href="/food-court" className="px-4 py-3 bg-white rounded-xl border border-gray-100 text-sm font-medium text-gray-700 hover:border-[#0b6d41] hover:text-[#0b6d41] transition-colors text-center">Food Court</a>
                      <a href="/wifi" className="px-4 py-3 bg-white rounded-xl border border-gray-100 text-sm font-medium text-gray-700 hover:border-[#0b6d41] hover:text-[#0b6d41] transition-colors text-center">WiFi Campus</a>
                      <a href="/ambulance-service" className="px-4 py-3 bg-white rounded-xl border border-gray-100 text-sm font-medium text-gray-700 hover:border-[#0b6d41] hover:text-[#0b6d41] transition-colors text-center">Ambulance</a>
                    </div>
                  </div>
                </section>
            </main>

            {/* Related Programs */}
            <section className="py-12 px-4 bg-gray-50">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-2xl md:text-3xl font-bold text-[#0b6d41] text-center mb-8">
                        Explore Other Programs
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                        <Link href="/cardiac-technology" className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100 hover:shadow-md hover:border-[#0b6d41]/30 transition-all">
                            <p className="text-sm font-semibold text-gray-800">B.Sc Cardiac Technology</p>
                        </Link>
                        <Link href="/dialysis-technology" className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100 hover:shadow-md hover:border-[#0b6d41]/30 transition-all">
                            <p className="text-sm font-semibold text-gray-800">Bachelor of Dialysis Therapy Technology (B.DTT)</p>
                        </Link>
                        <Link href="/radiology-imaging-technology" className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100 hover:shadow-md hover:border-[#0b6d41]/30 transition-all">
                            <p className="text-sm font-semibold text-gray-800">Bachelor of Medical Radiology and Imaging Technology (B.MRIT)</p>
                        </Link>
                        <Link href="/operation-theatre-anaesthesia" className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100 hover:shadow-md hover:border-[#0b6d41]/30 transition-all">
                            <p className="text-sm font-semibold text-gray-800">Bachelor of Anaesthesia and Operation Theatre Technology (B.AOTT)</p>
                        </Link>
                        <Link href="/respiratory-therapy" className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100 hover:shadow-md hover:border-[#0b6d41]/30 transition-all">
                            <p className="text-sm font-semibold text-gray-800">Bachelor of Respiratory Technology (B.RT)</p>
                        </Link>
                        <Link href="/critical-care-technology" className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100 hover:shadow-md hover:border-[#0b6d41]/30 transition-all">
                            <p className="text-sm font-semibold text-gray-800">B.Sc Critical Care Technology</p>
                        </Link>
                        <Link href="/medical-record-science" className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100 hover:shadow-md hover:border-[#0b6d41]/30 transition-all">
                            <p className="text-sm font-semibold text-gray-800">Bachelor of Science in Health Information Management (B.Sc. HIM)</p>
                        </Link>
                        <Link href="/accident-emergency-care" className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100 hover:shadow-md hover:border-[#0b6d41]/30 transition-all">
                            <p className="text-sm font-semibold text-gray-800">Bachelor of Emergency Medical Technologist (Paramedic)</p>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Campus Facilities */}
            <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-xl sm:text-2xl font-bold text-[#002309] mb-6">Campus Facilities</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {[
                    { name: 'Learning Commons', href: '/library' },
                    { name: 'Learning Labs', href: '/lab' },
                    { name: 'Hostel', href: '/hostel' },
                    { name: 'Transport', href: '/transport' },
                    { name: 'Food Court', href: '/food-court' },
                    { name: 'Learning Studios', href: '/classroom' },
                    { name: 'Wi-Fi Campus', href: '/wifi' },
                    { name: 'Ambulance', href: '/ambulance-service' },
                    { name: 'Bank & Post Office', href: '/bank-post-office' },
                    { name: 'Contact Us', href: '/contact' },
                  ].map((f) => (
                    <Link key={f.href} href={f.href} className="text-center py-3 px-2 rounded-xl bg-[#f0f7f2] hover:bg-[#d4eadc] transition-colors text-sm font-medium text-[#0b6d41]">
                      {f.name}
                    </Link>
                  ))}
                </div>
              </div>
            </section>

            {/* DEP-34 - enquiry form. Posts to the CRM from the server; a browser cannot POST there */}
            {/* directly - the endpoint sends no Access-Control-Allow-Origin header. */}
            <section id="enquiry-form" className="bg-gradient-to-br from-[#0b6d41] to-[#12a15f] py-16 scroll-mt-24">
                <div className="max-w-3xl mx-auto px-4">
                    <h2 className="text-white text-2xl md:text-3xl font-black text-center mb-2">Talk to Our Admission Team</h2>
                    <p className="text-white/80 text-center text-sm mb-8">Fill your details, then call or WhatsApp our admission team right away.</p>
                    <AhsEnquiryForm sourcePage="physician-assistant" defaultProgrammeId={DEFAULT_PROGRAMME_BY_PAGE["physician-assistant"]} />
                </div>
            </section>

            <Footer />
        </div>
    );
}

// 1. Hero Section
function HeroSection({ children }: { children: React.ReactNode }) {
    return (
        <section className="bg-[#fbfbee] text-[#0b6d41] pt-2 pb-20 md:pt-6 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col lg:flex-row gap-5 lg:gap-12 items-start">
                <div className="w-full lg:w-1/2">
                    <span className="text-[#0b6d41] font-bold tracking-widest uppercase text-xs mb-4 block p-1 bg-[#0b6d41]/10 w-fit rounded">Allied Health Sciences</span>
                    <h1 className="text-3xl sm:text-4xl xl:text-5xl font-black mb-4 leading-tight">
                        Bachelor of <span className="text-[#0b6d41]">Physician Associates</span> (B.PA)
                    </h1>
                    <p className="text-base md:text-lg font-semibold text-gray-500 -mt-2 mb-4">Formerly B.Sc Physician Assistant</p>
                    <CourseTopFacts facts={QUICK_FACTS} />
                </div>
                <section aria-label="Admission enquiry" className="w-full lg:w-1/2 text-foreground">{children}</section>
            </div>
            <div className="max-w-7xl mx-auto px-4 mt-10 relative z-10 flex flex-col md:flex-row gap-12 items-center">
                <div className="md:w-1/2">
                    <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                        Embark on a rewarding healthcare career as a Physician Associate. Our comprehensive 3 Years + 1 Year Internship program prepares Learners to become skilled clinical professionals, mastering patient assessment, medical diagnosis support, therapeutic procedures, and comprehensive patient care across diverse medical specialties.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <a
                            href={siteConfig.admissionFormUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-3.5 bg-[#0b6d41] text-white rounded-full font-bold shadow-lg hover:bg-[#095c37] transition-all transform hover:-translate-y-1 inline-block"
                        >
                            Apply Now →
                        </a>
                        <button
                            onClick={() => {
                                const syllabusSection = document.getElementById('academic-curriculum');
                                syllabusSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            }}
                            className="px-8 py-3.5 bg-white text-[#0b6d41] border border-[#0b6d41]/20 rounded-full font-bold shadow-lg hover:bg-gray-50 transition-all"
                        >
                            View Learning Framework
                        </button>
                    </div>
                </div>
                <div className="md:w-1/2 w-full">
                    <div className="relative rounded-3xl overflow-hidden aspect-video shadow-2xl border-4 border-white group">
                        <Image
                            src="/allied health science main image8.webp"
                            alt="Physician Associate"
                            fill
                            priority
                            placeholder="blur"
                            blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiMwYjZkNDEiLz48L3N2Zz4="
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#064225] to-transparent opacity-40"></div>
                        <span className="absolute bottom-6 left-6 font-bold text-xl letter-spacing-wide text-white z-10">Physician Associate</span>
                    </div>
                </div>
            </div>
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[#ffde59]/10 -skew-x-12 transform origin-top translate-x-20 -z-0"></div>
        </section>
    );
}

// 2. Stats Section
function StatsSection() {
    const stats = [
        { label: "Years Duration", value: "3+1", icon: <Clock className="w-5 h-5" /> },
        { label: "Colleges in TN", value: String(QUICK_FACTS.total), icon: <Building2 className="w-5 h-5" /> },
        { label: "JKKN Seats", value: String(QUICK_FACTS.seats), icon: <Activity className="w-5 h-5" /> },
    ];

    return (
        <section className="relative z-20 -mt-10 px-4">
            <h2 className="sr-only">Program Highlights</h2>
            <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center text-center border-b-4 border-[#0b6d41]"
                    >
                        <div className="text-3xl md:text-4xl font-black text-[#0b6d41] mb-1">{stat.value}</div>
                        <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">{stat.label}</div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

// 3. About Section with Sidebar
function AboutSection() {
    return (
        <section className="py-24 max-w-7xl mx-auto px-4 flex flex-col lg:flex-row gap-16">
            <div className="lg:w-2/3">
                <span className="text-[#0b6d41] font-bold tracking-widest uppercase text-xs mb-2 block p-1 bg-[#0b6d41]/10 w-fit rounded">Program Overview</span>
                <h2 className="text-3xl font-black text-[#0b6d41] mb-6">What is Bachelor of Physician Associates (B.PA)?</h2>
                <div className="text-gray-600 leading-relaxed text-lg space-y-6 text-justify">
                    <p>
                        Bachelor of Physician Associates (B.PA) is a specialized undergraduate program designed to train healthcare professionals who work alongside physicians in diagnosing illnesses, developing treatment plans, and providing patient care. Physician Associates work under a doctor's supervision to examine patients and support diagnosis, treatment and patient care.
                    </p>
                    <p>
                        The learning framework covers clinical medicine fundamentals, patient assessment techniques, diagnostic reasoning, pharmacology, medical procedures, emergency care, surgical assistance, and patient management across various specialties. Learners gain expertise in physical examinations, ordering diagnostic tests, interpreting results, prescribing medications, and counseling patients.
                    </p>
                    <p>
                        With India's growing healthcare demands and shortage of physicians, especially in rural areas, Physician Associates play a crucial role in expanding healthcare delivery. Our program ensures graduates are equipped with clinical skills, medical knowledge, and professional competencies to excel in diverse healthcare settings.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mt-10">
                    {[
                        { title: "Clinical Excellence", icon: <Stethoscope />, desc: "Comprehensive patient care training" },
                        { title: "Diagnostic Skills", icon: <ClipboardList />, desc: "Patient assessment & diagnosis support" },
                        { title: "Hands-on Training", icon: <Shield />, desc: "1-year compulsory internship after 3 years of study" },
                        { title: "Expert Senior Learners", icon: <UserCog />, desc: "Learn from physicians & specialists" },
                    ].map((item, i) => (
                        <div key={i} className="flex gap-4 items-start p-4 bg-white rounded-xl hover:shadow-lg transition-all border border-gray-100">
                            <div className="p-3 bg-[#0b6d41]/10 rounded-lg text-[#0b6d41] shrink-0">
                                {React.cloneElement(item.icon as React.ReactElement<React.SVGProps<SVGSVGElement>>, { className: "w-5 h-5" })}
                            </div>
                            <div>
                                <h4 className="font-bold text-[#0b6d41]">{item.title}</h4>
                                <p className="text-sm text-gray-500">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="lg:w-1/3">
                <div className="bg-white border border-gray-200 rounded-3xl p-8 sticky top-24 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#0b6d41]/5 opacity-50 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                    <h3 className="text-xl font-bold mb-6 border-b border-gray-100 pb-4 text-[#0b6d41]">Quick Course Information</h3>
                    <ul className="space-y-4 text-sm">
                        {[
                            { label: "Duration", value: "3 + 1" },
                            { label: "Degree", value: "B.PA" },
                            { label: "Sanctioned Intake", value: "10 Seats" },
                            { label: "Seat list", value: `TNMGRMU ${QUICK_FACTS.listYear}` },
                            { label: "Affiliation", value: "TN Dr. M.G.R. Medical University" },
                            { label: "Fee", value: "Contact Us" },
                        ].map((item, i) => (
                            <li key={i} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                                <span className="text-gray-500 font-medium">{item.label}</span>
                                <span className="font-bold text-[#0b6d41]">{item.value}</span>
                            </li>
                        ))}
                    </ul>
                    <a href="#enquiry-form"
                        className="w-full mt-8 py-3 bg-[#0b6d41] text-white font-bold rounded-xl shadow-lg hover:bg-[#095c37] transition-all flex items-center justify-center gap-2">
                        <Download className="w-4 h-4" /> Request Brochure
                    </a>
                </div>
            </div>
        </section>
    );
}

// 4. Eligibility Section
function EligibilitySection() {
    return (
        <section className="py-20 bg-[#fbfbee]">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <span className="text-[#0b6d41] font-bold tracking-widest uppercase text-xs mb-2 p-1 bg-[#0b6d41]/5 rounded shadow-sm inline-block">Admission Requirements</span>
                    <h2 className="text-3xl font-black text-[#0b6d41]">Eligibility Criteria</h2>
                    <p className="text-gray-500 mt-2">Review the academic qualifications needed to apply for the Bachelor of Physician Associates (B.PA) program</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-white p-8 rounded-[2rem] shadow-xl border-l-[6px] border-[#ffde59]">
                        <h3 className="text-xl font-bold text-[#0b6d41] mb-6 flex items-center gap-3">
                            <Sparkles className="w-6 h-6 text-[#ffde59]" /> Academic Requirements
                        </h3>
                        <ul className="space-y-4">
                            {[
                                "Passed +2 or equivalent from a recognized board",
                                "Physics, Chemistry and Biology (or Botany and Zoology) as core subjects",
                                "No minimum percentage (TN allied prospectus 2026-27)",
                                "English as a compulsory subject in +2"
                            ].map((item, i) => (
                                <li key={i} className="flex gap-3 text-gray-600">
                                    <CheckCircle2 className="w-5 h-5 text-[#0b6d41] shrink-0" />
                                    <span>{item}</span>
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
                                "Age: Candidates must have completed 17 years of age on or before 31st December of the admission year",
                                "Valid entrance exam score (if applicable)",
                                "Medical fitness certificate from registered practitioner",
                                "Character certificate from last attended institution"
                            ].map((item, i) => (
                                <li key={i} className="flex gap-3 text-gray-600">
                                    <CheckCircle2 className="w-5 h-5 text-[#0b6d41] shrink-0" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

// 5. Syllabus Section
function SyllabusSection() {
    const [activeYear, setActiveYear] = useState('Year 1');
    const years = ['Year 1', 'Year 2', 'Year 3'];

    const syllabus = {
        'Year 1': {
            title: 'First Year',
            papers: [
                {
                    name: 'Paper 1: Anatomy + Applied Anatomy + Biochemistry (Anatomy 75% + Biochemistry 25%)',
                    tag: 'THEORY + PRACTICAL'
                },
                {
                    name: 'Paper 2: Physiology + Basic physics (Physiology 75% + Physics 25%)',
                    tag: 'THEORY + PRACTICAL'
                },
                {
                    name: 'Paper 3: Computer + English (Computer 50% + English 50%)',
                    tag: 'THEORY + PRACTICAL'
                }
            ]
        },
        'Year 2': {
            title: 'Second Year',
            papers: [
                {
                    name: 'Paper 1: General Medicine & Pharmacology',
                    tag: 'THEORY + PRACTICAL'
                },
                {
                    name: 'Paper 2: Pediatrics & Geriatrics, Clinical Microbiology',
                    tag: 'THEORY + PRACTICAL'
                },
                {
                    name: 'Paper 3: Obstetrics & Gynaecology, Surgery',
                    tag: 'THEORY + PRACTICAL'
                }
            ]
        },
        'Year 3': {
            title: 'Third Year',
            papers: [
                {
                    name: 'Paper 1: Cardiology & Cardiac Surgery, Neurology',
                    tag: 'THEORY + PRACTICAL'
                },
                {
                    name: 'Paper 2: Nephrology, Orthopedics, Pulmonology, Gastroenterology',
                    tag: 'THEORY + PRACTICAL'
                }
            ]
        }
    };

    return (
        <section id="academic-curriculum" className="py-24 max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
                <span className="text-[#0b6d41] font-bold tracking-widest uppercase text-xs mb-2">Academic Learning Framework</span>
                <h2 className="text-3xl font-black text-[#0b6d41]">Program Structure & Learning Pathway</h2>
                <p className="text-gray-500 mt-2">Comprehensive learning framework with strong foundation in clinical medicine and extensive practical training</p>
            </div>

            {/* Year Tabs */}
            <div className="mb-12 overflow-x-auto px-4 md:px-0">
                <div className="flex justify-center gap-4 bg-white p-2 rounded-full shadow-md w-fit mx-auto min-w-max">
                    {years.map(year => (
                        <button
                            key={year}
                            onClick={() => setActiveYear(year)}
                            className={`px-8 py-3 rounded-full font-bold transition-all whitespace-nowrap ${
                                activeYear === year
                                    ? 'bg-[#0b6d41] text-white shadow-lg'
                                    : 'text-gray-700 hover:bg-gray-100'
                            }`}
                        >
                            {year}
                        </button>
                    ))}
                </div>
            </div>

            {/* Curriculum Content */}
            <motion.div
                key={activeYear}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="flex justify-center"
            >
                <div className="w-full max-w-4xl">
                    {/* Year Title Header */}
                    <div className="bg-[#0b6d41] text-white px-8 py-5 rounded-t-3xl">
                        <h4 className="text-2xl font-bold">{(syllabus as any)[activeYear].title}</h4>
                    </div>

                    {/* Papers List */}
                    <div className="bg-[#fbfbee] rounded-b-3xl px-8 py-10 shadow-lg">
                        <div className="space-y-6">
                            {(syllabus as any)[activeYear].papers.map((paper: any, idx: number) => (
                                <div
                                    key={idx}
                                    className="flex items-start justify-between gap-6 group"
                                >
                                    {/* Paper Name with Purple Bullet */}
                                    <div className="flex items-start gap-3 md:gap-4 flex-1 min-w-0">
                                        <div className="w-3 h-3 rounded-full bg-purple-500 mt-1.5 shrink-0"></div>
                                        <p className="text-gray-800 font-medium leading-relaxed text-sm md:text-base break-words">
                                            {paper.name}
                                        </p>
                                    </div>

                                    {/* Tag */}
                                    <span className="px-3 md:px-4 py-2 bg-[#d4f4dd] text-[#0b6d41] text-[10px] md:text-xs font-bold rounded-lg whitespace-nowrap shrink-0">
                                        {paper.tag}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}

// 6. Career Section
function CareerSection() {
    const jobs = [
        { title: "Clinical Physician Associate", desc: "Provide direct patient care, conduct examinations, and assist physicians in diagnosis and treatment.", icon: <Stethoscope /> },
        { title: "Emergency Care Assistant", desc: "Work in emergency departments, assess critical patients, and provide immediate medical care.", icon: <HeartPulse /> },
        { title: "Surgical Assistant", desc: "Assist surgeons in operations, pre-operative care, and post-operative patient management.", icon: <UserCog /> },
        { title: "ICU/Critical Care Assistant", desc: "Monitor critically ill patients and support intensive care medical teams.", icon: <Activity /> },
        { title: "OPD Coordinator", desc: "Manage outpatient departments, conduct preliminary assessments, and coordinate patient flow.", icon: <ClipboardList /> },
        { title: "Community Health Officer", desc: "Provide primary healthcare in community settings and rural health programs.", icon: <Heart /> },
    ];

    return (
        <section className="bg-[#fbfbee] py-24 text-[#0b6d41]">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <span className="text-[#0b6d41] font-bold tracking-widest uppercase text-xs mb-2 block p-1 bg-[#0b6d41]/10 w-fit rounded inline-block">Future Pathways</span>
                <h2 className="text-3xl md:text-5xl font-black mb-4 text-[#0b6d41]">Career Opportunities</h2>
                <p className="text-gray-500 mb-16 max-w-3xl mx-auto">Bachelor of Physician Associates (B.PA) graduates enjoy diverse career paths across the healthcare sector</p>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {jobs.map((job, i) => (
                        <div key={i} className="bg-white border border-gray-100 p-8 rounded-2xl text-left hover:shadow-xl transition-all hover:-translate-y-2 shadow-sm">
                            <div className="w-12 h-12 bg-[#0b6d41] rounded-xl flex items-center justify-center mb-6 text-white">
                                {React.cloneElement(job.icon as React.ReactElement<any>, { className: "w-6 h-6" })}
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-[#0b6d41]">{job.title}</h3>
                            <p className="text-gray-600 text-sm leading-relaxed mb-4">{job.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
            {/* A-07, 2026-08-27. MEASURED: Google crawled this article once on 2026-06-01 and
                reports ZERO referring urls for it, and the course page it belongs to linked to it
                zero times. Rewriting was measured out - the nine articles are already 82-90
                percent unique and the most unique of them is one Google declined. The link is
                the lever. Anchored here because the article is about careers and salary. */}
            <div className="max-w-4xl mx-auto px-4 mt-14 text-center">
              <p className="text-gray-900">
                Want the full salary range, job roles and 2027 career outlook?{" "}
                <Link
                  href="/course-blog/physician-assistant-career-india"
                  className="font-bold text-[#0b6d41] underline underline-offset-4 hover:text-[#12a15f] transition-colors"
                >
                  Read our Bachelor of Physician Associates (B.PA) career guide
                </Link>
                .
              </p>
            </div>
        </section>
    );
}

// 7. Facilities Section
function FacilitiesSection() {
    return (
        <section className="py-24 max-w-7xl mx-auto px-4 text-center">
            <span className="text-[#0b6d41] font-bold tracking-widest uppercase text-xs mb-2 p-1 bg-[#0b6d41]/10 rounded inline-block">Infrastructure</span>
            <h2 className="text-3xl font-black text-[#0b6d41] mb-4">World-Class Facilities with Tie-up Hospitals</h2>
            <p className="text-gray-500 mb-12 max-w-3xl mx-auto">State-of-the-art infrastructure for hands-on experience with industry-standard clinical training</p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { title: "Clinical Skills Lab", color: "bg-[#0b6d41]", text: "text-white", desc: "Advanced patient simulation and examination training." },
                    { title: "Diagnostic Lab ", color: "bg-[#ffde59]", text: "text-[#0b6d41]", desc: "Laboratories including Anatomy, Physiology, Biochemistry, Microbiology, Pathology, Hematology" },
                    { title: "Emergency Care Unit ", color: "bg-[#163a4a]", text: "text-white", desc: "Emergency medicine and trauma care simulation." },
                    { title: "Digital Library", color: "bg-white", text: "text-[#0b6d41] border border-[#0b6d41]/10", desc: "Medical journals and clinical resources access." },
                ].map((fac, i) => (
                    <div key={i} className={`${fac.color} ${fac.text} rounded-[2rem] p-8 text-left h-full shadow-lg hover:shadow-2xl hover:scale-105 transition-all`}>
                        <h3 className="text-2xl font-black mb-6">{fac.title}</h3>
                        <p className={`text-sm opacity-90 leading-relaxed font-medium`}>{fac.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

// 8. Admission Process
function AdmissionProcessSection() {
    return (
        <section className="py-24 bg-[#fbfbee]">
            <div className="max-w-4xl mx-auto px-4 text-center mb-16">
                <span className="text-[#0b6d41] font-bold tracking-widest uppercase text-xs mb-2 p-1 bg-white rounded inline-block">How to Apply</span>
                <h2 className="text-3xl font-black text-[#0b6d41]">Admission Process</h2>
                <p className="text-gray-500 mt-2">Simple steps to begin your journey towards becoming a Physician Associate professional</p>
            </div>

            <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center relative gap-8">
                {/* Connecting Line (Desktop) */}
                <div className="hidden md:block absolute top-[2.5rem] left-0 w-full h-1 bg-gray-200 -z-10"></div>

                {[
                    { step: 1, title: "Online Application", desc: "Complete the online form and upload documents." },
                    { step: 2, title: "Document Verification", desc: "Submit originals for verification at office." },
                    { step: 3, title: "Counseling Session", desc: "Attend counseling about program details." },
                    { step: 4, title: "Fee Payment", desc: "Pay fees and complete enrollment." },
                ].map((item, i) => (
                    <div key={i} className="flex flex-col items-center text-center w-full md:w-1/4">
                        <div className="w-20 h-20 rounded-full bg-[#0b6d41] text-white flex items-center justify-center text-2xl font-black shadow-xl ring-8 ring-[#fbfbee] mb-6">
                            {item.step}
                        </div>
                        <h4 className="font-bold text-[#0b6d41] text-lg mb-2">{item.title}</h4>
                        <p className="text-sm text-gray-500 px-4">{item.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

// 9. FAQ Section
function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const faqs = COURSE_FAQS["physician-assistant"];

    return (
        <section className="py-20 max-w-3xl mx-auto px-4">
            <div className="text-center mb-12">
                <span className="text-[#0b6d41] font-bold tracking-widest uppercase text-xs mb-2 p-1 bg-white rounded inline-block">Common Questions</span>
                <h2 className="text-3xl font-black text-[#0b6d41]">Frequently Asked Questions</h2>
                <p className="text-gray-500 mt-2">Find answers to common questions about Bachelor of Physician Associates (B.PA) program</p>
            </div>

            <div className="space-y-4">
                {faqs.map((faq, i) => (
                    <div key={i} className="border border-gray-200 rounded-2xl overflow-hidden bg-white">
                        <h3 className="m-0 text-base">
                        <button
                            onClick={() => setOpenIndex(openIndex === i ? null : i)}
                            aria-expanded={openIndex === i}
                            className="w-full flex justify-between items-center p-6 text-left hover:bg-gray-50 transition-colors"
                        >
                            <span className="font-bold text-[#0b6d41]">{faq.q}</span>
                            {openIndex === i ? <Minus className="w-5 h-5 text-[#ffde59]" /> : <Plus className="w-5 h-5 text-gray-400" />}
                        </button>
                        </h3>
                        <div className={`faq-answer p-6 pt-0 text-gray-600 text-sm leading-relaxed ${openIndex === i ? "" : "hidden"}`}>
                                        {faq.a}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

// 10. CTA Section
function CTASection() {
    return (
        <section className="bg-white py-16">
            <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center justify-between text-[#0b6d41] text-center lg:text-left gap-8">
                <div>
                    <h2 className="text-3xl md:text-4xl font-black mb-2">Ready to Start Your Career as a Physician Associate?</h2>
                    <p className="font-medium opacity-90 text-[#0b6d41]">Join JKKN College and become a skilled clinical healthcare professional.</p>
                </div>
                <div className="flex flex-wrap gap-3 items-center justify-center shrink-0">
                    <a
                        href={siteConfig.admissionFormUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 md:px-8 py-3 bg-[#0b6d41] text-white rounded-full font-bold shadow-lg hover:bg-opacity-90 transition-colors whitespace-nowrap text-sm md:text-base"
                    >
                        Apply Now
                    </a>
                    <a
                        href="tel:+919345855001"
                        className="px-6 md:px-8 py-3 border-2 border-[#0b6d41] text-[#0b6d41] rounded-full font-bold hover:bg-[#0b6d41] hover:text-white transition-colors whitespace-nowrap text-sm md:text-base"
                    >
                        Contact Admissions
                    </a>
                    <Link href="/placements" className="px-4 md:px-6 py-2.5 md:py-3 border-2 border-[#0b6d41] text-[#0b6d41] rounded-full font-bold hover:bg-[#0b6d41] hover:text-white transition-colors whitespace-nowrap text-xs md:text-sm">
                        Placement Record
                    </Link>
                </div>
            </div>
        </section>
    );
}
