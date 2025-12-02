"use client";

import Image from "next/image";
import Link from "next/link";
import {useRouter} from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function Footer() {

    const router = useRouter();
    const [galleryImages, setGalleryImages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchGallery = async () => {
            try {
                setLoading(true);
                const response = await api.getGallery();
                
                // Handle different response formats (same logic as gallery page)
                let imageItems = [];
                
                if (Array.isArray(response)) {
                    imageItems = response;
                } else if (response && Array.isArray(response.data)) {
                    imageItems = response.data;
                } else if (response && response.success && Array.isArray(response.data)) {
                    imageItems = response.data;
                } else if (response && Array.isArray(response.images)) {
                    imageItems = response.images;
                } else if (response && Array.isArray(response.gallery)) {
                    imageItems = response.gallery;
                } else if (response && Array.isArray(response.galleries)) {
                    imageItems = response.galleries;
                } else if (response && typeof response === 'object' && !Array.isArray(response)) {
                    imageItems = [response];
                } else {
                    imageItems = [];
                }
                
                // Extract image URLs
                const images = imageItems.map((item) => {
                    if (typeof item === "string") {
                        return item;
                    }
                    return item.image || 
                           item.url || 
                           item.thumbnail || 
                           item.thumb || 
                           item.imageUrl || 
                           item.img || 
                           item.path ||
                           item.src ||
                           "";
                }).filter(Boolean);
                
                // Get first 6 images
                setGalleryImages(images.slice(0, 6));
            } catch (err) {
                console.error("Error fetching gallery for footer:", err);
                setGalleryImages([]);
            } finally {
                setLoading(false);
            }
        };

        fetchGallery();
    }, []);

    return (
        <footer className="bg-[#005e81] text-white pt-20 pb-10">
            <div className="max-w-6xl mx-auto px-6 lg:px-0">
                <div className="grid gap-12 lg:grid-cols-[2fr_1fr_1.3fr]">
                    {/* Left Column */}
                    <div className="space-y-6">
                        <div>
                            <p className="text-4xl sm:text-5xl font-semibold tracking-wide">લાઈફ લાઈન</p>
                            <p className="text-3xl font-semibold">યુનાઈટેડ ફાઉન્ડેશન</p>
                        </div>
                        <p className="text-base leading-relaxed text-[#d5e4ec] max-w-md">
                            We are here to lift the weight off families’ shoulders by arranging marriages for daughters across Gujarati communities.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-3 text-base text-[#dbe9ef]">
                            {[
                                { href: "/about", label: "About" },
                                { href: "/press-release", label: "Press Release" },
                                { href: "/gallery", label: "Gallery" },
                                { href: "/contact", label: "Contact" },
                            ].map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href} className="hover:text-white smooth-transition">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Gallery */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Gallery</h3>
                        <div className="grid grid-cols-3 gap-3 mb-6">
                            {loading ? (
                                // Loading placeholder - show 6 empty boxes
                                Array.from({ length: 6 }).map((_, index) => (
                                    <div key={index} className="relative h-20 rounded-md overflow-hidden bg-gray-300 animate-pulse" />
                                ))
                            ) : galleryImages.length > 0 ? (
                                // Display API images
                                galleryImages.map((image, index) => (
                                    <div key={index} className="relative h-20 rounded-md overflow-hidden shadow-[0_15px_30px_-18px_rgba(0,0,0,.45)]">
                                        <Image
                                            src={image}
                                            alt={`Gallery image ${index + 1}`}
                                            fill
                                            className="object-cover"
                                            sizes="100px"
                                        />
                                    </div>
                                ))
                            ) : (
                                // Fallback to static images if API fails
                                [25, 33, 51, 40, 38, 46].map((img) => (
                                    <div key={img} className="relative h-20 rounded-md overflow-hidden shadow-[0_15px_30px_-18px_rgba(0,0,0,.45)]">
                                        <Image
                                            src={`/assets/Img/${img}.jpg`}
                                            alt={`Gallery image ${img}`}
                                            fill
                                            className="object-cover"
                                            sizes="100px"
                                        />
                                    </div>
                                ))
                            )}
                        </div>
                        <button onClick={() => router.push('/gallery')} className="bg-white cursor-pointer text-[#c2171c] px-10 py-3 rounded-sm font-semibold shadow-sm hover:shadow-md hover:-translate-y-0.5 smooth-transition">
                            View More
                        </button>
                    </div>
                </div>

                <div className="mt-12 border-t border-[#177295] pt-6 flex flex-col lg:flex-row items-center justify-between gap-6">
                    <p className="text-sm text-[#d5e4ec]">&copy; 2025 Lifeline United Foundation. All Rights Reserved.</p>
                    <div className="flex items-center gap-6 text-[#d5e4ec]">
                        {[
                            {
                                label: "Facebook",
                                icon: (
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                                ),
                            },
                            {
                                label: "Instagram",
                                icon: (
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 3.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm7.2-.838a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z"/>
                                ),
                            },
                            {
                                label: "YouTube",
                                icon: (
                                    <path d="M23.498 6.186a2.97 2.97 0 00-2.09-2.102C19.636 3.5 12 3.5 12 3.5s-7.636 0-9.408.584a2.97 2.97 0 00-2.09 2.102A31.45 31.45 0 000 11.998a31.45 31.45 0 00.502 5.812 2.97 2.97 0 002.09 2.102C4.364 20.5 12 20.5 12 20.5s7.636 0 9.408-.584a2.97 2.97 0 002.09-2.102A31.45 31.45 0 0024 11.998a31.45 31.45 0 00-.502-5.812zM9.75 15.02V8.977L15.5 12l-5.75 3.02z"/>
                                ),
                            },
                            {
                                label: "Twitter",
                                icon: (
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231z"/>
                                ),
                            },
                            {
                                label: "LinkedIn",
                                icon: (
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                                ),
                            },
                        ].map((item) => (
                            <a key={item.label} href="#" aria-label={item.label} className="hover:text-white smooth-transition">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    {item.icon}
                                </svg>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}

