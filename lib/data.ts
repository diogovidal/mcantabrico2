// Real business data ported from the live site (emcantabrico.es / mcantabrico.vercel.app).
// Nothing in this file is invented: copy, hours, phone, address, reviews and service
// content are carried over 1:1 from the deployed source.

export const business = {
  name: "EMCantábrico",
  legalName: "Electromecánica del Cantábrico",
  url: "https://emcantabrico.es",
  phoneDisplay: "613 053 009",
  phoneHref: "tel:+34613053009",
  whatsappNumber: "34613053009",
  email: "info@emcantabrico.es",
  address: {
    street: "Aldea Bobes, 30, Nave 4",
    postalCode: "33429",
    locality: "Bobes",
    region: "Asturias",
    country: "ES",
    full: "Aldea Bobes, 30, Nave 4, 33429 Bobes, Asturias",
  },
  social: {
    facebook:
      "https://www.facebook.com/people/Electromec%C3%A1nica-del-Cant%C3%A1brico/100093624177526/",
    instagram: "https://www.instagram.com/emcantabrico/",
    linkedin: "https://es.linkedin.com/company/electromec%C3%A1nica-del-cant%C3%A1brico",
  },
  rating: {
    value: 4.8,
    count: 42,
  },
  hours: [
    { day: "Lunes", label: "08:00–14:00 y 15:00–20:00", opens: ["08:00", "15:00"], closes: ["14:00", "20:00"] },
    { day: "Martes", label: "08:00–14:00 y 15:00–20:00", opens: ["08:00", "15:00"], closes: ["14:00", "20:00"] },
    { day: "Miércoles", label: "08:00–14:00 y 15:00–20:00", opens: ["08:00", "15:00"], closes: ["14:00", "20:00"] },
    { day: "Jueves", label: "08:00–14:00 y 15:00–20:00", opens: ["08:00", "15:00"], closes: ["14:00", "20:00"] },
    { day: "Viernes", label: "08:00–14:00", opens: ["08:00"], closes: ["14:00"] },
    { day: "Sábado", label: "Cerrado", opens: [], closes: [] },
    { day: "Domingo", label: "Cerrado", opens: [], closes: [] },
  ],
} as const;

export function waHref(message: string) {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const waMessages = {
  cita: "Hola, quiero solicitar una cita en EMCantábrico.",
  problema: "Hola, tengo un problema con mi coche y no sé qué servicio necesito.",
};

export const nav = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/servicios" },
  { label: "Taller", href: "/taller" },
  { label: "Consejos", href: "/consejos" },
  { label: "Contacto", href: "/contacto" },
];

export type Category = "mecanica" | "electromecanica" | "mantenimiento";

export const categories: Record<Category, string> = {
  mecanica: "Mecánica",
  electromecanica: "Electromecánica",
  mantenimiento: "Mantenimiento",
};

export type ProcessStep = { title: string; desc: string };
export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  category: Category;
  navTitle: string; // short title used in nav/cards/footer
  heroTitle: string; // "X en Asturias" title used on the detail page
  shortDesc: string;
  intro: string;
  sintomas: string[];
  revisamos: string[];
  proceso: ProcessStep[];
  faq: Faq[];
};

