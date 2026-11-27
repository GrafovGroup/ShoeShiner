import type {Metadata} from "next";
import { JsonLd, pageMetadata, pageSummaries, siteOrigin as base } from "../seo";
import {notFound,permanentRedirect} from "next/navigation";
import {cities,cityBySlug,facilities,facilityBySlug,guideBySlug,guides,machineBySlug,machines,operatingManual} from "../content";
import {SiteShell} from "../site-shell";
import { ClientShowcase } from "../client-showcase";
import { InstallationBrowser } from "../installation-browser";
import { installationItems, installationMachines } from "../installation-collection";
import styles from "../interior.module.css";
import mediaStyles from "../product-media.module.css";
import { BrushPhotos, FactoryFilm, RefillDemo } from "../product-media";
import galleryData from "../machine-galleries.json";
import { MachineGallery, type MachineMedia } from "../machine-gallery";
import { MachineDownloads } from "../machine-downloads";
import { DownloadLibrary } from "../download-library";
import {email,phoneDisplay,phoneHref,pricingHref} from "../site-data";

const galleries: Record<string, MachineMedia> = galleryData;
const sectionImages: Record<string, string> = {
  clients: "/gallery/locations/ellipse-plus-yorkdale.webp",
  installations: "/gallery/locations/polifix-2-eaton-centre.webp",
  downloads: "/downloads/spec-sheet-preview.webp",
};

type Props={params:Promise<{slug:string[]}>;searchParams?:Promise<Record<string,string|string[]|undefined>>};
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const path = "/" + slug.join("/");
  if (path === "/facilities-that-use-shoe-polishing-machines") {
    return pageMetadata("/clients", ...pageSummaries.clients, sectionImages.clients);
  }
  if (slug.length === 1 && Object.hasOwn(pageSummaries, slug[0])) {
    return pageMetadata(path, ...pageSummaries[slug[0]], sectionImages[slug[0]]);
  }

  if (slug.length === 2) {
    const [section, key] = slug;
    if (section === "machines") {
      const machine = machineBySlug.get(key);
      if (machine) return pageMetadata(path, `${machine.name} Automatic Shoe Shine Machine`, machine.intro, machine.image);
    }
    if (section === "facilities") {
      const facility = facilityBySlug.get(key);
      if (facility) return pageMetadata(path, `Shoe Shine Machines for ${facility.name}`, facility.intro, facility.image);
    }
    if (section === "locations") {
      const city = cityBySlug.get(key);
      if (city) return pageMetadata(path, `Shoe Shine Machines in ${city.name}, ${city.province}`, `Explore automatic shoe shine machines, polish and parts for facilities in ${city.name} and ${city.region}. Review placement options and request pricing.`, city.image);
    }
    if (section === "guides") {
      const guide = guideBySlug.get(key);
      if (guide) return pageMetadata(path, guide.title, guide.intro, guide.image, "article");
    }
  }
  return {};
}

function Breadcrumbs({ items }: { items: Array<[string, string?]> }) {
  const itemListElement = items.map(([name, href], index) => ({
    "@type": "ListItem",
    position: index + 1,
    name,
    ...(href && { item: new URL(href, base).href }),
  }));

  return <>
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      {items.map(([label, href], index) =>
        <span key={label}>
          {index > 0 && <i aria-hidden="true">/</i>}
          {href ? <a href={href}>{label}</a> : <span aria-current="page">{label}</span>}
        </span>
      )}
    </nav>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement }} />
  </>;
}

