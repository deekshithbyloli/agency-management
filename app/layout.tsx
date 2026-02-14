import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agency Management",
  description: "Manage agencies and their points of contact",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
