import type { MetadataRoute } from "next";
import { cities, facilities, guides, machines } from "./content";
import { pageSummaries, siteOrigin } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...Object.keys(pageSummaries).map(slug => "/" + slug),
    ...machines.map(machine => "/machines/" + machine.slug),
    ...facilities.map(facility => "/facilities/" + facility.slug),
    ...cities.map(city => "/locations/" + city.slug),
    ...Object.keys(guides).map(slug => "/guides/" + slug),
  ];
  return paths.map(path => ({ url: new URL(path, siteOrigin).href }));
}
