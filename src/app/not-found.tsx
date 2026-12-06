import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[65vh] max-w-xl place-items-center px-5 py-20 text-center">
      <div>
        <p className="eyebrow text-gold-deep">Errore 404</p>
        <h1 className="mt-3 font-display text-5xl font-semibold leading-tight text-ink sm:text-6xl">
          Questa pagina non è più disponibile.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm text-stone sm:text-base">
          Il link potrebbe essere cambiato oppure l&apos;articolo è stato archiviato. Tutte le novità ti aspettano nel
          catalogo.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/shop" className="btn btn-primary">
            Vai al catalogo
          </Link>
          <Link href="/" className="btn btn-outline">
            Torna alla home
          </Link>
        </div>
      </div>
    </div>
  );
}
