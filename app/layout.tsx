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
      <body className="mx-auto max-w-3xl p-6 font-sans antialiased">{children}</body>
    </html>
  );
}
