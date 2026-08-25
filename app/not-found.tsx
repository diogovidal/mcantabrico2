import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="flex flex-col items-center justify-center px-4 py-32 text-center">
      <p className="font-mono text-sm font-bold text-brand-accent">404</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
        No hemos encontrado esta página
      </h1>
      <p className="mt-3 max-w-md text-text-secondary">
        Puede que el enlace esté roto o que la página se haya movido. Vuelve al inicio o consulta nuestros servicios.
      </p>
      <div className="mt-8 flex gap-3">
        <Button href="/">Volver al inicio</Button>
        <Button href="/servicios" variant="outline">
          Ver servicios
        </Button>
      </div>
    </section>
  );
}
