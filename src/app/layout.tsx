import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Butter & Bloom Bakery",
  description: "A fictional artisan bakery portfolio concept by RS Technology Group.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
