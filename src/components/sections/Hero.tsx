"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Play, CheckCircle2 } from 'lucide-react';
import EnquiryButton from '@/components/lead/EnquiryButton';
import AhsEnquiryForm from '@/components/lead/AhsEnquiryForm';
import HomeCoursePicker from '@/components/HomeCoursePicker';
import { siteConfig } from '@/lib/site-config';

export function Hero() {
    // Every figure here traces to a document. "50+ Hospital Partners" and "250+ Active
    // Learners" did not, and they survived the audit's text sweep because the claim was split
    // across two fields - a grep for "50+ hospital" never sees `value: '50+'` next to
    // `label: 'Hospital Partners'`. Caught on the live homepage after the fix shipped.
    const stats = [
        // src/lib/ahs-programmes.ts, matched against the live admission CRM form 2026-08-16
        { label: 'Specialized Programs', value: '9' },
        // TNMGRMU allied-health list entry #146; NIRF "UG [4 Years Program(s)] 82 82 82"
        { label: 'Sanctioned Seats', value: '82' },
        // NIRF: the award is a 4-year programme, 3 academic years plus the internship year
        { label: 'Years, Incl. Internship', value: '4' },
    ];

    return (
        <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#0b6d41] via-[#0a5f3a] to-[#085231]">
            {/* Glassmorphism overlay */}
            <div className="absolute inset-0 bg-[#0b6d41]/30 backdrop-blur-3xl"></div>

            {/* Soft gradient background elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[10%] right-[-5%] w-[35%] h-[35%] bg-white/5 rounded-full blur-[100px]"></div>
                <div className="absolute top-[30%] right-[20%] w-[30%] h-[30%] bg-[#0b6d41]/20 rounded-full blur-[100px]"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-16 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 sm:px-4 py-1.5 rounded-full text-white text-xs font-semibold mb-3 sm:mb-4 border border-white/30 shadow-lg">
                            <span className="bg-[#ffde59] text-[#0b6d41] px-2 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider">New</span>
                            <span>Admission Enquiries Open for 2027-28</span>
                        </div>

                        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-3xl xl:text-4xl font-black text-white leading-[1.2] mb-3 sm:mb-4">
                            Paramedical &amp; Allied Health Degree Courses in Komarapalayam — <span className="text-[#ffde59]">Shape Your Healthcare Career</span> at JKKN
                        </h1>

                        {/* Course cards right under the heading (2026-12-26, lib/home-courses.ts) */}
                        <div className="mb-6">
                          <HomeCoursePicker />
                        </div>

                        <p className="voice-answer text-sm sm:text-base text-white/90 mb-4 sm:mb-6 max-w-2xl leading-relaxed">
                            Join JKKN College of Allied Health Sciences and become a vital part of modern healthcare. 9 specialized UG programs, hospital training partnerships, and placement support.
                        </p>

                        {/* 2026-10-16: the call-back button leads; md and up also has the form card on the right */}
                        <p className="lg:hidden text-sm text-white/90 mb-3">Fill 3 details, then talk to our admission counsellor right away.</p>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                            {/* Call gate (user's choice 2026-11-04): form, then the dialer opens in the same tap. */}
                            <EnquiryButton
                                sourcePage="call-gate-home-hero"
                                intent="call"
                                fallbackHref={siteConfig.admissionFormUrl}
                                fallbackLabel="Enquire for 2027-28"
                                className="w-full sm:w-auto px-5 sm:px-6 py-2.5 bg-white text-[#0b6d41] rounded-full font-semibold transition-all hover:bg-white/90 hover:shadow-2xl hover:scale-105 flex items-center justify-center gap-2 text-sm min-h-[44px]"
                            >
                                Call Counsellor
                            </EnquiryButton>
                            <a
                                href="#programs"
                                className="w-full sm:w-auto px-5 sm:px-6 py-2.5 bg-white/20 backdrop-blur-md text-white rounded-full font-semibold transition-all hover:bg-white/30 border-2 border-white/40 hover:shadow-xl hover:scale-105 text-sm text-center flex items-center justify-center gap-2"
                            >
                                Explore Programs <ArrowRight className="w-4 h-4" />
                            </a>
                        </div>

                        <div className="mt-5 sm:mt-6 lg:mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.3 + index * 0.1 }}
                                >
                                    <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-white mb-1">{stat.value}</div>
                                    <div className="text-xs text-white font-medium leading-tight">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="relative mt-6 lg:mt-0"
                    >
                        {/* lg and up: the 3-box enquiry card takes the photo's place (2026-10-16) */}
                        {/* White card, mockup #7 (user's pick 2026-10-22): the form's own 3-step strip replaces the
                            old sub-line, so the heading sits straight above it. */}
                        <div className="hidden lg:block relative z-10 rounded-[20px] bg-white shadow-[0_18px_40px_rgba(3,40,22,0.35)] p-6 lg:p-7">
                            <h2 className="mb-4 text-xl lg:text-2xl font-bold text-[#032816] leading-snug">Get Allied Health course fee and admission details</h2>
                            <AhsEnquiryForm sourcePage="home-hero" compact bare />
                        </div>
                        <div className="lg:hidden relative z-10 rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_20px_40px_-12px_rgba(11,109,65,0.2)] border-4 sm:border-[6px] border-white/50 backdrop-blur-md max-w-sm lg:max-w-md mx-auto lg:mx-0">
                            <div className="aspect-[5/4] lg:aspect-[4/3] bg-gray-100 relative">
                                <Image
                                    src="/allied-health-science-hero.webp"
                                    alt="Allied Health Sciences — JKKN College of Allied Health Sciences, Komarapalayam"
                                    fill
                                    placeholder="blur"
                                    blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiMwYjZkNDEiLz48L3N2Zz4="
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-cover"
                                />
                            </div>
                        </div>

                        {/* Absolute positioned glass elements */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-4 -right-4 md:-top-6 md:-right-6 glass-card p-3 sm:p-4 rounded-xl sm:rounded-2xl z-20 hidden sm:block lg:hidden"
                        >
                            <div className="flex items-center gap-2 sm:gap-3">
                                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-secondary rounded-lg sm:rounded-xl flex items-center justify-center font-black text-primary text-xs sm:text-sm">✓</div>
                                <div>
                                    <div className="text-[10px] sm:text-xs font-bold text-gray-800 leading-none">University Affiliated</div>
                                    <div className="text-[8px] sm:text-[9px] text-gray-500 font-medium">Dr. M.G.R. Medical University</div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 20, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute -bottom-6 -left-6 md:-bottom-8 md:-left-8 glass-card p-3 sm:p-4 rounded-xl sm:rounded-2xl z-20 hidden sm:block lg:hidden"
                        >
                            <div className="flex items-center gap-2 sm:gap-3">
                                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-lg sm:rounded-xl flex items-center justify-center text-white text-lg sm:text-xl">🏆</div>
                                <div>
                                    <div className="text-[10px] sm:text-xs font-bold text-gray-800 leading-none">Placement Support</div>
                                    <div className="text-[8px] sm:text-[9px] text-gray-500 font-medium">Global Opportunities</div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>

                {/* University Info Card */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.3, ease: "easeOut" }}
                    className="mt-5 sm:mt-6 lg:mt-8 bg-white/95 backdrop-blur-xl rounded-xl sm:rounded-2xl shadow-2xl p-3 sm:p-4 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 border border-white/20"
                >
                    <div className="flex items-start gap-2 sm:gap-3">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-50 rounded-lg sm:rounded-xl flex items-center justify-center text-lg sm:text-xl shrink-0">
                            🎓
                        </div>
                        <div>
                            <h3 className="text-[10px] sm:text-xs font-bold text-[#1a5f7a] mb-0.5">University Affiliated</h3>
                            <p className="text-[#0b6d41] font-semibold text-[10px] sm:text-xs">TN Dr. M.G.R. Medical University</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-2 sm:gap-3">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-yellow-50 rounded-lg sm:rounded-xl flex items-center justify-center text-lg sm:text-xl shrink-0">
                            ⏱️
                        </div>
                        <div>
                            <h3 className="text-[10px] sm:text-xs font-bold text-[#1a5f7a] mb-0.5">Program Duration</h3>
                            <p className="text-gray-700 font-semibold text-[10px] sm:text-xs">3 Years + 1 Year Internship</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-2 sm:gap-3">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-50 rounded-lg sm:rounded-xl flex items-center justify-center text-lg sm:text-xl shrink-0">
                            💼
                        </div>
                        <div>
                            <h3 className="text-[10px] sm:text-xs font-bold text-[#1a5f7a] mb-0.5">Sanctioned Seats</h3>
                            <p className="text-gray-700 font-semibold text-[10px] sm:text-xs">82 across 9 courses</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-2 sm:gap-3">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-purple-50 rounded-lg sm:rounded-xl flex items-center justify-center text-lg sm:text-xl shrink-0">
                            📅
                        </div>
                        <div>
                            <h3 className="text-[10px] sm:text-xs font-bold text-[#1a5f7a] mb-0.5">Admission 2027-28</h3>
                            <p className="text-gray-700 font-semibold text-[10px] sm:text-xs">Enquiries Open</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
