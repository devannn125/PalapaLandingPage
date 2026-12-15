// Base URL of the Laravel backend, set in frontend/.env (see .env.example).
const API_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:8000').replace(/\/+$/, '');

export interface ContactPayload {
  name: string;
  email: string;
  org: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
  website: string;
  consent: boolean;
}

export type ContactResult =
  | { ok: true; message: string }
  | { ok: false; message: string; fieldErrors: Record<string, string> };

const NETWORK_ERROR =
  'We could not reach our server. Check your connection and try again, or email us directly.';

export async function submitContact(payload: ContactPayload): Promise<ContactResult> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    return { ok: false, message: NETWORK_ERROR, fieldErrors: {} };
  }

  const body = (await response.json().catch(() => ({}))) as {
    message?: string;
    errors?: Record<string, string[]>;
  };

  if (response.ok) {
    return { ok: true, message: body.message ?? '' };
  }

  // Laravel validation errors: { errors: { field: ["message", ...] } }
  const fieldErrors: Record<string, string> = {};
  for (const [field, messages] of Object.entries(body.errors ?? {})) {
    if (messages?.[0]) fieldErrors[field] = messages[0];
  }

  return {
    ok: false,
    message:
      response.status === 422
        ? 'Please check the highlighted fields.'
        : body.message || 'Something went wrong on our side. Please try again in a moment.',
    fieldErrors,
  };
}
