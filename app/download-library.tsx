import { machines, machineBySlug, operatingManual, type Machine } from "./content";
import { currentManual, earlierManual, machineDocuments } from "./machine-documents";
import { pricingHref } from "./site-data";
import galleryData from "./machine-galleries.json";
import styles from "./download-library.module.css";

type QueryValue = string | string[] | undefined;
type Props = { model?: QueryValue; type?: QueryValue };

const sortedModels = [...machines].sort((a, b) => a.name.localeCompare(b.name, "en-CA"));
const galleries: Record<string, { finishes: { src: string; thumb?: string }[] }> = galleryData;

function MachineLinks({ machine }: { machine: Machine }) {
  return (
    <span className={styles.machineLinks}>
      <a href={`/machines/${machine.slug}`} aria-label={`View machine details for ${machine.name}`}>View machine details</a>
      <a href={pricingHref(machine.slug)} aria-label={`Request pricing for ${machine.name}`}>Request pricing</a>
    </span>
  );
}

export function DownloadLibrary({ model, type }: Props) {
  const slug = Array.isArray(model) ? model[0] : model;
  const selected = machineBySlug.get(slug ?? "");
  const queryType = Array.isArray(type) ? type[0] : type;
  const category = queryType === "manual" || queryType === "spec-sheet" ? queryType : "";
  const sheets = category === "manual" ? [] : selected ? [selected] : sortedModels;
  const selectedDocs = selected && machineDocuments(selected.slug);
  const showManuals = category !== "spec-sheet";
  const showArchive = showManuals && (selectedDocs?.hasEarlierManual ?? true);
  const count = sheets.length + Number(showManuals) + Number(showArchive);

  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <div>
          <h1>Machine downloads</h1>
          <p>Specification sheets and HEUTE operating manuals for all {machines.length} ShoeShiner machines.</p>
        </div>
        <a className={styles.compare} href="/automatic-shoe-polishing-machines#compare-models">Compare machines</a>
      </header>

      <div className={styles.collection}>
        <form className={styles.filters} action="/downloads" method="get" aria-label="Filter downloads">
          <label>Model
            <select name="model" defaultValue={selected?.slug ?? ""}>
              <option value="">All models</option>
              {sortedModels.map(machine => <option key={machine.slug} value={machine.slug}>{machine.name}</option>)}
            </select>
          </label>
          <label>Document type
            <select name="type" defaultValue={category}>
              <option value="">All document types</option>
              <option value="spec-sheet">Specification sheets</option>
              <option value="manual">Operating manuals</option>
            </select>
          </label>
          <button type="submit">Apply filters</button>
          {(selected || category) && <a className={styles.clear} href="/downloads">Clear filters</a>}
        </form>

        <div className={styles.summary}>
          <p className={styles.count} role="status">{count} {count === 1 ? "document" : "documents"}{selected ? " for " + selected.name : ""}</p>
          {selected && category === "manual" && <MachineLinks machine={selected} />}
        </div>
        <div className={sheets.length && showManuals ? styles.split : styles.results}>
          {sheets.length > 0 && (
            <section className={styles.sheets} aria-labelledby="specification-sheets">
              <h2 id="specification-sheets">Specification sheets</h2>
              <ul className={styles.sheetList}>
                {sheets.map(machine => {
                  const doc = machineDocuments(machine.slug);
                  const finish = galleries[machine.slug]?.finishes[0];
                  return (
                    <li key={machine.slug}>
                      <img src={finish?.thumb ?? finish?.src ?? machine.image} width={64} height={64} loading="lazy" alt="" />
                      <div>
                        <h3>{machine.name}</h3>
                        <p className={styles.meta}>PDF · {doc.pages} {doc.pages === 1 ? "page" : "pages"} · {doc.kilobytes} KB</p>
                      </div>
                      <MachineLinks machine={machine} />
                      <a href={doc.href} download={doc.file} className={styles.file}
                        aria-label={"Download " + machine.name + " specification sheet (PDF)"}>Download PDF</a>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
          {showManuals && (
            <section className={styles.manuals} aria-labelledby="operating-manuals">
              <h2 id="operating-manuals">Operating manuals</h2>
              <div className={styles.editions}>
                <article>
                  <h3>HEUTE operating manual</h3>
                  <p className={styles.meta}>{currentManual.edition} · PDF · {currentManual.size}</p>
                  <p>{selectedDocs?.familyNote ?? "Setup, everyday use and maintenance."}</p>
                  <p>{currentManual.languages}</p>
                  {selectedDocs && <a className={styles.service} href={operatingManual + "#page=" + selectedDocs.servicePage}>Brush service, p. {selectedDocs.servicePage}</a>}
                  <a href={currentManual.href} download={currentManual.file} className={styles.file}
                    aria-label={`Download ${currentManual.edition} HEUTE operating manual (PDF)`}>Download PDF</a>
                </article>
                {showArchive && (
                  <article>
                    <h3>Earlier English edition</h3>
                    <p className={styles.meta}>{earlierManual.edition} · PDF · {earlierManual.size}</p>
                    <p>For machines supplied with version 4.0.{!selected && " The current Polifix 4 uses the May 2026 service instructions."}</p>
                    <a href={earlierManual.href} download={earlierManual.file} className={styles.file}
                      aria-label={`Download ${earlierManual.edition} HEUTE operating manual (PDF)`}>Download PDF</a>
                  </article>
                )}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
