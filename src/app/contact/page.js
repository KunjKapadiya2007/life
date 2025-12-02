"use client";

import Link from "next/link";
import { useState } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import axios from "axios";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        gender: "male",
        message: "",
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        console.log("Form submitted:", process.env.NEXT_PUBLIC_BASE_URL);

        try {
            const res = await axios.post(
                `${process.env.NEXT_PUBLIC_BASE_URL}/contact`,
                formData
            );
            console.log("Response:", res.data);
        } catch (err) {
            console.error("Error:", err);
        }
    };


    return (
        <div className="min-h-screen ">
            <Header />

            {/* Main Content */}

            {/*<div className="container mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 py-8 lg:py-12">*/}


                {/* Breadcrumbs */}
                <div className="bg-[#F6F4F0]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 py-8 lg:py-12">
                    <div className="mb-6 lg:mb-8">
                        <nav className="text-[17px]">
                            <Link href="/" className="hover:text-red-600 smooth-transition">
                                Home
                            </Link>
                            <span className="mx-2 ">{" > "}</span>
                            <span className="text-[#1F2148]">Contact Us</span>
                        </nav>
                    </div>

                    {/* Main Heading Section */}
                    <div className="mb-12 lg:mb-16">
                        <h1 className="text-[30px] sm:text-[40px] lg:text-[55px] xl:text-[60px] font-bold text-[#1F2148] mb-4 lg:mb-6 leading-tight">
                            Contact Us
                        </h1>
                        <p className="text-base sm:text-[15px] lg:text-[17px] text-[#1F2148] max-w-4xl leading-relaxed">
                            We can help you develop and execute a clear and strategic IT <br/> roadmap with priorities that are closely linked to business goals.
                        </p>
                    </div>
                </div>
                </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 py-8 lg:py-12">
                {/* Reach Out For Assistance Section */}
                <section className="mb-16 lg:mb-20">
                    <div className="mb-8 lg:mb-10 my-[120px]">
                        <p className="sm:text-[16px] lg:text-[17px] text-[#22222] font-semibold mb-2 justify-center flex">Contact Us</p>
                        <h2 className=" sm:text-[38px] lg:text-[42px] xl:text-[48px] font-bold text-[#22222] leading-tight justify-center flex">
                            Reach Out For Assistance
                        </h2>
                    </div>

                    {/* Contact Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                        {/* Phone Card */}
                        <div className="bg-white rounded-lg p-6 lg:p-8 xl:p-10 shadow-md">
                            <div className="mb-4 lg:mb-5 flex items-center justify-center">
                                <svg className="w-8 h-8 lg:w-10 lg:h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                            </div>
                            <h3 className="sm:text-[18px] lg:text-[21px] font-semibold text-[#222222] mb-2 lg:mb-3 flex items-center justify-center">Phone</h3>
                            <p className="text-[#1D263ACC] sm:text-[16px] lg:text-[17px] flex items-center justify-center">Office: +91 99139 18000</p>
                        </div>

                        {/* Address Card */}
                        <div className="bg-white rounded-lg p-6 lg:p-8 xl:p-10 shadow-md">
                            <div className="mb-4 lg:mb-5 flex items-center justify-center">
                                <svg className="w-8 h-8 lg:w-10 lg:h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <h3 className="sm:text-[18px] lg:text-[21px] font-semibold text-[#222222] mb-2 lg:mb-3 flex items-center justify-center">Address</h3>
                            <p className="text-[#1D263ACC] sm:text-[16px] lg:text-[17px] flex items-center justify-center text-center">
                                7Th Floor, Kyros business center, beside Ashirwad Society, Nana Varachha, Surat, Gujarat 395006
                            </p>
                        </div>

                        {/* Email Card */}
                        <div className="bg-white rounded-lg p-6 lg:p-8 xl:p-10 shadow-md">
                            <div className="mb-4 lg:mb-5 flex items-center justify-center">
                                <svg className="w-8 h-8 lg:w-10 lg:h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h3 className="sm:text-[18px] lg:text-[21px] font-semibold text-[#222222] mb-2 lg:mb-3 flex items-center justify-center">Email</h3>
                            <p className="text-[#1D263ACC] sm:text-[16px] lg:text-[17px] flex items-center justify-center">connect@lluf.org</p>
                        </div>
                    </div>
                </section>
            </div>

            <div className="bg-[#F6F4F0]">


            <div className="container mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 py-8 lg:py-12">
                {/* Let's Talk Section */}
                <section>
                    <div className="mb-8 lg:mb-10 my-[20px]">
                        <p className="sm:text-[16px] lg:text-[17px] text-[#22222] font-semibold mb-2 justify-center flex">Enquire Now</p>
                        <h2 className="sm:text-[38px] lg:text-[42px] xl:text-[48px] font-bold text-[#22222] leading-tight justify-center flex">
                            Let&apos;s Talk - We&apos;re Here to Help
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16">
                        {/* Contact Form */}
                        <div className="bg-white rounded-lg p-6 lg:p-8 xl:p-10 shadow-md max-w-2xl ">
                            <form onSubmit={handleSubmit} className="space-y-5 lg:space-y-6">
                                <div>
                                    <label className="block text-gray-700 font-medium mb-2 text-sm sm:text-base">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 text-sm sm:text-base"
                                        placeholder="name"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-gray-700 font-medium mb-2 text-sm sm:text-base">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 text-sm sm:text-base"
                                        placeholder="Email"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-gray-700 font-medium mb-2 text-sm sm:text-base">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 text-sm sm:text-base"
                                        placeholder="Phone Number"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-gray-700 font-medium mb-2 text-sm sm:text-base">
                                        Gender
                                    </label>
                                    <select
                                        name="gender"
                                        value={formData.gender}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 text-sm sm:text-base bg-white"

                                    >
                                        {/*<option value="">Gender</option>*/}
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        {/*<option value="other">Other</option>*/}

                                    </select>
                                </div>

                                <div>
                                    <label className="block text-gray-700 font-medium mb-2 text-sm sm:text-base">
                                        Message
                                    </label>
                                    <textarea
                                        name="message"
                                        rows="5"
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 resize-none text-sm sm:text-base"
                                        placeholder="Message"
                                        required
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-red-600 text-white px-6 py-3 rounded-md hover:bg-red-700 font-semibold text-sm sm:text-base transition-colors"
                                >
                                    Submit
                                </button>
                            </form>
                        </div>

                        {/* Google Map */}
                        <div className="bg-white rounded-lg overflow-hidden shadow-md h-[500px] lg:h-[600px] xl:h-[700px] p-4">

                            {/*<h2 className="text-xl font-semibold mb-3 text-gray-800">*/}
                            {/*    Life Line United Foundation Location*/}
                            {/*</h2>*/}

                            <div className="w-full h-full rounded-lg overflow-hidden">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3708.160233543497!2d72.9029921750422!3d21.23384878048616!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f663f2e250d%3A0x71b8650e6d2d0ef7!2sLife%20Line%20United%20Foundation!5e0!3m2!1sen!2sin!4v1732774000000!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </div>

                        </div>


                    </div>
                </section>
            </div>
            </div>
            {/*</div>*/}

            <Footer />
        </div>
    );
}
