import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const FOCUS = [
  {
    title: "Bases de datos",
    desc: "SQL, PostgreSQL y MySQL: modelado relacional y diseño de datos.",
  },
  {
    title: "Desarrollo web",
    desc: "Next.js, React, C# y .NET para aplicaciones completas.",
  },
  {
    title: "IA y hardware",
    desc: "IA aplicada al diseño de PCBs y sensores con VSense.",
  },
];

const AboutSection = () => {
  return (
    <SectionWrapper id="about" className="relative max-w-5xl mx-auto px-4 pt-28 pb-24 md:pt-36 md:pb-32">
      <SectionHeader
        id="about"
        title="Sobre mí"
        desc="Quién soy y qué me apasiona."
        className="static mb-16"
      />
      <Card className="bg-white/70 dark:bg-black/70 backdrop-blur-sm rounded-xl">
        <CardHeader>
          <CardTitle className="text-2xl">Desarrollador Full Stack</CardTitle>
          <CardDescription>
            Bases de datos, desarrollo web e IA aplicada
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-muted-foreground leading-relaxed">
            Soy {config.fullName}, desarrollador full stack con especial interés en
            las bases de datos. Trabajo desde 2022 en{" "}
            <a
              href="https://sescolar.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline underline-offset-2"
            >
              SEscolar
            </a>
            , un sistema de control escolar para universidades, donde abarco desde el código y el
            modelado de datos hasta el despliegue y las pruebas. Actualmente
            estudio Ingeniería en Sistemas de Información en la Universidad de
            Sonora.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Soy cofundador de{" "}
            <a
              href="https://vsense.site/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline underline-offset-2"
            >
              VSense
            </a>
            , donde creamos Zahorí, un detector de fugas de agua que ganó el
            2.º lugar en AI-SED 2026. En 2026 también quedé en el Top 82 del
            Hackatón México con OwlParking y participé en NASA Space Apps
            Challenge en Phoenix con Signal Lost.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Trabajo con C#, .NET, SQL, PostgreSQL, Next.js, React, Java, Python
            y Unity. Disfruto resolver problemas de datos y construir software
            completo, del frontend a la base de datos.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {FOCUS.map((f) => (
              <div
                key={f.title}
                className="rounded-lg border border-border bg-background/50 p-4"
              >
                <h3 className="font-semibold text-foreground mb-1">
                  {f.title}
                </h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </SectionWrapper>
  );
};

export default AboutSection;
