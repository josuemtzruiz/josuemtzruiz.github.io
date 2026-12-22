import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { ReactNode } from "react";
import { config } from "@/data/config";

/* Same content as public/assets/cv/Josue-Martinez-CV.pdf: update both together. */

const EXPERIENCE = [
  {
    title: "Cofundador — VSense",
    date: "2026 – Actualidad",
    items: [
      "Startup que resuelve problemas reales con inteligencia artificial, fundada con cuatro compañeros de carrera.",
      "Desarrollo de Zahorí, un nodo LoRaWAN que detecta fugas de agua en la red de Hermosillo.",
      "Construcción de un puente MCP para que la IA haga el layout de PCBs en Proteus, con verificación DRC.",
    ],
  },
  {
    title: "Desarrollador Full Stack — SEscolar",
    date: "2022 – Actualidad",
    items: [
      "Desarrollo módulos completos de un sistema de control escolar para universidades, desde la base de datos y el código hasta el despliegue y las pruebas.",
      "A cargo de la mayor parte del desarrollo de horarios automáticos, EnglishMAX (plataforma de inglés), bolsa de trabajo, educación continua y simuladores.",
      "Uso IA como apoyo para programar; la lógica, el diseño y las pruebas están a mi cargo.",
      "Conocimiento de la operación y el modelo de datos de las universidades tecnológicas: cuatrimestres, estadías, calificaciones y documentos oficiales.",
      "Principales tecnologías: C# y MySQL, con consultas SQL complejas.",
    ],
  },
];

const COMPETITIONS = [
  {
    title: "2.º lugar — AI-SED 2026, Universidad de Sonora",
    date: "Nov 2026",
    post: "/blogs/zahori-ai-sed-2026",
    project: "Zahorí",
    text: "PCB de 4 capas y 81 componentes para detectar fugas de agua. 1.º de 31 equipos en la evaluación de los jueces.",
  },
  {
    title: "Top 82 de 633 equipos — Hackatón México 2026",
    date: "Nov – Dic 2026",
    post: "/blogs/owlparking-hackaton-mexico",
    project: "OwlParking",
    url: "https://pey.build/evento/hackaton-mexico-2026/proyecto/01M9S3W620H6K1EV4M86KBHXA5",
    text: "pago de parquímetros con CoDi, sin app ni registro. ASP.NET Core, SignalR, PostgreSQL y Docker, con cobros reales, webhooks firmados y pruebas con xUnit.",
  },
  {
    title: "NASA Space Apps Challenge 2026 — Phoenix, Arizona",
    date: "Nov 2026",
    post: "/blogs/signal-lost-nasa-space-apps",
    project: "Signal Lost",
    text: "juego educativo en Unity con datos reales de la NASA. A cargo de los sistemas centrales, la Misión A, los diálogos, el build WebGL y el control de versiones.",
  },
];

const SKILLS = [
  ["Lenguajes", "C#, VB.NET, Java, Python, JavaScript, TypeScript, SQL, PHP."],
  ["Web / Frontend", "React, Next.js, Astro, HTML, CSS, Tailwind CSS, Framer Motion."],
  ["Backend y bases de datos", "ASP.NET Core, SignalR, MySQL, PostgreSQL, Supabase, Firebase, Flask."],
  ["Herramientas", "Git/GitHub, Docker, Vercel, Linux, Unity, Proteus, Figma."],
  ["Idiomas", "español nativo; inglés con comprensión avanzada (EF SET 72/100, abril de 2026) y conversación intermedia-alta."],
  [
    "Habilidades blandas",
    "trabajo en equipo, comunicación, resolución de problemas, adaptabilidad, aprendizaje continuo y gestión del tiempo.",
  ],
];

const LINK = "text-foreground underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground";

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="mt-10">
    <h2 className="mb-4 border-b border-border pb-2 text-lg">{title}</h2>
    {children}
  </section>
);

