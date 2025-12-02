"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { api } from "@/lib/api";

export default function VideosPage() {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [videoBlocks, setVideoBlocks] = useState([]);
    const [videoThumbnails, setVideoThumbnails] = useState([]);

    useEffect(() => {
        const fetchVideos = async () => {
            try {
                setLoading(true);
                setError(null);
                
                const response = await api.getVideos();
                
                // Debug: Log the raw response to see the structure
                console.log("Raw API Response:", response);
                console.log("Response type:", typeof response);
                console.log("Is array:", Array.isArray(response));
                
                // Handle different response formats
                let videos = [];
                
                // Direct array
                if (Array.isArray(response)) {
                    videos = response;
                }
                // Nested in data property
                else if (response && Array.isArray(response.data)) {
                    videos = response.data;
                }
                // Wrapped in success/data format
                else if (response && response.success && Array.isArray(response.data)) {
                    videos = response.data;
                }
                // In videos property
                else if (response && Array.isArray(response.videos)) {
                    videos = response.videos;
                }
                // In videoBlocks property
                else if (response && Array.isArray(response.videoBlocks)) {
                    videos = response.videoBlocks;
                }
                // Single object wrapped in array
                else if (response && typeof response === 'object') {
                    videos = [response];
                }
                // Empty or invalid response
                else {
                    console.warn("Unexpected response format:", response);
                    videos = [];
                }
                
                console.log("Extracted videos:", videos);
                console.log("Number of videos:", videos.length);
                
                // Set video blocks
                setVideoBlocks(videos);
                
                // Extract thumbnails from first 9 videos
                if (videos.length > 0) {
                    setVideoThumbnails(
                        videos.slice(0, 9).map((video) => {
                            // Handle various image property names
                            return video.image || 
                                   video.thumbnail || 
                                   video.thumb || 
                                   video.imageUrl || 
                                   video.img || 
                                   "/assets/Img/1.jpg";
                        })
                    );
                } else {
                    // Fallback thumbnails when no videos
                    setVideoThumbnails([
                        "/assets/Img/1.jpg",
                        "/assets/Img/2.jpg",
                        "/assets/Img/3.jpg",
                        "/assets/Img/4.jpg",
                        "/assets/Img/5.jpg",
                        "/assets/Img/6.jpg",
                        "/assets/Img/7.jpg",
                        "/assets/Img/8.jpg",
                        "/assets/Img/9.jpg",
                    ]);
                }
            } catch (err) {
                console.error("Error fetching videos:", err);
                console.error("Error details:", {
                    message: err.message,
                    response: err.response?.data,
                    status: err.response?.status,
                });
                setError("Failed to load videos. Please try again later.");
                setVideoBlocks([]);
                // Fallback to default thumbnails
                setVideoThumbnails([
                    "/assets/Img/1.jpg",
                    "/assets/Img/2.jpg",
                    "/assets/Img/3.jpg",
                    "/assets/Img/4.jpg",
                    "/assets/Img/5.jpg",
                    "/assets/Img/6.jpg",
                    "/assets/Img/7.jpg",
                    "/assets/Img/8.jpg",
                    "/assets/Img/9.jpg",
                ]);
            } finally {
                setLoading(false);
            }
        };

        fetchVideos();
    }, []);

    return (
        <div className="min-h-screen bg-white">
            <Header />

            {/* Top Hero Section */}
            <div className="bg-[#F6F4F0]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 py-12 lg:py-16">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                        {/* Left Side - Heading and Button */}
                        <div className="space-y-6 lg:space-y-8">
                            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 leading-tight">
                                Explore our achievements, milestones!
                            </h1>
                            <a
                                href="https://www.youtube.com/@LifelineUnitedFoundation"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 font-semibold transition-colors text-sm sm:text-base"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                                </svg>
                                Watch us on Youtube
                            </a>
                        </div>

                        {/* Right Side - YouTube Channel Preview */}
                        <div className="bg-gray-900 rounded-lg p-6 lg:p-8">
                            <h2 className="text-white text-base lg:text-lg font-semibold mb-4 uppercase">
                                LIFE LINE UNITED FOUNDATION
                            </h2>
                            <div className="grid grid-cols-3 gap-2">
                                {videoThumbnails.length > 0 ? (
                                    videoThumbnails.map((thumbnail, index) => (
                                        <div key={index} className="relative aspect-video overflow-hidden rounded">
                                            <Image
                                                src={thumbnail}
                                                alt={`Video thumbnail ${index + 1}`}
                                                fill
                                                className="object-cover"
                                                sizes="(max-width: 768px) 33vw, 150px"
                                            />
                                        </div>
                                    ))
                                ) : (
                                    // Fallback thumbnails while loading
                                    Array.from({ length: 9 }).map((_, index) => (
                                        <div key={index} className="relative aspect-video overflow-hidden rounded bg-gray-300 animate-pulse" />
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Video Blocks Section */}
            <div className="bg-white py-8 lg:py-12">
                <div className="container mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
                    {loading && (
                        <div className="text-center py-12">
                            <p className="text-gray-600">Loading videos...</p>
                        </div>
                    )}
                    {error && (
                        <div className="text-center py-12">
                            <p className="text-red-600">{error}</p>
                        </div>
                    )}
                    {!loading && !error && videoBlocks.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-gray-600 text-lg mb-2">No videos available at the moment.</p>
                            <p className="text-gray-500 text-sm">Please check the browser console for API debugging information.</p>
                        </div>
                    )}
                    <div className="space-y-8 lg:space-y-12">
                        {videoBlocks.map((block, index) => {
                            // Handle API response structure: _id, title, subtitle, image, videourl/video
                            const videoBlock = {
                                id: block._id || block.id || index + 1,
                                image: block.image || 
                                       block.thumbnail || 
                                       block.thumb || 
                                       block.imageUrl || 
                                       block.img || 
                                       block.coverImage ||
                                       "/assets/Img/1.jpg",
                                title: block.title || 
                                       block.heading || 
                                       block.name || 
                                       "Achievement",
                                description: block.subtitle || 
                                            block.description || 
                                            block.content || 
                                            block.desc || 
                                            block.text ||
                                            "",
                                videoUrl: block.videourl || 
                                         block.video || 
                                         block.videoUrl || 
                                         block.url || 
                                         block.youtubeUrl || 
                                         block.youtube_url ||
                                         block.link ||
                                         block.video_link ||
                                         null,
                                playIconPosition: block.playIconPosition || 
                                                 block.playIcon || 
                                                 (index % 2 === 0 ? "left" : "right"),
                                cardPosition: block.cardPosition || 
                                            block.position || 
                                            (index % 2 === 0 ? "right" : "left"),
                            };

                            return (
                                <div
                                    key={videoBlock.id}
                                    className="relative w-full h-[500px] sm:h-[600px] lg:h-[700px] overflow-hidden"
                                >
                                    {/* Background Image */}
                                    <div className="absolute inset-0">
                                        <Image
                                            src={videoBlock.image}
                                            alt={videoBlock.title}
                                            fill
                                            className="object-cover"
                                            sizes="100vw"
                                        />
                                        <div className="absolute inset-0 bg-black/30"></div>
                                    </div>

                                    {/* Play Icon */}
                                    <div
                                        className={`absolute top-1/2 -translate-y-1/2 ${
                                            videoBlock.playIconPosition === "left" 
                                                ? "left-4 sm:left-8 lg:left-20" 
                                                : "right-4 sm:right-8 lg:right-20"
                                        } z-10`}
                                    >
                                        {videoBlock.videoUrl ? (
                                            <a
                                                href={videoBlock.videoUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-red-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-red-700 transition-colors shadow-2xl"
                                            >
                                                <svg className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M8 5v14l11-7z" />
                                                </svg>
                                            </a>
                                        ) : (
                                            <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-red-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-red-700 transition-colors shadow-2xl">
                                                <svg className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M8 5v14l11-7z" />
                                                </svg>
                                            </div>
                                        )}
                                    </div>

                                    {/* Overlay Card */}
                                    <div
                                        className={`absolute top-1/2 -translate-y-1/2 ${
                                            videoBlock.cardPosition === "left"
                                                ? "left-4 sm:left-8 lg:left-20"
                                                : "right-4 sm:right-8 lg:right-20"
                                        } w-[85%] sm:w-[400px] lg:w-[480px] bg-white rounded-lg p-6 lg:p-8 shadow-2xl z-10`}
                                    >
                                        <h3 className="text-xs sm:text-sm lg:text-base font-semibold text-gray-600 mb-3 uppercase tracking-wide">
                                            {videoBlock.title}
                                        </h3>
                                        <p className="text-base sm:text-lg lg:text-xl font-semibold text-gray-800 mb-6 leading-relaxed">
                                            {videoBlock.description}
                                        </p>
                                        {videoBlock.videoUrl ? (
                                            <a
                                                href={videoBlock.videoUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-block bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 font-semibold transition-colors text-sm sm:text-base"
                                            >
                                                View Video
                                            </a>
                                        ) : (
                                            <button className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 font-semibold transition-colors text-sm sm:text-base">
                                                View Video
                                            </button>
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