function InnerHero({eyebrow,title,intro,image,children}:{eyebrow:string;title:string;intro:string;image:string;children?:React.ReactNode}) {
  return <section className={styles.hero}>
    <div className={styles.heroCopy}><p className={styles.kicker}>{eyebrow}</p><h1>{title}</h1><p>{intro}</p>{children}</div>
    <div className={styles.heroImage}><img src={image} alt=""/></div>
  </section>
}
const supplyInterests = {polish:"Polishing cream", signs:"Signage", parts:"Replacement parts", warranty:"Warranty support"};
const interestOptions = new Map([
  ...machines.map(({slug,name}) => [slug,name] as const),
  ...Object.entries(supplyInterests),
]);
function CTA({title="Request pricing for your facility",interest}:{title?:string;interest?:string}) {
  return <section className="cta"><h2>{title}</h2><a className="button gold" href={pricingHref(interest)}>Request pricing</a></section>
}
function FAQ({eyebrow,title,items}:{eyebrow:string;title:string;items:Array<[string,string]>}){return <section className="section faq"><header><p className="eyebrow dark">{eyebrow}</p><h2>{title}</h2></header><div>{items.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>}

function ComparisonCell({label, children}: {label: string; children: React.ReactNode}) {
  return <td role="cell">
    <span className={styles.mobileLabel} aria-hidden="true">{label}</span>
    <div>{children}</div>
  </td>;
}

const cataloguePath = "/automatic-shoe-polishing-machines";
const families = new Map<string, { name: string; models: typeof machines }>();
for (const machine of machines) {
  const slug = machine.slug.split("-")[0];
  const family = families.get(slug);
  if (family) family.models.push(machine);
  else families.set(slug, {name: machine.name.split(" ")[0], models: [machine]});
}
const familyOptions = [...families].sort(([,a], [,b]) => a.name.localeCompare(b.name, "en-CA"));

function MachinesPage({family}: {family?: string | string[]}) {
  const key = Array.isArray(family) ? family[0] : family;
  const selectedFamily = families.get(key ?? "");
  const visibleModels = selectedFamily?.models ?? machines;
  return <SiteShell><main id="main-content" tabIndex={-1}>
    <Breadcrumbs items={[["HOME","/"],["MACHINES"]]}/>
    <InnerHero eyebrow="Machine catalogue" title="Commercial shoe shine machines" intro="Compare compact floor units, freestanding machines and enclosed models for offices, hotels and other commercial facilities." image="/legacy-assets/shoeshiner-electri-ff59089cf5.jpg">
      <div className="hero-actions"><a className="button gold" href="#compare-models">Compare models</a><a className={styles.inlineLink} href={pricingHref()}>Request pricing</a></div>
    </InnerHero>
    <section className={styles.comparison} id="compare-models" aria-labelledby="comparison-heading">
      <header className={styles.comparisonIntro}>
        <h2 id="comparison-heading">{selectedFamily ? `${selectedFamily.name} family` : `Compare ${machines.length} models`}</h2>
        <a className={styles.comparisonDownloads} href="/downloads">Browse all spec sheets and manuals</a>
      </header>
      <nav className={styles.familyFilter} aria-label="Filter by model family">
        <span className={styles.filterLabel}>Model family</span>
        <ul>
          <li><a href={cataloguePath + "#compare-models"} aria-current={!selectedFamily ? "true" : undefined}>All models</a></li>
          {familyOptions.map(([slug, option]) =>
            <li key={slug}><a href={cataloguePath + "?family=" + slug + "#compare-models"} aria-current={option === selectedFamily ? "true" : undefined}>{option.name}</a></li>
          )}
        </ul>
      </nav>
      <p className={styles.comparisonNote} id="comparison-note">
        {selectedFamily && <strong>{visibleModels.length} {selectedFamily.name} {visibleModels.length === 1 ? "model" : "models"}. </strong>}
        Dimensions are width × depth × height, or diameter (Ø) × height for round models. Differences between HEUTE’s listing and manual are noted below.
      </p>
      <table className={styles.modelTable} role="table" aria-labelledby="comparison-heading" aria-describedby="comparison-note">
        <thead role="rowgroup"><tr role="row">
          {["Model", "Dimensions", "Electrical", "Brush configuration", "Format & placement", "Resources"].map(label =>
            <th key={label} role="columnheader" scope="col">{label}</th>
          )}
        </tr></thead>
        <tbody role="rowgroup">{visibleModels.map(m => {
          const finish = galleries[m.slug]?.finishes[0];
          return <tr key={m.slug} role="row">
            <th role="rowheader" scope="row">
              <div className={styles.modelIdentity}>
                <img src={finish?.thumb ?? finish?.src ?? m.image} alt="" loading="lazy" width={72} height={80}/>
                <div>
                  <a className={styles.modelName} href={"/machines/"+m.slug}>{m.name}</a>
                  <a className={styles.modelPricing} href={pricingHref(m.slug)} aria-label={`Request pricing for ${m.name}`}>Request pricing</a>
                </div>
              </div>
            </th>
            <ComparisonCell label="Dimensions">
              {m.specs.dimensions}
              {m.specs.dimensionNote && <small><a className={styles.noteLink} href={operatingManual + "#page=27"}>{m.specs.dimensionNote}</a></small>}
            </ComparisonCell>
            <ComparisonCell label="Electrical">
              {m.specs.motorWatts} W motor
              <small>230 V / optional 110 V</small>
              {m.specs.motorNote && <small><a className={styles.noteLink} href={operatingManual + "#page=27"}>{m.specs.motorNote}</a></small>}
            </ComparisonCell>
            <ComparisonCell label="Brush configuration">{m.specs.brushes}</ComparisonCell>
            <ComparisonCell label="Format & placement">
              {m.format}<small>{m.colours}</small>
              <small className={styles.placement}>{m.ideal.slice(0,2).join(" · ")}</small>
            </ComparisonCell>
            <ComparisonCell label="Resources">
              <a className={styles.sheetLink} href={"/downloads?model=" + m.slug} aria-label={m.name + " spec sheet and manuals"}>Spec sheet &amp; manuals</a>
              <a className={styles.specSource} href={m.specs.sourceUrl} aria-label={m.name+" specification source"}>HEUTE specifications</a>
            </ComparisonCell>
          </tr>;
        })}</tbody>
      </table>
      <p className={styles.powerNote}><strong>Electrical supply for Canadian orders.</strong> HEUTE’s model listings offer a 110 V option. Its operating manual specifies separate 230 V AC and 115 V AC versions, both at 50–60 Hz. Confirm the nameplate rating and plug for the unit you order. <a className={styles.noteLink} href={operatingManual + "#page=16"}>HEUTE operating manual, p. 16</a></p>
      <a className={styles.inlineLink} href="/guides/how-to-choose-a-shoe-shine-machine">Read the machine buying guide</a>
    </section>
    <CTA title="Need help choosing a model?"/>
    <JsonLd data={{"@context":"https://schema.org","@type":"CollectionPage",name:"Automatic shoe shine machines",url:base+cataloguePath,mainEntity:{"@type":"ItemList",itemListElement:visibleModels.map((m,i)=>({"@type":"ListItem",position:i+1,name:m.name,url:base+"/machines/"+m.slug}))}}}/>
  </main></SiteShell>
}

function MachineDetails({machine}: {machine: (typeof machines)[number]}) {
  const {slug, name, format, colours, ideal, specs, installation} = machine;
  return <section className={[styles.specs, installation && styles.withPhoto].filter(Boolean).join(" ")} aria-labelledby="model-details">
    <div>
      <h2 id="model-details">Model details</h2>
      <dl>
        <div><dt>Dimensions {specs.dimensions.startsWith("Ø") ? "(diameter × height)" : "(W × D × H)"}</dt><dd>{specs.dimensions}
          {specs.dimensionNote && <small><a className={styles.noteLink} href={operatingManual+"#page=27"}>{specs.dimensionNote}</a></small>}
        </dd></div>
        <div><dt>Motor and power supply</dt><dd>{specs.motorWatts} W<small>230 V or optional 110 V. Confirm the supplied voltage and plug for Canada.</small>
          {specs.motorNote && <small><a className={styles.noteLink} href={operatingManual+"#page=27"}>{specs.motorNote}</a></small>}
        </dd></div>
        <div><dt>Brush configuration</dt><dd>{specs.brushes}</dd></div>
        <div><dt>Format</dt><dd>{format}</dd></div>
        <div><dt>Finish range</dt><dd><a className={styles.noteLink} href="#finishes">{colours}</a></dd></div>
        <div><dt>Typical locations</dt><dd>{ideal.join(", ")}</dd></div>
      </dl>
      <p className={styles.specReferences}><a className={styles.inlineLink} href={specs.sourceUrl}>HEUTE specifications for {name}</a></p>
    </div>
    {installation && <figure className={styles.installation}>
      <img className={installation.height > installation.width ? styles.portraitPhoto : undefined}
        src={`/installations/${slug}-1440.webp`} srcSet={`/installations/${slug}-640.webp 640w, /installations/${slug}-1440.webp 1440w`}
        sizes="(max-width: 60rem) 92vw, 42vw" width={installation.width} height={installation.height} loading="lazy" alt={installation.alt}/>
      <figcaption>{installation.caption}</figcaption>
    </figure>}
  </section>
}

function MachinePage({slug}:{slug:string}) {
  const m=machineBySlug.get(slug)!;
  const gallery = galleries[m.slug];
  const productImages = Array.from(new Set([m.image, ...gallery.finishes.map(item => item.src), ...gallery.installations.map(item => item.src)]));
  const faq:Array<[string,string]>=[
    ["Where can the "+m.name+" be placed?",m.ideal.join(", ")+" are typical locations. Check nearby power, usable floor space and clearance for people passing through."],
    ["What should I confirm before ordering?","Ask for current dimensions, available finishes, polish configuration and delivery timing for your facility."],
    ["Can I order polish and replacement parts?","Yes. ShoeShiner accepts inquiries for compatible polish and replacement parts. Include the machine model when requesting supplies."],
  ];
  return <SiteShell><main id="main-content" tabIndex={-1}>
    <Breadcrumbs items={[["HOME","/"],["MACHINES","/automatic-shoe-polishing-machines"],[m.name]]}/>
    <InnerHero eyebrow={m.format} title={m.name} intro={m.intro} image={m.image}>
      <div className="hero-actions"><a className="button gold" href={pricingHref(m.slug)}>Request {m.name} pricing</a><a className={styles.inlineLink} href="#gallery">View gallery</a><a className={styles.inlineLink} href="#downloads">Spec sheet &amp; manuals</a><a className={styles.inlineLink} href="/automatic-shoe-polishing-machines#compare-models">Compare models</a></div>
    </InnerHero>
    <MachineDetails machine={m}/>
    <MachineDownloads machine={m}/>
    <MachineGallery name={m.name} media={gallery}/>
    {m.slug === "ellipse" && <FactoryFilm model="Ellipse" />}
    <FAQ eyebrow="Buying guide" title={m.name+" questions"} items={faq}/>
    <CTA title={"Get a quote for the "+m.name} interest={m.slug}/>
    <JsonLd data={{"@context":"https://schema.org","@type":"Product",name:m.name,description:m.intro,image:productImages.map(src => base + src),brand:{"@type":"Brand",name:"ShoeShiner"},url:base+"/machines/"+m.slug}}/>
    <JsonLd data={{"@context":"https://schema.org","@type":"FAQPage",mainEntity:faq.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))}}/>
  </main></SiteShell>
}

