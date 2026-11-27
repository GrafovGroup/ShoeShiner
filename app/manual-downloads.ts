import { operatingManual } from "./content";

export const currentManualFile = "heute-operating-manual-2026.pdf";
export const earlierManualFile = "heute-operating-manual-2016.pdf";

export const manualSources = new Map([
  [currentManualFile, operatingManual],
  [earlierManualFile, "https://www.heute-shoeshine.de/fileadmin/Redaktion/Downloads/BA_SPM_EN_screen.pdf"],
]);
