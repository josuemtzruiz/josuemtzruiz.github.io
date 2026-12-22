import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { buttonVariants } from "../ui/button";
import { BookOpen, File } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";

const HeroSection = () => {
  return (
    <SectionWrapper id="hero" noEntrance className={cn("relative w-full h-screen")}>
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "px-5 pt-28 sm:pb-16 md:p-20 lg:p-24 xl:p-28"
          )}
        >
          {/* The entrance is plain CSS (hero-in), so the name shows with the
              first paint instead of waiting for the JavaScript. */}
            <div className="flex flex-col">
              <div>
                <div className="hero-in">
                  <p
                    className={cn(
                      "md:self-start mt-4 font-medium text-md text-slate-500 dark:text-zinc-400",
                      "cursor-default sm:text-xl md:text-xl whitespace-nowrap bg-clip-text "
                    )}
                  >
                    Hola, soy
                    <br className="md:hidden" />
                  </p>
                </div>

                <div className="hero-in">
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <h1
                        className={cn(
                          "-ml-[6px] leading-none text-transparent text-slate-800 text-left",
                          "font-bold text-[min(15.2vw,4.5rem)] md:text-7xl lg:text-8xl xl:text-9xl",
                          "cursor-default text-edge-outline font-display "
                        )}
                      >
                        Josué <span className="sr-only">Ignacio </span>
                        <br />
                        Martínez<span className="sr-only"> Ruiz</span>
                      </h1>
                    </TooltipTrigger>
                    <TooltipContent
                      side="top"
                      className="dark:bg-white dark:text-black"
                    >
                      hay algo esperándote en las devtools
                    </TooltipContent>
                  </Tooltip>
                </div>
                {/* <div className="md:block hidden bg-gradient-to-r from-zinc-300/0 via-zinc-300/50 to-zinc-300/0 w-screen h-px animate-fade-right animate-glow" /> */}
                <div className="hero-in">
                  <p
                    className={cn(
                      "md:self-start md:mt-4 font-medium text-md text-slate-500 dark:text-zinc-400",
                      "cursor-default sm:text-xl md:text-xl sm:whitespace-nowrap bg-clip-text "
                    )}
                  >
                    Desarrollador Full Stack · Cofundador de VSense
                  </p>
                </div>
              </div>
              <div className="mt-8 flex flex-col gap-3 w-fit">
                <a
                  href="/assets/cv/Josue-Martinez-CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants(), "cursor-can-hover gap-2 w-full")}
                >
                  <File size={24} aria-hidden className="pointer-events-none" />
                  Currículum
                </a>
                <div className="md:self-start flex gap-3">
                  <Link href="/blogs" target="_blank" className={cn(buttonVariants({ variant: "outline" }), "cursor-can-hover gap-2")}>
                    <BookOpen size={18} aria-hidden className="pointer-events-none" />
                    Blog
                  </Link>
                  <div className="flex items-center h-full gap-2">
                    <Link
                      href={config.social.github}
                      target="_blank"
                      aria-label="GitHub de Josué Martínez"
                      className={cn(buttonVariants({ variant: "outline" }), "cursor-can-hover")}
                    >
                      <SiGithub size={24} role="presentation" aria-hidden className="pointer-events-none" />
                    </Link>
                    <Link
                      href={config.social.linkedin}
                      target="_blank"
                      aria-label="LinkedIn de Josué Martínez"
                      className={cn(buttonVariants({ variant: "outline" }), "cursor-can-hover")}
                    >
                      <SiLinkedin size={24} role="presentation" aria-hidden className="pointer-events-none" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
