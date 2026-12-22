import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { footer } from "./config";
import { Button } from "../ui/button";
import SocialMediaButtons from "../social/social-media-icons";
import { config } from "@/data/config";

// Footer renders inside a client component (SiteFrame), so this must stay a
// plain synchronous component: an async client component suspends on a new
// promise every render and can leave the page stuck behind the background.
function CopyrightYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}

function Footer() {
  // From the home page, other pages open in a new tab so visitors keep it.
  const isHome = usePathname() === "/";
  return (
    <footer className="flex w-full shrink-0 flex-col items-center gap-2 border-t border-border px-4 py-6 sm:flex-row md:px-6 sm:justify-between">
      <p className="relative z-10 text-xs text-gray-500 dark:text-gray-400">
        ©{" "}
        <CopyrightYear />{" "}
        {config.fullName}. Todos los derechos reservados. ·{" "}
        <a
          href="https://github.com/Naresh-Khatri/3d-portfolio"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-foreground"
        >
          Repo original
        </a>
      </p>
      <SocialMediaButtons />
      <nav className="flex flex-wrap justify-center sm:gap-6 z-10">
        {footer.map((link, index) => {
          const { title, href } = link;

          return (
            <Link
              className="text-xs underline-offset-4 hover:underline"
              href={href}
              key={`l_${index}`}
              target={isHome ? "_blank" : undefined}
            >
              <Button variant={"link"}>{title}</Button>
            </Link>
          );
        })}
      </nav>
    </footer>
  );
}

export default Footer;
