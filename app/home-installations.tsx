import { machineBySlug } from "./content";
import { featuredInstallations } from "./installation-collection";
import { pricingHref } from "./site-data";
import galleryData from "./machine-galleries.json";
import type { GalleryPhoto, GalleryVideo, MachineMedia } from "./machine-gallery";
import styles from "./home.module.css";

const galleries: Record<string, MachineMedia> = galleryData;

function InstallationCard({selection}: {selection: (typeof featuredInstallations)[number]}) {
  const { slug, id, group } = selection;
  const name = machineBySlug.get(slug)!.name;
  const item: GalleryPhoto | GalleryVideo | undefined = galleries[slug][group].find(entry => entry.id === id);
  if (!item) throw new Error(`Missing featured gallery item: ${slug}/${id}`);

  return (
    <figure className={styles.installation}>
      {"poster" in item && typeof item.poster === "string" ? (
        <video className={styles.installationMedia} controls playsInline muted preload="none"
          poster={item.poster} src={item.src} aria-label={item.caption} aria-description={item.alt} />
      ) : (
        <img className={styles.installationMedia} alt={item.alt} src={item.src}
          srcSet={group === "installations" && item.thumb ? `${item.thumb} 480w, ${item.src} ${selection.width}w` : undefined}
          sizes="(max-width: 44rem) 92vw, 52vw"
          width={960} height={540} loading="lazy" decoding="async" />
      )}
      <figcaption>
        <h3>{group === "videos" ? selection.venue : item.caption}</h3>
        <div className={styles.installationLinks}>
          <a className={group === "installations" ? styles.photoGalleryLink : styles.galleryLink}
            href={`/machines/${slug}#${id}`}>{name} gallery</a>
          <a className={styles.pricingLink} href={pricingHref(slug)}
            aria-label={`Request pricing for ${name}`}>Request pricing</a>
        </div>
      </figcaption>
    </figure>
  );
}

export function HomeInstallations() {
  return (
    <section id="real-installations" className={styles.installations} aria-labelledby="installations-title">
      <div className={styles.installationsHeading}>
        <h2 id="installations-title">Real installations</h2>
        <a className={styles.textLink} href="/installations">View all installations</a>
      </div>
      <div className={styles.photoPair}>
        {featuredInstallations.filter(item => item.group === "installations").map(item =>
          <InstallationCard key={item.id} selection={item} />)}
      </div>
      <div className={styles.filmPair}>
        {featuredInstallations.filter(item => item.group === "videos").map(item =>
          <InstallationCard key={item.id} selection={item} />)}
      </div>
    </section>
  );
}
