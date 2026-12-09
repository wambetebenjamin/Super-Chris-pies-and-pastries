import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Bakery Photo Gallery",
  "See pies, pastries and treats from SUPER Chris Pies and Pastries, a bakery serving Nairobi, Kenya.",
  "/gallery",
);

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
