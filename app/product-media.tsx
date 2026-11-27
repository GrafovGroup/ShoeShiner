import styles from "./product-media.module.css";
import { Film } from "./film-player";

export function RefillDemo() {
  return (
    <figure className={styles.refill} id="refill-demo">
      <Film name="polish-refill" title="Changing the HEUTE polish refill" descriptionId="refill-caption" width={478} height={850} />
      <figcaption id="refill-caption">In this 31-second HEUTE refill demonstration, a technician removes the dark holder, changes the polish bottle and returns the holder beneath the machine.</figcaption>
    </figure>
  );
}

const brushes = [
  { part: "001-0060", name: "Light polishing brush", alt: "Pale bristles around a wooden hub with a black centre fitting", height: 481 },
  { part: "001-0070", name: "Dark polishing brush", alt: "Dark bristles around a wooden hub with a black centre fitting", height: 480 },
];

export function BrushPhotos() {
  return (
    <div className={styles.brushPair} id="brush-photos">
      {brushes.map(({ part, name, alt, height }) => (
        <figure key={part}>
          <img src={`/resources/brush-${part}.webp`} width={640} height={height} loading="lazy" alt={alt} />
          <figcaption><strong>{name}</strong><span>Part {part}</span></figcaption>
        </figure>
      ))}
    </div>
  );
}

const factoryFilms = {
  Cosmo: {
    name: "cosmo-factory",
    title: "Casting the Cosmo housing",
    description: "This eight-second factory clip shows molten metal being poured into a mould for the Cosmo housing.",
  },
  Ellipse: {
    name: "ellipse-factory",
    title: "Fitting the Ellipse polishing brush",
    description: "In this eight-second factory clip, a worker fits a polishing brush onto the exposed Ellipse assembly.",
  },
};

export function FactoryFilm({ model }: { model: keyof typeof factoryFilms }) {
  const { name, title, description } = factoryFilms[model];
  return (
    <section className={styles.factory} aria-labelledby={name}>
      <div className={styles.copy}>
        <h2 id={name}>{title}</h2>
        <p id={name + "-description"}>{description}</p>
      </div>
      <Film name={name} title={title} descriptionId={name + "-description"} width={960} height={540} />
    </section>
  );
}