const supplyCards=[
  {slug:"shoe-polish-and-shine-cream-refill",name:"Polishing cream",copy:"Neutral and black cream options for compatible automatic shoe shine machines.",image:"/legacy-assets/shoeshiner-polish-97a47dc373.png"},
  {slug:"shoe-polishing-signs",name:"Facility signage",copy:"Black, white and grey signs that make the amenity easier to find and use.",image:"/legacy-assets/black-signage-06c2851b7c.png"},
  {slug:"replacement-parts-for-shoe-shine-machines",name:"Replacement parts",copy:"Request compatible brushes, pumps and other parts for your machine.",image:"/legacy-assets/shoe-shine-machines-f24f640aa3.png"},
  {slug:"shoe-shine-machines-warranty",name:"Warranty support",copy:"Review the stated machine warranty, parts availability and ownership requirements.",image:"/legacy-assets/shoeshiner-warrant-db5ea0aa37.jpg"},
];
function SuppliesPage(){return <SiteShell><main id="main-content" tabIndex={-1}><Breadcrumbs items={[["HOME","/"],["SUPPLIES & PARTS"]]}/><InnerHero eyebrow="KEEP THE AMENITY READY" title="Shoe polish, signs and replacement parts" intro="Find compatible polish, replacement components, facility signage and warranty information for your machine." image="/legacy-assets/shoeshiner-polish-97a47dc373.png"/><section className="section"><div className="supply-grid">{supplyCards.map(x=><a href={"/"+x.slug} key={x.slug}><div><img loading="lazy" src={x.image} alt={x.name}/></div><h2>{x.name}</h2><p>{x.copy}</p><b>View details</b></a>)}</div></section><CTA/></main></SiteShell>}
function SupplyPage({type}:{type:"polish"|"signs"|"parts"|"warranty"}){const data={polish:{eyebrow:"POLISHING CREAM",title:"Shoe polish refills",intro:"Neutral and black polishing cream options for compatible automatic shoe shine machines.",image:"/legacy-assets/shoeshiner-polish-f93a282233.png",heading:"Which polish should I order?",copy:"Shoe cream helps restore appearance, condition leather and create a polished finish. Confirm compatibility, colour and refill requirements before ordering.",items:["Neutral cream option","Black cream option","Commercial refill planning"]},signs:{eyebrow:"FACILITY WAYFINDING",title:"Shoe shine machine signs",intro:"Black, white and grey signage options for automatic shoe shine machine locations.",image:"/legacy-assets/shoeshiner-signs-d427053362.jpg",heading:"Where should the sign go?",copy:"A machine can be missed when it blends into the lobby. Use a sign that fits the interior and position it where guests can understand the amenity before reaching it.",items:["Black sign option","White sign option","Grey sign option"]},parts:{eyebrow:"OWNERSHIP SUPPORT",title:"Replacement parts for shoe shine machines",intro:"Request brushes, pumps and other compatible parts for commercial automatic shoe shine machines.",image:"/legacy-assets/shoeshiner-replace-c933a2e04f.jpg",heading:"How do I request a part?",copy:"For a parts inquiry, identify the machine model and describe the visible wear, damage or operating issue. Photos can help narrow the requirement before the correct part is confirmed.",items:["Brush inquiries","Pump and dispensing components","Model-specific replacement parts"]},warranty:{eyebrow:"PRODUCT SUPPORT",title:"Machine warranty and parts availability",intro:"ShoeShiner states a three-year machine warranty and twenty-year spare-part availability.",image:"/legacy-assets/shoeshiner-warrant-db5ea0aa37.jpg",heading:"Protect the machine with correct use and maintenance.",copy:"Improper installation, misuse and insufficient maintenance can affect warranty coverage. Review the manufacturer’s terms and model-specific instructions for the applicable machine.",items:["3-year machine warranty","20-year spare-part availability","Model-specific terms apply"]}}[type];
  const resource = type === "polish" ? <RefillDemo /> : type === "parts" ? <BrushPhotos /> : null;
  return <SiteShell><main id="main-content" tabIndex={-1}>
    <Breadcrumbs items={[["HOME","/"],["SUPPLIES","/supplies"],[data.eyebrow]]}/>
    <InnerHero eyebrow={data.eyebrow} title={data.title} intro={data.intro} image={data.image}>
      <div className="hero-actions">
        <a className="button gold" href={pricingHref(type)}>Ask about {supplyInterests[type].toLowerCase()}</a>
        {type === "polish" && <a className={styles.inlineLink} href="#refill-demo">Watch the refill demo</a>}
        {type === "parts" && <a className={styles.inlineLink} href="#brush-photos">View brush photos</a>}
      </div>
    </InnerHero>
    {resource ? (
      <section className={mediaStyles.supply} aria-labelledby="supply-details">
        <div className={mediaStyles.copy}>
          <h2 id="supply-details">{data.heading}</h2>
          <p>{data.copy}</p>
          {type === "parts" && <p>For a polishing brush, include the part number shown with the photo and your machine model.</p>}
          <ul>{data.items.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
        {resource}
      </section>
    ) : (
      <section className="section detail-grid">
        <div><p className="eyebrow dark">WHAT TO CONFIRM</p><h2>{data.heading}</h2><p>{data.copy}</p></div>
        <aside><h2>INCLUDE IN YOUR REQUEST</h2>{data.items.map(x => <span key={x}>{x}</span>)}</aside>
      </section>
    )}
    <CTA title={"Ask about "+supplyInterests[type].toLowerCase()} interest={type}/>
  </main></SiteShell>
}


function FacilitiesPage(){return <SiteShell><main id="main-content" tabIndex={-1}><Breadcrumbs items={[["HOME","/"],["FACILITIES"]]}/><InnerHero eyebrow="COMMERCIAL APPLICATIONS" title="Shoe shine machines by facility type" intro="The best model and placement depend on traffic, dwell time, interior finish and who will maintain the amenity." image="/legacy-assets/shoeshiner-about-o-c82c1eabc2.jpg"/><section className="section"><div className="facility-grid wide">{facilities.map(f=><a href={"/facilities/"+f.slug} key={f.slug}><div><img loading="lazy" src={f.image} alt=""/></div><span>{f.eyebrow}</span><h2>{f.name}</h2><p>{f.intro}</p><b>View placement guide</b></a>)}</div></section><CTA/></main></SiteShell>}
function FacilityPage({slug}:{slug:string}){const f=facilityBySlug.get(slug)!;const faq:Array<[string,string]>=[["Where should "+f.name.toLowerCase()+" place a shoe shine machine?","Common options include "+f.placement.join(", ").toLowerCase()+". The final position should provide power, visibility and safe space around the user."],["Which machine is best for "+f.name.toLowerCase()+"?","That depends on available floor area, expected traffic, interior finish and the desired user experience. Share photos or plans with the inquiry."],["What ongoing care is required?","Assign facility staff to inspect the machine, clean the surrounding area, monitor polish and identify brush or part wear. Follow the applicable manufacturer instructions."]];return <SiteShell><main id="main-content" tabIndex={-1}><Breadcrumbs items={[["HOME","/"],["FACILITIES","/facilities"],[f.name.toUpperCase()]]}/><InnerHero eyebrow={f.eyebrow} title={"Shoe shine machines for "+f.name.toLowerCase()+"."} intro={f.intro} image={f.image}><div className="hero-actions"><a className="button gold" href="/order-electric-shoe-shine-machines">Discuss your facility</a></div></InnerHero><section className="section detail-grid"><div><p className="eyebrow dark">PLACEMENT CONTEXT</p><h2>Where to place a shoe shine machine</h2><p>{f.context}</p></div><aside><h2>PLACEMENT IDEAS</h2>{f.placement.map(x=><span key={x}>{x}</span>)}</aside></section><section className="metal-band"><div><p className="eyebrow">PLAN THE COMPLETE SETUP</p><h2>Machine, sign, polish and ownership routine.</h2></div><ol><li><b>01</b><span>Confirm the model and finish.</span></li><li><b>02</b><span>Reserve power and safe floor space.</span></li><li><b>03</b><span>Add visible usage signage.</span></li><li><b>04</b><span>Assign refill and inspection responsibility.</span></li></ol></section><FAQ eyebrow="FACILITY QUESTIONS" title={"Planning shoe care for "+f.name.toLowerCase()+"."} items={faq}/><CTA/><JsonLd data={{"@context":"https://schema.org","@type":"Service",name:"Automatic shoe shine machines for "+f.name.toLowerCase(),description:f.intro,provider:{"@type":"Organization",name:"ShoeShiner",telephone:"+18886632244"},areaServed:"Canada"}}/></main></SiteShell>}

function LocationsPage(){return <SiteShell><main id="main-content" tabIndex={-1}><Breadcrumbs items={[["HOME","/"],["LOCATIONS"]]}/><InnerHero eyebrow="COMMERCIAL SUPPORT ACROSS CANADA" title="Shoe shine machines across Canada" intro="Explore placement and ownership considerations for major Canadian markets." image="/legacy-assets/shoeshiner-electri-ff59089cf5.jpg"/><section className="section"><div className="section-heading"><p className="eyebrow dark">CANADIAN CITY GUIDES</p><h2>Plan for weather, traffic and property type.</h2><p>Each inquiry is reviewed for the actual facility, machine, supplies, destination and timing.</p></div><div className="city-grid">{cities.map(c=><a href={"/locations/"+c.slug} key={c.slug}><span>{c.province.toUpperCase()}</span><h2>{c.name}</h2><p>{c.region}</p><b>View city guide</b></a>)}</div></section><CTA/></main></SiteShell>}
function CityPage({slug}:{slug:string}){const c=cityBySlug.get(slug)!;const faq:Array<[string,string]>=[["Does ShoeShiner supply automatic shoe shine machines in "+c.name+"?","ShoeShiner accepts commercial inquiries for machines, polish and parts in "+c.name+" and "+c.region+". Product and delivery availability are confirmed with the quote."],["What facilities in "+c.name+" are a good fit?","Common applications include "+c.sectors.join(", ").toLowerCase()+". Consider available floor space, typical traffic and nearby power when selecting a model."],["What affects delivery and installation planning in "+c.name+"?","Machine availability, finish, destination, site access and timing all affect the delivery plan. Share the required date and placement details at the start."]];return <SiteShell><main id="main-content" tabIndex={-1}><Breadcrumbs items={[["HOME","/"],["LOCATIONS","/locations"],[c.name.toUpperCase()]]}/><InnerHero eyebrow={c.province.toUpperCase()+" FACILITY AMENITIES"} title={"Automatic shoe shine machines in "+c.name+"."} intro={"Commercial machines, polish, signage and parts inquiries for facilities in "+c.name+" and "+c.region+"."} image={c.image}><div className="hero-actions"><a className="button gold" href="/order-electric-shoe-shine-machines">Request local pricing</a></div></InnerHero><section className="section detail-grid"><div><p className="eyebrow dark">LOCAL FACILITY CONTEXT</p><h2>Plan for the building and the season.</h2><p>{c.context}</p><h3>Nearby planning areas</h3><div className="tags">{c.nearby.map(x=><span key={x}>{x}</span>)}</div></div><aside><h2>COMMON FACILITY TYPES</h2>{c.sectors.map(x=><span key={x}>{x}</span>)}</aside></section><section className="product-directions"><div><img src="/legacy-assets/polifix-2-plus-2bcef897d9.png" alt="Automatic commercial shoe shine machine"/></div><div><p className="eyebrow">COMPLETE FACILITY REQUEST</p><h2>One quote can cover the machine and its support products.</h2><ul><li>Automatic shoe shine machine</li><li>Neutral or black polish refills</li><li>Black, white or grey signage</li><li>Replacement-part requirements</li></ul></div></section><FAQ eyebrow={c.name.toUpperCase()+" QUESTIONS"} title="What local facility teams ask." items={faq}/><CTA title={"Plan a shoe care amenity in "+c.name+"."}/><JsonLd data={{"@context":"https://schema.org","@type":"Service",name:"Automatic shoe shine machines in "+c.name,provider:{"@type":"Organization",name:"ShoeShiner",telephone:"+18886632244"},areaServed:{"@type":"City",name:c.name,containedInPlace:{"@type":"AdministrativeArea",name:c.province}},description:c.context}}/><JsonLd data={{"@context":"https://schema.org","@type":"FAQPage",mainEntity:faq.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))}}/></main></SiteShell>}

