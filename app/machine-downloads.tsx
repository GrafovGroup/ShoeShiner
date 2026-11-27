import type { Machine } from "./content";
import { operatingManual } from "./content";
import documentIndex from "./machine-document-index.json";
import { currentManualFile, earlierManualFile } from "./manual-downloads";
import styles from "./machine-downloads.module.css";

const documents: Record<string, { pages: number; kilobytes: number; servicePage: number }> = documentIndex;
const familyNotes: Record<string, string> = {
  "ellipse": "Use the instructions for the three-brush Ellipse without a polish dispenser.",
  "ellipse-plus": "Use the instructions for the Ellipse with a polish dispenser.",
  "quadro-plus": "Use the instructions for the Quadro with a polish dispenser.",
  "polifix-4": "Page 23 covers Polifix 4 brush service. The manual’s dimensions table describes the earlier Polifix 4 Super cabinet.",
};

export function MachineDownloads({ machine }: { machine: Machine }) {
  const { slug, name } = machine;
  const { pages, kilobytes, servicePage } = documents[slug];
  const sheet = slug + "-spec-sheet.pdf";
  return (
    <section className={styles.section} id="downloads" tabIndex={-1} aria-labelledby="downloads-title">
      <h2 id="downloads-title">Spec sheet &amp; manuals</h2>
      <div className={styles.cards}>
        <article>
          <h3>{name} specification sheet</h3>
          <p>Dimensions, electrical requirements and brush configuration for the {name}.</p>
          <p className={styles.meta}>PDF · English · {pages} {pages === 1 ? "page" : "pages"} · {kilobytes} KB</p>
          <a className={styles.download} href={"/downloads/spec-sheets/" + sheet} download={sheet}
            aria-label={"Download " + name + " specification sheet (PDF)"}>Download spec sheet</a>
        </article>
        <article>
          <h3>HEUTE operating manual</h3>
          <p>{familyNotes[slug] ?? "Setup, operation, cleaning and brush replacement for your machine."}{" "}
            <a className={styles.pageLink} href={operatingManual + "#page=" + servicePage}>Brush service, p. {servicePage}</a>
          </p>
          <p className={styles.meta}>May 2026 · PDF · 3.2 MB<br />English pp. 16–27 · Français pp. 28–39</p>
          <a className={styles.download} href={"/downloads/manuals/" + currentManualFile} download={currentManualFile}
            aria-label={"Download HEUTE operating manual for " + name + " (PDF)"}>Download operating manual</a>
          {slug !== "polifix-4" && (
            <details className={styles.archive}>
              <summary>Earlier English edition</summary>
              <p>For machines supplied with version 4.0. Check the edition delivered with your machine.</p>
              <a className={styles.pageLink} href={"/downloads/manuals/" + earlierManualFile} download={earlierManualFile}>
                Download April 2016 manual (PDF · 1.3 MB)
              </a>
            </details>
          )}
        </article>
      </div>
    </section>
  );
}
