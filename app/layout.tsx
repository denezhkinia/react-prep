import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "React prep",
  description: "Подготовка к собеседованию: Team Lead React",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
