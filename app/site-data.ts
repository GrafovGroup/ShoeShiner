export const phoneDisplay="(888) 663-2244";
export const phoneHref="tel:+18886632244";
export const email="info@shoeshiner.ca";
export const address="18 King Street East, Suite 1400, Toronto, Ontario, Canada M5C 1C4";

export function pricingHref(interest?: string) {
  const path = "/order-electric-shoe-shine-machines";
  return interest ? path + "?interest=" + encodeURIComponent(interest) : path;
}

export const nav: [string, string][] = [
  ["Installations", "/installations"],
  ["Machines", "/automatic-shoe-polishing-machines"],
  ["Facilities", "/facilities"],
  ["Clients", "/clients"],
  ["Supplies & parts", "/supplies"],
  ["Downloads", "/downloads"],
];