function GuidesPage(){return <SiteShell><main id="main-content" tabIndex={-1}><Breadcrumbs items={[["HOME","/"],["GUIDES"]]}/><InnerHero eyebrow="SHOE CARE FACILITY GUIDES" title="Shoe shine machine guides" intro="Practical guidance for choosing, locating and maintaining an automatic shoe shine machine." image="/legacy-assets/shoeshiner-about-o-c82c1eabc2.jpg"/><section className="section"><div className="guide-grid">{Object.entries(guides).map(([slug,g])=><a href={"/guides/"+slug} key={slug}><div><img loading="lazy" src={g.image} alt=""/></div><article><h2>{g.title}</h2><p>{g.intro}</p><b>Read guide</b></article></a>)}</div></section><CTA/></main></SiteShell>}
function GuidePage({slug}:{slug:string}) {
  const g=guideBySlug.get(slug)!;
  const sections=g.sections.map(([heading,body])=>({heading,body,id:heading.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/-$/,"")}));
  return <SiteShell><main id="main-content" tabIndex={-1}>
    <Breadcrumbs items={[["HOME","/"],["GUIDES","/guides"],[g.title]]}/>
    <InnerHero eyebrow="Facility guide" title={g.title} intro={g.intro} image={g.image}/>
    <section className="section article-layout">
      <aside><nav aria-label="In this guide" className={styles.contents}><h2>In this guide</h2>{sections.map(s=><a key={s.id} href={"#"+s.id}>{s.heading}</a>)}</nav></aside>
      <article>{sections.map(s=><section key={s.id}><h2 id={s.id} className={styles.anchor} tabIndex={-1}>{s.heading}</h2><p>{s.body}</p></section>)}</article>
    </section><CTA/>
  </main></SiteShell>
}

