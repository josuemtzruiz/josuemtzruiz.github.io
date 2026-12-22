import dynamic from "next/dynamic";
import { TypographyP } from "@/components/ui/typography";
import { ReactNode } from "react";

// Only needed once a project dialog opens.
const SlideShow = dynamic(() => import("@/components/slide-show"), {
  loading: () => <div className="aspect-[16/10] w-full rounded-xl bg-muted/40" />,
});

// Renders a brand SVG from /public as a monochrome glyph that inherits the
// surrounding text color.
const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});

const text = (title: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <span className="text-xs font-bold">{title}</span>,
});

const PROJECT_SKILLS = {
  next: brand("Next.js", "nextdotjs-mono.svg"),
  react: brand("React.js", "react-mono.svg"),
  ts: brand("TypeScript", "typescript-mono.svg"),
  js: brand("JavaScript", "javascript-mono.svg"),
  tailwind: brand("Tailwind", "tailwind-css-mono.svg"),
  motion: brand("Motion", "motion.svg"),
  supabase: brand("Supabase", "supabase-mono.svg"),
  postgres: brand("PostgreSQL", "postgresql-mono.svg"),
  firebase: brand("Firebase", "firebase-mono.svg"),
  python: brand("Python", "python-mono.svg"),
  docker: brand("Docker", "docker-mono.svg"),
  java: text("Java"),
  php: text("PHP"),
  mysql: text("MySQL"),
  flask: text("Flask"),
  csharp: brand("C#", "csharp-white.svg"),
  dotnet: text(".NET"),
  signalr: text("SignalR"),
  unity: text("Unity"),
  astro: text("Astro"),
  proteus: text("Proteus"),
  lorawan: text("LoRa"),
  ai: brand("Claude", "anthropic-mono.svg"),
};

const BASE = "/assets/projects-screenshots";

type ProjectBase = {
  id: string;
  category: string;
  title: string;
  src: string;
};

/** Card that opens the project dialog. */
export type DialogProject = ProjectBase & {
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: ReactNode;
  github?: string;
  live: string;
  /** Blog post with the full write-up, shown as a "Caso de estudio" button. */
  blog?: string;
  linkToBlog?: false;
};

/** Card that goes straight to its blog post, without a dialog. */
export type BlogProject = ProjectBase & {
  blog: string;
  linkToBlog: true;
};

export type Project = DialogProject | BlogProject;

const Highlight = ({ children }: { children: ReactNode }) => (
  <span className="inline-block rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs font-medium not-italic">
    {children}
  </span>
);

