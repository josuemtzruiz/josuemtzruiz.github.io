import JsonLd from "@/components/json-ld";
import { pageMetadata, resumeJsonLd } from "@/lib/seo";
import ResumeView from "./resume-view";

export const metadata = pageMetadata({
  title: "Currículum",
  description:
    "Currículum de Josué Ignacio Martínez Ruiz, desarrollador full stack en Hermosillo, Sonora: experiencia, competencias, educación y habilidades. Descárgalo en PDF.",
  path: "/resume/",
  type: "profile",
});

export default function ResumePage() {
  return (
    <>
      <JsonLd data={resumeJsonLd()} />
      <ResumeView />
    </>
  );
}
