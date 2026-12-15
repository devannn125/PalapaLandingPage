import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { Icon } from './Icon';

export interface DropdownOption {
  value: string;
  label: string;
  /** Short second line under the label. */
  hint?: string;
  /** Small visual shown in a chip before the label. */
  icon?: ReactNode;
}

interface DropdownProps {
  label: ReactNode;
  value: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
  /** Let the open list grow wider than the field (for long option labels). */
  wide?: boolean;
}

const LIST_MAX_HEIGHT = 400;

/**
 * Themed replacement for a native <select>, following the WAI-ARIA "select-only
 * combobox" pattern: focus stays on the combobox and the highlighted option is
 * announced through aria-activedescendant.
 *
 * Keys: ↑/↓ move (and open), Home/End jump, Enter/Space choose, Esc closes,
 * Tab closes, and typing letters jumps to the matching option.
 */
export function Dropdown({ label, value, options, onChange, wide = false }: DropdownProps) {
  const id = useId();
  const labelId = `${id}-label`;
  const listId = `${id}-list`;
  const optionId = (i: number) => `${id}-opt-${i}`;

  const rootRef = useRef<HTMLDivElement>(null);
  const comboRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typeahead = useRef({ text: '', timer: 0 });

  const selectedIndex = Math.max(
    0,
    options.findIndex((o) => o.value === value)
  );
  const selected = options[selectedIndex];

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(selectedIndex);
  const [openUp, setOpenUp] = useState(false);

  const openList = useCallback(
    (index = selectedIndex) => {
      // Open upward when there is not enough room below the field.
      const rect = comboRef.current?.getBoundingClientRect();
      if (rect) {
        const below = window.innerHeight - rect.bottom;
        setOpenUp(below < LIST_MAX_HEIGHT + 16 && rect.top > below);
      }
      setActive(index);
      setOpen(true);
    },
    [selectedIndex]
  );

  const choose = (index: number) => {
    const opt = options[index];
    if (opt) onChange(opt.value);
    setOpen(false);
    comboRef.current?.focus();
  };

  // Close when clicking anywhere outside.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  // Keep the highlighted option visible while moving with the keyboard.
  useEffect(() => {
    if (!open) return;
    document.getElementById(`${id}-opt-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [open, active, id]);

  const jumpByTyping = (char: string) => {
    const t = typeahead.current;
    window.clearTimeout(t.timer);
    t.text += char.toLowerCase();
    t.timer = window.setTimeout(() => (t.text = ''), 600);

    const start = open ? active : selectedIndex;
    const order = [...options.slice(start + 1), ...options.slice(0, start + 1)];
    const match = order.find((o) => o.label.toLowerCase().startsWith(t.text));
    if (!match) return;
    const index = options.indexOf(match);
    if (open) setActive(index);
    else onChange(match.value);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = options.length - 1;

    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        openList(e.key === 'ArrowUp' && !e.altKey ? Math.max(0, selectedIndex - 1) : selectedIndex);
        return;
      }
      if (e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        openList(e.key === 'Home' ? 0 : last);
        return;
      }
    } else {
      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setActive((i) => Math.min(last, i + 1));
          return;
        case 'ArrowUp':
          e.preventDefault();
          if (e.altKey) choose(active);
          else setActive((i) => Math.max(0, i - 1));
          return;
        case 'Home':
        case 'PageUp':
          e.preventDefault();
          setActive(0);
          return;
        case 'End':
        case 'PageDown':
          e.preventDefault();
          setActive(last);
          return;
        case 'Enter':
        case ' ':
          e.preventDefault();
          choose(active);
          return;
        case 'Escape':
          e.preventDefault();
          e.stopPropagation();
          setOpen(false);
          return;
        case 'Tab':
          setOpen(false);
          return;
      }
    }

    if (e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      jumpByTyping(e.key);
    }
  };

  return (
    <div
      ref={rootRef}
      className={`dd${open ? ' is-open' : ''}${openUp ? ' up' : ''}${wide ? ' dd-wide' : ''}`}
    >
      <span className="dd-label" id={labelId} onClick={() => comboRef.current?.focus()}>
        {label}
      </span>

      <div className="dd-field">
      <div
        ref={comboRef}
        className="in dd-btn"
        role="combobox"
        tabIndex={0}
        aria-labelledby={labelId}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? optionId(active) : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
      >
        {selected?.icon && <span className="dd-chip">{selected.icon}</span>}
        <span className="dd-value">{selected?.label}</span>
        <Icon name="down" size={18} className="dd-caret" />
      </div>

      <ul
        ref={listRef}
        className="dd-list"
        id={listId}
        role="listbox"
        aria-labelledby={labelId}
        tabIndex={-1}
        style={{ maxHeight: LIST_MAX_HEIGHT }}
      >
        {options.map((opt, i) => {
          const isSelected = i === selectedIndex;
          return (
            <li
              key={opt.value}
              id={optionId(i)}
              role="option"
              aria-selected={isSelected}
              className="dd-opt"
              data-active={open && i === active ? '' : undefined}
              style={{ '--i': i } as CSSProperties}
              onPointerMove={() => setActive(i)}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(i)}
            >
              {opt.icon && <span className="dd-chip">{opt.icon}</span>}
              <span className="dd-text">
                <span className="dd-name">{opt.label}</span>
                {opt.hint && <span className="dd-hint">{opt.hint}</span>}
              </span>
              <Icon name="check" size={18} className="dd-tick" />
            </li>
          );
        })}
      </ul>
      </div>
    </div>
  );
}

/** Three bars that fill up with the budget tier (0 = not sure). */
export function BudgetMeter({ level }: { level: number }) {
  return (
    <span className="dd-meter" aria-hidden="true">
      {[1, 2, 3].map((n) => (
        <i key={n} className={n <= level ? 'on' : undefined} />
      ))}
    </span>
  );
}
