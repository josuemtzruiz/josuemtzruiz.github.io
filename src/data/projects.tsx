import SlideShow from "@/components/slide-show";
import { TypographyP } from "@/components/ui/typography";
import { ReactNode } from "react";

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

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const Highlight = ({ children }: { children: ReactNode }) => (
  <span className="inline-block rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs font-medium not-italic">
    {children}
  </span>
);

const projects: Project[] = [
  {
    id: "zahori",
    category: "Hardware + IA · 2.º lugar AI-SED 2026",
    title: "Zahorí — VSense",
    src: `${BASE}/zahori/zahori-placa.webp`,
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.proteus, PROJECT_SKILLS.lorawan],
      backend: [PROJECT_SKILLS.ai],
    },
    live: "https://vsense.site/zahori.html",
    content: (
      <div>
        <TypographyP className="font-mono text-2xl text-center">
          Detector de fugas de agua para la red de Hermosillo.
        </TypographyP>
        <div className="flex flex-wrap justify-center gap-2 my-4">
          <Highlight>🥈 2.º lugar AI-SED 2026</Highlight>
          <Highlight>1.º de 31 en evaluación</Highlight>
          <Highlight>PCB de 4 capas · 81 piezas</Highlight>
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
            `${BASE}/zahori/zahori-placa.webp`,
            `${BASE}/zahori/zahori-3d.webp`,
            `${BASE}/zahori/zahori-pcb-2d.webp`,
            `${BASE}/zahori/zahori-esquematico.webp`,
          ]}
        />
      </div>
    ),
  },
  {
    id: "owlparking",
    category: "Aplicación web · Top 100 Hackatón México",
    title: "OwlParking",
    src: `${BASE}/owlparking/mockup.png`,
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
    content: (
      <div>
        <TypographyP className="font-mono text-2xl text-center">
          Paga el parquímetro con CoDi: sin monedas, sin app y sin registro.
        </TypographyP>
        <div className="flex flex-wrap justify-center gap-2 my-4">
          <Highlight>Top 100 de 633 equipos</Highlight>
          <Highlight>Hackatón México 2026</Highlight>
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
            `${BASE}/owlparking/mockup.png`,
            `${BASE}/owlparking/mockup-verde.png`,
          ]}
        />
      </div>
    ),
  },
  {
    id: "signal-lost",
    category: "Videojuego · NASA Space Apps 2026",
    title: "Signal Lost",
    src: `${BASE}/signal-lost/landing.png`,
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.unity, PROJECT_SKILLS.csharp],
      backend: [PROJECT_SKILLS.astro],
    },
    live: "https://lalocarrito.github.io/signal-lost/",
    content: (
      <div>
        <TypographyP className="font-mono text-2xl text-center">
          Juego educativo espacial para niños, hecho en un fin de semana.
        </TypographyP>
        <div className="flex flex-wrap justify-center gap-2 my-4">
          <Highlight>NASA Space Apps Challenge 2026</Highlight>
          <Highlight>Phoenix, Arizona</Highlight>
        </div>
        <TypographyP className="font-mono">
          Reto Junior Astronaut Mission Trainer. Los robots en la Luna y Marte
          dejaron de responder: el jugador planea energía, aire y comida, los
          repara paso a paso y espera mensajes de la Tierra con el retraso
          real. Usa datos de NASA DONKI (tormentas solares) y del detector RAD
          del rover Curiosity.
        </TypographyP>
        <TypographyP className="font-mono">
          Con el equipo 2ISI lo desarrollamos en el Arizona Science Center. Me
          encargué de los sistemas centrales, la Misión A, el build WebGL, los
          diálogos y el control de versiones en Unity.
        </TypographyP>
        <SlideShow
          images={[
            `${BASE}/signal-lost/landing.png`,
            `${BASE}/signal-lost/asc-final-demo.jpg`,
            `${BASE}/signal-lost/asc-team-table.jpg`,
            `${BASE}/signal-lost/asc-sharing.jpg`,
          ]}
        />
      </div>
    ),
  },
  {
    id: "lasirenahmo",
    category: "Aplicación web",
    title: "La Sirena — Beauty Studio",
    src: `${BASE}/lasirenahmo/landing.png`,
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
    github: "https://github.com/Lalocarrito/lasirenahmo",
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
            `${BASE}/lasirenahmo/public-equipo.png`,
            `${BASE}/lasirenahmo/landing.png`,
            `${BASE}/lasirenahmo/admin-overview.png`,
            `${BASE}/lasirenahmo/reserva-confirmada.png`,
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
    github: "https://github.com/Lalocarrito/pollos-tech",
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
    github: "https://github.com/Lalocarrito/bin2dec",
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
    id: "calculadora-coordenadas",
    category: "Aplicación de escritorio",
    title: "Calculadora de Coordenadas",
    src: `${BASE}/calculadora-coordenadas/landing.png`,
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.java],
      backend: [],
    },
    live: "#",
    github: "https://github.com/Lalocarrito/calculadora-coordenadas",
    content: (
      <div>
        <TypographyP className="font-mono text-2xl text-center">
          Conversión y distancias de puntos en 2D y 3D.
        </TypographyP>
        <TypographyP className="font-mono">
          Aplicación Java (Swing / JOptionPane) para convertir puntos entre
          sistemas de coordenadas (cartesiano, polar, cilíndrico y esférico) y
          calcular distancias en 2D y 3D, con validación de entradas.
        </TypographyP>
        <SlideShow
          images={[
            `${BASE}/calculadora-coordenadas/landing.png`,
            `${BASE}/calculadora-coordenadas/menu-conversion.png`,
            `${BASE}/calculadora-coordenadas/entrada.png`,
            `${BASE}/calculadora-coordenadas/resultado.png`,
          ]}
        />
      </div>
    ),
  },
  {
    id: "sistema-votacion-unison",
    category: "Aplicación web",
    title: "Sistema de Votación",
    src: `${BASE}/sistema-votacion-unison/landing.png`,
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.js],
      backend: [PROJECT_SKILLS.php, PROJECT_SKILLS.mysql],
    },
    live: "#",
    github: "https://github.com/Lalocarrito/sistema-votacion-unison",
    content: (
      <div>
        <TypographyP className="font-mono text-2xl text-center">
          Votación en línea (simulación) para la rectoría de la UNISON.
        </TypographyP>
        <TypographyP className="font-mono">
          PHP + MySQL con Bootstrap y Chart.js. Emisión de votos con validación
          de expediente (un voto por alumno), mensajes en modal y resultados en
          una gráfica de dona que se actualiza sola.
        </TypographyP>
        <SlideShow
          images={[
            `${BASE}/sistema-votacion-unison/landing.png`,
            `${BASE}/sistema-votacion-unison/seleccion.png`,
            `${BASE}/sistema-votacion-unison/mensaje.png`,
            `${BASE}/sistema-votacion-unison/resultados.png`,
          ]}
        />
      </div>
    ),
  },
  {
    id: "taskmaster",
    category: "Aplicación web",
    title: "TaskMaster",
    src: `${BASE}/taskmaster/landing.png`,
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.js],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.flask],
    },
    live: "#",
    github: "https://github.com/Lalocarrito/taskmaster",
    content: (
      <div>
        <TypographyP className="font-mono text-2xl text-center">
          Gestor de proyectos y tareas con API REST.
        </TypographyP>
        <TypographyP className="font-mono">
          Flask + SQLite con frontend en HTML/CSS/JS. CRUD completo de proyectos
          y tareas con estados (Pendiente, En progreso, Completada) y relación
          1:N con llave foránea.
        </TypographyP>
      </div>
    ),
  },
];

export default projects;
