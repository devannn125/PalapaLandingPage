import { SERVICES } from '../data/siteData';
import { Icon } from './Icon';

interface ServicesSectionProps {
  onPickService: (serviceTitle: string) => void;
}

export function ServicesSection({ onPickService }: ServicesSectionProps) {
  return (
    <section className="sec services" id="services" aria-labelledby="svcT">
      <div className="wrap">
        <div className="sec-h center" data-reveal>
          <span className="orn" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 14 14">
              <path d="M7 0 L14 7 L7 14 L0 7Z" fill="#40E0D0" />
            </svg>
          </span>
          <span className="eyebrow">Services</span>
          <h2 id="svcT">Five ways we make data useful</h2>
          <p>
            Analytics consulting is our core. Platforms, AI, strategy, and training support it, and
            each can start small.
          </p>
        </div>

        <div className="svc">
          {SERVICES.map((svc) => (
            <article key={svc.id} data-reveal>
              <div className="si">
                <Icon name={svc.icon} size={28} />
              </div>
              <h3>{svc.title}</h3>
              <p>{svc.desc}</p>
              {svc.items.length > 0 && (
                <ul aria-label="Includes">
                  {svc.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              <a
                className="more"
                href="#contact"
                onClick={() => onPickService(svc.title)}
              >
                Discuss this service <Icon name="arrow" size={18} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
