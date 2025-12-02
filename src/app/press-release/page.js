"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { api } from "@/lib/api";

export default function PressReleasePage() {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [pressReleases, setPressReleases] = useState([]);

    useEffect(() => {
        const fetchPressReleases = async () => {
            try {
                setLoading(true);
                setError(null);
                
                const response = await api.getPressReleases();
                
                // Debug: Log the raw response to see the structure
                console.log("Raw Press Releases API Response:", response);
                console.log("Response type:", typeof response);
                console.log("Is array:", Array.isArray(response));
                
                // Handle different response formats
                let releases = [];
                
                // Direct array
                if (Array.isArray(response)) {
                    releases = response;
                }
                // Nested in data property
                else if (response && Array.isArray(response.data)) {
                    releases = response.data;
                }
                // Wrapped in success/data format
                else if (response && response.success && Array.isArray(response.data)) {
                    releases = response.data;
                }
                // In pressReleases property
                else if (response && Array.isArray(response.pressReleases)) {
                    releases = response.pressReleases;
                }
                // In releases property
                else if (response && Array.isArray(response.releases)) {
                    releases = response.releases;
                }
                // In pressRelease property
                else if (response && Array.isArray(response.pressRelease)) {
                    releases = response.pressRelease;
                }
                // Single object wrapped in array
                else if (response && typeof response === 'object' && !Array.isArray(response)) {
                    releases = [response];
                }
                // Empty or invalid response
                else {
                    console.warn("Unexpected response format:", response);
                    releases = [];
                }
                
                console.log("Extracted press releases:", releases);
                console.log("Number of press releases:", releases.length);
                
                setPressReleases(releases);
            } catch (err) {
                console.error("Error fetching press releases:", err);
                console.error("Error details:", {
                    message: err.message,
                    response: err.response?.data,
                    status: err.response?.status,
                });
                setError("Failed to load press releases. Please try again later.");
                setPressReleases([]);
            } finally {
                setLoading(false);
            }
        };

        fetchPressReleases();
    }, []);

    return (
        <div className="min-h-screen bg-white">
            <Header />

            {/* Breadcrumb Section */}
            <div className="bg-[#F6F4F0]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 py-8 lg:py-12">
                    <div className="mb-6 lg:mb-8">
                        <nav className="text-sm text-gray-600">
                            <Link href="/" className="hover:text-red-600 smooth-transition">
                                Home
                            </Link>
                            <span className="mx-2">{" > "}</span>
                            <span className="text-gray-800">Press Release</span>
                        </nav>
                    </div>

                    {/* Main Heading Section */}
                    <div className="mb-12 lg:mb-16">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#1F2148] mb-4 lg:mb-6 leading-tight">
                            Press Release
                        </h1>
                    </div>
                </div>
            </div>

            {/* Press Release Grid Section */}
            <div className="bg-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 py-8 lg:py-12">
                    {loading && (
                        <div className="text-center py-12">
                            <p className="text-gray-600">Loading press releases...</p>
                        </div>
                    )}
                    {error && (
                        <div className="text-center py-12">
                            <p className="text-red-600">{error}</p>
                        </div>
                    )}
                    {!loading && !error && pressReleases.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-gray-600 text-lg mb-2">No press releases available at the moment.</p>
                            <p className="text-gray-500 text-sm">Please check the browser console for API debugging information.</p>
                        </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {pressReleases.map((release, index) => {
                            // Default values for backward compatibility - handle various field names
                            const formattedRelease = {
                                id: release.id || release._id || index + 1,
                                image: release.image || 
                                       release.thumbnail || 
                                       release.thumb || 
                                       release.imageUrl || 
                                       release.img || 
                                       release.coverImage ||
                                       "/assets/Img/1.jpg",
                                title: release.title || 
                                       release.headline || 
                                       release.name ||
                                       "Press Release",
                                date: release.date || 
                                      release.createdAt || 
                                      release.publishedAt || 
                                      release.publishDate ||
                                      release.created_at ||
                                      release.published_at ||
                                      null,
                                createdAt: release.createdAt || release.created_at || null,
                                updatedAt: release.updatedAt || release.updated_at || null,
                                link: release.link || 
                                      release.url || 
                                      release.ctaLink ||
                                      release.videoLink ||
                                      release.readMoreUrl ||
                                      release.slug ||
                                      "",
                            };

                            const formatDate = (value) => {
                                if (!value) return null;
                                try {
                                    const dateObj = new Date(value);
                                    if (isNaN(dateObj.getTime())) return value;
                                    return dateObj.toLocaleDateString("en-US", {
                                        month: "long",
                                        day: "numeric",
                                        year: "numeric",
                                    });
                                } catch (error) {
                                    return value;
                                }
                            };

                            const displayDate = formattedRelease.date ? `LLUF · ${formatDate(formattedRelease.date)}` : "LLUF";
                            const createdDate = formatDate(formattedRelease.createdAt);
                            const updatedDate = formatDate(formattedRelease.updatedAt);

                            return (
                                <div key={formattedRelease.id} className="bg-white overflow-hidden flex flex-col">
                                    {/* Image */}
                                    <div className="relative w-full h-56 sm:h-64 lg:h-72 overflow-hidden mb-4">
                                        <Image
                                            src={formattedRelease.image}
                                            alt={formattedRelease.title}
                                            fill
                                            className="object-cover"
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        />
                                    </div>
                                    
                                    {/* Content */}
                                    <div className="flex flex-col flex-grow">
                                        <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-800 mb-3 leading-tight">
                                            {formattedRelease.title}
                                        </h3>
                                        <div className="space-y-1 text-sm text-gray-600">
                                            <p className="font-medium">{displayDate}</p>
                                        </div>
                                        {formattedRelease.link && (
                                            <Link
                                                href={formattedRelease.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="mt-4 inline-flex items-center justify-center rounded-md bg-[#1F2148] px-4 py-2 text-sm font-semibold text-white hover:bg-[#ff0000] smooth-transition"
                                            >
                                                View Release
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <Footer />

        </div>
    );
}

