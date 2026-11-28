import { OFFER } from '../data/offer';
import { buildCheckoutUrl } from '../lib/checkout';
import { config } from '../lib/config';
import { track } from '../lib/tracking';
import { getUtms } from '../lib/utm';
import { Rich } from './Rich';

function Pending({ children = 'A confirmar' }: { children?: string }) {
  return <span className="pending">{children}</span>;
}

export function Offer() {
  const checkoutHref = config.checkoutUrl ? buildCheckoutUrl(config.checkoutUrl, getUtms()) : null;
  const place = [config.eventVenue, config.eventAddress].filter(Boolean).join(' · ');

  return (
    <section id="imersao" className="offer" aria-labelledby="offer-title">
      <h2 id="offer-title" className="offer-hook">
        {OFFER.hook}
      </h2>

      <div className="offer-product">
        <p className="eyebrow">Imersão presencial · {OFFER.city}</p>
        <h3 className="offer-name">{OFFER.name}</h3>
        <p className="offer-desc">{OFFER.description}</p>
      </div>

      <h4 className="block-title">O que você vai encontrar</h4>
      <ol className="pillars">
        {OFFER.pillars.map((p) => (
          <li key={p.name}>
            <strong>{p.name}:</strong> {p.text}
          </li>
        ))}
      </ol>

      <div className="deliverable">
        <p>
          <Rich text={OFFER.deliverable} />
        </p>
      </div>

      <dl className="details">
        <div>
          <dt>Local</dt>
          <dd>
            {OFFER.city}
            {place && (
              <>
                <br />
                <span className="detail-sub">{place}</span>
              </>
            )}
          </dd>
        </div>
        <div>
          <dt>Data e horário</dt>
          <dd>
            {config.eventDate ? (
              <>
                {config.eventDate}
                {config.eventTime && (
                  <>
                    <br />
                    <span className="detail-sub">{config.eventTime}</span>
                  </>
                )}
              </>
            ) : (
              <Pending />
            )}
          </dd>
        </div>
        <div>
          <dt>Ingresso</dt>
          <dd>
            {OFFER.price}
            {OFFER.originalPrice && (
              <>
                <br />
                <span className="detail-sub">
                  De <s>{OFFER.originalPrice}</s>
                </span>
              </>
            )}
          </dd>
        </div>
      </dl>

      {OFFER.speakers.length > 0 && (
        <div className="speakers">
          <h4 className="block-title">Palestrantes</h4>
          <ul>
            {OFFER.speakers.map((s) => (
              <li key={s.name}>
                {s.photoUrl && <img src={s.photoUrl} alt={s.name} loading="lazy" />}
                <div>
                  <strong>{s.name}</strong>
                  <span className="speaker-role">{s.role}</span>
                  {s.bio && <p>{s.bio}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {OFFER.testimonials.length > 0 && (
        <div className="testimonials">
          <h4 className="block-title">Quem já participou</h4>
          {OFFER.testimonials.map((t) => (
            <figure key={t.author}>
              <blockquote>“{t.quote}”</blockquote>
              <figcaption>
                {t.author}
                {t.role && `, ${t.role}`}
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {checkoutHref ? (
        <>
          <a
            className="btn btn-cta"
            href={checkoutHref}
            onClick={() =>
              track('CheckoutClick', {
                content_name: OFFER.name,
                value: 97.0,
                currency: 'BRL',
              })
            }
          >
            {OFFER.ctaLabel}
          </a>
          <p className="note offer-note">{OFFER.ctaNote}</p>
        </>
      ) : (
        <button type="button" className="btn btn-cta" disabled>
          {OFFER.ctaPendingLabel}
        </button>
      )}
    </section>
  );
}
