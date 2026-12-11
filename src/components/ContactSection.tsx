import { useEffect, useRef, useState, type FormEvent } from 'react';
import { BUDGET_OPTIONS, SERVICES, SITE_SETTINGS } from '../data/siteData';
import { Icon } from './Icon';

interface ContactSectionProps {
  selectedService: string;
  prefilledBrief: string;
  focusTrigger: number;
}

interface FormValues {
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

type FormErrors = Partial<Record<'name' | 'email' | 'phone' | 'message' | 'consent', string>>;

const INITIAL_FORM = (service: string, message: string): FormValues => ({
  name: '',
  email: '',
  org: '',
  phone: '',
  service: service || SERVICES[0].title,
  budget: BUDGET_OPTIONS[0],
  message,
  website: '',
  consent: false,
});

export function ContactSection({
  selectedService,
  prefilledBrief,
  focusTrigger,
}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>(() =>
    INITIAL_FORM(selectedService, prefilledBrief)
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (selectedService) {
      setSubmittedName(null);
      setValues((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  useEffect(() => {
    if (prefilledBrief) {
      setSubmittedName(null);
      setValues((prev) => ({ ...prev, message: prefilledBrief }));
    }
  }, [prefilledBrief]);

  useEffect(() => {
    if (focusTrigger > 0) {
      const timer = setTimeout(() => {
        nameRef.current?.focus({ preventScroll: true });
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [focusTrigger]);

  const updateField = <K extends keyof FormValues>(key: K, val: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: val }));
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    const name = values.name.trim();
    const email = values.email.trim();
    const phone = values.phone.trim();
    const message = values.message.trim();

    if (name.length < 2) {
      nextErrors.name = 'Enter your name so we know who to reply to.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      nextErrors.email = 'Enter a valid email, for example name@organization.go.id.';
    }
    if (phone && !/^[+\d][\d\s\-()]{7,}$/.test(phone)) {
      nextErrors.phone = 'Use digits only, for example 0812 3456 7890.';
    }
    if (message.length < 15) {
      nextErrors.message = 'Add a little more detail (at least 15 characters).';
    }
    if (!values.consent) {
      nextErrors.consent = 'Tick the box so we can contact you.';
    }

    setErrors(nextErrors);

    const firstInvalid = (['name', 'email', 'phone', 'message', 'consent'] as const).find(
      (k) => nextErrors[k]
    );
    if (firstInvalid) {
      const refMap = {
        name: nameRef,
        email: emailRef,
        phone: phoneRef,
        message: messageRef,
        consent: consentRef,
      };
      refMap[firstInvalid].current?.focus();
      return;
    }

    // Honeypot check
    if (values.website.trim()) return;

    const mailBody = [
      `Name: ${name}`,
      `Organization: ${values.org.trim()}`,
      `Phone: ${phone}`,
      `Service: ${values.service}`,
      `Budget: ${values.budget}`,
      '',
      message,
    ].join('\n');

    window.location.href = `mailto:${SITE_SETTINGS.email}?subject=${encodeURIComponent(
      `Project brief from ${name}`
    )}&body=${encodeURIComponent(mailBody)}`;

    setSubmittedName(name.split(' ')[0]);
  };

  const handleReset = () => {
    setSubmittedName(null);
    setErrors({});
    setValues(INITIAL_FORM(SERVICES[0].title, ''));
  };

  return (
    <section className="sec contact" id="contact" aria-labelledby="ctT">
      <div className="wrap">
        <div>
          <span className="eyebrow">Contact</span>
          <h2 id="ctT">Tell us about your data challenge</h2>
          <p>
            Share a short brief: what you want to understand or decide, and what data you have. We
            will propose a discovery conversation.
          </p>

          <ul className="cinfo">
            {SITE_SETTINGS.address && (
              <li>
                <span className="ci">
                  <Icon name="pin" />
                </span>
                <span>
                  <small>Office</small>
                  {SITE_SETTINGS.address}
                </span>
              </li>
            )}
            {SITE_SETTINGS.email && (
              <li>
                <span className="ci">
                  <Icon name="mail" />
                </span>
                <span>
                  <small>Email</small>
                  <a href={`mailto:${SITE_SETTINGS.email}`} translate="no">
                    {SITE_SETTINGS.email}
                  </a>
                </span>
              </li>
            )}
            {SITE_SETTINGS.phone && (
              <li>
                <span className="ci">
                  <Icon name="phone" />
                </span>
                <span>
                  <small>Phone</small>
                  <a href={`tel:${SITE_SETTINGS.phone.replace(/[^+\d]/g, '')}`}>
                    {SITE_SETTINGS.phone}
                  </a>
                </span>
              </li>
            )}
          </ul>
        </div>

        <div className="cform" id="cform">
          {submittedName ? (
            <div className="done" role="status">
              <div className="ok">
                <Icon name="check" size={34} />
              </div>
              <h3>Almost done, {submittedName}</h3>
              <p style={{ margin: '8px 0 22px' }}>
                Your email app has opened with the brief. Press send there, or send another brief
                below.
              </p>
              <button type="button" className="btn btn-o sm" onClick={handleReset}>
                Send Another Brief
              </button>
            </div>
          ) : (
            <>
              <h3>Start a conversation</h3>
              <p className="sm muted" style={{ fontSize: 14 }}>
                Fields marked <em style={{ color: 'var(--bad)', fontStyle: 'normal' }}>*</em> are
                required.
              </p>

              <form id="leadForm" noValidate onSubmit={handleSubmit}>
                <div className="fg">
                  <label className="fl">
                    <span>
                      Full name <em>*</em>
                    </span>
                    <input
                      ref={nameRef}
                      className="in"
                      name="name"
                      type="text"
                      placeholder="Rina Kusuma…"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      aria-invalid={errors.name ? 'true' : 'false'}
                      aria-describedby="e-name"
                    />
                    <span className="err" id="e-name" aria-live="polite">
                      {errors.name ?? ''}
                    </span>
                  </label>

                  <label className="fl">
                    <span>
                      Work email <em>*</em>
                    </span>
                    <input
                      ref={emailRef}
                      className="in"
                      name="email"
                      type="email"
                      placeholder="rina@organization.go.id…"
                      autoComplete="email"
                      spellCheck={false}
                      inputMode="email"
                      required
                      value={values.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      aria-invalid={errors.email ? 'true' : 'false'}
                      aria-describedby="e-email"
                    />
                    <span className="err" id="e-email" aria-live="polite">
                      {errors.email ?? ''}
                    </span>
                  </label>

                  <label className="fl">
                    <span>Organization</span>
                    <input
                      className="in"
                      name="org"
                      type="text"
                      placeholder="Dinas Kominfo Kota…"
                      autoComplete="organization"
                      value={values.org}
                      onChange={(e) => updateField('org', e.target.value)}
                    />
                  </label>

                  <label className="fl">
                    <span>Phone / WhatsApp</span>
                    <input
                      ref={phoneRef}
                      className="in"
                      name="phone"
                      type="tel"
                      placeholder="0812 3456 7890…"
                      autoComplete="tel"
                      inputMode="tel"
                      value={values.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      aria-invalid={errors.phone ? 'true' : 'false'}
                      aria-describedby="e-phone"
                    />
                    <span className="err" id="e-phone" aria-live="polite">
                      {errors.phone ?? ''}
                    </span>
                  </label>

                  <label className="fl">
                    Service needed
                    <select
                      className="in"
                      name="service"
                      autoComplete="off"
                      value={values.service}
                      onChange={(e) => updateField('service', e.target.value)}
                    >
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                      <option value="Not sure yet">Not sure yet</option>
                    </select>
                  </label>

                  <label className="fl">
                    Estimated budget
                    <select
                      className="in"
                      name="budget"
                      autoComplete="off"
                      value={values.budget}
                      onChange={(e) => updateField('budget', e.target.value)}
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="fl full">
                    <span>
                      Project brief <em>*</em>
                    </span>
                    <textarea
                      ref={messageRef}
                      className="in"
                      name="message"
                      rows={5}
                      autoComplete="off"
                      placeholder="What do you want to build or solve, and by when?…"
                      required
                      value={values.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      aria-invalid={errors.message ? 'true' : 'false'}
                      aria-describedby="e-message"
                    />
                    <span className="err" id="e-message" aria-live="polite">
                      {errors.message ?? ''}
                    </span>
                  </label>

                  <label className="sr" aria-hidden="true">
                    Leave empty
                    <input
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.website}
                      onChange={(e) => updateField('website', e.target.value)}
                    />
                  </label>

                  <label className="consent full">
                    <input
                      ref={consentRef}
                      type="checkbox"
                      name="consent"
                      checked={values.consent}
                      onChange={(e) => updateField('consent', e.target.checked)}
                      aria-invalid={errors.consent ? 'true' : 'false'}
                      aria-describedby="e-consent"
                    />
                    <span>I agree that Palapa Digital may contact me about this inquiry.</span>
                  </label>
                  <span className="err full" id="e-consent" aria-live="polite">
                    {errors.consent ?? ''}
                  </span>
                </div>

                <button className="btn btn-p" type="submit" id="leadBtn">
                  Send Brief <Icon name="arrow" size={18} />
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
