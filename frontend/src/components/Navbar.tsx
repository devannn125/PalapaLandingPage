import { useEffect, useState } from 'react';
import { ASSETS, NAV_ITEMS, SITE_SETTINGS } from '../data/siteData';
import { Icon } from './Icon';

interface NavbarProps {
  activeSection: string;
  scrolled: boolean;
}

export function Navbar({ activeSection, scrolled }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}`} id="nav">
      <div className="wrap">
        <a className="logo" href="#home" aria-label="Palapa Digital home">
          <img
            src={ASSETS.logo}
            alt="Palapa Digital"
            width={141}
            height={48}
            translate="no"
          />
        </a>

        <nav aria-label="Main">
          <ul id="navList" className={menuOpen ? 'open' : ''}>
            {NAV_ITEMS.map((item) => {
              const targetId = item.href.replace(/^#/, '');
              const isActive = activeSection === targetId;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={isActive ? 'on' : undefined}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <a className="btn btn-p sm" href="#contact">
          {SITE_SETTINGS.heroCta}
        </a>

        <button
          type="button"
          className="menu"
          id="menuBtn"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="navList"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <Icon name={menuOpen ? 'x' : 'menu'} size={24} />
        </button>
      </div>
      <span className="nav-progress" aria-hidden="true" />
    </header>
  );
}
