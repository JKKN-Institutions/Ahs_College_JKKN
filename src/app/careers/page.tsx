"use client";

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function CareersPage() {
    return (
        <div className="min-h-screen flex flex-col bg-[#fbfbee]">
            <Navbar />

            <main className="flex-grow pb-12">
                {/* Header Banner */}
                <section className="bg-[#0b6d41] py-12 px-4">
                    <div className="max-w-5xl mx-auto text-center">
                        <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
                            Careers at JKKN AHS
                        </h1>
                        <p className="text-white/80 text-base md:text-lg max-w-2xl mx-auto">
                            Join our team and help shape the next generation of allied health professionals.
                        </p>
                    </div>
                </section>

                {/* Jobs live on the main JKKN site (from MyJKKN); applications go to HR there. */}
                <section className="py-10 px-4">
                    <div className="max-w-5xl mx-auto">
                        <div className="rounded-xl border border-gray-200 bg-white p-6 text-center shadow-md md:p-10">
                            <h2 className="text-xl md:text-2xl font-bold text-[#0b6d41] mb-3">
                                Current openings
                            </h2>
                            <p className="text-gray-700 text-base max-w-xl mx-auto mb-6">
                                Open jobs at JKKN AHS and all JKKN institutions are on our main website. You can search by role and apply online there.
                            </p>
                            <a
                                href="https://www.jkkn.ac.in/careers"
                                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#0b6d41] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#095633]"
                            >
                                See open jobs and apply
                            </a>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
