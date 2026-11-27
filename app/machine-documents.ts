import documentIndex from "./machine-document-index.json";
import { currentManualFile, earlierManualFile } from "./manual-downloads";

const documents: Record<string, { pages: number; kilobytes: number; servicePage: number }> = documentIndex;
const familyNotes: Record<string, string> = {
  "ellipse": "Use the instructions for the three-brush Ellipse without a polish dispenser.",
  "ellipse-plus": "Use the instructions for the Ellipse with a polish dispenser.",
  "quadro-plus": "Use the instructions for the Quadro with a polish dispenser.",
  "polifix-4": "Page 23 covers Polifix 4 brush service. The manual’s dimensions table describes the earlier Polifix 4 Super cabinet.",
};

export const currentManual = {
  file: currentManualFile,
  href: "/downloads/manuals/" + currentManualFile,
  edition: "May 2026",
  size: "3.2 MB",
  languages: "English pp. 16–27 · Français pp. 28–39",
};
export const earlierManual = {
  file: earlierManualFile,
  href: "/downloads/manuals/" + earlierManualFile,
  edition: "April 2016",
  size: "1.3 MB",
};

export function machineDocuments(slug: string) {
  const file = slug + "-spec-sheet.pdf";
  return {
    ...documents[slug],
    file,
    href: "/downloads/spec-sheets/" + file,
    familyNote: familyNotes[slug],
    hasEarlierManual: slug !== "polifix-4",
  };
}
