import { renderShareCard, shareCardSize } from "@/lib/share-card";

export const alt = "Clevers Work — Building Ideas. Creating Impact.";
export const size = shareCardSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderShareCard();
}