const projects: Project[] = [
  {
    id: "zahori",
    category: "Hardware + IA · LoRaWAN",
    title: "Zahorí — VSense",
    src: `${BASE}/zahori/placa.webp`,
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.proteus, PROJECT_SKILLS.lorawan],
      backend: [PROJECT_SKILLS.ai],
    },
    live: "https://vsense.site/zahori.html",
    blog: "/blogs/zahori-ai-sed-2026/",
    content: (
      <div>
        <TypographyP className="font-mono text-2xl text-center">
          Detector de fugas de agua para la red de Hermosillo.
        </TypographyP>
        <div className="flex flex-wrap justify-center gap-2 my-4">
          <Highlight>PCB de 4 capas</Highlight>
          <Highlight>81 componentes</Highlight>
          <Highlight>Lectura cada 15 minutos</Highlight>
        </div>
        <TypographyP className="font-mono">
          Nodo autónomo con batería que se instala en las cajas de válvulas:
          mide la presión cada 15 minutos, la compara con lo normal de ese
          punto a esa hora y, si la caída se sostiene, avisa por LoRaWAN. Un
          modelo central separa fugas de consumo normal y cortes, y señala los
          tramos de tubería más probables.
        </TypographyP>
        <TypographyP className="font-mono">
          Diseñamos la placa en Proteus (RP2354A, sensor de presión industrial
          y módem Wio-E5) y creamos un puente MCP para que Claude haga el
          layout del PCB: reconstruyó la placa desde cero con 0 errores DRC y
          28 de 28 pruebas previas a producción. La detección se validó con
          10,000 escenarios simulados en la supercomputadora de la UNISON.
        </TypographyP>
        <SlideShow
          images={[
            `${BASE}/zahori/placa.webp`,
            `${BASE}/zahori/zahori-pcb-2d.webp`,
          ]}
        />
      </div>
    ),
  },
  {
    id: "owlparking",
    category: "Aplicación web · Pagos CoDi",
    title: "OwlParking",
    src: `${BASE}/owlparking/mockup.webp`,
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.js, PROJECT_SKILLS.csharp],
      backend: [
        PROJECT_SKILLS.dotnet,
        PROJECT_SKILLS.signalr,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.docker,
      ],
    },
    live: "https://owl-parking-production.up.railway.app/",
    blog: "/blogs/owlparking-hackaton-mexico/",
    content: (
      <div>
        <TypographyP className="font-mono text-2xl text-center">
          Paga el parquímetro con CoDi: sin monedas, sin app y sin registro.
        </TypographyP>
        <div className="flex flex-wrap justify-center gap-2 my-4">
          <Highlight>Cobros reales</Highlight>
          <Highlight>Tiempo en vivo</Highlight>
          <Highlight>Conductor, inspector y organismo</Highlight>
        </div>
        <TypographyP className="font-mono">
          El conductor escanea el QR de la calcomanía del parquímetro, captura
          su placa y recibe un cobro CoDi en la app de su banco. Al aceptarlo,
          su tiempo empieza a correr; el inspector lo verifica por placa y el
          organismo ve pagos, ingresos y ocupación en vivo en un mapa.
        </TypographyP>
        <TypographyP className="font-mono">
          ASP.NET Core 10 (Razor Pages + minimal API), SignalR, EF Core y
          PostgreSQL, desplegado con Docker en Railway. Integra la API de pey
          (push CoDi, QR y link de pago) con webhooks firmados, idempotentes y
          conciliación automática, y pruebas con xUnit.
        </TypographyP>
        <SlideShow
          images={[
            `${BASE}/owlparking/mockup.webp`,
            `${BASE}/owlparking/panel-organismo.webp`,
            `${BASE}/owlparking/inspector.webp`,
            `${BASE}/owlparking/panel-pagos.webp`,
          ]}
        />
      </div>
    ),
  },
  {
    id: "signal-lost",
    category: "Videojuego educativo · Unity",
    title: "Signal Lost",
    src: `${BASE}/signal-lost/landing.webp`,
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.unity, PROJECT_SKILLS.csharp],
      backend: [PROJECT_SKILLS.astro],
    },
    live: "https://josuemtzruiz.github.io/signal-lost/",
    blog: "/blogs/signal-lost-nasa-space-apps/",
    content: (
      <div>
        <TypographyP className="font-mono text-2xl text-center">
          Juego educativo espacial para niños, hecho en un fin de semana.
        </TypographyP>
        <div className="flex flex-wrap justify-center gap-2 my-4">
          <Highlight>Datos reales de la NASA</Highlight>
          <Highlight>Se juega en el navegador</Highlight>
        </div>
        <TypographyP className="font-mono">
          Reto Junior Astronaut Mission Trainer. Los robots en la Luna y Marte
          dejaron de responder: el jugador planea energía, aire y comida, los
          repara paso a paso y espera mensajes de la Tierra con el retraso
          real. Usa datos de NASA DONKI (tormentas solares) y del detector RAD
          del rover Curiosity.
        </TypographyP>
        <TypographyP className="font-mono">
          Lo desarrollamos entre seis personas. Me encargué de los sistemas centrales, la Misión A, el build WebGL, los
          diálogos y el control de versiones en Unity.
        </TypographyP>
        <SlideShow
          images={[
            `${BASE}/signal-lost/juego-rover.webp`,
            `${BASE}/signal-lost/juego-cables.webp`,
            `${BASE}/signal-lost/juego-viaje.webp`,
            `${BASE}/signal-lost/juego-terminal.webp`,
            `${BASE}/signal-lost/juego-pala.webp`,
            `${BASE}/signal-lost/juego-mision-completa.webp`,
            `${BASE}/signal-lost/asc-final-demo.jpg`,
            `${BASE}/signal-lost/asc-team-table.jpg`,
          ]}
        />
      </div>
    ),
  },
  {
    id: "lasirenahmo",
    category: "Aplicación web",
    title: "La Sirena — Beauty Studio",
    src: `${BASE}/lasirenahmo/landing.webp`,
    screenshots: [],
    skills: {
      frontend: [
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.motion,
      ],
      backend: [PROJECT_SKILLS.supabase, PROJECT_SKILLS.postgres],
    },
    live: "https://lasirenahmo.com",
    github: "https://github.com/josuemtzruiz/lasirenahmo",
    content: (
      <div>
        <TypographyP className="font-mono text-2xl text-center">
          Plataforma de reservas y gestión para un estudio de pestañas.
        </TypographyP>
        <TypographyP className="font-mono">
          Next.js 16 + Supabase. Incluye sitio público (equipo y reseñas), un
          flujo de reserva de citas en varios pasos, área de clientas (citas,
          puntos y reseñas) y un panel de administración con catálogo, personal,
          citas y disponibilidad. Autenticación con correo y Google, y
          recordatorios por WhatsApp.
        </TypographyP>
        <SlideShow
          images={[
            `${BASE}/lasirenahmo/public-equipo.webp`,
            `${BASE}/lasirenahmo/landing.webp`,
            `${BASE}/lasirenahmo/admin-overview.webp`,
            `${BASE}/lasirenahmo/reserva-confirmada.webp`,
          ]}
        />
      </div>
    ),
  },
  {
    id: "pollos-tech",
    category: "Sistema punto de venta",
    title: "PollosTech",
    src: `${BASE}/pollos-tech/landing.jpg`,
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.java],
      backend: [PROJECT_SKILLS.postgres, PROJECT_SKILLS.docker],
    },
    live: "#",
    github: "https://github.com/josuemtzruiz/pollos-tech",
    content: (
      <div>
        <TypographyP className="font-mono text-2xl text-center">
          Punto de venta de escritorio con inventario, compras y gestión.
        </TypographyP>
        <TypographyP className="font-mono">
          JavaFX 17 sobre PostgreSQL (con Docker Compose). Cubre el ciclo del
          negocio: venta al cliente, compras y reabastecimiento a proveedores,
          CRUD de productos, clientes, proveedores y personal, y un dashboard con
          los pedidos pendientes y entregados.
        </TypographyP>
        <SlideShow
          images={[
            `${BASE}/pollos-tech/landing.jpg`,
            `${BASE}/pollos-tech/compras.jpg`,
            `${BASE}/pollos-tech/proveedores.jpg`,
            `${BASE}/pollos-tech/venta-completada.jpg`,
          ]}
        />
      </div>
    ),
  },
  {
    id: "bin2dec",
    category: "Aplicación de escritorio",
    title: "Bin2Dec",
    src: `${BASE}/bin2dec/landing.png`,
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.java],
      backend: [],
    },
    live: "#",
    github: "https://github.com/josuemtzruiz/bin2dec",
    content: (
      <div>
        <TypographyP className="font-mono text-2xl text-center">
          Convertidor binario ↔ decimal.
        </TypographyP>
        <TypographyP className="font-mono">
          Aplicación JavaFX que convierte entre binario y decimal en tiempo real
          mientras escribes o cambias de modo, con validación del formato de
          entrada.
        </TypographyP>
        <SlideShow
          images={[
            `${BASE}/bin2dec/landing.png`,
            `${BASE}/bin2dec/binario-a-decimal.png`,
          ]}
        />
      </div>
    ),
  },
  {
    id: "estudio-wlan",
    category: "Redes · Wi-Fi",
    title: "Estudio de sitio WLAN",
    src: `${BASE}/estudio-wlan/cover.webp`,
    blog: "/blogs/estudio-wlan/",
    linkToBlog: true,
  },
  {
    id: "conectividad",
    category: "Análisis de datos · Estadística",
    title: "Conectividad estudiantil",
    src: `${BASE}/conectividad/cover.webp`,
    blog: "/blogs/conectividad/",
    linkToBlog: true,
  },
  {
    id: "capguess",
    category: "Diseño UI/UX · Figma",
    title: "CapGuess",
    src: `${BASE}/capguess/cover.webp`,
    blog: "/blogs/capguess/",
    linkToBlog: true,
  },
];

export default projects;
