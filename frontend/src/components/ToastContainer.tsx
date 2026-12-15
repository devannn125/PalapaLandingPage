import { Icon } from './Icon';

export interface ToastItem {
  id: number;
  message: string;
}

export function ToastContainer({ toasts }: { toasts: ToastItem[] }) {
  return (
    <div className="toasts" aria-live="polite" role="status">
      {toasts.map((t) => (
        <div key={t.id} className="toast">
          <Icon name="check" size={18} />
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}
