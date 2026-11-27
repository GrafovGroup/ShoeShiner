import type { Machine } from "./content";
import { operatingManual } from "./content";
import { machineDocuments, currentManual, earlierManual } from "./machine-documents";
import styles from "./machine-downloads.module.css";

export function MachineDownloads({ machine }: { machine: Machine }) {
  const { slug, name } = machine;
  const sheet = machineDocuments(slug);
  const { pages, kilobytes, servicePage } = sheet;
  return (
    <section className={styles.section} id="downloads" tabIndex={-1} aria-labelledby="downloads-title">
      <h2 id="downloads-title">Spec sheet &amp; manuals</h2>
      <a className={styles.libraryLink} href={"/downloads?model=" + encodeURIComponent(slug)}>
        View all downloads for this model
      </a>
      <div className={styles.cards}>
        <article>
          <h3>{name} specification sheet</h3>
          <p>Dimensions, electrical requirements and brush configuration for the {name}.</p>
          <p className={styles.meta}>PDF · English · {pages} {pages === 1 ? "page" : "pages"} · {kilobytes} KB</p>
          <a className={styles.download} href={sheet.href} download={sheet.file}
            aria-label={"Download " + name + " specification sheet (PDF)"}>Download spec sheet</a>
        </article>
        <article>
          <h3>HEUTE operating manual</h3>
          <p>{sheet.familyNote ?? "Setup, operation, cleaning and brush replacement for your machine."}{" "}
            <a className={styles.pageLink} href={operatingManual + "#page=" + servicePage}>Brush service, p. {servicePage}</a>
          </p>
          <p className={styles.meta}>{currentManual.edition} · PDF · {currentManual.size}<br />{currentManual.languages}</p>
          <a className={styles.download} href={currentManual.href} download={currentManual.file}
            aria-label={"Download HEUTE operating manual for " + name + " (PDF)"}>Download operating manual</a>
          {sheet.hasEarlierManual && (
            <details className={styles.archive}>
              <summary>Earlier English edition</summary>
              <p>For machines supplied with version 4.0. Check the edition delivered with your machine.</p>
              <a className={styles.pageLink} href={earlierManual.href} download={earlierManual.file}>
                Download {earlierManual.edition} manual (PDF · {earlierManual.size})
              </a>
            </details>
          )}
        </article>
      </div>
    </section>
  );
}
