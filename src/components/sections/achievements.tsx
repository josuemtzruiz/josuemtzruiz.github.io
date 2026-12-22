import { ACHIEVEMENTS, type Achievement, type AchievementLink } from "@/data/constants";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { Award, ExternalLink, FileText, Github, Medal, Trophy } from "lucide-react";

const MEDAL_STYLES: Record<Achievement["medal"], { icon: typeof Trophy; className: string }> = {
  silver: {
    icon: Trophy,
    className: "bg-slate-200 text-slate-900 dark:bg-slate-200 dark:text-slate-900",
  },
  top: {
    icon: Medal,
    className: "bg-amber-400 text-amber-950",
  },
  participation: {
    icon: Award,
    className: "bg-sky-500 text-white",
  },
};

const LINK_ICONS: Record<AchievementLink["kind"], typeof FileText> = {
  certificate: FileText,
  live: ExternalLink,
  code: Github,
  post: ExternalLink,
};

const AchievementsSection = () => {
  return (
    <SectionWrapper id="achievements" className="flex flex-col items-center justify-center py-20 scroll-mt-16">
      <div className="w-full max-w-6xl px-4 md:px-8 mx-auto">
        <SectionHeader
          id="achievements"
          title="Logros"
          desc="Competencias y hackatones en los que he participado."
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
  const medal = MEDAL_STYLES[achievement.medal];
  const MedalIcon = medal.icon;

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
      <div className="relative aspect-video overflow-hidden bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={achievement.image}
          alt={achievement.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
        <div
          className={cn(
            "absolute left-3 top-3 flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold shadow-md",
            medal.className
          )}
        >
          <MedalIcon className="h-4 w-4" />
          {achievement.result}
          {achievement.highlight && (
            <span className="font-medium opacity-80">· {achievement.highlight}</span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="space-y-1">
          <h3 className="text-lg font-bold leading-tight tracking-tight">
            {achievement.eventUrl ? (
              <a
                href={achievement.eventUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline underline-offset-2"
              >
                {achievement.event}
              </a>
            ) : (
              achievement.event
            )}
          </h3>
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <Badge variant="secondary" className="font-mono text-xs font-normal">
              {achievement.date}
            </Badge>
            <span>{achievement.place}</span>
          </div>
          <p className="text-sm">
            Proyecto: <span className="font-semibold">{achievement.project}</span>
          </p>
        </div>

        <ul className="list-disc list-outside ml-4 space-y-1.5 text-sm text-muted-foreground leading-relaxed">
          {achievement.description.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {achievement.links.map((link) => {
            const Icon = LINK_ICONS[link.kind];
            return (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs font-medium",
                  "hover:bg-secondary transition-colors"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {link.label}
              </a>
            );
          })}
        </div>
      </div>
    </motion.article>
  );
};

export default AchievementsSection;
