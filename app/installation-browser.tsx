"use client";

import { useEffect, useState } from "react";
import type { InstallationItem } from "./installation-collection";
import { pricingHref } from "./site-data";
import styles from "./installation-browser.module.css";

const facilities: Record<string, string> = {
  aviation: "Aviation",
  clubs: "Clubs",
  hotels: "Hotels",
  offices: "Offices",
  residential: "Residential buildings",
  "shopping-centres": "Shopping centres",
  showrooms: "Showrooms",
  other: "Other facilities",
};

type Filters = {machine: string; facility: string};
type Option = {slug: string; name: string};
type Props = {items: InstallationItem[]; machines: Option[]; initial: Filters};

function validFilters(filters: Filters, machines: Option[]): Filters {
  return {
    machine: machines.some(({slug}) => slug === filters.machine) ? filters.machine : "",
    facility: Object.hasOwn(facilities, filters.facility) ? filters.facility : "",
  };
}

export function InstallationBrowser({items, machines, initial}: Props) {
  const [filters, setFilters] = useState(() => validFilters(initial, machines));
  useEffect(() => {
    function restore() {
      const params = new URLSearchParams(window.location.search);
      setFilters(validFilters({machine: params.get("machine") || "", facility: params.get("facility") || ""}, machines));
    }
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [machines]);

  function change(next: Filters) {
    const url = new URL(window.location.href);
    for (const key of ["machine", "facility"] as const) {
      if (next[key]) url.searchParams.set(key, next[key]);
      else url.searchParams.delete(key);
    }
    if (url.href !== window.location.href) window.history.pushState(null, "", url.href);
    setFilters(next);
  }

  const results = items.filter(item => (!filters.machine || item.machine === filters.machine)
    && (!filters.facility || item.facility === filters.facility));
  const clips = results.filter(item => item.poster).length;
  const photos = results.length - clips;
  const hasFilters = Boolean(filters.machine || filters.facility);

  return <div className={styles.page}>
    <header className={styles.intro}>
      <h1>Shoe shine machine installations</h1>
      <p>See where each machine fits and how people use it in shopping centres, hotels, clubs and offices.</p>
    </header>
    <section className={styles.collection} aria-label="Installation photos and videos">
      <form className={styles.filters} method="get" action="/installations" aria-label="Filter installations"
        onSubmit={event => { event.preventDefault(); change(filters); }}>
        <label>Machine
          <select name="machine" value={filters.machine} onChange={event => change({...filters, machine: event.target.value})}>
            <option value="">All machines</option>
            {machines.map(model => <option key={model.slug} value={model.slug}>{model.name}</option>)}
          </select>
        </label>
        <label>Facility type
          <select name="facility" value={filters.facility} onChange={event => change({...filters, facility: event.target.value})}>
            <option value="">All facility types</option>
            {Object.entries(facilities).map(([key,label]) => <option key={key} value={key}>{label}</option>)}
          </select>
        </label>
        <noscript><button type="submit">Apply filters</button></noscript>
        {hasFilters && <a className={styles.clear} href="/installations" onClick={event => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault(); change({machine:"",facility:""});
        }}>Clear filters</a>}
      </form>
      <p className={styles.count} role="status" aria-live="polite" aria-atomic="true">
        {results.length ? `${photos} ${photos === 1 ? "photo" : "photos"} · ${clips} ${clips === 1 ? "video" : "videos"}` : "No installations match these filters."}
      </p>
      {results.length === 0 ? <p className={styles.empty}>Try a different machine or facility type, or clear the filters to see the full gallery.</p> :
        <ul className={styles.grid}>{results.map(item => <li key={item.src}>
          <figure>
            {item.poster
              ? <video src={item.src} poster={item.poster} className={styles.video} preload="none"
                  controls muted playsInline aria-label={item.caption} aria-description={item.alt} />
              : <a href={item.src} className={styles.photo} aria-label={`Open full-size photo: ${item.caption}, ${item.name}`}>
                  <img src={item.thumb || item.src} alt={item.alt} loading="lazy" decoding="async" />
                </a>}
            <figcaption>
              <p className={styles.facility}>{facilities[item.facility]}</p>
              <h2>{item.caption}</h2>
              <div className={styles.cardLinks}>
                <a href={item.galleryHref}>{item.name} gallery</a>
                <a href={pricingHref(item.machine)} aria-label={`Request pricing for ${item.name}`}>Request pricing</a>
              </div>
            </figcaption>
          </figure>
        </li>)}</ul>}
    </section>
  </div>;
}
