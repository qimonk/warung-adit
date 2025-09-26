import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Warung Adit - Sembako Berkualitas, Harga Terjangkau",
  description: "Warung Adit menyediakan berbagai sembako berkualitas seperti beras, gula, minyak, kopi, teh, susu, mie, roti, bumbu, sabun, pasta gigi, shampo, telur dan lainnya dengan harga terjangkau.",
  keywords: ["Warung Adit", "sembako", "beras", "gula", "minyak", "kopi", "teh", "susu", "mie", "roti", "bumbu", "sabun", "pasta gigi", "shampo", "telur", "grosir sembako", "toko sembako online"],
  authors: [{ name: "Warung Adit" }],
  openGraph: {
    title: "Warung Adit - Sembako Berkualitas, Harga Terjangkau",
    description: "Temukan berbagai sembako berkualitas dengan harga terbaik di Warung Adit",
    url: "https://warung-adit.netlify.app",
    siteName: "Warung Adit",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Warung Adit - Sembako Berkualitas, Harga Terjangkau",
    description: "Temukan berbagai sembako berkualitas dengan harga terbaik di Warung Adit",
  },
  other: {
    "twitter:image": "https://warung-adit.netlify.app/og-image.jpg",
    "og:image": "https://warung-adit.netlify.app/og-image.jpg",
    "og:image:width": "1200",
    "og:image:height": "630",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Warung Adit",
    "description": "Toko sembako online menyediakan berbagai kebutuhan pokok dengan harga terjangkau",
    "url": "https://warung-adit.netlify.app",
    "telephone": "085150690994",
    "email": "qimonk1989@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Contoh No. 123",
      "addressLocality": "Jakarta",
      "addressRegion": "DKI Jakarta",
      "postalCode": "12345",
      "addressCountry": "ID"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "-6.2088",
      "longitude": "106.8456"
    },
    "openingHours": "Mo-Su 08:00-22:00",
    "priceRange": "Rp5000 - Rp150000",
    "image": "https://warung-adit.netlify.app/logo.jpg",
    "sameAs": [
      "https://facebook.com/warungadit",
      "https://instagram.com/warungadit"
    ]
  };

  return (
    <html lang="id-ID" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
