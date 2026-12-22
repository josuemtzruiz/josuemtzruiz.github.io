"use client";

import { useInView } from "motion/react";
import React, { useRef } from "react";
import { buttonVariants } from "../ui/button";
import { cn } from "@/lib/utils";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";
import Link from "next/link";

const BUTTONS = [
  {
    name: "GitHub",
    href: config.social.github,
    icon: <SiGithub size={24} role="presentation" aria-hidden className="pointer-events-none" />,
  },
  {
    name: "LinkedIn",
    href: config.social.linkedin,
    icon: <SiLinkedin size={24} role="presentation" aria-hidden className="pointer-events-none" />,
  },
];

const SocialMediaButtons = () => {
  const ref = useRef<HTMLDivElement>(null);
  const show = useInView(ref, { once: true });
  return (
    <div ref={ref} className="z-10">
      {show &&
        BUTTONS.map((button) => (
          <Link
            href={button.href}
            key={button.name}
            target="_blank"
            rel="me noopener noreferrer"
            aria-label={button.name}
            className={cn(buttonVariants({ variant: "ghost" }), "cursor-can-hover")}
          >
            {button.icon}
          </Link>
        ))}
    </div>
  );
};

export default SocialMediaButtons;
