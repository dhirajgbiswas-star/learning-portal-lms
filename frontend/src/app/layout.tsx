import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Learning Portal — LMS",
  description:
    "A modern learning management system for students, parents, and admins.",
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
