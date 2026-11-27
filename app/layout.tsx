import type { Metadata } from "next";
import { JsonLd, siteOrigin } from "./seo";
import { address, email, phoneHref } from "./site-data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: "ShoeShiner",
  icons: {
    icon: { url: "/favicon.svg?v=2", type: "image/svg+xml" },
    shortcut: "/favicon.ico?v=2",
  },
};

const organizationId = siteOrigin + "/#organization";
const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: "Facility Unlimited Corp.",
      brand: { "@type": "Brand", name: "ShoeShiner" },
      url: siteOrigin,
      telephone: phoneHref.replace("tel:", ""),
      email,
      address,
      areaServed: { "@type": "Country", name: "Canada" },
    },
    {
      "@type": "WebSite",
      "@id": siteOrigin + "/#website",
      name: "ShoeShiner",
      url: siteOrigin,
      inLanguage: "en-CA",
      publisher: { "@id": organizationId },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA">
      <body>
        {children}
        <JsonLd data={siteSchema} />
      </body>
    </html>
  );
}
