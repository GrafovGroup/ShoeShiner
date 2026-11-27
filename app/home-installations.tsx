import { machineBySlug } from "./content";
import galleryData from "./machine-galleries.json";
import type { GalleryPhoto, GalleryVideo, MachineMedia } from "./machine-gallery";
import styles from "./home.module.css";

const galleries: Record<string, MachineMedia> = galleryData;
const selections = [
  { slug: "polifix-2", id: "photo-eaton-centre", group: "installations", width: 1200 },
  { slug: "elegance-couleur-plus", id: "video-four-seasons", group: "videos", venue: "Four Seasons" },
  { slug: "ellipse-plus", id: "photo-bayview-village", group: "installations", width: 1440 },
  { slug: "cosmo-plus", id: "video-novotel", group: "videos", venue: "Novotel" },
] as const;

export function HomeInstallations() {
  return (
    <section id="real-installations" className={styles.installations} aria-labelledby="installations-title">
      <h2 id="installations-title">Real installations</h2>
      <div className={styles.installationGrid}>
        {selections.map(selection => {
          const { slug, id, group } = selection;
          const name = machineBySlug.get(slug)!.name;
          const item: GalleryPhoto | GalleryVideo | undefined = galleries[slug][group].find(entry => entry.id === id);
          if (!item) throw new Error(`Missing featured gallery item: ${slug}/${id}`);

          return (
            <figure className={styles.installation} key={id}>
              {"poster" in item && typeof item.poster === "string" ? (
                <video className={styles.installationMedia} controls playsInline muted preload="none"
                  poster={item.poster} src={item.src} aria-label={item.caption} aria-description={item.alt} />
              ) : (
                <img className={styles.installationMedia} alt={item.alt} src={item.src}
                  srcSet={group === "installations" && item.thumb ? `${item.thumb} 480w, ${item.src} ${selection.width}w` : undefined}
                  sizes="(max-width: 40rem) 92vw, (min-width: 100rem) 24vw, 46vw"
                  width={960} height={540} loading="lazy" decoding="async" />
              )}
              <figcaption>
                <h3>{group === "videos" ? selection.venue : item.caption}</h3>
                <a className={group === "installations" ? styles.photoGalleryLink : styles.galleryLink}
                  href={`/machines/${slug}#${id}`}>{name} gallery</a>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
