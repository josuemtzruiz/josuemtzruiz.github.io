import JsonLd from "@/components/json-ld";
import MainPage from "@/components/main-page";
import { config } from "@/data/config";
import { homeJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: config.title,
  absoluteTitle: true,
  description: config.description.long,
  path: "/",
  type: "profile",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <MainPage />
    </>
  );
}
