import { realChat, type SiteContent } from "@/content/site";
import { Figure } from "@/components/shared/Figure";

type Props = { t: SiteContent };

/** One real Friday, from the first WhatsApp message to the door. */
export function FridayNight({ t }: Props) {
  const f = t.now.friday;
  const [write, answer, paid, doors] = f.steps;
  return (
    <section className="friday" aria-labelledby="friday-title">
      <div className="container friday-grid">
        <div className="friday-sticky">
          <h2 id="friday-title" className="friday-time">
            {f.title}
          </h2>
          <p className="friday-intro">{f.intro}</p>
        </div>

        <ol className="friday-steps">
          <li className="friday-step">
            <Step step={write} />
            <div className="chat" role="group" aria-label={f.chatLabel} lang="es">
              {realChat.map((m, i) => (
                <p key={i} className={`bubble bubble-${m.from}`}>
                  <span className="bubble-who">{m.from === "bot" ? f.bot : f.customer}, 6:30 p. m.</span>
                  {m.text}
                </p>
              ))}
            </div>
          </li>
          <li className="friday-step">
            <Step step={answer} />
          </li>
          <li className="friday-step">
            <Step step={paid} />
            <figure className="ticket-real">
              <Figure t={t} id="ticketConfirmed" sizes="(min-width: 60rem) 26rem, 90vw" caption={false} />
              <figcaption>{f.ticketCaption}</figcaption>
            </figure>
          </li>
          <li className="friday-step">
            <Step step={doors} />
            <Figure t={t} id="stage777" sizes="(min-width: 60rem) 50vw, 100vw" className="friday-photo" />
          </li>
        </ol>
      </div>
    </section>
  );
}

function Step({ step }: { step: { time: string; title: string; body?: string } }) {
  return (
    <div className="step-head">
      <p className="step-time num">{step.time}</p>
      <h3 className="step-title">{step.title}</h3>
      {step.body && <p className="step-body">{step.body}</p>}
    </div>
  );
}
