import { installationItems } from "./installation-collection";
import styles from "./client-showcase.module.css";

type ClientGroup = { id: string; title: string; logos: [string, string][] };

const groups: ClientGroup[] = [
  {
    id: "hotels-aviation", title: "Hotels & aviation", logos: [
      ["Four Seasons Hotels and Resorts", "/clients/four-seasons.webp"],
      ["JW Marriott", "/legacy-assets/jw-marriott-6d98b00433.png"],
      ["Novotel", "/clients/novotel.webp"],
      ["Ocean Aviation", "/clients/ocean-aviation.webp"],
      ["Sunwest Aviation", "/legacy-assets/sunwest-2b307cb05d.png"],
    ],
  },
  {
    id: "property-retail", title: "Property, retail & dining", logos: [
      ["Bayview Village", "/legacy-assets/bayview-village-7fbf622121.png"],
      ["Brookfield", "/legacy-assets/brookfield-4289eff41b.png"],
      ["CentreCorp", "/legacy-assets/centrecorp-7f70147bf6.png"],
      ["Chick-fil-A", "/legacy-assets/chick-fil-a-952074c328.png"],
      ["Colliers", "/legacy-assets/73-f5f0a9a540.png"],
      ["Oxford Properties", "/legacy-assets/69-677c4d989e.png"],
      ["QuadReal", "/legacy-assets/72-c2421190cd.png"],
      ["RioCan", "/legacy-assets/riocan-3980d6609f.png"],
      ["Royal Bank Plaza", "/legacy-assets/rbp-0841a29de1.png"],
      ["The Well", "/legacy-assets/thewell-096481fb43.png"],
      ["Yorkdale", "/legacy-assets/yorkdale-3b7c0bef36.png"],
    ],
  },
  {
    id: "sports-events", title: "Sports, clubs & events", logos: [
      ["Calgary Stampede", "/legacy-assets/70-9240a9a0f7.png"],
      ["Edmonton Oilers", "/legacy-assets/77-3eb84e4bfe.png"],
      ["Granite Club", "/legacy-assets/granite-club-0104a419bf.png"],
      ["Hockey Canada", "/legacy-assets/71-58841cf25a.png"],
      ["Red Deer Rebels", "/legacy-assets/76-4713987904.png"],
    ],
  },
];

const locations = [
  { venue: "Ocean Aviation", src: "/gallery/locations/ellipse-plus-ocean-aviation.webp", width: 900, thumbWidth: 360 },
  { venue: "Yorkdale", src: "/gallery/locations/ellipse-plus-yorkdale.webp", width: 1200, thumbWidth: 480 },
  { venue: "Four Seasons", src: "/gallery/locations/elegance-couleur-plus-four-seasons.webp", width: 1200, thumbWidth: 480 },
];

export function ClientShowcase() {
  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <h1>Our clients</h1>
        <div>
          <p>From airport lounges to hotel corridors, these are some of the organizations and venues that use ShoeShiner machines.</p>
          <a href="#client-installations">See client installations</a>
        </div>
      </header>

      <div className={styles.directory}>
        <nav className={styles.jump} aria-label="Browse clients by sector">
          {groups.map(group => <a key={group.id} href={"#" + group.id}>{group.title}</a>)}
        </nav>
        {groups.map(group => (
          <section className={styles.group} key={group.id} aria-labelledby={group.id}>
            <h2 tabIndex={-1} id={group.id}>{group.title}</h2>
            <ul className={styles.logos}>
              {group.logos.map(([name, src]) => (
                <li key={name}>
                  <img src={src} alt="" width={600} height={300} loading="lazy" decoding="async" />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className={styles.locations} aria-labelledby="client-installations">
        <header>
          <h2 id="client-installations" tabIndex={-1}>At client locations</h2>
          <a href="/installations">View all installations</a>
        </header>
        <ul>
          {locations.map(({ venue, src, width, thumbWidth }) => {
            const photo = installationItems.find(item => item.src === src)!;
            return (
              <li key={src}>
                <a href={photo.galleryHref}>
                  <img src={src} srcSet={photo.thumb ? `${photo.thumb} ${thumbWidth}w, ${src} ${width}w` : undefined}
                    sizes="(max-width: 44rem) 92vw, 30vw" alt={photo.alt} loading="lazy" />
                  <h3>{venue}</h3><span>{photo.name} gallery</span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
