"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { api } from "@/lib/api";

export default function GalleryPage() {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [galleryImages, setGalleryImages] = useState([]);

    useEffect(() => {
        const fetchGallery = async () => {
            try {
                setLoading(true);
                setError(null);
                
                const response = await api.getGallery();
                
                // Debug: Log the raw response to see the structure
                console.log("Raw Gallery API Response:", response);
                console.log("Response type:", typeof response);
                console.log("Is array:", Array.isArray(response));
                
                // Handle different response formats
                let imageItems = [];
                
                // Direct array
                if (Array.isArray(response)) {
                    imageItems = response;
                }
                // Nested in data property
                else if (response && Array.isArray(response.data)) {
                    imageItems = response.data;
                }
                // Wrapped in success/data format
                else if (response && response.success && Array.isArray(response.data)) {
                    imageItems = response.data;
                }
                // In images property
                else if (response && Array.isArray(response.images)) {
                    imageItems = response.images;
                }
                // In gallery property
                else if (response && Array.isArray(response.gallery)) {
                    imageItems = response.gallery;
                }
                // In galleries property
                else if (response && Array.isArray(response.galleries)) {
                    imageItems = response.galleries;
                }
                // Single object wrapped in array
                else if (response && typeof response === 'object' && !Array.isArray(response)) {
                    imageItems = [response];
                }
                // Empty or invalid response
                else {
                    console.warn("Unexpected response format:", response);
                    imageItems = [];
                }
                
                // Extract image URLs - handle various formats
                const images = imageItems.map((item) => {
                    // If it's already a string URL
                    if (typeof item === "string") {
                        return item;
                    }
                    // If it's an object, extract the image URL from various possible fields
                    return item.image || 
                           item.url || 
                           item.thumbnail || 
                           item.thumb || 
                           item.imageUrl || 
                           item.img || 
                           item.path ||
                           item.src ||
                           "";
                }).filter(Boolean); // Remove empty strings
                
                console.log("Extracted gallery images:", images);
                console.log("Number of gallery images:", images.length);
                
                setGalleryImages(images);
            } catch (err) {
                console.error("Error fetching gallery:", err);
                console.error("Error details:", {
                    message: err.message,
                    response: err.response?.data,
                    status: err.response?.status,
                });
                setError("Failed to load gallery images. Please try again later.");
                setGalleryImages([]);
            } finally {
                setLoading(false);
            }
        };

        fetchGallery();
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
                            <span className="text-gray-800">Gallery</span>
                        </nav>
                    </div>

                    {/* Main Heading Section */}
                    <div className="mb-12 lg:mb-16">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#1F2148] mb-4 lg:mb-6 leading-tight">
                            Gallery
                        </h1>
                    </div>
                </div>
            </div>

            {/* Gallery Grid Section */}
            <div className="bg-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 py-8 lg:py-12">
                    {loading && (
                        <div className="text-center py-12">
                            <p className="text-gray-600">Loading gallery images...</p>
                        </div>
                    )}
                    {error && (
                        <div className="text-center py-12">
                            <p className="text-red-600">{error}</p>
                        </div>
                    )}
                    {!loading && !error && galleryImages.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-gray-600 text-lg mb-2">No gallery images available at the moment.</p>
                            <p className="text-gray-500 text-sm">Please check the browser console for API debugging information.</p>
                        </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {galleryImages.map((image, index) => (
                            <div key={index} className="bg-white overflow-hidden">
                                {/* Image */}
                                <div className="relative w-full h-56 sm:h-64 lg:h-72 overflow-hidden">
                                    <Image
                                        src={image}
                                        alt={`Gallery image ${index + 1} - Life Line United Foundation`}
                                        fill
                                        className="object-cover hover:scale-105 transition-transform duration-300"
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <Footer />

        </div>
    );
}

