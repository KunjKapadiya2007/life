"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_LINKS = [
    { href: "/", label: "HOME" },
    { href: "/about", label: "ABOUT US" },
    { href: "/contact", label: "CONTACT US" },
    { href: "/press-release", label: "PRESS RELEASE" },
    { href: "/gallery", label: "GALLERY" },
    { href: "/videos", label: "VIDEOS" },
];

export default function Header({
    logoSrc = "/assets/Img/logo-2.png",
    logoAlt = "Life Line United Foundation Logo",
    ctaLabel = "Get Appointment",
    ctaHref = "/contact",
}) {
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const isActive = (href) => {
        if (href === "/") {
            return pathname === "/";
        }
        return pathname?.startsWith(href);
    };

    const handleNavClick = () => {
        setMobileMenuOpen(false);
    };

    return (
        <header className="bg-white shadow-2xs sticky top-0 z-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-10">
                <div className="flex items-center gap-4 md:gap-8 py-3 md:py-4">
                    <Link href="/" className="flex-shrink-0 flex items-center">
                        <Image
                            src={logoSrc}
                            alt={logoAlt}
                            width={60}
                            height={60}
                            className="object-contain"
                            priority
                        />
                    </Link>

                    <div className="hidden lg:flex flex-1 justify-center">
                        <nav className="flex items-center gap-8 xl:gap-10 text-sm font-semibold uppercase tracking-[0.15em] text-gray-900">
                            {NAV_LINKS.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`smooth-transition whitespace-nowrap ${
                                        isActive(link.href) ? "text-red-600" : "hover:text-red-600"
                                    }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    <div className="flex items-center gap-3 ml-auto">
                        <Link
                            href={ctaHref}
                            className="hidden lg:inline-flex bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 font-semibold uppercase tracking-wider button-hover whitespace-nowrap text-sm"
                        >
                            {ctaLabel}
                        </Link>
                        <button
                            onClick={() => setMobileMenuOpen((prev) => !prev)}
                            className="p-2 text-gray-700 hover:text-red-600 smooth-transition lg:hidden"
                            aria-label="Toggle menu"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {mobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {mobileMenuOpen && (
                <div className="lg:hidden bg-white border-t border-gray-200 mobile-menu-enter">
                    <div className="container mx-auto px-4 py-4 space-y-3">
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={handleNavClick}
                                className={`block text-sm font-semibold uppercase tracking-wider smooth-transition whitespace-nowrap ${
                                    isActive(link.href) ? "text-red-600" : "text-gray-800 hover:text-red-600"
                                }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link
                            href={ctaHref}
                            onClick={handleNavClick}
                            className="block w-full bg-red-600 text-center text-white px-6 py-3 rounded-md hover:bg-red-700 font-semibold uppercase tracking-wider button-hover mt-4 whitespace-nowrap"
                        >
                            {ctaLabel}
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}

