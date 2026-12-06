import Link from "next/link";
import { STORE_CATEGORIES } from "@/lib/catalog";

const paymentMethods = ["Visa", "Mastercard", "Apple Pay", "Google Pay"];

export function Footer() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="mx-auto max-w-[1440px] px-5 pt-12 sm:px-8 lg:px-12">
        <div className="grid gap-8 pb-10 sm:grid-cols-3">
          <div>
            <Link href="/" className="font-display text-3xl font-semibold tracking-[0.2em]">REFINED</Link>
            <p className="mt-3 text-sm text-ivory/75">Borse, piccola pelletteria e accessori.</p>
          </div>
          <nav aria-label="Collezioni">
            <h2 className="eyebrow text-gold-light">Collezioni</h2>
            <ul className="mt-3 grid gap-2 text-sm text-ivory/80">
              {STORE_CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link href={`/shop?category=${category.slug}`} className="hover:text-ivory">{category.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="eyebrow text-gold-light">Pagamenti previsti</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {paymentMethods.map((method) => (
                <li key={method} className="rounded border border-ivory/25 px-2.5 py-1 text-xs">{method}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-ivory/75">Disponibili all’apertura degli ordini.</p>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-4 border-t border-ivory/20 py-5 text-xs text-ivory/75">
          <span>© {new Date().getFullYear()} REFINED</span>
          <Link href="/#faq-heading" className="hover:text-ivory">Informazioni sulla vetrina</Link>
        </div>
      </div>
    </footer>
  );
}
