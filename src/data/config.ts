const config = {
  title: "Josué Martínez Ruiz | Desarrollador Full Stack",
  description: {
    long: "Portafolio de Josué Martínez Ruiz, desarrollador full stack y cofundador de VSense en Hermosillo, Sonora. 2.º lugar en AI-SED 2026, Top 100 del Hackatón México 2026 y participante de NASA Space Apps 2026. Proyectos web, hardware con IA, videojuegos y más.",
    short:
      "Josué Martínez Ruiz, desarrollador full stack y cofundador de VSense. Proyectos, logros y contacto.",
  },
  keywords: [
    "Josué Martínez",
    "Josué Martínez Ruiz",
    "Josué Ignacio Martínez Ruiz",
    "VSense",
    "Zahorí",
    "AI-SED 2026",
    "NASA Space Apps Challenge",
    "Hackatón México",
    "Universidad de Sonora",
    "UNISON",
    "Hermosillo",
    "C#",
    ".NET",
    "Unity",
    "portfolio",
    "developer",
    "desarrollador",
    "web development",
    "Java",
    "Python",
    "JavaScript",
    "Next.js",
    "React",
    "Flask",
    "SQL",
  ],
  author: "Josué Martínez",
  fullName: "Josué Ignacio Martínez Ruiz",
  email: "josuemtzruiz@icloud.com",
  site: "https://lalocarrito.github.io",

  // for github stars button
  githubUsername: "Lalocarrito",
  githubRepo: "lalocarrito.github.io",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    linkedin: "https://www.linkedin.com/in/josuemtzruiz/",
    github: "https://github.com/Lalocarrito",
  },
};
export { config };
