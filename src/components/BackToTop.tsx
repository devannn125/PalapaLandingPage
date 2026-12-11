import { Icon } from './Icon';

export function BackToTop({ visible }: { visible: boolean }) {
  return (
    <a
      className={`totop${visible ? ' on' : ''}`}
      id="totop"
      href="#home"
      aria-label="Back to top"
    >
      <Icon name="up" size={20} />
    </a>
  );
}
