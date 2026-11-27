import type { Metadata } from "next";

export const siteOrigin = "https://shoeshiner.ca";
const siteName = "ShoeShiner";
const defaultImage = "/legacy-assets/shoeshiner-electri-64618487d9.jpg";

export const pageSummaries: Record<string, [string, string]> = {
  "automatic-shoe-polishing-machines":["Automatic Shoe Shine Machines in Canada","Compare automatic shoe shine machines for offices, hotels, clubs, airports and commercial facilities across Canada."],
  supplies:["Shoe Shine Polish, Signage & Replacement Parts","Polish cream, wayfinding signs, replacement parts and ownership support for commercial automatic shoe shine machines."],
  installations:["Shoe Shine Machine Installations","Browse real installation photos and videos of commercial shoe shine machines. Filter by machine model or facility type."],
  downloads:["Shoe Shine Machine Spec Sheets & Operating Manuals","Download ShoeShiner specification sheets and HEUTE operating manuals. Filter PDFs by machine model and document type for all 12 shoe polishing machines."],
  facilities:["Shoe Shine Machines for Commercial Facilities","Plan automatic shoe shine machine selection and placement for offices, hotels, clubs, transport and event facilities."],
  locations:["Automatic Shoe Shine Machines Across Canada","Commercial automatic shoe shine machines, supplies and facility planning for major Canadian markets."],
  guides:["Commercial Shoe Shine Machine Guides","Practical guidance for choosing, placing and maintaining an automatic shoe shine machine in a commercial facility."],
  "shoe-polish-and-shine-cream-refill":["Shoe Shine Polish & Cream Refills","Neutral and black polishing cream for compatible commercial automatic shoe shine machines."],
  "shoe-polishing-signs":["Signs for Automatic Shoe Shine Machines","Black, white and grey wayfinding signs that help facility visitors find and use automatic shoe shine machines."],
  "replacement-parts-for-shoe-shine-machines":["Replacement Parts for Shoe Shine Machines","Request brushes, pumps and other replacement parts for compatible commercial shoe shine machines."],
  "shoe-shine-machines-warranty":["Shoe Shine Machine Warranty & Parts Support","ShoeShiner machine warranty information, long-term parts availability and ownership support."],
  "about-electric-shoe-shine-machines":["About ShoeShiner","Learn about automatic shoe polishing machines and ShoeShiner commercial facility support."],
  "order-electric-shoe-shine-machines":["Request Shoe Shine Machine Pricing","Share your facility, preferred machine, location and timing for a commercial ShoeShiner quote."],
  clients:["Our Clients | ShoeShiner","Browse ShoeShiner clients across hotels, aviation, real estate, retail and sports. See machines installed at Four Seasons, Ocean Aviation and Yorkdale."],
  legal:["Privacy & Website Terms","Read ShoeShiner privacy information and website terms."],
};

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  image = defaultImage,
  type: "website" | "article" = "website",
): Metadata {
  const canonical = new URL(path, siteOrigin).href;
  const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;
  const images = [new URL(image, siteOrigin).href];
  return {
    title: fullTitle,
    description,
    alternates: { canonical },
    openGraph: {
      type,
      url: canonical,
      siteName,
      locale: "en_CA",
      title: fullTitle,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}

export const homeMetadata = pageMetadata(
  "/",
  "Commercial Shoe Shine Machines in Canada",
  "Explore real shoe shine machine installations in Canadian hotels, shopping centres and offices. Compare 12 automatic polishing machines and request pricing.",
  "/gallery/locations/elegance-couleur-plus-four-seasons.webp",
);

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
