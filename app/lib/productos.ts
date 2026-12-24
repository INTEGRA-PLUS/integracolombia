import { INTEGRAPAY_URL } from "./contacto";
import { modulos } from "./modulos";

type Tarjeta = { icon: string; titulo: string; texto: string; puntos?: string[] };
/** `escena`: ilustración que acompaña las tarjetas (components/escenas.tsx). */
type Seccion = { titulo: string; texto: string; tarjetas: Tarjeta[]; escena?: "bandeja" | "auditoria" };

export type Producto = {
  slug: string;
  nombre: string;
  /** Título y descripción que muestra Google (hasta ~60 y ~160 caracteres). */
  titulo: string;
  descripcion: string;
  etiqueta: string;
  logo?: { src: string; w: number; h: number; clase: string };
  h1: string;
  h1Resaltado: string;
  intro: string;
  mensaje: string;
  boton: string;
  secciones: Seccion[];
  preguntas: [string, string][];
  enlaceExterno?: { href: string; texto: string };
};

// Cada página responde a una búsqueda distinta. Solo se afirma lo que la plataforma hace hoy.
export const productos: Producto[] = [
  {
    slug: "software-para-isp",
    nombre: "Software para ISP",
    titulo: "Software para ISP y WISP: MikroTik, OLT y DIAN | Integra",
    descripcion:
      "Administra tu ISP o WISP en una sola plataforma: MikroTik, antenas, OLT, RADIUS, facturación electrónica DIAN, cartera, técnicos y contabilidad.",
    etiqueta: "Software para ISP y WISP",
    logo: { src: "/marca/integra.png", w: 520, h: 434, clase: "h-28 sm:h-32" },
    h1: "Software para ISP que",
    h1Resaltado: "factura, corta y reconecta solo",
    intro:
      "Integra reúne en una sola plataforma la red, la facturación, la cartera y el soporte de tu empresa de internet. Sirve para redes de fibra y redes inalámbricas, con los MikroTik, las antenas y las OLT que ya tienes.",
    mensaje: "Hola, quiero una demostración del software para ISP de Integra.",
    boton: "Pedir una demostración",
    secciones: [
      {
        titulo: "Lo que deja de hacerse a mano",
        texto: "Tareas de todos los meses que Integra hace por tu equipo.",
        tarjetas: [
          { icon: "invoice", titulo: "Facturar", texto: "El día del ciclo, cada grupo de corte genera sus facturas con prorrateo y facturación electrónica ante la DIAN, y se envían por WhatsApp, correo o SMS." },
          { icon: "bolt", titulo: "Cortar y reconectar", texto: "La factura vence sin pago y el cliente pasa a morosos en el MikroTik. Cuando paga, en caja o en línea, el servicio vuelve solo." },
          { icon: "headset", titulo: "Diagnosticar fallas", texto: "El diagnóstico en vivo por cliente dice de quién es la falla y si hace falta una visita técnica." },
        ],
      },
      {
        titulo: "Los doce módulos de la plataforma",
        texto: "Del router a la contabilidad, con todo conectado: lo que pasa en un módulo se refleja en los demás.",
        tarjetas: modulos.map((m) => ({ icon: m.icon, titulo: m.nombre, texto: m.resumen, puntos: m.puntos })),
      },
    ],
    preguntas: [
      ["¿Qué necesito para usar Integra en mi ISP?", "Un navegador y conexión con tus MikroTik. La plataforma está en la nube; nosotros nos encargamos de la infraestructura, las copias de respaldo y las actualizaciones. Si no tienes IP pública, nos conectamos por un túnel WireGuard."],
      ["¿Sirve para un WISP con antenas?", "Sí. Encuentra tus antenas y AP de Ubiquiti, MikroTik, Mimosa y Cambium, avisa cuáles se cayeron y une cada antena con el contrato de su cliente."],
      ["¿Con qué marcas de OLT trabaja?", "Huawei, ZTE, V-SOL, C-Data y TP-Link por consola y SNMP, además de la integración con SmartOLT y AdminOLT."],
      ["¿Puedo pasar mis clientes desde otro software?", "Sí. Migramos clientes, contratos, planes y routers desde tu sistema actual, desde Excel o directamente desde tu MikroTik."],
    ],
  },
  {
    slug: "crm-whatsapp",
    nombre: "CRM para WhatsApp",
    titulo: "CRM para WhatsApp con inteligencia artificial | Integra",
    descripcion:
      "CRM para WhatsApp con IA: bandeja compartida para tu equipo, WhatsApp, Instagram y Messenger, campañas y respuestas con los datos reales de tu ISP.",
    etiqueta: "CRM + inteligencia artificial",
    logo: { src: "/marca/integra-crm.png", w: 520, h: 468, clase: "h-28 sm:h-36" },
    h1: "CRM para WhatsApp con",
    h1Resaltado: "inteligencia artificial",
    intro:
      "Todo tu equipo atiende la misma línea de WhatsApp desde una sola bandeja, y la IA resuelve lo repetitivo: cuánto debe el cliente, si su pago ya entró o por qué está fallando el internet.",
    mensaje: "Hola, quiero una demostración del CRM con inteligencia artificial para WhatsApp.",
    boton: "Ver el CRM en acción",
    secciones: [
      {
        titulo: "Una sola línea para todo el equipo",
        texto: "Todos ven las conversaciones y quién está atendiendo cada una.",
        escena: "bandeja",
        tarjetas: [
          { icon: "users", titulo: "Asignación automática", texto: "Cada conversación nueva le llega al asesor con menos carga." },
          { icon: "phone", titulo: "Tu mismo número", texto: "Conservas tu línea y sigues usando WhatsApp en el celular al mismo tiempo." },
          { icon: "chat", titulo: "Tres canales en uno", texto: "WhatsApp, Instagram y Messenger entran a la misma bandeja." },
          { icon: "layers", titulo: "Orden por etapas", texto: "Tablero por etapas, notas internas, @menciones y respuestas rápidas." },
          { icon: "send", titulo: "Campañas masivas", texto: "Plantillas aprobadas por Meta, envíos programados y reintento de los fallidos." },
          { icon: "chart", titulo: "Reportes por asesor", texto: "Volumen, tiempos de respuesta y chats sin responder." },
        ],
      },
      {
        titulo: "Qué hace la inteligencia artificial",
        texto: "Trabaja con los datos de tu ISP en Integra y con los documentos que tú le subas.",
        tarjetas: [
          { icon: "sparkles", titulo: "Consulta y resuelve", texto: "Revisa la factura, el estado, el plan y el consumo del cliente. Si encuentra una falla, crea el radicado." },
          { icon: "eye", titulo: "Entiende fotos", texto: "Lee el comprobante de pago, la pantalla de error o las luces del router." },
          { icon: "ledger", titulo: "Aprende de tus documentos", texto: "Responde con tus PDF, Word o Excel de planes, políticas y preguntas frecuentes." },
          { icon: "pulse", titulo: "Detecta al cliente molesto", texto: "Marca cada conversación en verde, amarillo o rojo, con el motivo." },
          { icon: "invoice", titulo: "Resume el chat", texto: "Qué pidió el cliente, qué se le prometió y qué queda pendiente." },
          { icon: "shield", titulo: "Actúa con límites", texto: "Solo ejecuta acciones de una lista que tú controlas. Si algo no aplica, pasa el chat a un asesor." },
        ],
      },
    ],
    preguntas: [
      ["¿Usa la API oficial de WhatsApp?", "Sí. La conexión es la oficial con la API de WhatsApp de Meta, y las campañas salen con plantillas aprobadas."],
      ["¿El bot sigue respondiendo cuando entra un asesor?", "No. Cuando un asesor toma el chat, el bot se calla."],
      ["¿Se pueden enviar facturas desde el chat?", "Sí. El asesor envía facturas y registra pagos de Integra sin salir de la conversación."],
    ],
  },
  {
    slug: "integra-pay",
    nombre: "Integra Pay",
    titulo: "Integra Pay: pasarela de pagos para ISP en Colombia",
    descripcion:
      "Pasarela de pagos para ISP en Colombia: cobra por WhatsApp, concilia cada pago con su factura y reconecta el servicio automáticamente. Conoce Integra Pay.",
    etiqueta: "Pasarela de pagos",
    logo: { src: "/marca/integra-pay.png", w: 760, h: 140, clase: "h-12 sm:h-14" },
    h1: "Pasarela de pagos para ISP con",
    h1Resaltado: "conciliación automática",
    intro:
      "Tu cliente recibe el cobro en WhatsApp y paga desde el celular. Integra registra el pago, deja la factura al día y reconecta el servicio, sin que nadie revise capturas de pantalla.",
    mensaje: "Hola, quiero activar Integra Pay para cobrar en línea a mis clientes.",
    boton: "Activar Integra Pay",
    enlaceExterno: { href: INTEGRAPAY_URL, texto: "Sitio oficial de IntegraPay" },
    secciones: [
      {
        titulo: "De la factura a la reconexión",
        texto: "El recorrido completo de un pago, sin pasos manuales.",
        tarjetas: [
          { icon: "invoice", titulo: "1. La factura se publica", texto: "Apenas se genera, sube con el valor, el vencimiento y los datos del cliente. Si algo falla, se reintenta cada 15 minutos." },
          { icon: "chat", titulo: "2. El cobro llega al chat", texto: "El cliente lo recibe en su WhatsApp y paga desde el celular, sin ir a un punto de pago." },
          { icon: "refresh", titulo: "3. El pago se concilia", texto: "Se crea el recibo de caja, la factura queda pagada y se registra el movimiento contable." },
          { icon: "bolt", titulo: "4. El servicio vuelve", texto: "Si el cliente estaba cortado, se reconecta en el MikroTik y en la OLT." },
        ],
      },
      {
        titulo: "Control para tu cartera",
        texto: "Lo que está en la pasarela coincide con lo que está en tu facturación.",
        escena: "auditoria",
        tarjetas: [
          { icon: "shield", titulo: "Sin cobros dobles", texto: "Si el cliente paga en caja o por transferencia, el cobro se retira de la pasarela." },
          { icon: "ledger", titulo: "Cambios sincronizados", texto: "Si anulas o editas una factura, también se actualiza en la pasarela." },
          { icon: "chart", titulo: "Auditoría mensual", texto: "Por grupo de corte ves qué facturas están sincronizadas, cuáles difieren y cuáles faltan, y las reenvías en bloque." },
        ],
      },
    ],
    preguntas: [
      ["¿Con qué puede pagar mi cliente?", "Con Bre-B, Nequi, PSE y Botón Bancolombia."],
      ["¿Cuánto cuesta Integra Pay?", "Se cobra una comisión por transacción que se acuerda con cada empresa, según su volumen de pagos. Escríbenos por WhatsApp y armamos tu propuesta."],
      ["¿Puedo seguir recibiendo pagos en caja?", "Sí. El pago en caja también reconecta al cliente y retira el cobro de la pasarela."],
    ],
  },
  {
    slug: "paginas-web",
    nombre: "Páginas web para ISP",
    titulo: "Páginas web para ISP y empresas de internet | Integra",
    descripcion:
      "Diseñamos la página web de tu ISP con tus planes, consulta de cobertura, botón de pago y WhatsApp. Conectada con Integra, en tu dominio y con soporte.",
    etiqueta: "Páginas web para ISP",
    h1: "Páginas web para ISP que",
    h1Resaltado: "traen clientes nuevos",
    intro:
      "Diseñamos, alojamos y mantenemos la página de tu empresa de internet. No es solo una vitrina: está conectada con tu mapa de cobertura, tus pagos y tu WhatsApp.",
    mensaje: "Hola, quiero una página web para mi ISP.",
    boton: "Quiero la página de mi ISP",
    secciones: [
      {
        titulo: "Para quien todavía no es tu cliente",
        texto: "El visitante resuelve sus dudas y te deja sus datos.",
        tarjetas: [
          { icon: "map", titulo: "Consulta de cobertura", texto: "Pregunta si el servicio llega a su dirección y queda como prospecto en Integra." },
          { icon: "layers", titulo: "Tus planes a la vista", texto: "Planes, cobertura, preguntas frecuentes y contacto en un solo lugar." },
          { icon: "chat", titulo: "Ventas por WhatsApp", texto: "Cada botón abre el chat de ventas, donde responde tu equipo o tu CRM con IA." },
        ],
      },
      {
        titulo: "Para quien ya es tu cliente",
        texto: "Menos llamadas a la oficina.",
        tarjetas: [
          { icon: "wallet", titulo: "Pago de la factura", texto: "Paga desde la página con Integra Pay." },
          { icon: "headset", titulo: "Soporte directo", texto: "Llega al chat de soporte sin buscar el número." },
          { icon: "globe", titulo: "Tu marca y tu dominio", texto: "Con tu logo y tus colores, pensada para el celular y con certificado de seguridad incluido." },
        ],
      },
    ],
    preguntas: [
      ["¿Quién se encarga del alojamiento y los cambios?", "Nosotros. La página queda alojada y mantenida por Integra, en tu dominio."],
      ["¿Ya han hecho páginas para otros ISP?", "Sí. Varios proveedores de internet que trabajan con Integra tienen su página hecha por nosotros."],
      ["¿Cuánto cuesta?", "Depende de lo que necesite tu empresa. Escríbenos por WhatsApp y te armamos una propuesta."],
    ],
  },
];
