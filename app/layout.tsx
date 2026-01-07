import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Factură Neumorphism",
  description: "Generator de facturi cu export PDF și dark mode",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  );
}
