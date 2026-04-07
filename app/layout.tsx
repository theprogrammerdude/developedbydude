import "@/styles/globals.css";
import { Metadata, Viewport } from "next";

import { Providers } from "./providers";

import { siteConfig } from "@/config/site";
import { fontSans } from "@/config/fonts";
import { Navbar } from "@/components/navbar";
import Links from "@/components/links";

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.title}`,
  },
  description: siteConfig.description,
  icons: {
    icon: "/theprogrammerdude.jpeg",
  },
};

export const viewport: Viewport = {
  themeColor: { color: "#000000" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en" className="dark">
      <head />
      <body
        className={`${fontSans.variable} min-h-screen bg-black text-gray-300 antialiased`}
      >
        <Providers themeProps={{ attribute: "class", defaultTheme: "dark" }}>
          <Navbar />
          <div className="min-h-screen">{children}</div>
          <footer className="border-t border-gray-800 mt-12">
            <div className="max-w-6xl mx-auto px-6 py-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-sm text-gray-500">
                  © {new Date().getFullYear()} {siteConfig.name}. All rights
                  reserved.
                </p>
                <Links />
              </div>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