const Entry = ({ title, date, children }: { title: string; date: string; children: ReactNode }) => (
  <div className="mb-6 last:mb-0">
    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
      <h3 className="font-sans text-base font-semibold text-foreground">{title}</h3>
      <span className="shrink-0 text-sm text-muted-foreground">{date}</span>
    </div>
    {children}
  </div>
);

export default function ResumeView() {
  return (
    <div className="relative z-10 mx-auto min-h-screen max-w-3xl px-5 pb-24 pt-28 font-sans leading-relaxed text-muted-foreground">
      <Link
        href="/"
        className="mb-10 inline-flex items-center gap-2 text-sm transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver al portafolio
      </Link>

      <h1 className="text-3xl leading-tight text-foreground md:text-5xl">{config.fullName}</h1>
      <p className="mt-3 text-lg text-foreground">Desarrollador Full Stack · Cofundador de VSense</p>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
        <span>Hermosillo, Sonora, México</span>
        <a href={`mailto:${config.email}`} className={LINK}>{config.email}</a>
        <a href={config.social.github} target="_blank" rel="me noopener noreferrer" className={LINK}>GitHub</a>
        <a href={config.social.linkedin} target="_blank" rel="me noopener noreferrer" className={LINK}>LinkedIn</a>
      </p>
      <a
        href="/assets/cv/Josue-Martinez-CV.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 rounded-md bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
      >
        <Download className="h-4 w-4" />
        Descargar en PDF
      </a>

      <Section title="Perfil">
        <p>
          Desarrollador full stack con especial interés en bases de datos y en el
          desarrollo de software de extremo a extremo. Disfruto traducir
          necesidades del negocio en modelos de datos claros y llevarlos hasta una
          aplicación funcional, cuidando el detalle desde el backend hasta la
          interfaz y el despliegue. En 2026 cofundé VSense y participé en tres
          competencias de tecnología, con proyectos de hardware con IA, pagos
          digitales y videojuegos.
        </p>
      </Section>

      <Section title="Experiencia laboral">
        {EXPERIENCE.map((job) => (
          <Entry key={job.title} title={job.title} date={job.date}>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {job.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Entry>
        ))}
      </Section>

      <Section title="Competencias y proyectos">
        {COMPETITIONS.map((c) => (
          <Entry key={c.title} title={c.title} date={c.date}>
            <p className="mt-2">
              <Link href={c.post} className={LINK}>{c.project}</Link>: {c.text}
              {c.url && (
                <>
                  {" "}
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className={LINK}>Ver en el concurso</a>.
                </>
              )}
            </p>
          </Entry>
        ))}
      </Section>

      <Section title="Educación">
        <Entry title="Ingeniería en Sistemas de Información" date="2024 – Actualidad">
          <p className="mt-1">Universidad de Sonora (UNISON) · Egreso estimado: 2028</p>
        </Entry>
      </Section>

      <Section title="Certificaciones">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Capacitación AI-SED 2026: diseño de PCB e IA — 50 h ·{" "}
            <a href="/assets/certificados/ai-sed-2026-capacitacion.pdf" target="_blank" rel="noopener noreferrer" className={LINK}>Ver certificado</a>
          </li>
          <li>
            Intermediate SQL — DataCamp · 4 h ·{" "}
            <a href="https://www.datacamp.com/completed/statement-of-accomplishment/course/1d40082c675923f87e44f798b7666233334bbb51" target="_blank" rel="noopener noreferrer" className={LINK}>Verificar</a>
          </li>
          <li>
            Introduction to Python — DataCamp · 4 h ·{" "}
            <a href="https://www.datacamp.com/completed/statement-of-accomplishment/course/1c7628c179a70b8fa4c07936babae6ac571c857f" target="_blank" rel="noopener noreferrer" className={LINK}>Verificar</a>
          </li>
        </ul>
      </Section>

      <Section title="Habilidades">
        <dl className="space-y-2">
          {SKILLS.map(([name, list]) => (
            <div key={name}>
              <dt className="inline font-semibold text-foreground">{name}: </dt>
              <dd className="inline">{list}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </div>
  );
}
