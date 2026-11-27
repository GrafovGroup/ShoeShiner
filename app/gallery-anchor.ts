/** Existing public links keep their named anchor. Other entries use their unique media filename. */
export function galleryAnchor(item: {id?: string; src: string}, group: string) {
  if (item.id || group === "finishes") return item.id;
  const filename = item.src.slice(item.src.lastIndexOf("/") + 1, item.src.lastIndexOf("."));
  return `${group === "videos" ? "video" : "photo"}-${filename}`;
}
