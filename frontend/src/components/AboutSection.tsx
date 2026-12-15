import { ASSETS, SITE_SETTINGS } from '../data/siteData';
import { Icon } from './Icon';

export function AboutSection() {
  return (
    <section className="sec about" id="about" aria-labelledby="aboutT">
      <div className="wrap">
        <div className="about-img" data-reveal="left">
          <img
            src={ASSETS.porto3}
            alt="Illustration: data sources flowing into one model and dashboards"
            width={560}
            height={440}
            loading="lazy"
          />
          <img
            src={ASSETS.porto1}
            alt="Illustration: analytical report with a highlighted finding"
            width={500}
            height={400}
            loading="lazy"
          />
        </div>

        <div data-reveal="right">
          <span className="eyebrow">About Us</span>
          <h2 id="aboutT">{SITE_SETTINGS.aboutTitle}</h2>
          <p>{SITE_SETTINGS.aboutText}</p>
          <ul className="checks">
            {SITE_SETTINGS.aboutPoints.map((point) => (
              <li key={point} data-reveal>
                <Icon name="check" size={20} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
