import { FAQS } from '../data/siteData';
import { Icon } from './Icon';

export function FaqSection() {
  if (FAQS.length === 0) return null;

  return (
    <section className="sec faq" id="faq" aria-labelledby="fqT">
      <div className="wrap">
        <div data-reveal="left">
          <span className="eyebrow">FAQ</span>
          <h2 id="fqT" style={{ fontSize: 'clamp(30px, 4vw, 44px)', margin: '12px 0 14px' }}>
            Questions before we start
          </h2>
          <p>
            Can’t find your answer? <a href="#contact">Send us a message</a>.
          </p>
        </div>

        <div>
          {FAQS.map((faq) => (
            <details key={faq.id} data-reveal>
              <summary>
                {faq.q}
                <Icon name="plus" size={22} />
              </summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