function ClientsPage() {
  return <SiteShell>
    <main id="main-content" tabIndex={-1}>
      <Breadcrumbs items={[["Home", "/"], ["Clients"]]} />
      <ClientShowcase />
    </main>
  </SiteShell>;
}
function AboutPage() {
  return <SiteShell><main id="main-content" tabIndex={-1}>
    <Breadcrumbs items={[["HOME","/"],["ABOUT"]]}/>
    <InnerHero eyebrow="ABOUT AUTOMATIC SHOE CARE" title="About ShoeShiner" intro="ShoeShiner helps commercial facilities select automatic shoe polishing machines and keep them supported with polish, signage and parts." image="/legacy-assets/shoeshiner-about-o-f144a4e7be.jpg"/>
    <section className={mediaStyles.howItWorks} aria-labelledby="how-it-works">
      <div className={mediaStyles.copy}>
        <p className={styles.kicker}>How the machine works</p>
        <h2 id="how-it-works">Brush. Apply. Buff.</h2>
        <p>An automatic shoe polishing machine uses motorized brushes to remove surface debris, apply compatible polish and buff leather footwear. Configurations vary by model.</p>
        <p>Commercial selection involves more than the machine itself. Footprint, finish, user traffic, placement, refill access, signage and maintenance all shape the ownership experience.</p>
        <p>ShoeShiner is a brand of Facility Unlimited Corp.</p>
      </div>
      <img src="/resources/how-it-works.webp" width={934} height={404} loading="lazy" alt="Three illustrations show a shoe before polishing, under the machine’s brushes and polished." />
    </section>
    <FactoryFilm model="Cosmo" />
    <CTA/>
  </main></SiteShell>
}
function OrderPage({interest}:{interest?:string|string[]}) {
  const selection=typeof interest==="string" ? interestOptions.get(interest) : undefined;
  return <SiteShell><main id="main-content" tabIndex={-1}>
    <Breadcrumbs items={[["HOME","/"],["REQUEST PRICING"]]}/>
    <section className={styles.inquiry}>
      <div className={styles.inquiryIntro}>
        <h1>Request pricing</h1>
        <p>Tell us what your facility needs. ShoeShiner will follow up with pricing and options.</p>
      </div>
      <form className={styles.form} action="https://formspree.io/f/myewaykj" method="POST">
        <input type="hidden" name="_subject" value="New ShoeShiner.ca commercial inquiry"/>
        <div className={`${styles.fields} ${styles.productField}`}>
          <label className={styles.wide}>Product or model<select name="interest" defaultValue={selection ?? "Automatic shoe shine machine"}><option>Automatic shoe shine machine</option><optgroup label="Machines">{machines.map(m=><option key={m.slug}>{m.name}</option>)}</optgroup><optgroup label="Supplies and support">{Object.values(supplyInterests).map(name=><option key={name}>{name}</option>)}</optgroup></select></label>
        </div>
        <p className={styles.requiredNote}>Fields marked * are required.</p>
        <fieldset><legend>Contact details</legend><div className={styles.fields}>
          <label>Name *<input name="name" required autoComplete="name"/></label>
          <label>Work email *<input type="email" name="email" required autoComplete="email"/></label>
          <label>Organization<input name="organization" autoComplete="organization"/></label>
          <label>Phone<input type="tel" name="phone" autoComplete="tel"/></label>
        </div></fieldset>
        <fieldset><legend>Facility and request</legend><div className={styles.fields}>
          <label>Facility city *<input name="city" required autoComplete="address-level2"/></label>
          <label>Facility type<select name="facility_type" defaultValue=""><option value="">Select a facility type</option>{facilities.map(f=><option key={f.slug}>{f.name}</option>)}<option>Other commercial facility</option></select></label>
          <label>Quantity<input name="quantity" type="number" min={1} step={1} inputMode="numeric"/></label>
          <label>Needed by<input type="date" name="required_date"/></label>
          <label className={styles.wide}>How can we help? *<textarea name="message" rows={4} required aria-describedby="message-tip"/></label>
          <p id="message-tip" className={styles.fieldHint}>Share the planned location, finish preference or details about the part you need.</p>
        </div></fieldset>
        <p className={styles.consent}>ShoeShiner may contact you about this inquiry. <a href="/legal">Privacy &amp; terms</a></p>
        <button className="button gold" type="submit">Send pricing request</button>
      </form>
      <aside className={styles.contactInfo} aria-labelledby="quote-contact-heading">
        <h2 id="quote-contact-heading">Prefer to call or email?</h2>
        <a href={phoneHref}>{phoneDisplay}</a><a href={"mailto:"+email}>{email}</a>
      </aside>
    </section>
  </main></SiteShell>
}
function LegalPage(){return <SiteShell><main id="main-content" tabIndex={-1}><Breadcrumbs items={[["HOME","/"],["PRIVACY & TERMS"]]}/><InnerHero eyebrow="WEBSITE INFORMATION" title="Privacy & terms." intro="How information submitted through this website is handled and the general conditions for using ShoeShiner.ca." image="/legacy-assets/shoeshiner-warrant-aa0b128f40.jpg"/><section className="section legal-copy"><h2>Information submitted through forms</h2><p>Information you provide may be used by ShoeShiner and Facility Unlimited Corp. to respond to your inquiry, prepare product or service information and maintain business records. Do not submit confidential information that is not required for the inquiry.</p><h2>Website information</h2><p>Product descriptions, availability, finish options, specifications, delivery timing and support details may change. Confirm the current product and commercial terms in your written quote or order documentation.</p><h2>Warranty information</h2><p>Warranty coverage is subject to the applicable manufacturer terms, proper installation, correct use and maintenance. Contact ShoeShiner for the terms relevant to a particular machine.</p><h2>Contact</h2><p>Questions about this website or submitted information can be directed to <a href={"mailto:"+email}>{email}</a>.</p></section></main></SiteShell>}

