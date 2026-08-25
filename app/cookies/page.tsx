import type { Metadata } from "next";
import { business } from "@/lib/data";

export const metadata: Metadata = {
  title: "Política de cookies",
  alternates: { canonical: "/cookies" },
  robots: { index: false },
};

export default function CookiesPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">Política de cookies</h1>
        <p className="mt-2 text-sm text-text-secondary">Última actualización: Pendiente de fecha de publicación</p>

        <p className="mt-6 rounded-card border border-dashed border-border bg-surface p-5 text-sm leading-relaxed text-text-secondary">
          Este texto es una plantilla legal genérica generada como punto de partida. Antes de publicar el sitio, debe
          ser revisado y completado por un profesional legal y por el propietario del negocio (datos fiscales,
          inscripción registral y cualquier particularidad no cubierta aquí).
        </p>

        <div className="mt-10 space-y-8 text-text-secondary">
          <div>
            <h2 className="text-lg font-bold text-text-primary">1. Qué son las cookies</h2>
            <p className="mt-2 leading-relaxed">
              Las cookies son pequeños archivos que se almacenan en el navegador del usuario al visitar un sitio web,
              y que permiten recordar información sobre su visita.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">2. Cookies utilizadas en este sitio</h2>
            <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed">
              <li>
                <strong className="text-text-primary">Cookies técnicas necesarias:</strong> imprescindibles para el
                funcionamiento básico del sitio.
              </li>
              <li>
                <strong className="text-text-primary">Google Maps:</strong> al mostrar mapas o contenido de Google
                Maps Platform (ubicación del taller, reseñas), Google puede establecer sus propias cookies, sujetas a
                su política de privacidad.
              </li>
            </ul>
            <p className="mt-3 leading-relaxed">
              Actualmente este sitio no incorpora cookies analíticas o publicitarias de terceros. Si en el futuro se
              incorporan (por ejemplo, analítica de uso), se solicitará el consentimiento previo del usuario y se
              actualizará esta política.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">3. Cómo gestionar las cookies</h2>
            <p className="mt-2 leading-relaxed">
              El usuario puede permitir, bloquear o eliminar las cookies instaladas en su equipo mediante la
              configuración de su navegador.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">4. Más información</h2>
            <p className="mt-2 leading-relaxed">
              Para cualquier duda sobre esta política, puede escribir a {business.email}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
