import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Order Pies and Pastries",
  "Request a bakery order from SUPER Chris Pies and Pastries in Nairobi. Send your items, date and notes, then confirm pricing and availability with us.",
  "/order",
);

export default function OrderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
