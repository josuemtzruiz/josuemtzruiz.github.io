import { ACHIEVEMENTS, type Achievement } from "@/data/constants";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { ArrowRight, Award, ExternalLink, FileText, Medal, Trophy } from "lucide-react";
import Link from "next/link";

const MEDALS: Record<Achievement["medal"], { icon: typeof Trophy; className: string }> = {
  silver: { icon: Trophy, className: "text-slate-500 dark:text-slate-300" },
  top: { icon: Medal, className: "text-amber-600 dark:text-amber-400" },
  participation: { icon: Award, className: "text-sky-600 dark:text-sky-400" },
};

/* Only the result and its proof live here. What each project does is in
   Proyectos, and how it went is in its blog post. */
const AchievementsSection = () => {
  return (
    <SectionWrapper id="achievements" className="flex flex-col items-center justify-center py-20 scroll-mt-16">
      <div className="w-full max-w-6xl px-4 md:px-8 mx-auto">
        <SectionHeader
          id="achievements"
          title="Logros"
          desc="Resultados en competencias de 2026, con su reconocimiento."
          className="static mb-12 md:mb-20 mt-0"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((achievement, index) => (
            <AchievementCard key={achievement.id} achievement={achievement} index={index} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

const AchievementCard = ({
  achievement,
  index,
}: {
  achievement: Achievement;
  index: number;
}) => {
  const { icon: MedalIcon, className: medalClass } = MEDALS[achievement.medal];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
      viewport={{ once: true, margin: "-50px" }}
      className={cn(
        "pointer-events-auto flex flex-col overflow-hidden rounded-xl",
        "bg-card text-card-foreground border border-border",
        "hover:border-primary/20 transition-colors duration-300 shadow-sm hover:shadow-md"
      )}
    >
      <div className="aspect-video overflow-hidden border-b border-border bg-muted/40">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={achievement.image}
          alt={achievement.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="flex items-start gap-2.5 font-display text-2xl leading-tight tracking-tight">
          <MedalIcon className={cn("mt-1 h-6 w-6 shrink-0", medalClass)} />
          {achievement.result}
        </h3>
        <p className="mt-2 font-semibold leading-snug">
          <a
            href={achievement.eventUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline underline-offset-2"
          >
            {achievement.event}
          </a>
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {achievement.date} · {achievement.place}
        </p>

        <dl className="my-5 grid grid-cols-3 gap-3 border-y border-border py-4">
          {achievement.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-0.5 text-xs leading-snug text-muted-foreground">{fact.label}</dt>
              <dd className="text-lg font-bold leading-tight">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <p className="mb-5 text-sm leading-relaxed text-muted-foreground">{achievement.summary}</p>

        <div className="mt-auto flex flex-wrap items-center gap-2">
          {achievement.proofs.map((proof) => {
            const Icon = proof.href.endsWith(".pdf") ? FileText : ExternalLink;
            return (
              <a
                key={proof.href}
                href={proof.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs font-medium transition-colors hover:bg-secondary"
              >
                <Icon className="h-3.5 w-3.5" />
                {proof.label}
              </a>
            );
          })}
          <Link
            href={achievement.post}
            target="_blank"
            className="group inline-flex items-center gap-1 px-1 py-1 text-xs font-medium hover:underline underline-offset-4"
          >
            Cómo fue
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default AchievementsSection;
