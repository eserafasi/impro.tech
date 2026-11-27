import { notFound } from "next/navigation";
import { getContent, isLocale } from "@/content/site";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Hero } from "@/components/sections/Hero";
import { Week } from "@/components/now/Week";
import { Chapter } from "@/components/now/Chapter";
import { FridayNight } from "@/components/now/FridayNight";
import { Clients } from "@/components/sections/Clients";
import { Services } from "@/components/sections/Services";
import { OpenImpro } from "@/components/sections/OpenImpro";
import { BuiltOnSupabase } from "@/components/sections/BuiltOnSupabase";
import { OmiFarm } from "@/components/sections/OmiFarm";
import { CaseInspira } from "@/components/sections/CaseInspira";
import { Shows } from "@/components/sections/Shows";
import { Founder } from "@/components/sections/Founder";
import { Contact } from "@/components/sections/Contact";

/**
 * Aquí y ahora: the page is one week at im-pro.tech. The hero says what time
 * it is in Bogotá and what is happening; the week strip lights up the moment;
 * each chapter shows the real systems behind that moment.
 */
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getContent(lang);
  const props = { t, lang };

  return (
    <div className="stage-page">
      <SiteHeader t={t} lang={lang} path="/" home />
      <main id="main" tabIndex={-1}>
        <Hero {...props} />

        <section id="work" className="now-week" aria-labelledby="week-title">
          <div className="container">
            <h2 id="week-title" className="now-h2">
              {t.now.weekTitle}
            </h2>
            <Week t={t.now} />
          </div>
        </section>

        <Chapter t={t} slot="mon">
          <Clients {...props} />
        </Chapter>
        <Chapter t={t} slot="build">
          <Services {...props} />
          <OpenImpro {...props} />
        </Chapter>
        <Chapter t={t} slot="thu">
          <BuiltOnSupabase {...props} />
        </Chapter>
        <Chapter t={t} slot="friAm">
          <OmiFarm {...props} />
        </Chapter>
        <Chapter t={t} slot="friPm">
          <FridayNight t={t} />
          <CaseInspira {...props} />
        </Chapter>
        <Chapter t={t} slot="weekend">
          <Shows {...props} />
        </Chapter>

        <Founder {...props} />
      </main>
      <Contact {...props} />
    </div>
  );
}
