import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/cormorant/wght.css";
import "@fontsource-variable/cormorant/wght-italic.css";
import "@fontsource-variable/work-sans/wght.css";
import "./globals.css";
import { CartDrawer } from "@/components/cart-drawer";
import { CartProvider } from "@/components/cart-context";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { getProducts, toCard } from "@/lib/queries";

export const metadata: Metadata = {
  title: {
    default: "REFINED — Borse, Portafogli & Accessori in Pelle",
    template: "%s — REFINED",
  },
  description:
    "Vetrina REFINED di borse, portafogli, cinture e accessori.",
};

export const viewport: Viewport = {
  themeColor: "#14110f",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const catalog = (await getProducts()).map(toCard);
  const upsells = catalog.filter((p) => p.category === "portafogli").slice(0, 4);

  return (
    <html lang="it">
      <body>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <CartProvider>
          <a
            href="#main"
            className="eyebrow sr-only z-[100] bg-ink px-5 py-3 text-ivory focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
          >
            Vai al contenuto
          </a>
          <Header searchCatalog={catalog} />
          <main id="main" className="min-h-[60vh]">
            {children}
          </main>
          <Footer />
          <CartDrawer upsells={upsells} />
        </CartProvider>
      </body>
    </html>
  );
}
