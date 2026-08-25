import type { Metadata } from "next";
import { business } from "@/lib/data";

export const metadata: Metadata = {
  title: "Política de privacidad",
  alternates: { canonical: "/privacidad" },
  robots: { index: false },
};

export default function PrivacidadPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">Política de privacidad</h1>
        <p className="mt-2 text-sm text-text-secondary">Última actualización: Pendiente de fecha de publicación</p>

        <p className="mt-6 rounded-card border border-dashed border-border bg-surface p-5 text-sm leading-relaxed text-text-secondary">
          Este texto es una plantilla legal genérica generada como punto de partida. Antes de publicar el sitio, debe
          ser revisado y completado por un profesional legal y por el propietario del negocio (datos fiscales,
          inscripción registral y cualquier particularidad no cubierta aquí).
        </p>

        <div className="mt-10 space-y-8 text-text-secondary">
          <div>
            <h2 className="text-lg font-bold text-text-primary">1. Responsable del tratamiento</h2>
            <p className="mt-2 leading-relaxed">
              {business.legalName}, con domicilio en {business.address.full} y correo electrónico {business.email}, es
              el responsable del tratamiento de los datos personales recogidos a través de este sitio web.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">2. Datos que se recogen</h2>
            <p className="mt-2 leading-relaxed">
              Este sitio web no dispone de formularios ni de base de datos propia: no recoge ni almacena datos
              personales de forma automática. El contacto para pedir cita se realiza directamente a través de
              WhatsApp, llamada telefónica o email, usando las aplicaciones y servicios del propio usuario.
            </p>
            <p className="mt-2 leading-relaxed">
              Cuando el usuario contacta por estos medios, los datos que comparta (nombre, teléfono, email, datos del
              vehículo, descripción del problema, etc.) son recibidos y tratados directamente por{" "}
              {business.legalName} como destinatario de la comunicación, no a través de este sitio web.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">3. WhatsApp</h2>
            <p className="mt-2 leading-relaxed">
              Los botones de WhatsApp de este sitio abren una conversación en la aplicación de WhatsApp del usuario.
              Esa conversación se rige por las condiciones y la política de privacidad de WhatsApp/Meta, ajenas a
              este sitio web.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">4. Finalidad</h2>
            <p className="mt-2 leading-relaxed">
              Los datos recibidos por {business.legalName} a través de estos canales se utilizan exclusivamente para
              gestionar la solicitud de cita previa y contactar con el usuario para confirmar disponibilidad. No se
              utilizan para fines distintos ni se ceden a terceros salvo obligación legal.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">5. Conservación de los datos</h2>
            <p className="mt-2 leading-relaxed">
              Los datos se conservarán durante el tiempo necesario para gestionar la solicitud y, posteriormente,
              durante los plazos legalmente exigibles.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">6. Servicios de terceros integrados en el sitio</h2>
            <p className="mt-2 leading-relaxed">
              Este sitio integra Google Maps Platform (mapa de ubicación y, cuando esté disponible, reseñas y fotos
              del perfil de negocio), que solo se carga tras el consentimiento de cookies del usuario. El uso de
              Google Maps Platform está sujeto a las condiciones y política de privacidad de Google.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">7. Derechos de las personas usuarias</h2>
            <p className="mt-2 leading-relaxed">
              El usuario puede ejercer sus derechos de acceso, rectificación, supresión, oposición, limitación y
              portabilidad escribiendo a {business.email}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
