import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent, isLocale } from "@/content/site";
import { alternates } from "@/lib/i18n";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Figure } from "@/components/shared/Figure";
import { NowLine } from "@/components/now/NowLine";
import { Week } from "@/components/now/Week";
import { FridayNight } from "@/components/now/FridayNight";
import "./now.css";

// Prototype of the "aquí y ahora" direction: hero, the week, one Friday.
export async function generateMetadata({ params }: PageProps<"/[lang]/ahora">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: getContent(lang).now.metaTitle,
    robots: { index: false, follow: false },
    alternates: alternates(lang, "/ahora"),
  };
}

export default async function NowPage({ params }: PageProps<"/[lang]/ahora">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getContent(lang);
  const h = t.hero;

  return (
    <div className="stage-page">
      <SiteHeader t={t} lang={lang} path="/ahora" />
      <main id="main" tabIndex={-1}>
        <section className="now-hero" aria-labelledby="now-title">
          <Figure t={t} id="maestroAudience" sizes="100vw" eager caption={false} className="now-hero-photo" />
          <div className="now-hero-scrim" aria-hidden="true" />
          <div className="container now-hero-content">
            <NowLine t={t.now} lang={lang} />
            <div className="now-brand">
              <h1 id="now-title" className="now-h1">
                {h.brand}
              </h1>
              <p className="now-tagline">{h.tagline}</p>
              <div className="actions">
                <a className="btn btn-gel" href="#semana">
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

        <section id="semana" className="now-week" aria-labelledby="week-title">
          <div className="container">
            <h2 id="week-title" className="now-h2">
              {t.now.weekTitle}
            </h2>
            <Week t={t.now} />
          </div>
        </section>

        <FridayNight t={t} />
      </main>
      <footer id="contact" className="now-footer">
        <div className="container">
          <p>{t.ui.footer}</p>
          <p>{t.media.credits}</p>
        </div>
      </footer>
    </div>
  );
}
