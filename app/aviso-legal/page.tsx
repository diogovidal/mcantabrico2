import type { Metadata } from "next";
import { business } from "@/lib/data";

export const metadata: Metadata = {
  title: "Aviso legal",
  alternates: { canonical: "/aviso-legal" },
  robots: { index: false },
};

export default function AvisoLegalPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">Aviso legal</h1>
        <p className="mt-2 text-sm text-text-secondary">Última actualización: Pendiente de fecha de publicación</p>

        <p className="mt-6 rounded-card border border-dashed border-border bg-surface p-5 text-sm leading-relaxed text-text-secondary">
          Este texto es una plantilla legal genérica generada como punto de partida. Antes de publicar el sitio, debe
          ser revisado y completado por un profesional legal y por el propietario del negocio (datos fiscales,
          inscripción registral y cualquier particularidad no cubierta aquí).
        </p>

        <div className="mt-10 space-y-8 text-text-secondary">
          <div>
            <h2 className="text-lg font-bold text-text-primary">1. Datos identificativos</h2>
            <p className="mt-2 leading-relaxed">
              En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de
              Comercio Electrónico (LSSI-CE), se informa de los siguientes datos: el titular de este sitio web es{" "}
              {business.legalName} ({business.name}), con domicilio en {business.address.full}, dirección de correo
              electrónico {business.email} y teléfono {business.phoneDisplay}. El NIF/CIF y los datos de inscripción
              registral quedan pendientes de confirmación por el propietario.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">2. Objeto</h2>
            <p className="mt-2 leading-relaxed">
              Este sitio web tiene como finalidad informar sobre los servicios del taller de electromecánica{" "}
              {business.name} y facilitar el contacto con el taller (teléfono, WhatsApp y email) para la solicitud de
              cita previa.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">3. Condiciones de uso</h2>
            <p className="mt-2 leading-relaxed">
              El acceso y uso de este sitio web atribuye la condición de usuario e implica la aceptación de las
              condiciones incluidas en este aviso legal. El usuario se compromete a hacer un uso adecuado del sitio y
              a no emplearlo para fines ilícitos.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">4. Propiedad intelectual e industrial</h2>
            <p className="mt-2 leading-relaxed">
              Los contenidos, marcas, logotipos y demás elementos de este sitio web son propiedad de{" "}
              {business.legalName} o de terceros que han autorizado su uso, quedando prohibida su reproducción sin
              autorización expresa.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">5. Servicios de terceros</h2>
            <p className="mt-2 leading-relaxed">
              Este sitio web utiliza servicios de Google Maps Platform (mapas, reseñas y fotos de Google) para mostrar
              la ubicación del taller y contenido público del perfil de negocio. El uso de estos servicios está
              sujeto a las condiciones y políticas de privacidad de Google.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">6. Responsabilidad</h2>
            <p className="mt-2 leading-relaxed">
              {business.legalName} no se hace responsable de los daños derivados de un uso inadecuado del sitio web,
              ni garantiza la disponibilidad continua de los contenidos o servicios de terceros integrados.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">7. Legislación aplicable</h2>
            <p className="mt-2 leading-relaxed">
              Las presentes condiciones se rigen por la legislación española. Para cualquier controversia, las partes
              se someten a los juzgados y tribunales que correspondan según la normativa vigente.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
