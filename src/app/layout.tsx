import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/instrument-sans";
import "./globals.css";
import { metadata as siteMetadata, site, socials } from "@/content/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Effects from "@/components/Effects";
import AmbientCanvas from "@/components/AmbientCanvas";

export const metadata: Metadata = {
  ...siteMetadata,
};
export const viewport: Viewport = { themeColor: "#08090d" };

const themeScript = `try{var t=localStorage.getItem("theme")||(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");document.documentElement.dataset.theme=t}catch(e){}`;
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      alternateName: site.shortName,
      url: site.url,
      image: new URL(site.assets.photo, site.url).toString(),
      description: site.summary,
      jobTitle: site.professionalTitle,
      email: site.contact.email,
      telephone: site.contact.phoneInternational,
      address: {
        "@type": "PostalAddress",
        addressLocality: site.location.city,
        addressRegion: site.location.state,
        postalCode: site.location.postalCode,
        addressCountry: "IN",
      },
      sameAs: socials.map((social) => social.href),
      knowsAbout: [...site.specializations],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.shortName,
      description: site.summary,
      inLanguage: site.language,
      publisher: {
        "@id": `${site.url}/#person`,
      },
    },
  ],
};
const structuredDataJson = JSON.stringify(structuredData).replace(/</g, "\\u003c");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <Script id="theme-script" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredDataJson }} />
      </head>
      <body>
        <AmbientCanvas />
        <a href="#main" className="btn btn-primary fixed left-3 top-3 z-[100] -translate-y-24 focus:translate-y-0">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <Effects />
      </body>
    </html>
  );
}
