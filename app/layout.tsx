import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "Aekarach Jomkhamsing | Full-stack Developer",
  description:
    "Portfolio of Aekarach Jomkhamsing, a Full-stack Developer specializing in React, Next.js, Node.js, and large-scale business systems.",
  openGraph: {
    title: "Aekarach Jomkhamsing | Full-stack Developer",
    description:
      "React and Next.js developer with experience in logistics, marketplace, hospital, manufacturing, and enterprise systems.",
    images: ["/hero-engineering.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
