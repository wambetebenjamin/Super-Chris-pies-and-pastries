import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Contact Our Bakery",
  "Contact SUPER Chris Pies and Pastries in Nairobi for bakery enquiries, custom orders, event treats and baking classes.",
  "/contact",
);

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
