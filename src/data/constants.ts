// thoda zada ts ho gya idhar
export enum SkillNames {
  JS = "js",
  HTML = "html",
  CSS = "css",
  REACT = "react",
  TAILWIND = "tailwind",
  SUPABASE = "supabase",
  POSTGRES = "postgres",
  MYSQL = "mysql",
  PYTHON = "python",
  JAVA = "java",
  CSHARP = "csharp",
  PHP = "php",
  GIT = "git",
  GITHUB = "github",
  UNITY = "unity",
  ASTRO = "astro",
  PROTEUS = "proteus",
  LINUX = "linux",
  DOCKER = "docker",
  VERCEL = "vercel",
}
export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
};
export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.JS]: {
    id: 1,
    name: "js",
    label: "JavaScript",
    shortDescription: "El lenguaje que da vida a la web desde 1995. 💯🚀",
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  [SkillNames.HTML]: {
    id: 3,
    name: "html",
    label: "HTML",
    shortDescription: "La base de toda la web, el abuelo del internet. 💀🔥",
    color: "#e34c26",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  [SkillNames.CSS]: {
    id: 4,
    name: "css",
    label: "CSS",
    shortDescription: "Dando estilo y diseño a la web. 💁‍♂️🔥",
    color: "#563d7c",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  [SkillNames.REACT]: {
    id: 5,
    name: "react",
    label: "React",
    shortDescription:
      "Componentes, estado y hooks: la biblioteca que lo compone todo. ⚛️🔥",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  [SkillNames.TAILWIND]: {
    id: 8,
    name: "tailwind",
    label: "Tailwind",
    shortDescription: "Clases utilitarias para estilizar a toda velocidad. 🌪️🔥",
    color: "#38bdf8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  },
  [SkillNames.SUPABASE]: {
    id: 26,
    name: "supabase",
    label: "Supabase",
    shortDescription: "Backend open source con Postgres por dentro. 🟢⚡",
    color: "#3ecf8e",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg",
  },
  [SkillNames.POSTGRES]: {
    id: 11,
    name: "postgres",
    label: "PostgreSQL",
    shortDescription: "SQL pero elegante y potente. 💅🐘",
    color: "#336791",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  [SkillNames.MYSQL]: {
    id: 32,
    name: "mysql",
    label: "MySQL",
    shortDescription: "La base de datos relacional más popular. 🐬",
    color: "#4479A1",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  },
  [SkillNames.PYTHON]: {
    id: 27,
    name: "python",
    label: "Python",
    shortDescription: "El lenguaje versátil para scripts, datos y backend. 🐍",
    color: "#3776AB",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  [SkillNames.JAVA]: {
    id: 28,
    name: "java",
    label: "Java",
    shortDescription: "Lenguaje robusto y multiplataforma. ☕",
    color: "#ED8B00",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  },
  [SkillNames.CSHARP]: {
    id: 29,
    name: "csharp",
    label: "C#",
    shortDescription: "El lenguaje de Microsoft para aplicaciones y backend. 🟣",
    color: "#68217A",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
  },
  [SkillNames.PHP]: {
    id: 31,
    name: "php",
    label: "PHP",
    shortDescription: "El lenguaje clásico del backend web. 🐘",
    color: "#777BB4",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
  },
  [SkillNames.GIT]: {
    id: 13,
    name: "git",
    label: "Git",
    shortDescription: "El guardaespaldas de tu código. 🕵️‍♂️🔄",
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  [SkillNames.GITHUB]: {
    id: 14,
    name: "github",
    label: "GitHub",
    shortDescription: "Colaboración y control de versiones. 🐙",
    color: "#000000",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
  [SkillNames.UNITY]: {
    id: 16,
    name: "unity",
    label: "Unity",
    shortDescription: "Motor de videojuegos; con él hicimos Signal Lost. 🎮🚀",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unity/unity-original.svg",
  },
  [SkillNames.ASTRO]: {
    id: 17,
    name: "astro",
    label: "Astro",
    shortDescription: "Sitios rápidos y ligeros, casi sin JavaScript. 🪐⚡",
    color: "#ff5d01",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/astro/astro-original.svg",
  },
  [SkillNames.PROTEUS]: {
    id: 18,
    name: "proteus",
    label: "Proteus",
    shortDescription: "Simulación de circuitos; ahí probamos Zahorí. 🔌💧",
    color: "#1e90ff",
    icon: "/assets/logos/proteus.png",
  },
  [SkillNames.LINUX]: {
    id: 19,
    name: "linux",
    label: "Linux",
    shortDescription: "El sistema operativo de los servidores. 🔓🙌",
    color: "#fff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
  },
  [SkillNames.DOCKER]: {
    id: 20,
    name: "docker",
    label: "Docker",
    shortDescription: "Contenedores para desplegar en cualquier lado. 🐳🔥",
    color: "#2496ed",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  [SkillNames.VERCEL]: {
    id: 24,
    name: "vercel",
    label: "Vercel",
    shortDescription: "Deploy rápido de frontends. 🚀🌿",
    color: "#6cc24a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
  },
};

export type Experience = {
  id: number;
  startDate: string;
  endDate: string;
  title: string;
  company: string;
  url?: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 4,
    startDate: "2026",
    endDate: "Actual",
    title: "Cofundador",
    company: "VSense",
    url: "https://vsense.site/",
    description: [
      "Startup de Hermosillo que resuelve problemas reales con inteligencia artificial, fundada con cuatro compañeros de Ingeniería en Sistemas de Información.",
      "Desarrollamos Zahorí, un detector de fugas de agua (2.º lugar en AI-SED 2026), y lo presentamos a la Agencia Municipal de Desarrollo Económico de Hermosillo.",
      "Construimos un puente MCP para que la IA haga el layout de PCBs en Proteus, con verificación DRC y exportación a Gerber.",
    ],
    skills: [SkillNames.PROTEUS, SkillNames.GIT, SkillNames.GITHUB],
  },
  {
    id: 3,
    startDate: "2022",
    endDate: "Actual",
    title: "Desarrollador Full Stack",
    company: "SEscolar",
    url: "https://sescolar.com/",
    description: [
      "Desarrollo módulos completos de un sistema de control escolar para universidades, desde la base de datos y el código hasta el despliegue y las pruebas.",
      "A cargo de la mayor parte del desarrollo de horarios automáticos, EnglishMAX (plataforma de inglés), bolsa de trabajo, educación continua y simuladores.",
      "Conocimiento de la operación y el modelo de datos de las universidades tecnológicas: cuatrimestres, estadías, calificaciones y documentos oficiales.",
      "Principales tecnologías: C# y MySQL, con consultas SQL complejas.",
    ],
    skills: [SkillNames.CSHARP, SkillNames.MYSQL],
  },
  {
    id: 2,
    startDate: "2024",
    endDate: "Actual",
    title: "Ingeniería en Sistemas de Información",
    company: "Universidad de Sonora",
    description: [
      "Estudiante de Ingeniería en Sistemas de Información en la Universidad de Sonora (UNISON).",
      "Proyectos académicos de desarrollo de software, bases de datos y estructuras de datos.",
      "Competencias en 2026: 2.º lugar en AI-SED, Top 82 del Hackatón México y NASA Space Apps Challenge en Phoenix.",
      "Tecnologías: Java, Python, C#, VB, SQL y PostgreSQL.",
    ],
    skills: [
      SkillNames.POSTGRES,
      SkillNames.GIT,
      SkillNames.GITHUB,
      SkillNames.REACT,
    ],
  },
];

export type Achievement = {
  id: string;
  result: string;
  medal: "silver" | "top" | "participation";
  event: string;
  eventUrl: string;
  date: string;
  place: string;
  /** Exactly three, shown side by side. */
  facts: { value: string; label: string }[];
  summary: string;
  image: string;
  imageAlt: string;
  /** Certificates and official results only: demos belong in the project. */
  proofs: { label: string; href: string }[];
  post: string;
};

const CERT = "/assets/certificados";

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "ai-sed-2026",
    result: "2.º lugar",
    medal: "silver",
    event: "AI-SED 2026 · AI Smart Electronic Design",
    eventUrl: "https://www.sapiex.com.mx/es/challenges/ai-sed/2026/",
    date: "Nov 2026",
    place: "Hermosillo, Sonora",
    facts: [
      { value: "119", label: "equipos inscritos" },
      { value: "1.º de 31", label: "con los jueces" },
      { value: "$15,000", label: "MXN de premio" },
    ],
    summary:
      "Con Zahorí, un detector de fugas de agua para Hermosillo. Somos cinco estudiantes de Sistemas, no de electrónica, y aun así diseñamos la placa completa: 4 capas y 81 componentes. De ahí nació VSense.",
    image: "/assets/logros/aised-2026-grupal-16x9.webp",
    imageAlt: "Equipo Chancitos en la premiación de AI-SED 2026",
    proofs: [{ label: "Reconocimiento", href: `${CERT}/ai-sed-2026-segundo-lugar.pdf` }],
    post: "/blogs/zahori-ai-sed-2026",
  },
  {
    id: "hackaton-mexico-2026",
    result: "Top 82 de 633",
    medal: "top",
    event: "Hackatón México 2026",
    eventUrl: "https://hackatonmexico.com/",
    date: "Nov – Dic 2026",
    place: "Nacional, en línea",
    facts: [
      { value: "633", label: "equipos de todo México" },
      { value: "13 %", label: "mejor clasificado" },
      { value: "1 mes", label: "para construirlo" },
    ],
    summary:
      "Con OwlParking, que vuelve digital un parquímetro de monedas con solo pegarle una calcomanía. Lo entregamos funcionando: cobros reales con CoDi, vista para el inspector y panel en vivo para el organismo.",
    image: "/assets/logros/owlparking-top-82.webp",
    imageAlt: "Calcomanía de OwlParking en un parquímetro con el resultado, Top 82 de 633, junto a la pantalla de pago",
    proofs: [
      { label: "Reconocimiento", href: `${CERT}/hackaton-mexico-2026-top100.pdf` },
      { label: "Resultados", href: "https://hackatonmexico.com/ganadores" },
      {
        label: "En el concurso",
        href: "https://pey.build/evento/hackaton-mexico-2026/proyecto/01M9S3W620H6K1EV4M86KBHXA5",
      },
    ],
    post: "/blogs/owlparking-hackaton-mexico",
  },
  {
    id: "nasa-space-apps-2026",
    result: "Galactic Problem Solver",
    medal: "participation",
    event: "NASA Space Apps Challenge 2026",
    eventUrl: "https://www.spaceappschallenge.org/2026/find-a-team/2isi/",
    date: "Nov 2026",
    place: "Phoenix, Arizona",
    facts: [
      { value: "2 días", label: "de desarrollo" },
      { value: "6", label: "integrantes" },
      { value: "En sede", label: "Arizona Science Center" },
    ],
    summary:
      "Con Signal Lost, un juego donde los niños reparan robots en la Luna y Marte con datos reales de la NASA. Programé los sistemas centrales y la Misión A, y lo mostramos en el museo de ciencias.",
    image: "/assets/projects-screenshots/signal-lost/asc-final-demo.jpg",
    imageAlt: "Equipo 2ISI con Signal Lost en el Arizona Science Center",
    proofs: [{ label: "Certificado", href: `${CERT}/nasa-space-apps-2026.pdf` }],
    post: "/blogs/signal-lost-nasa-space-apps",
  },
];

export const themeDisclaimers = {
  light: [
    "¡Advertencia: el modo claro emite una cantidad absurda de brillo!",
    "¡Cuidado: modo claro adelante! No intentes esto en casa.",
    "Solo profesionales entrenados soportan tanto brillo. Usa lentes de sol.",
    "Prepárate: el modo claro hará que todo brille más que tu futuro.",
    "Cambiando a modo claro... ¿Seguro que tus ojos están listos?",
  ],
  dark: [
    "¿Modo claro? Pensé que habías enloquecido... bienvenido de vuelta al lado oscuro.",
    "Cambiando a modo oscuro... ¿Cómo estuvo la vida en el lado claro?",
    "Modo oscuro activado. Gracias de corazón, y mis ojos también.",
    "Bienvenido de vuelta a las sombras. ¿Cómo estuvo por allá afuera?",
    "Modo oscuro activado. Por fin, alguien que entiende la verdadera sofisticación.",
  ],
};
