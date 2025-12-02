import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata = {
    title: "લોક રક્ષક હિન્દ ચેરીટેબલ ટ્રસ્ટ",
    description:
        "Facilitating marriages for daughters in Gujarati communities. More than matching - your foundation for a fulfilling life together.",
    keywords:
        "marriage, Gujarati community, wedding, dowry prevention, rural outreach, caste inclusion, Life Line United Foundation",

    authors: [{ name: "Life Line United Foundation" }],

    // ✔ LOGO FIXED for browser tabs, apple devices, shortcuts, etc.
    icons: {
        icon: "/assets/Img/logo-2.png",
        shortcut: "/assets/Img/logo-2.png",
        apple: "/assets/Img/logo-2.png",
    },

    // ✔ OPEN GRAPH (Preview Image for WhatsApp, Facebook, LinkedIn)
    openGraph: {
        title: "લોક રક્ષક હિન્દ ચેરીટેબલ ટ્રસ્ટ",
        description:
            "Facilitating marriages for daughters in Gujarati communities. More than matching - your foundation for a fulfilling life together.",
        type: "website",
        locale: "en_US",
        images: [
            {
                url: "/assets/Img/logo-2.png",   // Update your file name if needed
                width: 1200,
                height: 630,
                alt: "Life Line United Foundation Preview Image",
            },
        ],
    },

    // ✔ TWITTER CARDS
    twitter: {
        card: "summary_large_image",
        title: "Life Line United Foundation",
        description: "Your Foundation for a Fulfilling Life Together",
        images: ["/assets/Img/logo-2.png"],
    },

    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
        <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
        </body>
        </html>
    );
}