const legacyCities:Record<string,string>={
  "buy-automatic-shoe-shine-machines-in-toronto-canada":"toronto","buy-automatic-shoe-shine-machines-in-vancouver-canada":"vancouver","buy-automatic-shoe-shine-machines-in-montreal-canada":"montreal","buy-automatic-shoe-shine-machines-in-calgary-canada":"calgary","buy-automatic-shoe-shine-machines-in-edmonton-canada":"edmonton","electric-shoe-shine-machines-in-ottawa-ontario":"ottawa"
};
export default async function CatchAll({params,searchParams}:Props){const {slug}=await params;const path=slug.join("/");
  if(slug.length > 2) notFound();
  if(path==="other-products-for-commercial-facilities")permanentRedirect("/supplies");
  if(path==="machines")permanentRedirect("/automatic-shoe-polishing-machines");
  if(path==="about")permanentRedirect("/about-electric-shoe-shine-machines");
  if(path==="order")permanentRedirect("/order-electric-shoe-shine-machines");
  if(path==="blog")permanentRedirect("/guides");
  if(Object.hasOwn(legacyCities, path))permanentRedirect("/locations/"+legacyCities[path]);
  if(path==="automatic-shoe-polishing-machines")return <MachinesPage family={(await searchParams)?.family}/>;
  if(path==="downloads") {
    const query = await searchParams;
    return <SiteShell><main id="main-content" tabIndex={-1}>
      <Breadcrumbs items={[["Home","/"],["Downloads"]]}/>
      <DownloadLibrary model={query?.model} type={query?.type} />
    </main></SiteShell>;
  }
  if(slug[0]==="machines"&&slug[1]&&machineBySlug.has(slug[1]))return <MachinePage slug={slug[1]}/>;
  if(path==="supplies")return <SuppliesPage/>;
  if(path==="shoe-polish-and-shine-cream-refill")return <SupplyPage type="polish"/>;
  if(path==="shoe-polishing-signs")return <SupplyPage type="signs"/>;
  if(path==="replacement-parts-for-shoe-shine-machines")return <SupplyPage type="parts"/>;
  if(path==="shoe-shine-machines-warranty")return <SupplyPage type="warranty"/>;
  if(path==="installations") {
    const query = await searchParams;
    const first = (value: string | string[] | undefined) => Array.isArray(value) ? value[0] ?? "" : value ?? "";
    return <SiteShell><main id="main-content" tabIndex={-1}>
      <Breadcrumbs items={[["Home","/"],["Installations"]]}/>
      <InstallationBrowser items={installationItems} machines={installationMachines}
        initial={{machine:first(query?.machine),facility:first(query?.facility)}}/>
    </main></SiteShell>;
  }
  if(path==="facilities")return <FacilitiesPage/>;
  if(slug[0]==="facilities"&&slug[1]&&facilityBySlug.has(slug[1]))return <FacilityPage slug={slug[1]}/>;
  if(path==="locations")return <LocationsPage/>;
  if(slug[0]==="locations"&&slug[1]&&cityBySlug.has(slug[1]))return <CityPage slug={slug[1]}/>;
  if(path==="guides")return <GuidesPage/>;
  if(slug[0]==="guides"&&slug[1]&&guideBySlug.has(slug[1]))return <GuidePage slug={slug[1]}/>;
  if(path==="clients" || path==="facilities-that-use-shoe-polishing-machines")return <ClientsPage/>;
  if(path==="about-electric-shoe-shine-machines")return <AboutPage/>;
  if(path==="order-electric-shoe-shine-machines")return <OrderPage interest={(await searchParams)?.interest}/>;
  if(path==="legal")return <LegalPage/>;
  notFound();
}
