import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Bakery Menu",
  "Browse pies, pastries, cinnamon rolls, pizzas and treats from SUPER Chris Pies and Pastries in Nairobi. Ask us about prices and availability.",
  "/menu",
);

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return children;
}