export const services: Service[] = [
  {
    slug: "diagnosis-electronica",
    category: "electromecanica",
    navTitle: "Diagnosis electrónica",
    heroTitle: "Diagnosis electrónica de coche en Asturias",
    shortDesc: "Localizamos el origen real de la avería antes de tocar nada.",
    intro:
      "La diagnosis electrónica consiste en conectar el vehículo a un equipo de escaneo que lee los códigos de error almacenados en las centralitas del motor, la caja de cambios, el ABS y otros sistemas electrónicos. Es el primer paso cuando un testigo se enciende en el cuadro o el coche presenta un comportamiento anómalo, porque permite acotar el problema antes de desmontar o sustituir cualquier pieza.",
    sintomas: [
      "Se ha encendido un testigo en el cuadro (motor, ABS, batería, etc.)",
      "El coche entra en modo de emergencia o pierde potencia de forma repentina",
      "Fallos intermitentes difíciles de reproducir",
      "Comportamiento eléctrico extraño (ventanas, sensores, cuadro de instrumentos)",
      "Antes de una compraventa, para revisar el historial de fallos del vehículo",
    ],
    revisamos: [
      "Lectura de códigos de error (DTC) de las centralitas del vehículo",
      "Interpretación de los códigos junto con síntomas y parámetros en tiempo real",
      "Verificación de sensores y actuadores relacionados con el fallo detectado",
      "Borrado de códigos únicamente tras confirmar la reparación, no como solución temporal",
    ],
    proceso: [
      { title: "Conexión del equipo", desc: "Se conecta el equipo de diagnosis al conector OBD del vehículo para leer las centralitas." },
      { title: "Lectura de códigos", desc: "Se identifican los códigos de error activos y en memoria, junto con los parámetros en tiempo real relacionados." },
      { title: "Contraste con síntomas", desc: "Se compara la información técnica con lo que describe el cliente para acotar la causa real." },
      { title: "Explicación al cliente", desc: "Se explica de forma clara qué se ha encontrado y qué opciones de reparación existen." },
    ],
    faq: [
      { q: "¿Un testigo encendido siempre significa una avería grave?", a: "No siempre. Puede tratarse de un fallo puntual de un sensor o de un problema más serio. La diagnosis es precisamente lo que permite diferenciarlo." },
      { q: "¿La diagnosis ya incluye la reparación?", a: "No. La diagnosis identifica el origen del problema; la reparación se presupuesta después, en función de lo encontrado." },
      { q: "¿Puedo borrar el testigo yo mismo sin reparar nada?", a: "Se puede borrar el código, pero si la causa no se soluciona, el testigo volverá a encenderse." },
      { q: "¿Sirve para cualquier marca de coche?", a: "El equipo de diagnosis permite trabajar con una amplia variedad de marcas y sistemas electrónicos." },
    ],
  },
  {
    slug: "electromecanica",
    category: "electromecanica",
    navTitle: "Electricidad / electromecánica",
    heroTitle: "Taller de electromecánica en Asturias",
    shortDesc: "Sistemas eléctricos y electrónicos del vehículo, revisados con criterio técnico.",
    intro:
      "La electromecánica del automóvil combina los componentes mecánicos con los sistemas eléctricos y electrónicos que los controlan: motor de arranque, alternador, sensores, actuadores y las conexiones que unen todo el sistema. Un fallo eléctrico puede manifestarse como un problema mecánico y viceversa, por lo que revisar ambos aspectos juntos evita sustituir piezas que no son la causa real.",
    sintomas: [
      "El coche no arranca o cuesta arrancar",
      "La batería se descarga sin motivo aparente",
      "Luces, elevalunas u otros sistemas eléctricos fallan de forma intermitente",
      "Ruidos o comportamientos extraños relacionados con sensores o actuadores",
    ],
    revisamos: [
      "Revisión del sistema de arranque y carga (batería, alternador, motor de arranque)",
      "Localización de derivaciones, cortocircuitos o falsos contactos",
      "Comprobación de sensores y actuadores electromecánicos",
      "Reparación o sustitución de componentes eléctricos del vehículo",
    ],
    proceso: [
      { title: "Revisión inicial", desc: "Se comprueba el estado general del sistema eléctrico: carga, consumo y puntos de conexión." },
      { title: "Localización del fallo", desc: "Se identifica si el origen es un componente, el cableado o un problema de gestión electrónica." },
      { title: "Presupuesto", desc: "Se informa del problema encontrado y de las opciones de reparación antes de intervenir." },
      { title: "Reparación", desc: "Se repara o sustituye el componente afectado y se verifica el funcionamiento del sistema." },
    ],
    faq: [
      { q: "¿Cuál es la diferencia entre mecánica y electromecánica?", a: "La mecánica trabaja sobre piezas físicas del vehículo; la electromecánica añade los sistemas eléctricos y electrónicos que las controlan, muy presentes en los coches actuales." },
      { q: "¿Por qué se me descarga la batería?", a: "Puede deberse a la propia batería, al alternador o a un consumo eléctrico anómalo. Se necesita revisión para saber cuál es la causa." },
      { q: "¿Puedo seguir usando el coche con un fallo eléctrico intermitente?", a: "Depende del sistema afectado. Recomendamos revisarlo cuanto antes, especialmente si afecta al arranque o a sistemas de seguridad." },
      { q: "¿Un fallo eléctrico puede dañar otras piezas del coche?", a: "Sí. Un problema eléctrico no resuelto puede sobrecargar otros componentes conectados al mismo circuito, por lo que conviene revisarlo cuanto antes." },
    ],
  },
  {
    slug: "baterias",
    category: "electromecanica",
    navTitle: "Baterías",
    heroTitle: "Baterías de coche en Asturias",
    shortDesc: "Diagnóstico y sustitución de la batería cuando realmente lo necesita.",
    intro:
      "Una batería en mal estado es una de las causas más comunes de que un coche no arranque. Antes de sustituirla, conviene comprobar también el alternador y el resto del sistema de carga, ya que un fallo en ellos puede provocar el mismo síntoma.",
    sintomas: [
      "El motor de arranque suena débil o no arranca",
      "Los testigos parpadean o pierden intensidad",
      "La batería se descarga con frecuencia",
      "La batería tiene varios años de uso",
    ],
    revisamos: [
      "Comprobación del estado y la capacidad de la batería",
      "Revisión del sistema de carga (alternador y conexiones)",
      "Sustitución de la batería cuando el diagnóstico lo confirma",
      "Comprobación de consumos eléctricos anómalos",
    ],
    proceso: [
      { title: "Comprobación de carga", desc: "Se mide el estado de la batería y la tensión del sistema de carga." },
      { title: "Revisión del sistema", desc: "Se descarta que el problema provenga del alternador o de un consumo eléctrico anómalo." },
      { title: "Diagnóstico", desc: "Se determina si la batería necesita sustitución o el problema está en otro componente." },
      { title: "Sustitución", desc: "Se instala la batería adecuada para el vehículo cuando es necesario." },
    ],
    faq: [
      { q: "¿Cuánto dura una batería de coche?", a: "Depende del uso y las condiciones, pero con el tiempo pierde capacidad y puede necesitar sustitución." },
      { q: "¿Si cambio la batería se soluciona siempre el problema de arranque?", a: "No siempre; conviene revisar también el alternador y el sistema de arranque para confirmar el origen del fallo." },
      { q: "¿Por qué se descarga la batería si el coche apenas se usa?", a: "El uso poco frecuente no permite que el alternador la recargue por completo, lo que puede acelerar su desgaste." },
      { q: "¿Hace falta programar algo al cambiar la batería?", a: "En algunos vehículos, sobre todo modelos recientes, es necesario registrar la batería nueva en el sistema del coche; se comprueba en cada caso." },
    ],
  },
  {
    slug: "mecanica",
    category: "mecanica",
    navTitle: "Mecánica general",
    heroTitle: "Taller mecánico en Asturias",
    shortDesc: "Mantenimiento y reparación mecánica general para tu vehículo.",
    intro:
      "La mecánica general cubre el mantenimiento y la reparación de los sistemas mecánicos del vehículo: motor, transmisión, frenos, suspensión y dirección, entre otros. Es el punto de partida para la mayoría de revisiones y averías, y suele combinarse con una diagnosis electrónica cuando el problema tiene componente electrónico.",
    sintomas: [
      "Ruidos anómalos al circular, frenar o girar",
      "Vibraciones en el volante, pedales o carrocería",
      "Pérdida de rendimiento o consumo elevado",
      "Necesidad de una revisión general antes de un viaje largo",
    ],
    revisamos: [
      "Revisión mecánica general del vehículo",
      "Diagnóstico de ruidos, vibraciones y pérdidas de rendimiento",
      "Reparación de componentes mecánicos del motor y la transmisión",
      "Coordinación con diagnosis electrónica cuando el problema lo requiere",
    ],
    proceso: [
      { title: "Escucha del problema", desc: "Se recoge la descripción del cliente: cuándo ocurre, con qué frecuencia y en qué condiciones." },
      { title: "Revisión mecánica", desc: "Se inspecciona el vehículo para localizar el origen del ruido, vibración o pérdida de rendimiento." },
      { title: "Explicación de la solución", desc: "Se explica la avería encontrada y las opciones de reparación disponibles." },
      { title: "Intervención", desc: "Se realiza la reparación acordada y se verifica que el problema quede resuelto." },
    ],
    faq: [
      { q: "¿Cuándo debo llevar el coche a revisión mecánica?", a: "Ante cualquier ruido, vibración o cambio de comportamiento que no sea habitual, o de forma preventiva según el mantenimiento del fabricante." },
      { q: "¿La mecánica general incluye la parte eléctrica?", a: "Los sistemas mecánicos y eléctricos suelen revisarse de forma conjunta cuando es necesario, dado que muchos vehículos actuales los integran." },
      { q: "¿Cuánto tarda una revisión mecánica general?", a: "Depende de la avería y de lo que sea necesario revisar; tras la inspección inicial se informa del tiempo estimado antes de intervenir." },
      { q: "¿Puedo seguir circulando si el coche hace un ruido pero funciona bien?", a: "No es recomendable. Un ruido nuevo suele ser la primera señal de un desgaste que conviene revisar antes de que vaya a más." },
    ],
  },
  {
    slug: "frenos",
    category: "mecanica",
    navTitle: "Frenos",
    heroTitle: "Taller de frenos en Asturias",
    shortDesc: "Uno de los sistemas de seguridad más importantes del coche.",
    intro:
      "El sistema de frenos es uno de los elementos de seguridad más críticos del vehículo. Pastillas, discos, líquido de frenos y el resto de componentes se desgastan con el uso y deben revisarse periódicamente, además de ante cualquier señal de alerta.",
    sintomas: [
      "Chirridos o ruidos metálicos al frenar",
      "El coche vibra o tira hacia un lado al frenar",
      "El pedal de freno se siente esponjoso o llega más al fondo de lo habitual",
      "Mayor distancia de frenado de la esperada",
    ],
    revisamos: [
      "Revisión del estado de pastillas y discos de freno",
      "Comprobación y sustitución del líquido de frenos",
      "Revisión de latiguillos, pinzas y demás componentes del sistema",
      "Sustitución de elementos desgastados",
    ],
    proceso: [
      { title: "Inspección visual", desc: "Se revisa el grosor de pastillas y discos, y el estado general del sistema." },
      { title: "Prueba funcional", desc: "Se comprueba la respuesta del pedal y el comportamiento del vehículo al frenar." },
      { title: "Explicación al cliente", desc: "Se informa del estado del sistema y de qué elementos requieren sustitución." },
      { title: "Sustitución", desc: "Se cambian los componentes necesarios y se verifica el frenado antes de entregar el vehículo." },
    ],
    faq: [
      { q: "¿Cada cuánto hay que cambiar las pastillas de freno?", a: "Depende del uso y estilo de conducción; se recomienda revisarlas periódicamente en lugar de guiarse solo por el kilometraje." },
      { q: "¿Es seguro seguir conduciendo si chirrían los frenos?", a: "No se recomienda. El chirrido suele indicar desgaste avanzado y conviene revisarlo cuanto antes." },
      { q: "¿Qué diferencia hay entre revisar discos y pastillas?", a: "Las pastillas se desgastan más rápido que los discos; ambos se revisan juntos porque su estado está relacionado." },
      { q: "¿Por qué vibra el volante al frenar?", a: "Suele indicar que los discos de freno están deformados o desgastados de forma irregular, y conviene revisarlos." },
    ],
  },
  {
    slug: "suspension-amortiguadores",
    category: "mecanica",
    navTitle: "Suspensión y amortiguadores",
    heroTitle: "Suspensión y amortiguadores en Asturias",
    shortDesc: "Estabilidad, confort y seguridad en cada curva y frenada.",
    intro:
      "La suspensión mantiene el contacto de las ruedas con la carretera y absorbe las irregularidades del firme. Unos amortiguadores desgastados afectan tanto al confort como a la estabilidad y a la distancia de frenado del vehículo.",
    sintomas: [
      "El coche ‘rebota’ o se balancea tras un bache",
      "Ruidos secos al pasar por baches o badenes",
      "Desgaste irregular de los neumáticos",
      "Sensación de inestabilidad en curvas o frenadas",
    ],
    revisamos: [
      "Revisión de amortiguadores, muelles y silentblocks",
      "Comprobación del comportamiento del vehículo en banco de pruebas o carretera",
      "Sustitución de componentes desgastados de la suspensión",
      "Revisión de la alineación cuando el desgaste de neumáticos lo sugiere",
    ],
    proceso: [
      { title: "Inspección del sistema", desc: "Se revisan amortiguadores, muelles y elementos de unión de la suspensión." },
      { title: "Prueba de comportamiento", desc: "Se evalúa cómo responde el vehículo ante irregularidades del firme." },
      { title: "Diagnóstico", desc: "Se identifican los componentes desgastados o dañados." },
      { title: "Sustitución", desc: "Se reemplazan las piezas necesarias y se verifica el resultado." },
    ],
    faq: [
      { q: "¿Cómo sé si mis amortiguadores están gastados?", a: "Signos habituales son el rebote tras un bache, ruidos secos y desgaste irregular de los neumáticos." },
      { q: "¿Afecta la suspensión a la frenada?", a: "Sí. Una suspensión en mal estado reduce el contacto de las ruedas con el suelo, lo que puede aumentar la distancia de frenado." },
      { q: "¿Se pueden cambiar los amortiguadores de uno en uno?", a: "Se recomienda sustituirlos por pares (eje delantero o trasero) para mantener un comportamiento equilibrado del vehículo." },
      { q: "¿La suspensión afecta al consumo de combustible?", a: "Una suspensión en mal estado puede afectar al contacto de los neumáticos con el suelo y, de forma indirecta, al consumo." },
    ],
  },
  {
    slug: "distribucion",
    category: "mecanica",
    navTitle: "Distribución",
    heroTitle: "Correa y cadena de distribución en Asturias",
    shortDesc: "Un componente crítico: su fallo puede dañar gravemente el motor.",
    intro:
      "La correa o cadena de distribución sincroniza el movimiento del motor. Su rotura o fallo puede provocar daños graves e incluso la destrucción del motor en muchos modelos, por lo que respetar el intervalo de sustitución marcado por el fabricante es especialmente importante.",
    sintomas: [
      "Se ha alcanzado el kilometraje o tiempo recomendado por el fabricante",
      "Ruidos anómalos procedentes de la zona de la distribución",
      "El vehículo no arranca o el motor gira de forma irregular",
      "No hay constancia de cuándo se cambió por última vez",
    ],
    revisamos: [
      "Revisión del estado de la correa o cadena de distribución",
      "Sustitución según el intervalo especificado por el fabricante",
      "Cambio de componentes asociados (tensores, rodillos, bomba de agua) cuando corresponde",
      "Verificación del sincronismo del motor tras la intervención",
    ],
    proceso: [
      { title: "Comprobación del intervalo", desc: "Se verifica el kilometraje/tiempo del vehículo frente a la recomendación del fabricante." },
      { title: "Desmontaje y revisión", desc: "Se accede a la zona de distribución y se revisa el estado de todos los componentes implicados." },
      { title: "Sustitución", desc: "Se cambia la correa o cadena junto con los elementos asociados que lo requieran." },
      { title: "Verificación", desc: "Se comprueba el sincronismo del motor y su correcto funcionamiento." },
    ],
    faq: [
      { q: "¿Qué pasa si se rompe la correa de distribución?", a: "En muchos motores puede provocar el choque entre válvulas y pistones, con daños graves y reparaciones costosas." },
      { q: "¿Cómo sé cuándo toca cambiarla?", a: "El manual del fabricante indica el intervalo de kilometraje o tiempo; si no hay historial claro, conviene revisarlo cuanto antes." },
      { q: "¿Todos los coches tienen correa de distribución?", a: "No; algunos motores usan cadena de distribución, con intervalos de sustitución distintos. Se revisa según el modelo concreto." },
      { q: "¿Se puede saber a simple vista si está a punto de romperse?", a: "No siempre es posible detectarlo a simple vista, por lo que se recomienda respetar el intervalo del fabricante en lugar de esperar a que aparezcan síntomas." },
    ],
  },
  {
    slug: "mantenimiento",
    category: "mantenimiento",
    navTitle: "Mantenimiento",
    heroTitle: "Mantenimiento de coche en Asturias",
    shortDesc: "Revisiones periódicas para evitar averías antes de que aparezcan.",
    intro:
      "El mantenimiento periódico consiste en revisar y sustituir a tiempo los elementos que se desgastan con el uso: aceite, filtros, líquidos y otros componentes con vida útil limitada. Seguir los intervalos recomendados por el fabricante reduce el riesgo de averías y ayuda a conservar el vehículo en buen estado.",
    sintomas: [
      "Ha llegado el kilometraje o el tiempo recomendado para la revisión",
      "El testigo de mantenimiento se ha encendido",
      "No se recuerda cuándo fue el último cambio de aceite o filtros",
      "El vehículo va a hacer un viaje largo próximamente",
    ],
    revisamos: [
      "Revisión de niveles y estado de líquidos",
      "Sustitución de aceite y filtros según el intervalo del fabricante",
      "Comprobación de elementos de desgaste (correas, pastillas, neumáticos)",
      "Revisión general antes de un viaje o de la ITV",
    ],
    proceso: [
      { title: "Consulta del historial", desc: "Se revisa el kilometraje y las últimas intervenciones realizadas al vehículo." },
      { title: "Revisión programada", desc: "Se comprueban los puntos de mantenimiento correspondientes al intervalo del fabricante." },
      { title: "Sustitución de elementos", desc: "Se cambian los elementos que lo requieran (aceite, filtros, líquidos, etc.)." },
      { title: "Registro", desc: "Se informa al cliente de lo realizado y de la próxima revisión recomendada." },
    ],
    faq: [
      { q: "¿Cada cuánto debo hacer el mantenimiento?", a: "Depende del fabricante y del uso del vehículo; el manual del coche indica los intervalos recomendados de kilometraje y tiempo." },
      { q: "¿El mantenimiento evita todas las averías?", a: "No elimina el riesgo por completo, pero reduce significativamente la probabilidad de averías por desgaste no detectado a tiempo." },
      { q: "¿Qué pasa si no sigo los intervalos de mantenimiento del fabricante?", a: "Aumenta el riesgo de averías por desgaste no detectado y, en algunos casos, puede afectar a la garantía del vehículo." },
      { q: "¿El mantenimiento incluye la revisión de los neumáticos?", a: "Se comprueba su estado y desgaste como parte de la revisión general, aunque su sustitución se presupuesta aparte si es necesaria." },
    ],
  },
  {
    slug: "cambio-aceite-filtros",
    category: "mantenimiento",
    navTitle: "Cambio de aceite y filtros",
    heroTitle: "Cambio de aceite y filtros en Asturias",
    shortDesc: "El mantenimiento más básico y más importante para tu motor.",
    intro:
      "El aceite lubrica y protege el motor, pero pierde propiedades con el uso y el tiempo. Cambiarlo junto con los filtros correspondientes en el intervalo recomendado es una de las medidas más sencillas y efectivas para alargar la vida del motor.",
    sintomas: [
      "Se ha alcanzado el kilometraje o tiempo recomendado por el fabricante",
      "El testigo de cambio de aceite está encendido",
      "El aceite se ve oscuro, sucio o el nivel está bajo",
      "Se nota mayor ruido del motor de lo habitual",
    ],
    revisamos: [
      "Sustitución de aceite de motor según especificación del fabricante",
      "Cambio de filtro de aceite",
      "Revisión y sustitución de filtro de aire y de habitáculo cuando corresponda",
      "Comprobación de niveles generales del vehículo",
    ],
    proceso: [
      { title: "Comprobación del intervalo", desc: "Se verifica el kilometraje y la especificación de aceite recomendada para el motor." },
      { title: "Vaciado y sustitución", desc: "Se vacía el aceite usado y se sustituye por el aceite y filtro adecuados." },
      { title: "Revisión de filtros", desc: "Se revisa el estado del filtro de aire y de habitáculo y se cambian si lo necesitan." },
      { title: "Comprobación final", desc: "Se verifican niveles y ausencia de fugas antes de entregar el vehículo." },
    ],
    faq: [
      { q: "¿Qué pasa si tardo en cambiar el aceite?", a: "El aceite pierde capacidad de lubricar y proteger el motor, lo que puede acelerar el desgaste de sus componentes." },
      { q: "¿Todos los coches usan el mismo aceite?", a: "No. Cada motor tiene una especificación de aceite recomendada por el fabricante, que se respeta en cada cambio." },
      { q: "¿Cuánto tarda un cambio de aceite y filtros?", a: "Es una de las intervenciones más rápidas del taller; el tiempo exacto depende del modelo y de si se sustituyen filtros adicionales." },
      { q: "¿Puedo elegir el tipo de aceite que se usa en mi coche?", a: "Se recomienda respetar la especificación del fabricante; cualquier alternativa se comenta antes de realizar el cambio." },
    ],
  },
  {
    slug: "aire-acondicionado",
    category: "mantenimiento",
    navTitle: "Aire acondicionado",
    heroTitle: "Aire acondicionado de coche en Asturias",
    shortDesc: "Revisión y carga del sistema de climatización del vehículo.",
    intro:
      "El sistema de aire acondicionado necesita mantenimiento periódico para funcionar correctamente: el gas refrigerante puede perder presión con el tiempo y los filtros y componentes pueden desgastarse o presentar fugas.",
    sintomas: [
      "El aire acondicionado enfría menos de lo habitual o no enfría",
      "Ruidos extraños al activar el climatizador",
      "Malos olores al encender la ventilación",
      "No se recuerda la última revisión o carga de gas",
    ],
    revisamos: [
      "Comprobación de la presión y el estado del gas refrigerante",
      "Detección de fugas en el circuito",
      "Recarga del sistema cuando corresponde",
      "Revisión del filtro de habitáculo relacionado con la climatización",
    ],
    proceso: [
      { title: "Diagnóstico del sistema", desc: "Se comprueba la presión del circuito y se detectan posibles fugas." },
      { title: "Localización de problemas", desc: "Se identifica si el fallo es de gas, de un componente o de un filtro." },
      { title: "Recarga o reparación", desc: "Se realiza la recarga de gas o la reparación del componente afectado." },
      { title: "Comprobación final", desc: "Se verifica la temperatura y el funcionamiento del sistema." },
    ],
    faq: [
      { q: "¿Cada cuánto hay que recargar el aire acondicionado?", a: "Depende del vehículo y de si existen fugas; se recomienda revisarlo si se nota una pérdida progresiva de rendimiento." },
      { q: "¿Por qué huele mal el aire acondicionado?", a: "Suele deberse a humedad o suciedad acumulada en el sistema, a menudo relacionada con el filtro de habitáculo." },
      { q: "¿Es necesario revisarlo aunque enfríe bien?", a: "Una revisión periódica ayuda a detectar fugas o pérdidas de gas antes de que el sistema deje de enfriar correctamente." },
      { q: "¿El aire acondicionado también calienta el coche?", a: "No. El aire acondicionado se encarga de enfriar y deshumidificar; la calefacción depende de otro sistema del vehículo." },
    ],
  },
  {
    slug: "pre-itv",
    category: "mantenimiento",
    navTitle: "Pre-ITV",
    heroTitle: "Revisión pre-ITV en Asturias",
    shortDesc: "Revisamos los puntos habituales de la ITV antes de que lo haga la estación oficial.",
    intro:
      "La revisión pre-ITV consiste en comprobar los puntos que habitualmente se inspeccionan en la ITV oficial —luces, frenos, suspensión, emisiones y otros elementos de seguridad— para detectar y corregir posibles fallos antes de acudir a la estación de inspección.",
    sintomas: [
      "Se acerca la fecha de la ITV del vehículo",
      "El vehículo ya no superó la ITV en una revisión anterior",
      "Se han detectado luces, ruidos o fallos que podrían afectar a la inspección",
      "Se quiere reducir el riesgo de un desfavorable o negativo",
    ],
    revisamos: [
      "Revisión de luces, frenos y neumáticos",
      "Comprobación de elementos de seguridad y suspensión",
      "Revisión de posibles fugas o fallos visibles",
      "Corrección de las deficiencias detectadas antes de la ITV",
    ],
    proceso: [
      { title: "Revisión de puntos clave", desc: "Se comprueban los elementos que con más frecuencia generan defectos en la ITV." },
      { title: "Informe de resultados", desc: "Se informa de las deficiencias encontradas y su nivel de importancia." },
      { title: "Corrección", desc: "Se reparan los puntos necesarios antes de acudir a la inspección." },
      { title: "Verificación final", desc: "Se realiza una comprobación final de los puntos revisados." },
    ],
    faq: [
      { q: "¿La revisión pre-ITV garantiza que voy a aprobar?", a: "No es una garantía, ya que la inspección la realiza la estación oficial, pero reduce significativamente el riesgo de un resultado desfavorable por causas detectables de antemano." },
      { q: "¿Cuándo conviene hacer la revisión pre-ITV?", a: "Unos días o semanas antes de la cita de la ITV, con margen suficiente para corregir cualquier deficiencia encontrada." },
      { q: "¿Qué diferencia hay entre un desfavorable y un negativo en la ITV?", a: "Un desfavorable permite circular un tiempo limitado para corregir el defecto; un negativo impide circular hasta solucionarlo." },
      { q: "¿La revisión pre-ITV sirve para cualquier tipo de vehículo?", a: "Se adapta a los puntos de inspección habituales según el tipo de vehículo que se vaya a presentar a la ITV." },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function servicesByCategory(category: Category) {
  return services.filter((s) => s.category === category);
}

// "¿Qué necesita tu coche?" symptom router — homepage only.
export const symptoms = [
  { icon: "TriangleAlert", label: "Se encendió un testigo", href: "/servicios/diagnosis-electronica" },
  { icon: "Volume2", label: "Escucho un ruido", href: "/servicios/mecanica" },
  { icon: "BatteryWarning", label: "El coche no arranca", href: "/servicios/baterias" },
  { icon: "TrendingDown", label: "Pierde potencia", href: "/servicios/diagnosis-electronica" },
  { icon: "Wrench", label: "Necesito mantenimiento", href: "/servicios/mantenimiento" },
  { icon: "Wind", label: "Problemas con el aire", href: "/servicios/aire-acondicionado" },
  { icon: "ClipboardCheck", label: "Preparar la ITV", href: "/servicios/pre-itv" },
  { icon: "CircleQuestionMark", label: "Otro problema", href: "wa:problema" },
] as const;

// Homepage "diagnosis" feature checklist (distinct wording from the detail page).
export const diagnosisHomeChecklist = [
  "Lectura de códigos de error de las centralitas del vehículo",
  "Contraste de los códigos con los síntomas reales del coche",
  "Verificación de los sensores y actuadores implicados",
  "Explicación clara del problema antes de presupuestar nada",
];

export const diagnosisFlow = ["Síntoma", "Diagnosis", "Causa real", "Solución"];

export const whyUs = [
  {
    icon: "Ear",
    title: "Entendemos el problema",
    desc: "Escuchamos cómo describes la avería y lo contrastamos con la revisión del vehículo antes de actuar.",
  },
  {
    icon: "MessageSquareText",
    title: "Te explicamos la solución",
    desc: "Antes de reparar nada, te explicamos qué hemos encontrado y qué opciones tienes, en un lenguaje claro.",
  },
  {
    icon: "Settings2",
    title: "Diagnosis con criterio técnico",
    desc: "Combinamos mecánica y electromecánica para no cambiar piezas que no son la causa real del problema.",
  },
  {
    icon: "Users",
    title: "Atención cercana",
    desc: "Trato directo con el taller, sin intermediarios, en el centro de Asturias.",
  },
];

export const howItWorks = [
  { title: "Pide cita", desc: "Solicitas cita por teléfono o WhatsApp." },
  { title: "Revisamos tu vehículo", desc: "Inspeccionamos el coche y escuchamos lo que nos cuentas." },
  { title: "Diagnosticamos el problema", desc: "Localizamos el origen real de la avería antes de actuar." },
  { title: "Te explicamos la solución", desc: "Te contamos qué hemos encontrado y qué opciones tienes." },
  { title: "Realizamos la intervención", desc: "Ejecutamos la reparación o el mantenimiento acordado." },
];

export type Review = {
  name: string;
  timeLabel: string;
  rating: number;
  text: string;
  avatar?: string;
};

// Real Google reviews, ported verbatim. Carmen Pastor's is the longest / most
// substantive and is used as the featured pull-quote.
export const reviews: Review[] = [
  {
    name: "Carmen Pastor",
    timeLabel: "Hace un año",
    rating: 5,
    text: "Un taller de 10, David es tan buena gente como profesional. Solo con entrar en el taller ya sabes que van a poner el mismo mimo en tu coche que en su negocio. Sala de espera con café de cortesía para poder aprovechar el tiempo y trabajar o relajarte un rato mientras cuidan de tu coche. Precios súper competitivos y un servicio post venta inmejorable.\n\nLimpieza, orden y mimo es la sensación cuando entras\n\nSuperrecomendable",
  },
  {
    name: "eva ruiz garcia",
    timeLabel: "Hace 1 mes",
    rating: 5,
    text: "Lo recomiendo 100%. David un excelente profesional muy ordenado, meticuloso y preciso. Tuve un problema grave con el coche y menos mal que encontré a David. Es una gran tranquilidad haber encontrado un taller de confianza para mi coche.",
  },
  {
    name: "Adrián S",
    timeLabel: "Hace 2 meses",
    rating: 5,
    text: "Muy buen taller, revisaron y diagnosticaron una avería muy rápido y muy amablemente. Sin duda, si tuviera necesidad de acudir de nuevo a un taller sería a este.",
  },
  {
    name: "Fernando González López",
    timeLabel: "Hace 4 meses",
    rating: 5,
    text: "Trato y trabajo excelente. Basta con decir que voy desde Galicia a llevar el coche",
  },
  {
    name: "Ángeles L. Di Gambi",
    timeLabel: "Hace 4 meses",
    rating: 5,
    text: "Fui a su taller con mi coche y una maravilla, muy eficaz y resolutivo!",
  },
];

export type Consejo = {
  slug: string;
  title: string;
  date: string; // ISO
  dateLabel: string;
  excerpt: string;
  relatedService: string; // slug
  paragraphs: string[];
};

export const consejos: Consejo[] = [
  {
    slug: "testigo-averia-motor",
    title: "Se ha encendido el testigo de avería del motor: qué hacer",
    date: "2026-06-02",
    dateLabel: "2 de junio de 2026",
    excerpt:
      "El testigo de avería del motor puede indicar desde un fallo leve hasta un problema serio. Te explicamos cómo actuar.",
    relatedService: "diagnosis-electronica",
    paragraphs: [
      "El testigo de avería del motor (también llamado ‘check engine’) se enciende cuando la centralita detecta un valor fuera de lo esperado en alguno de los sistemas que controla. Puede tratarse de un sensor, del sistema de emisiones, del encendido o de otros componentes.",
      "No todos los casos son graves, pero tampoco conviene ignorarlo. Si el testigo se enciende de forma fija, lo recomendable es acudir al taller para realizar una diagnosis electrónica y saber exactamente qué está pasando antes de seguir circulando con normalidad.",
      "Si el testigo parpadea en lugar de quedarse fijo, suele indicar un problema más urgente (por ejemplo, relacionado con fallos de combustión) y es preferible reducir el uso del vehículo hasta revisarlo.",
      "La diagnosis electrónica permite leer los códigos de error almacenados y contrastarlos con los síntomas reales del coche, evitando sustituir piezas que no son la causa del problema.",
    ],
  },
  {
    slug: "cuando-cambiar-aceite",
    title: "Cada cuánto hay que cambiar el aceite del coche",
    date: "2026-05-18",
    dateLabel: "18 de mayo de 2026",
    excerpt:
      "El aceite protege el motor, pero pierde propiedades con el uso. Te contamos cómo saber cuándo toca cambiarlo.",
    relatedService: "cambio-aceite-filtros",
    paragraphs: [
      "El intervalo de cambio de aceite depende del fabricante del vehículo, del tipo de aceite utilizado y del uso que se le da al coche. El manual del fabricante indica el intervalo recomendado, normalmente expresado en kilómetros o en tiempo, lo que ocurra primero.",
      "Un uso intenso (trayectos cortos frecuentes, ciudad, remolque) puede acortar la vida útil del aceite respecto a un uso principalmente de carretera.",
      "Señales de que conviene revisarlo cuanto antes: el testigo de mantenimiento encendido, un aceite visiblemente oscuro o con nivel bajo, o un ruido de motor distinto al habitual.",
      "Cambiar el aceite y el filtro correspondiente a tiempo es una de las medidas de mantenimiento más simples y con mayor impacto en la vida útil del motor.",
    ],
  },
  {
    slug: "revision-antes-de-itv",
    title: "Qué revisar antes de pasar la ITV",
    date: "2026-04-27",
    dateLabel: "27 de abril de 2026",
    excerpt:
      "Una revisión previa puede evitar sorpresas en la inspección oficial. Estos son los puntos que más fallan.",
    relatedService: "pre-itv",
    paragraphs: [
      "La ITV revisa un conjunto amplio de puntos de seguridad y medioambientales del vehículo: luces, neumáticos, frenos, suspensión, emisiones y otros elementos. Muchos de los defectos más comunes son fáciles de corregir si se detectan a tiempo.",
      "Antes de acudir a la inspección, conviene comprobar que todas las luces funcionan correctamente, que los neumáticos tienen la profundidad de dibujo adecuada y que no hay fugas visibles de líquidos.",
      "Una revisión pre-ITV en el taller permite comprobar estos puntos con más detalle, incluyendo frenos y suspensión, y corregir cualquier deficiencia antes de la cita oficial.",
      "Esto no garantiza el resultado de la inspección, que depende de la estación oficial, pero reduce de forma notable el riesgo de un desfavorable por causas detectables de antemano.",
    ],
  },
];

export function getConsejo(slug: string) {
  return consejos.find((c) => c.slug === slug);
}
