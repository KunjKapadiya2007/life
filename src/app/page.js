"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { api } from "@/lib/api";


export default function Home() {
    const [heroSlide, setHeroSlide] = useState(0);
    const [gallerySlide, setGallerySlide] = useState(0);
    const [imageGallerySlide, setImageGallerySlide] = useState(0);
    const [footerGallerySlide, setFooterGallerySlide] = useState(0);
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        gender: "male",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null); // 'success' or 'error'
    const [submitMessage, setSubmitMessage] = useState("");

    const heroSlides = [
        {
            id: 1,
            image: "/assets/Img/266.jpg",
        },
        {
            id: 2,
            image: "/assets/Img/267.jpg",
        },
        {
            id: 3,
            image: "/assets/Img/268.jpg",
        },
        {
            id: 4,
            image: "/assets/Img/269.jpg",
        },
    ];

    const galleryImages = [
        "/assets/Img/1.jpg",
        "/assets/Img/2.jpg",
        "/assets/Img/3.jpg",
        "/assets/Img/4.jpg",
        "/assets/Img/5.jpg",
        "/assets/Img/6.jpg",
        "/assets/Img/7.jpg",
        "/assets/Img/8.jpg",
        "/assets/Img/9.jpg",
        "/assets/Img/10.jpg",
        "/assets/Img/11.jpg",
        "/assets/Img/12.jpg",
        "/assets/Img/13.jpg",
        "/assets/Img/14.jpg",
        "/assets/Img/15.jpg",
        "/assets/Img/16.jpg",
        "/assets/Img/17.jpg",
        "/assets/Img/18.jpg",
        "/assets/Img/19.jpg",
        "/assets/Img/20.jpg",
        "/assets/Img/21.jpg",
        "/assets/Img/22.jpg",
        "/assets/Img/23.jpg",
        "/assets/Img/24.jpg",
        "/assets/Img/25.jpg",
        "/assets/Img/26.jpg",
        "/assets/Img/27.jpg",
        "/assets/Img/28.jpg",
        "/assets/Img/30.jpg",
        "/assets/Img/31.jpg",
        "/assets/Img/29.jpg",
        "/assets/Img/32.jpg",
        "/assets/Img/33.jpg",
        "/assets/Img/34.jpg",
        "/assets/Img/35.jpg",
        "/assets/Img/36.jpg",
        "/assets/Img/41.jpg",
        "/assets/Img/42.jpg",
        "/assets/Img/43.jpg",
        "/assets/Img/44.jpg",
        "/assets/Img/45.jpg",
        "/assets/Img/46.jpg",
        "/assets/Img/47.jpg",
        "/assets/Img/48.jpg",
        "/assets/Img/49.jpg",
        "/assets/Img/50.jpg",
        "/assets/Img/51.jpg",
        "/assets/Img/52.jpg",
        "/assets/Img/53.jpg",
        "/assets/Img/54.jpg",
        "/assets/Img/55.jpg",
        "/assets/Img/56.jpg",
        "/assets/Img/57.jpg",
        "/assets/Img/58.jpg",
        "/assets/Img/59.jpg",
        "/assets/Img/60.jpg",
        "/assets/Img/61.jpg",
        "/assets/Img/62.jpg",
        "/assets/Img/63.jpg",
        "/assets/Img/64.jpg",
        "/assets/Img/65.jpg",
        "/assets/Img/66.jpg",
        "/assets/Img/67.jpg",
        "/assets/Img/68.jpg",
        "/assets/Img/69.jpg",
        "/assets/Img/70.jpg",
        "/assets/Img/71.jpg",
        "/assets/Img/72.jpg",
        "/assets/Img/73.jpg",
        "/assets/Img/74.jpg",
        "/assets/Img/75.jpg",
        "/assets/Img/76.jpg",
        "/assets/Img/77.jpg",
        "/assets/Img/78.jpg",
        "/assets/Img/79.jpg",
        "/assets/Img/80.jpg",
        "/assets/Img/81.jpg",
        "/assets/Img/82.jpg",
        "/assets/Img/83.jpg",
        "/assets/Img/84.jpg",
        "/assets/Img/85.jpg",
        "/assets/Img/86.jpg",
        "/assets/Img/87.jpg",
        "/assets/Img/88.jpg",
        "/assets/Img/89.jpg",
        "/assets/Img/90.jpg",
        "/assets/Img/91.jpg",
        "/assets/Img/92.jpg",
        "/assets/Img/93.jpg",
        "/assets/Img/94.jpg",
        "/assets/Img/95.jpg",
        "/assets/Img/96.jpg",
        "/assets/Img/97.jpg",
        "/assets/Img/98.jpg",
        "/assets/Img/99.jpg",
        "/assets/Img/100.jpg",
        "/assets/Img/101.jpg",
        "/assets/Img/102.jpg",
        "/assets/Img/103.jpg",
        "/assets/Img/104.jpg",
        "/assets/Img/105.jpg",
        "/assets/Img/106.jpg",
        "/assets/Img/107.jpg",
        "/assets/Img/108.jpg",
        "/assets/Img/109.jpg",
        "/assets/Img/110.jpg",
        "/assets/Img/111.jpg",
        "/assets/Img/112.jpg",
        "/assets/Img/113.jpg",
        "/assets/Img/114.jpg",
        "/assets/Img/115.jpg",
        "/assets/Img/116.jpg",
        "/assets/Img/117.jpg",
        "/assets/Img/118.jpg",
        "/assets/Img/119.jpg",
        "/assets/Img/120.jpg",
        "/assets/Img/121.jpg",
        "/assets/Img/122.jpg",
        "/assets/Img/123.jpg",
        "/assets/Img/124.jpg",
        "/assets/Img/125.jpg",
        "/assets/Img/126.jpg",
        "/assets/Img/127.jpg",
        "/assets/Img/128.jpg",
        "/assets/Img/129.jpg",
        "/assets/Img/130.jpg",
        "/assets/Img/131.jpg",
        "/assets/Img/132.jpg",
        "/assets/Img/133.jpg",
        "/assets/Img/134.jpg",
        "/assets/Img/135.jpg",
        "/assets/Img/136.jpg",
        "/assets/Img/137.jpg",
        "/assets/Img/138.jpg",
        "/assets/Img/139.jpg",
        "/assets/Img/140.jpg",
        "/assets/Img/141.jpg",
        "/assets/Img/142.jpg",
        "/assets/Img/143.jpg",
        "/assets/Img/144.jpg",
        "/assets/Img/145.jpg",
        "/assets/Img/146.jpg",
        "/assets/Img/147.jpg",
        "/assets/Img/148.jpg",
        "/assets/Img/149.jpg",
        "/assets/Img/150.jpg",
        "/assets/Img/151.jpg",
        "/assets/Img/152.jpg",
        "/assets/Img/153.jpg",
        "/assets/Img/154.jpg",
        "/assets/Img/155.jpg",
        "/assets/Img/156.jpg",
        "/assets/Img/157.jpg",
        "/assets/Img/158.jpg",
        "/assets/Img/159.jpg",
        "/assets/Img/160.jpg",
        "/assets/Img/161.jpg",
        "/assets/Img/162.jpg",
        "/assets/Img/163.jpg",
        "/assets/Img/164.jpg",
        "/assets/Img/165.jpg",
        "/assets/Img/166.jpg",
        "/assets/Img/167.jpg",
        "/assets/Img/168.jpg",
        "/assets/Img/169.jpg",
        "/assets/Img/170.jpg",
        "/assets/Img/171.jpg",
        "/assets/Img/172.jpg",
        "/assets/Img/173.jpg",
        "/assets/Img/174.jpg",
        "/assets/Img/175.jpg",
        "/assets/Img/176.jpg",
        "/assets/Img/177.jpg",
        "/assets/Img/178.jpg",
        "/assets/Img/179.jpg",
        "/assets/Img/180.jpg",
        "/assets/Img/181.jpg",
        "/assets/Img/182.jpg",
        "/assets/Img/183.jpg",
        "/assets/Img/184.jpg",
        "/assets/Img/185.jpg",
        "/assets/Img/186.jpg",
        "/assets/Img/187.jpg",
        "/assets/Img/188.jpg",
        "/assets/Img/189.jpg",
        "/assets/Img/190.jpg",
        "/assets/Img/191.jpg",
        "/assets/Img/192.jpg",
        "/assets/Img/193.jpg",
        "/assets/Img/194.jpg",
        "/assets/Img/195.jpg",
        "/assets/Img/196.jpg",
        "/assets/Img/197.jpg",
        "/assets/Img/198.jpg",
        "/assets/Img/199.jpg",
        "/assets/Img/200.jpg",
        "/assets/Img/201.jpg",
        "/assets/Img/202.jpg",
        "/assets/Img/203.jpg",
        "/assets/Img/204.jpg",
        "/assets/Img/205.jpg",
        "/assets/Img/206.jpg",
        "/assets/Img/207.jpg",
        "/assets/Img/208.jpg",
        "/assets/Img/209.jpg",
        "/assets/Img/210.jpg",
        "/assets/Img/211.jpg",
        "/assets/Img/212.jpg",
        "/assets/Img/213.jpg",
        "/assets/Img/214.jpg",
        "/assets/Img/215.jpg",
        "/assets/Img/216.jpg",
        "/assets/Img/217.jpg",
        "/assets/Img/218.jpg",
        "/assets/Img/219.jpg",
        "/assets/Img/220.jpg",
        "/assets/Img/221.jpg",
        "/assets/Img/222.jpg",
        "/assets/Img/223.jpg",
        "/assets/Img/224.jpg",
        "/assets/Img/225.jpg",
        "/assets/Img/226.jpg",
        "/assets/Img/227.jpg",
        "/assets/Img/228.jpg",
        "/assets/Img/229.jpg",
        "/assets/Img/230.jpg",
        "/assets/Img/231.jpg",
        "/assets/Img/232.jpg",
        "/assets/Img/233.jpg",
        "/assets/Img/234.jpg",
        "/assets/Img/235.jpg",
        "/assets/Img/236.jpg",
        "/assets/Img/237.jpg",
        "/assets/Img/238.jpg",
        "/assets/Img/239.jpg",
        "/assets/Img/240.jpg",
        "/assets/Img/241.jpg",
        "/assets/Img/242.jpg",
        "/assets/Img/243.jpg",
        "/assets/Img/244.jpg",
        "/assets/Img/245.jpg",
        "/assets/Img/246.jpg",
        "/assets/Img/247.jpg",
        "/assets/Img/248.jpg",
        "/assets/Img/249.jpg",
    ];

    const gallerySlidesData = Array.from(
        { length: Math.ceil(galleryImages.length / 3) },
        (_, index) => ({
            id: index + 1,
            images: galleryImages.slice(index * 3, index * 3 + 3),
        })
    );

    useEffect(() => {
        const interval = setInterval(() => {
            setHeroSlide((prev) => (prev + 1) % heroSlides.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [heroSlides.length]);

    const handleHeroPrev = () => {
        setHeroSlide((prev) =>
            prev === 0 ? heroSlides.length - 1 : prev - 1
        );
    };

    const handleHeroNext = () => {
        setHeroSlide((prev) => (prev + 1) % heroSlides.length);
    };

    const handleGalleryPrev = () => {
        setGallerySlide((prev) =>
            prev === 0 ? gallerySlidesData.length - 1 : prev - 1
        );
    };

    const handleGalleryNext = () => {
        setGallerySlide((prev) => (prev + 1) % gallerySlidesData.length);
    };

    // Image Gallery Slider (3 images at a time)
    const imageGallerySlides = Array.from(
        { length: Math.ceil(galleryImages.length / 3) },
        (_, index) => ({
            id: index + 1,
            images: galleryImages.slice(index * 3, index * 3 + 3),
        })
    );

    const handleImageGalleryPrev = () => {
        setImageGallerySlide((prev) =>
            prev === 0 ? imageGallerySlides.length - 1 : prev - 1
        );
    };

    const handleImageGalleryNext = () => {
        setImageGallerySlide((prev) => (prev + 1) % imageGallerySlides.length);
    };

    // Footer Gallery Slider (6 images at a time)
    const footerGallerySlides = Array.from(
        { length: Math.ceil(galleryImages.length / 6) },
        (_, index) => ({
            id: index + 1,
            images: galleryImages.slice(index * 6, index * 6 + 6),
        })
    );

    const handleFooterGalleryPrev = () => {
        setFooterGallerySlide((prev) =>
            prev === 0 ? footerGallerySlides.length - 1 : prev - 1
        );
    };

    const handleFooterGalleryNext = () => {
        setFooterGallerySlide((prev) => (prev + 1) % footerGallerySlides.length);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
        // Clear status message when user starts typing
        if (submitStatus) {
            setSubmitStatus(null);
            setSubmitMessage("");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);
        setSubmitMessage("");

        try {
            // Map formData to match API expected format (using 'name' instead of 'fullName')
            const contactData = {
                name: formData.fullName,
                email: formData.email,
                phone: formData.phone,
                gender: formData.gender,
                message: formData.message,
            };

            const response = await api.submitContact(contactData);
            
            console.log("Contact form submitted successfully:", response);
            
            // Success
            setSubmitStatus("success");
            setSubmitMessage("Thank you! Your message has been submitted successfully.");
            
            // Reset form
            setFormData({
                fullName: "",
                email: "",
                phone: "",
                gender: "male",
                message: "",
            });
        } catch (err) {
            console.error("Error submitting contact form:", err);
            setSubmitStatus("error");
            setSubmitMessage(
                err.response?.data?.message || 
                err.message || 
                "Failed to submit your message. Please try again later."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    const keyReasons = [
        {
            id: 1,
            icon: "/assets/Img/258.png",
            title: "5 lakh Benefit for Daughter",
        },
        {
            id: 2,
            icon: "/assets/Img/259.png",
            title: "15+ Years of Responsibility",
        },
        {
            id: 3,
            icon: "/assets/Img/260.png",
            title: "Marriage Protection Bond",
        },
        {
            id: 4,
            icon: "/assets/Img/261.png",
            title: "Global Presence",
        },
        {
            id: 5,
            icon: "/assets/Img/262.png",
            title: "3 Layers of Verification",
        },
        {
            id: 6,
            icon: "/assets/Img/264.png",
            title: "Discover NRI Profiles",
        },
        {
            id: 7,
            icon: "/assets/Img/265.png",
            title: "500+ sponsored weddings",
        },
    ];

    return (
        <div className="min-h-screen bg-white">
            <Header />

            {/* Hero Section */}
            <section className="relative">
                <div className="relative h-[420px] sm:h-[500px] md:h-[560px] lg:h-[600px] overflow-hidden">
                    <Image
                        src={heroSlides[heroSlide].image}
                        alt="Life Line United Foundation - Wedding celebration"
                        fill
                        priority
                        className="object-cover"
                        sizes="100vw"
                    />
                </div>
            </section>

            {/* Image Gallery - 3 Images Below Hero */}
            <div className="container mx-auto px-4 py-18">
                <Swiper
                    modules={[Navigation, Pagination]}
                    slidesPerView={3}
                    spaceBetween={20}
                    loop={true}
                    breakpoints={{
                        0: { slidesPerView: 1 },
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                >
                    {galleryImages.map((src) => (
                        <SwiperSlide key={src}>
                            <img
                                src={src}
                                className="w-full object-cover sm:h-72 md:h-80 rounded-lg overflow-hidden shadow-lg"
                                alt=""
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* Bringing Smiles, Bridging Communities Section */}
            <section className="py-12 md:py-16 bg-white relative">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* LEFT IMAGE */}
                        <div className="relative">
                            <div className="w-full h-[500px] sm:h-[550px] md:h-[600px] lg:h-[650px] overflow-hidden ">
                                <Image
                                    src="/assets/Img/115.jpg"
                                    alt="Bride in traditional attire"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                        </div>

                        {/* RIGHT CONTENT */}
                        <div className="space-y-8">
                            <h2 className="text-4xl md:text-[42px] lg:text-[48px] font-bold text-gray-900 leading-tight">
                                Bringing Smiles,<br />
                                Bridging Communities
                            </h2>

                            <div className="space-y-6">
                                {/* Rural Outreach */}
                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0 w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd"
                                                  d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                                                  clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-[21px] font-semibold text-[#222222] mb-2">Rural Outreach:</h3>
                                        <p className="text-[#434343] text-[17px] leading-relaxed">
                                            We penetrate deep into rural pockets to uplift those most in need.
                                            Over 50% of our beneficiaries are from rural Gujarat.
                                        </p>
                                    </div>
                                </div>

                                {/* Caste Inclusion */}
                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0 w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-[21px] font-semibold text-[#222222] mb-2">Caste Inclusion:</h3>
                                        <p className="text-[#434343] text-[17px] leading-relaxed">
                                            We have facilitated weddings across different castes and communities.
                                            Our work is to unite, not divide.
                                        </p>
                                    </div>
                                </div>

                                {/* Dowry Prevention */}
                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0 w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                                            <path fillRule="evenodd"
                                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.114 1.618c.562.649 1.413 1.076 2.846 1.076 1.433 0 2.284-.427 2.846-1.076a1 1 0 10-1.114-1.618c-.163.187-.452.377-.843.504v-1.941a4.535 4.535 0 001.676-.662C13.398 9.766 14 8.991 14 8c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 5.092V4z"
                                                  clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-[21px] font-semibold text-[#222222] mb-2">Dowry Prevention:</h3>
                                        <p className="text-[#434343] text-[17px] leading-relaxed">
                                            By sponsoring weddings, we reduce the burden of dowry and expensive gifts on families.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Reasons Section - EXACT MATCH TO YOUR IMAGE */}
            <section className="relative py-14 md:py-20 bg-[#f8f1e5] overflow-hidden">
                {/* Decorative Top Image */}
                <div className="hidden md:block absolute -top-4 right-4">
                    <Image
                        src="/assets/Img/95.png"
                        alt="Haldi leaf decor"
                        width={160}
                        height={160}
                        className="object-contain select-none pointer-events-none"
                    />
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    {/* Centered Heading */}
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-[#1e1a17] leading-tight mb-4">
                            Some key reasons to choose us
                        </h2>
                    </div>

                    {/* Top Row - 3 Cards Exactly as in image */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.05)] p-6 text-center border border-[#f1e5d8]">
                            <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center bg-[#eaf5ff] rounded-full">
                                <Image
                                    src="/assets/Img/263.png"
                                    alt="5 lakh Benefit for Daughter"
                                    width={60}
                                    height={60}
                                    className="object-contain"
                                />
                            </div>
                            <p className="text-[#2c2723] font-semibold text-lg leading-snug">
                                5 lakh Benefit for Daughter
                            </p>
                        </div>

                        <div className="bg-white rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.05)] p-6 text-center border border-[#f1e5d8]">
                            <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center bg-[#eaf5ff] rounded-full">
                                <Image
                                    src="/assets/Img/262.png"
                                    alt="15+ Years of Responsibility"
                                    width={60}
                                    height={60}
                                    className="object-contain"
                                />
                            </div>
                            <p className="text-[#2c2723] font-semibold text-lg leading-snug">
                                15+ Years of Responsibility
                            </p>
                        </div>

                        <div className="bg-white rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.05)] p-6 text-center border border-[#f1e5d8]">
                            <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center bg-[#eaf5ff] rounded-full">
                                <Image
                                    src="/assets/Img/261.png"
                                    alt="Marriage Protection Bond"
                                    width={60}
                                    height={60}
                                    className="object-contain"
                                />
                            </div>
                            <p className="text-[#2c2723] font-semibold text-lg leading-snug">
                                Marriage Protection Bond
                            </p>
                        </div>
                    </div>

                    {/* Bottom Row - 4 Cards Exactly as in image */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-white rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.05)] p-6 text-center border border-[#f1e5d8]">
                            <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center bg-[#eaf5ff] rounded-full">
                                <Image
                                    src="/assets/Img/264.png"
                                    alt="Global Presence"
                                    width={60}
                                    height={60}
                                    className="object-contain"
                                />
                            </div>
                            <p className="text-[#2c2723] font-semibold text-lg leading-snug">
                                Global Presence
                            </p>
                        </div>

                        <div className="bg-white rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.05)] p-6 text-center border border-[#f1e5d8]">
                            <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center bg-[#eaf5ff] rounded-full">
                                <Image
                                    src="/assets/Img/260.png"
                                    alt="3 Layers of Verification"
                                    width={60}
                                    height={60}
                                    className="object-contain"
                                />
                            </div>
                            <p className="text-[#2c2723] font-semibold text-lg leading-snug">
                                3 Layers of Verification
                            </p>
                        </div>

                        <div className="bg-white rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.05)] p-6 text-center border border-[#f1e5d8]">
                            <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center bg-[#eaf5ff] rounded-full">
                                <Image
                                    src="/assets/Img/258.png"
                                    alt="Discover NRI Profiles"
                                    width={60}
                                    height={60}
                                    className="object-contain"
                                />
                            </div>
                            <p className="text-[#2c2723] font-semibold text-lg leading-snug">
                                Discover NRI Profiles
                            </p>
                        </div>

                        <div className="bg-white rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.05)] p-6 text-center border border-[#f1e5d8]">
                            <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center bg-[#eaf5ff] rounded-full">
                                <Image
                                    src="/assets/Img/259.png"
                                    alt="500+ sponsored weddings"
                                    width={60}
                                    height={60}
                                    className="object-contain"
                                />
                            </div>
                            <p className="text-[#2c2723] font-semibold text-lg leading-snug">
                                500+ sponsored weddings
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Video Section - EXACT MATCH TO YOUR IMAGE */}
            <section className="py-12 md:py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 md:mb-8 text-center leading-tight">
                            Glimpses of Daughter Marriage
                            <br />
                            Supported by Lifeline
                        </h2>
                        <div className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] rounded-lg shadow-2xl mb-6 group cursor-pointer overflow-hidden">
                            <Image
                                src="/assets/Img/img 37.jpg"
                                alt="Wedding rings and hands with mehndi - Life Line United Foundation sponsored weddings"
                                fill
                                className="object-cover rounded-lg"
                                sizes="(max-width: 768px) 100vw, 896px"
                            />
                            <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 smooth-transition flex items-center justify-center">
                                <div className="bg-white rounded-full p-4 md:p-6 shadow-2xl">
                                    <svg className="w-10 h-10 md:w-12 md:h-12 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M8 5v14l11-7z" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4">
                            <p className="text-gray-700 text-base md:text-lg text-left flex-1">
                                If these heartwarming moments touched you, there's a lot more. Watch now on our YouTube channel.
                            </p>
                            <button className="bg-red-600 text-white px-6 py-3 rounded-md hover:bg-red-700 font-medium button-hover whitespace-nowrap flex-shrink-0">
                                Watch More Videos
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Form Section */}
            <section className="py-12 md:py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start max-w-6xl mx-auto">
                        {/* Left Section - Heading and Description */}
                        <div className="space-y-4">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800">
                                Join Hands with Us
                            </h2>
                            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                                Take the first step by sharing key information to register with Lifeline United Foundation.
                            </p>
                        </div>

                        {/* Right Section - Contact Form */}
                        <form className="bg-pink-50 p-6 md:p-8 rounded-lg shadow-lg space-y-5 md:space-y-6" onSubmit={handleSubmit}>
                            {/* Success/Error Message */}
                            {submitStatus && (
                                <div className={`p-4 rounded-md ${
                                    submitStatus === "success" 
                                        ? "bg-green-50 text-green-800 border border-green-200" 
                                        : "bg-red-50 text-red-800 border border-red-200"
                                }`}>
                                    <p className="text-sm md:text-base">{submitMessage}</p>
                                </div>
                            )}

                            <div>
                                <label htmlFor="fullName" className="block text-gray-700 font-medium mb-2 text-sm md:text-base">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    id="fullName"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 smooth-transition"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-gray-700 font-medium mb-2 text-sm md:text-base">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 smooth-transition"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="phone" className="block text-gray-700 font-medium mb-2 text-sm md:text-base">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 smooth-transition"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="gender" className="block text-gray-700 font-medium mb-2 text-sm md:text-base">
                                    Gender
                                </label>
                                <select
                                    id="gender"
                                    name="gender"
                                    value={formData.gender}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 smooth-transition"
                                    required
                                >
                                    {/*<option value="">Select Gender</option>*/}
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    {/*<option value="other">Other</option>*/}
                                </select>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-gray-700 font-medium mb-2 text-sm md:text-base">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows="4"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 smooth-transition resize-none"
                                    required
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-red-600 text-white px-6 py-3 rounded-md hover:bg-red-700 font-medium button-hover disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? "Submitting..." : "Submit"}
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
