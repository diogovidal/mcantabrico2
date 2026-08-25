"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "emc-cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  function decide(value: "accepted" | "rejected") {
    try {
      localStorage.setItem(KEY, value);
    } catch {
      // ignore storage failures (private mode, etc.) — banner just won't persist
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      data-reveal
      className="is-visible fixed inset-x-0 bottom-16 z-50 px-4 pb-4 lg:bottom-0 lg:pb-6"
      role="region"
      aria-label="Aviso de cookies"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-3 rounded-card-lg border border-border bg-surface-elevated p-5 shadow-xl shadow-black/10 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-text-secondary">
          Usamos cookies técnicas necesarias y, al mostrar el mapa, contenido de Google que puede establecer sus
          propias cookies. Consulta nuestra{" "}
          <Link className="underline hover:text-brand-accent" href="/cookies">
            política de cookies
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => decide("rejected")}
            className="rounded-btn border border-border px-4 py-2 text-sm font-semibold text-text-primary transition-transform active:scale-[0.97] hover:bg-surface"
          >
            Rechazar
          </button>
          <button
            type="button"
            onClick={() => decide("accepted")}
            className="rounded-btn bg-brand-accent px-4 py-2 text-sm font-semibold text-white transition-transform active:scale-[0.97] hover:bg-brand-accent/90"
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
}
