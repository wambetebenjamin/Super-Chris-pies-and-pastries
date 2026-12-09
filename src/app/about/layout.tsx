import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "About Our Nairobi Bakery",
  "Meet SUPER Chris Pies and Pastries, a Nairobi bakery making fresh pies, pastries, custom cakes and practical baking classes.",
  "/about",
);

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
