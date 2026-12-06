import type { Metadata, Viewport } from "next";
import { Anton, Onest } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"] });
const onest = Onest({ variable: "--font-onest", weight: ["400", "500", "600"], subsets: ["latin"] });

const { meta } = site;

// Share images come from app/opengraph-image.png and app/twitter-image.png (file conventions).
export const metadata: Metadata = {
  metadataBase: new URL(meta.url),
  title: { default: meta.title, template: `%s — ${site.shortName}` },
  description: meta.description,
  applicationName: site.shortName,
  keywords: [...meta.keywords],
  authors: [{ name: site.name, url: meta.url }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  category: "technology",
  formatDetection: { email: false, telephone: false, address: false },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.shortName,
    title: meta.title,
    description: meta.description,
    locale: "en_IN",
    firstName: "Mohammed",
    lastName: "Rinshad",
    username: meta.handle,
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anton.variable} ${onest.variable}`}>
      <body>{children}</body>
    </html>
  );
}
