import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Baking Classes in Nairobi",
  "Book hands-on baking classes in Nairobi and learn to make pies, pastries and beautiful cake finishes with SUPER Chris Pies and Pastries.",
  "/classes",
);

export default function ClassesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
