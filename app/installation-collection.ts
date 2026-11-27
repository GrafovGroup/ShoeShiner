import { machines } from "./content";
import galleryData from "./machine-galleries.json";
import { galleryAnchor } from "./gallery-anchor";
import type { GalleryPhoto, GalleryVideo } from "./machine-gallery";

export type InstallationItem = GalleryPhoto & {
  machine: string;
  name: string;
  facility: string;
  galleryHref: string;
  poster?: string;
};
type PlacedPhoto = GalleryPhoto & {facility: string};
type PlacedVideo = GalleryVideo & {facility: string};
const galleries: Record<string, {installations: PlacedPhoto[]; videos: PlacedVideo[]}> = galleryData;

export const featuredInstallations = [
  { slug: "polifix-2", id: "photo-eaton-centre", group: "installations", width: 1200 },
  { slug: "elegance-couleur-plus", id: "video-four-seasons", group: "videos", venue: "Four Seasons" },
  { slug: "ellipse-plus", id: "photo-bayview-village", group: "installations", width: 1440 },
  { slug: "cosmo-plus", id: "video-novotel", group: "videos", venue: "Novotel" },
] as const;

const featuredOrder = new Map<string, number>(featuredInstallations.map((item, index) => [item.id, index]));

export const installationItems: InstallationItem[] = machines.flatMap(({slug, name}) => {
  const gallery = galleries[slug];
  return (["installations", "videos"] as const).flatMap(group => gallery[group].map(item => ({
    ...item, machine: slug, name,
    galleryHref: `/machines/${slug}#${galleryAnchor(item, group)}`,
  })));
}).sort((a, b) => {
  const rank = (id?: string) => featuredOrder.get(id || "") ?? featuredOrder.size;
  return rank(a.id) - rank(b.id) || a.caption.localeCompare(b.caption, "en-CA");
});

export const installationMachines = machines.filter(machine =>
  installationItems.some(item => item.machine === machine.slug)
).map(({slug, name}) => ({slug, name})).sort((a,b) => a.name.localeCompare(b.name, "en-CA"));
