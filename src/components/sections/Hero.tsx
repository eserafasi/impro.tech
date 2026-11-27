import { Suspense } from "react";
import { connection } from "next/server";
import { Figure } from "@/components/shared/Figure";
import { NowLine } from "@/components/now/NowLine";
import type { SectionProps } from "./types";

/**
 * Here and now: the audience of Maestro holding up their phone lights, and
 * the time in Bogotá with what im-pro.tech is doing at this moment.
 */
export function Hero({ t, lang }: SectionProps) {
  const h = t.hero;
  return (
    <section className="now-hero" aria-labelledby="hero-title">
      <Figure t={t} id="maestroAudience" sizes="100vw" eager caption={false} className="now-hero-photo" />
      <div className="now-hero-scrim" aria-hidden="true" />
      <div className="container now-hero-content">
        <Suspense fallback={<NowLine t={t.now} lang={lang} />}>
          <NowLineAtRequest t={t} lang={lang} />
        </Suspense>
        <div className="now-brand">
          <h1 id="hero-title" className="now-h1">
            <span className="now-h1-brand">{h.brand}</span>
            <span className="now-tagline">{h.tagline}</span>
          </h1>
          <div className="actions">
            <a className="btn btn-gel" href="#work">
              {h.ctaWork}
            </a>
            <a className="btn btn-ghost" href="#contact">
              {h.ctaContact}
            </a>
          </div>
        </div>
      </div>
      <p className="now-caption">{t.media.maestroAudience.caption}</p>
    </section>
  );
}

/**
 * The time is read at request time on the server, so the clock arrives in the
 * HTML (no wait for JavaScript); the client keeps it ticking from there.
 */
async function NowLineAtRequest({ t, lang }: SectionProps) {
  await connection();
  return <NowLine t={t.now} lang={lang} initial={new Date().toISOString()} />;
}
