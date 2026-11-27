import { Figure } from "@/components/shared/Figure";
import type { SectionProps } from "./types";

/** Friday morning: the family business, and the meeting that plans the weekend. */
export function OmiFarm({ t }: SectionProps) {
  const o = t.now.omi;
  const omi = t.clients.items.find((c) => c.id === "omi");
  return (
    <section className="omi section" aria-labelledby="omi-title">
      <div className="container omi-grid">
        <div className="omi-text">
          <h2 id="omi-title" className="h2">
            {o.title}
          </h2>
          <p className="intro">{o.body}</p>
          {omi?.urlLabel && (
            <a className="btn btn-primary" href={omi.url} rel="noopener">
              {omi.urlLabel}
            </a>
          )}
        </div>
        <Figure t={t} id="siteOmi" sizes="(min-width: 60rem) 58vw, 100vw" className="omi-shot" />
      </div>
    </section>
  );
}
