"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto grid min-h-[65vh] max-w-xl place-items-center px-5 py-20 text-center">
      <div>
        <p className="eyebrow text-gold-deep">Qualcosa è andato storto</p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
          Errore temporaneo di caricamento
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm text-stone sm:text-base">
          Non siamo riusciti ad aprire questa pagina. Il tuo carrello è al sicuro: riprova tra un istante.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={reset} className="btn btn-primary">
            Riprova
          </button>
          <Link href="/" className="btn btn-outline">
            Torna alla home
          </Link>
        </div>
      </div>
    </div>
  );
}
