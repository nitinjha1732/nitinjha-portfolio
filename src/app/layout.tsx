import type { Metadata } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Nitin Jha | Software Developer | Full Stack Developer",
    template: "%s | Nitin Jha",
  },

  description:
    "Nitin Jha is a Software Developer and Computer Science graduate with professional experience in Full Stack Development. Explore his projects, technical skills, and experience in React, Next.js, TypeScript, Node.js, PHP, Laravel, Docker, and Kubernetes.",

  keywords: [
    "Nitin Jha",
    "Nitin Jha Software Developer",
    "Junior Software Developer",
    "Junior Full Stack Developer",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript Developer",
    "JavaScript Developer",
    "Node.js Developer",
    "PHP Developer",
    "Laravel Developer",
    "Docker",
    "Kubernetes",
    "AWS",
    "Software Engineer Portfolio",
    "Developer Portfolio India",
  ],

  authors: [{ name: "Nitin Jha" }],
  creator: "Nitin Jha",
  publisher: "Nitin Jha",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Nitin Jha | Software Developer & Full Stack Developer",
    description:
      "Explore Nitin Jha's portfolio, professional experience, technical skills, and software development projects.",
    url: siteUrl,
    siteName: "Nitin Jha Portfolio",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Nitin Jha | Software Developer",
    description:
      "Software Developer portfolio showcasing projects, skills, and professional experience.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}