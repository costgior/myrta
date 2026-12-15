import type { Metadata, Viewport } from "next";
import { Manrope, Noto_Serif_Display } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { catalog } from "@/lib/repository";
import { StoreProvider } from "@/components/providers/store-provider";
import { CookieConsentProvider } from "@/components/cookie/cookie-consent";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { Toast } from "@/components/ui/toast";

const sans = Manrope({ subsets: ["latin", "greek"], variable: "--font-manrope", display: "swap" });
const display = Noto_Serif_Display({
  subsets: ["latin", "greek"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: `${siteConfig.name} — Ένδυση & αξεσουάρ στη Λάρισα`, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  openGraph: { type: "website", locale: "el_GR", siteName: siteConfig.name },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#fbf9f5" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const categories = await catalog.listCategories();
  return (
    <html lang="el" className={`${sans.variable} ${display.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[80] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
          Μετάβαση στο περιεχόμενο
        </a>
        <StoreProvider>
          <CookieConsentProvider>
            <AnnouncementBar />
            <Header categories={categories} />
            <main id="main">{children}</main>
            <Footer categories={categories} />
            <CartDrawer />
            <Toast />
          </CookieConsentProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
