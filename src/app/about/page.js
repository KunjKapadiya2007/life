"use client";

import Image from "next/image";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function AboutUs() {
    return (
        <div className="min-h-screen bg-white">
            <Header />

            {/* Our Journey Section */}
            <section className="bg-white pt-16 md:pt-20 lg:pt-24 pb-16 lg:pb-24">
                <div className="max-w-6xl mx-auto px-6 lg:px-0">
                    <div className="grid lg:grid-cols-[minmax(0,470px)_minmax(0,1fr)] gap-10 lg:gap-14 items-center">
                        {/* Left Side - Text Content */}
                        <div className="space-y-6 text-left">
                            <p className="text-base font-medium text-[#4e4e4e] uppercase tracking-[0.3em]">Our Journey</p>
                            <h1 className="text-[40px] sm:text-[48px] lg:text-[56px] font-semibold text-[#1a1a1a] leading-[1.12]">
                                16 Years of Service and Counting
                            </h1>
                            <p className="text-lg text-[#3f3f3f] leading-[1.85] max-w-xl">
                                We have been dedicated to supporting families in Gujarat for over 15 years through various initiatives and community programs.
                            </p>
                            <div>
                                <button className="button-hover bg-[#c2171c] text-white px-12 py-3 rounded-md text-base font-semibold tracking-wide shadow-[0_18px_26px_-12px_rgba(194,23,28,.9)] hover:bg-[#a30c11]">
                                    Contact Now
                                </button>
                            </div>
                        </div>

                        {/* Right Side - Image Layout */}
                        <div className="grid grid-cols-2 gap-6 items-stretch">
                            {/* Large Main Image */}
                            <div className="col-span-2 md:col-span-1 md:row-span-2 rounded-[26px] overflow-hidden shadow-[0_45px_90px_-60px_rgba(15,23,42,.75)]">
                                <div className="relative w-full h-full min-h-[320px]">
                                    <Image
                                        src="/assets/Img/166.jpg"
                                        alt="Bride and groom performing ritual"
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 420px"
                                        priority
                                    />
                                </div>
                            </div>

                            {/* Small Top Image */}
                            <div className="rounded-[22px] overflow-hidden shadow-[0_35px_70px_-60px_rgba(15,23,42,.8)] border border-gray-100">
                                <div className="relative w-full h-full min-h-[180px]">
                                    <Image
                                        src="/assets/Img/237.jpg"
                                        alt="Celebration moment"
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 640px) 50vw, 260px"
                                    />
                                </div>
                            </div>

                            {/* Small Bottom Image */}
                            <div className="rounded-[22px] overflow-hidden shadow-[0_35px_70px_-60px_rgba(15,23,42,.8)] border border-gray-100">
                                <div className="relative w-full h-full min-h-[180px]">
                                    <Image
                                        src="/assets/Img/144.jpg"
                                        alt="Happy couple"
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 640px) 50vw, 260px"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bringing Families Together Section */}
            <section className="py-16 lg:py-20 bg-white">
                <div className="max-w-5xl mx-auto px-6 lg:px-0">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-center text-[34px] lg:text-[44px] font-semibold leading-snug text-[#1f1f1f] mb-14">
                            Bringing Families Together, Building Stronger Communities
                        </h2>
                        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                            {/* Our Vision Card */}
                            <div className="rounded-[26px] border border-gray-100 shadow-[0_45px_90px_-60px_rgba(15,23,42,.85)] p-8 lg:p-12 bg-white flex flex-col gap-4">
                                <div className="w-12 h-12 text-[#c32023]">
                                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-full h-full">
                                        <path d="M6 4h12v16H6z" strokeWidth="1.6" />
                                        <path d="M6 8h12M9 4v16" strokeWidth="1.6" />
                                    </svg>
                                </div>
                                <h3 className="text-[26px] font-semibold text-[#1f1f1f]">Our Vision</h3>
                                <p className="text-base text-[#4b5563] leading-relaxed">
                                    We aim to foster healthy families and relationships to create a more harmonious society.
                                </p>
                            </div>

                            {/* Our Mission Card */}
                            <div className="rounded-[26px] border border-gray-100 shadow-[0_45px_90px_-60px_rgba(15,23,42,.85)] p-8 lg:p-12 bg-white flex flex-col gap-4">
                                <div className="w-12 h-12 text-[#c32023]">
                                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-full h-full">
                                        <path d="M5 6l7-3 7 3v12l-7 3-7-3z" strokeWidth="1.6" strokeLinejoin="round" />
                                        <path d="M12 3v18" strokeWidth="1.5" strokeLinecap="round" />
                                    </svg>
                                </div>
                                <h3 className="text-[26px] font-semibold text-[#1f1f1f]">Our Mission</h3>
                                <p className="text-base text-[#4b5563] leading-relaxed">
                                    We provide counseling, mediation and support to nurture healthy marriages and prevent divorce.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Initiatives Section */}
            <section className="py-16 lg:py-24 bg-[#f8f5ef]">
                <div className="max-w-6xl mx-auto px-6 lg:px-0">
                    <div className="grid lg:grid-cols-[1.05fr,0.95fr] gap-12 items-start">
                        {/* Left Side - Text Content */}
                        <div className="space-y-6">
                            <p className="text-sm tracking-[0.35em] uppercase text-gray-500">Key Initiatives</p>
                            <h2 className="text-4xl lg:text-[52px] font-semibold text-[#1f1f1f] leading-tight">
                                Threads of Togetherness
                            </h2>
                            <p className="text-lg text-[#4b5563] leading-relaxed max-w-xl">
                                We undertake targeted marital counseling and mediation programs to foster understanding between husband and wives facing conflict.
                            </p>
                            <button className="button-hover bg-[#c32023] text-white px-9 py-3 rounded-md text-base font-semibold tracking-wide shadow-[0_20px_35px_-18px_rgba(195,32,35,.85)] hover:bg-[#a71215]">
                                Contact Now
                            </button>
                        </div>

                        {/* Right Side - Text Blocks */}
                        <div className="space-y-8">
                            {/* Top Text Block */}
                            <div className="relative pl-12">
                                <span className="absolute left-0 top-0 bottom-0 w-[3px] rounded-full bg-gradient-to-b from-[#c32023] via-[#c32023] to-transparent opacity-40" />
                                <p className="text-[#4b5563] text-base leading-relaxed">
                                    A progressive alliance system that verifies compatibility and provides support to bless daughter's marriages.
                                </p>
                            </div>

                            {/* Middle Text Block */}
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow text-[#c32023]">
                                    <svg viewBox="0 0 20 20" fill="currentColor" className="w-6 h-6">
                                        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-[26px] font-semibold text-[#1f1f1f] mb-2">5,000 Marriages and Beyond</h3>
                                    <p className="text-base text-[#4b5563] leading-relaxed">
                                        Through partnerships and community goodwill, we aim to facilitate thousands of happy lifelong unions.
                                    </p>
                                </div>
                            </div>

                            {/* Bottom Text Block */}
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow text-[#c32023]">
                                    <svg viewBox="0 0 20 20" fill="currentColor" className="w-6 h-6">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-[26px] font-semibold text-[#1f1f1f] mb-2">Making Bonds, Forging Ties</h3>
                                    <p className="text-base text-[#4b5563] leading-relaxed">
                                        We undertake targeted programs like the Police Family Support Center to resolve marital conflicts and safeguard marriages.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}