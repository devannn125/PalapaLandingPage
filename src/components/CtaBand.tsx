import { SITE_SETTINGS } from '../data/siteData';
import { Icon } from './Icon';

export function CtaBand() {
  return (
    <section className="band" aria-label="Call to action">
      <div className="wrap">
        <h2>{SITE_SETTINGS.bandTitle}</h2>
        <a className="btn btn-w" href="#contact">
          {SITE_SETTINGS.heroCta} <Icon name="arrow" size={18} />
        </a>
      </div>
    </section>
  );
}
