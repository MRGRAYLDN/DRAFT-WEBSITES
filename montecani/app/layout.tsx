import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Montecani Italian Spinone | Radstock, Somerset",
  description:
    "A family-run Italian Spinone kennel based in Radstock, Somerset. Breeding, showing and celebrating this wonderful breed since 1990.",
  keywords: ["Italian Spinone", "Montecani", "dog breeder", "Somerset", "Radstock", "puppies"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
