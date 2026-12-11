import { ASSETS, NAV_ITEMS, SERVICES, SITE_SETTINGS } from '../data/siteData';

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div>
          <span className="flogo">
            <img
              src={ASSETS.logo}
              alt="Palapa Digital"
              width={164}
              height={56}
              loading="lazy"
            />
          </span>
          <p style={{ marginTop: 16, maxWidth: 340 }}>{SITE_SETTINGS.heroSub}</p>
          <p
            style={{
              marginTop: 10,
              fontFamily: 'var(--font-heading)',
              color: 'var(--color-imperial-gold)',
            }}
          >
            Making Data Matter.
          </p>
        </div>

        <div>
          <h4>Company</h4>
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Services</h4>
          <ul>
            {SERVICES.map((svc) => (
              <li key={svc.id}>
                <a href="#services">{svc.title}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul>
            {SITE_SETTINGS.email && (
              <li>
                <a href={`mailto:${SITE_SETTINGS.email}`} translate="no">
                  {SITE_SETTINGS.email}
                </a>
              </li>
            )}
            {SITE_SETTINGS.phone && (
              <li>
                <a href={`tel:${SITE_SETTINGS.phone.replace(/[^+\d]/g, '')}`}>
                  {SITE_SETTINGS.phone}
                </a>
              </li>
            )}
            {SITE_SETTINGS.address && <li>{SITE_SETTINGS.address}</li>}
            <li>
              <a href="#contact">Send a brief</a>
            </li>
          </ul>
        </div>

        <div className="copy">
          <span>
            © {new Date().getFullYear()} Palapa Digital. All rights reserved.{' '}
            {SITE_SETTINGS.company && <span translate="no">{SITE_SETTINGS.company}</span>}
          </span>
        </div>
      </div>
    </footer>
  );
}
