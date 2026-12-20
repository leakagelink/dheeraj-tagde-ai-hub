import raw from "./content.gen.json";

export const content = raw;
export type Project = (typeof raw.projects)[number];
export type Service = (typeof raw.services)[number];
export const brand = raw.brand;

export function whatsappUrl(message: string) {
  return `${brand.contact.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
