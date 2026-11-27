import { Figure } from "@/components/shared/Figure";
import type { SectionProps } from "./types";

/** The weekend: the shows themselves, one wide frame and two beneath. */
export function Shows({ t }: SectionProps) {
  const s = t.now.shows;
  return (
    <section className="shows section" aria-labelledby="shows-title">
      <div className="container">
        <div className="section-head split-head">
          <h2 id="shows-title" className="h2">
            {s.title}
          </h2>
          <p className="intro">{s.intro}</p>
        </div>
        <div className="shows-grid">
          <Figure t={t} id="maestroBows" sizes="(min-width: 60rem) 1100px, 100vw" className="shows-wide" />
          <Figure t={t} id="reunionCast" sizes="(min-width: 60rem) 66vw, 100vw" className="shows-a" />
          <Figure t={t} id="rafaNata777" sizes="(min-width: 60rem) 33vw, 100vw" className="shows-b" />
        </div>
      </div>
    </section>
  );
}
