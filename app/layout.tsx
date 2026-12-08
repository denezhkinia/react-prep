import type { Metadata } from "next";
import { Providers } from "@/app";
import "@/app/styles/globals.css";

export const metadata: Metadata = {
  title: "Project",
  description: "Project description",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
