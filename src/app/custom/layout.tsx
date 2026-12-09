import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Custom Cakes and Event Orders",
  "Plan custom cakes, pies, pastry platters and event treats with SUPER Chris Pies and Pastries in Nairobi.",
  "/custom",
);

export default function CustomLayout({ children }: { children: React.ReactNode }) {
  return children;
}
