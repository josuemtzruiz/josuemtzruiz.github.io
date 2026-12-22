"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import Particles from "@/components/Particles";
import MotionNudge from "@/components/motion-nudge";
import DomainNotice from "@/components/domain-notice";
import { usePerfProfile } from "@/hooks/use-perf-profile";

const RemoteCursors = dynamic(() => import("@/components/realtime/remote-cursors"), { ssr: false });
const EasterEggs = dynamic(() => import("@/components/easter-eggs"), { ssr: false });
const ElasticCursor = dynamic(() => import("@/components/ui/ElasticCursor"), { ssr: false });
const RadialMenu = dynamic(() => import("@/components/radial-menu/index"), { ssr: false });

export default function AppOverlays() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  // The résumé route disables the elastic cursor (keeps the particle bg).
  const isResume = pathname?.startsWith("/resume") ?? false;

  const { particleCount, maxDpr, disableDecorative } = usePerfProfile();

  return (
    <>
      {particleCount > 0 && (
        <Particles
          className="fixed inset-0 -z-10 animate-fade-in"
          quantity={particleCount}
          maxDpr={maxDpr}
        />
      )}
      {isHome && process.env.NEXT_PUBLIC_WS_URL && <RemoteCursors />}
      {!disableDecorative && <EasterEggs />}
      {!isResume && !disableDecorative && <ElasticCursor />}
      {isHome && <RadialMenu />}
      {isHome && <MotionNudge />}
      <DomainNotice />
    </>
  );
}
