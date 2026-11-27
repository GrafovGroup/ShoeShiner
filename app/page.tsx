import { machineBySlug, machines } from "./content";
import { SiteShell } from "./site-shell";
import { HomeInstallations } from "./home-installations";
import styles from "./home.module.css";

export { homeMetadata as metadata } from "./seo";

const catalogue = "/automatic-shoe-polishing-machines";
const pricing = "/order-electric-shoe-shine-machines";

const featuredModels = [
  { slug: "polifix-2", fit: "Compact upright", detail: "A slim base and tall handle for smaller lobbies and concierge desks." },
  { slug: "ellipse-plus", fit: "Architectural upright", detail: "A curved metal enclosure for an open lobby or reception area." },
  { slug: "elegance-nature-plus", fit: "Enclosed wood finish", detail: "A warm finish that suits clubhouses, lounges and hotel interiors." },
];

const clients = [
  ["oxford-45ff744338.png", "Oxford Properties"],
  ["brookfield-4289eff41b.png", "Brookfield"],
  ["jw-marriott-6d98b00433.png", "JW Marriott"],
  ["colliers-02a0547f9f.png", "Colliers"],
];

const questions = [
  {
    question: "How do I choose a machine for my building?",
    answer: "Measure the available floor space and consider daily foot traffic. Compare the machine’s shape and finish with your reception area, then confirm dimensions and power requirements before ordering.",
    href: "/guides/how-to-choose-a-shoe-shine-machine", link: "Read the buying guide",
  },
  {
    question: "Where should a shoe shine machine go?",
    answer: "Choose a level spot near power where visitors can pause without blocking foot traffic. Reception desks, elevator lobbies and coat-check areas are practical starting points.",
    href: "/facilities", link: "See placement ideas by facility",
  },
  {
    question: "What supplies and support are available?",
    answer: "ShoeShiner supplies polish, signage and replacement parts. Machines have a three-year warranty, and spare parts are available for 20 years. Check the warranty terms for your model.",
    href: "/shoe-shine-machines-warranty", link: "Review warranty and parts support",
  },
];

export default function Home() {
  return (
    <SiteShell>
      <main id="main-content" tabIndex={-1} className={styles.home}>
        <section className={styles.hero} aria-labelledby="home-title">
          <figure className={styles.heroInstallation}>
            <img
              src="/gallery/locations/elegance-couleur-plus-four-seasons.webp"
              srcSet="/gallery/thumbs/locations/elegance-couleur-plus-four-seasons.webp 480w, /gallery/locations/elegance-couleur-plus-four-seasons.webp 1200w"
              sizes="(max-width: 735px) 100vw, 68vw"
              alt="Graphite Elégance Couleur Plus installed in a Four Seasons hotel corridor."
              width={1200} height={900} fetchPriority="high"
            />
            <figcaption>
              <a href="/machines/elegance-couleur-plus#photo-elegance-couleur-plus-four-seasons">
                Four Seasons · Elégance Couleur Plus
              </a>
            </figcaption>
          </figure>
          <div className={styles.heroCopy}>
            <h1 id="home-title">Shoe care for <em>shared spaces.</em></h1>
            <p className={styles.intro}>See automatic shoe shine machines in hotels, offices and shopping centres.</p>
            <a className={styles.primaryButton} href="/installations">Explore installations</a>
          </div>
        </section>

        <HomeInstallations />

        <section className={styles.clientBand} aria-label="Featured clients">
          <span className={styles.clientLabel}>Featured clients</span>
          <ul className={styles.clients}>
            {clients.map(([image, name]) => (
              <li key={name}><img src={`/legacy-assets/${image}`} alt={name} width={600} height={300} loading="lazy" /></li>
            ))}
          </ul>
          <a className={styles.textLink} href="/clients">View all clients</a>
        </section>

        <section className={styles.range} aria-labelledby="range-title">
          <div className={styles.sectionHead}>
            <h2 id="range-title">Compare machine styles</h2>
            <div className={styles.rangeLinks}>
              <a className={styles.textLink} href={catalogue + "#compare-models"}>Compare all {machines.length} models</a>
              <a className={styles.textLink} href="/downloads">Spec sheets &amp; manuals</a>
            </div>
          </div>
          <div className={styles.models}>
            {featuredModels.map(({ slug, fit, detail }) => {
              const model = machineBySlug.get(slug)!;
              return (
                <article className={styles.model} key={slug}>
                  <a className={styles.modelLink} href={`/machines/${slug}`} aria-labelledby={`featured-${slug}`}>
                    <div className={styles.modelPhoto}><img src={model.image} alt="" width={600} height={600} loading="lazy" /></div>
                    <h3 id={`featured-${slug}`}>{model.name}</h3>
                    <p className={styles.modelType}>{fit}</p>
                    <p className={styles.modelDescription}>{detail}</p>
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        <section className={styles.buyers} aria-labelledby="buyer-title">
          <div className={styles.buyersInner}>
            <div><h2 id="buyer-title">Before you order</h2><p>Answers for facility managers choosing a shoe shine machine.</p></div>
            <div className={styles.questions}>
              {questions.map(({ question, answer, href, link }) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <div><p>{answer}</p><a className={styles.textLink} href={href}>{link}</a></div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.contact} aria-labelledby="contact-title">
          <div><h2 id="contact-title">Get pricing for your facility</h2>
            <p>Share your location, preferred model and quantity for a commercial quote.</p></div>
          <a className={styles.primaryButton} href={pricing}>Request pricing</a>
        </section>
      </main>
    </SiteShell>
  );
}
