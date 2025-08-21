import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rhodes&Rhodes Productions",
  description: "Story. Community. Excellence.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
