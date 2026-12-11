import { ASSETS, PROCESS_STEPS, SERVICES, SITE_SETTINGS } from '../data/siteData';
import { Icon } from './Icon';

export function HeroSection() {
  return (
    <section className="hero" id="home" aria-labelledby="heroTitle">
      <div className="wrap">
        <div>
          <span className="eyebrow">{SITE_SETTINGS.heroEyebrow}</span>
          <h1 id="heroTitle">
            {SITE_SETTINGS.heroTitlePrefix} <em>{SITE_SETTINGS.heroTitleAccent}</em>
          </h1>
          <p className="lead">{SITE_SETTINGS.heroSub}</p>

          <div className="ctas">
            <a className="btn btn-p" href="#contact">
              {SITE_SETTINGS.heroCta} <Icon name="arrow" size={18} />
            </a>
            <a className="btn btn-o" href="#services">
              {SITE_SETTINGS.heroCta2}
            </a>
          </div>

          <div className="facts">
            <div>
              <b>{SERVICES.length}</b>
              <span>Service lines</span>
            </div>
            <div>
              <b>{PROCESS_STEPS.length}</b>
              <span>Phase delivery method</span>
            </div>
            <div>
              <b>3</b>
              <span>Sectors: business, government, academia</span>
            </div>
          </div>
        </div>

        <div className="hero-art">
          <img
            className="hlogo"
            src={ASSETS.heroArt}
            alt="Illustration of an analytics dashboard with a trend line, bar chart, and a highlighted decision signal"
            width={600}
            height={500}
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
