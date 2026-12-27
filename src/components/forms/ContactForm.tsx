import { FormEvent, useState } from 'react';
import { Send, AlertCircle, CheckCircle2, Mail, MessageCircle, Loader2 } from 'lucide-react';
import { siteConfig, getMailtoHref, getWhatsAppHref } from '../../config/site';
import { ContactFormValues, FormErrors, validateContactForm } from '../../utils/validation';

const initialValues: ContactFormValues = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; note: string }
  | { status: 'unconfigured'; summaryText: string }
  | { status: 'error'; note: string };

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });

  const handleChange = (field: keyof ContactFormValues, val: string) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState({ status: 'idle' });
      return;
    }

    if (!siteConfig.formEndpoint) {
      const summaryText = [
        `Contact Inquiry — HostelFlow`,
        `Full Name: ${values.fullName.trim()}`,
        `Email: ${values.email.trim()}`,
        `Phone: ${values.phone.trim() || 'Not provided'}`,
        `Subject: ${values.subject.trim()}`,
        `Message: ${values.message.trim()}`,
      ].join('\n');

      setSubmitState({ status: 'unconfigured', summaryText });
      return;
    }

    setSubmitState({ status: 'submitting' });
    try {
      const response = await fetch(siteConfig.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          type: 'contact_inquiry',
          ...values,
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setSubmitState({
        status: 'success',
        note: 'Your inquiry has been sent. We will respond as soon as possible.',
      });
      setValues(initialValues);
      setErrors({});
    } catch {
      setSubmitState({
        status: 'error',
        note: 'Unable to send your inquiry through the configured endpoint right now. Please try again or use a direct contact channel.',
      });
    }
  };

  const mailtoHref =
    submitState.status === 'unconfigured'
      ? getMailtoHref(values.subject.trim() || 'HostelFlow Inquiry', submitState.summaryText)
      : null;

  const whatsappHref =
    submitState.status === 'unconfigured'
      ? getWhatsAppHref(submitState.summaryText)
      : null;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-fullName" className="block text-sm font-medium text-ink-primary">
            Full Name <span className="text-rose-600">*</span>
          </label>
          <input
            id="contact-fullName"
            type="text"
            value={values.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-ink-primary outline-none transition focus:ring-2 ${
              errors.fullName
                ? 'border-rose-400 focus:ring-rose-200'
                : 'border-slate-300 focus:border-royal focus:ring-royal/20'
            }`}
          />
          {errors.fullName && <p className="mt-1 text-xs text-rose-600">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-ink-primary">
            Email Address <span className="text-rose-600">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="you@hostel.com"
            aria-invalid={Boolean(errors.email)}
            className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-ink-primary outline-none transition focus:ring-2 ${
              errors.email
                ? 'border-rose-400 focus:ring-rose-200'
                : 'border-slate-300 focus:border-royal focus:ring-royal/20'
            }`}
          />
          {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-ink-primary">
            Phone Number <span className="text-xs font-normal text-ink-secondary">(Optional)</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={values.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+92 300 0000000"
            aria-invalid={Boolean(errors.phone)}
            className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-ink-primary outline-none transition focus:ring-2 ${
              errors.phone
                ? 'border-rose-400 focus:ring-rose-200'
                : 'border-slate-300 focus:border-royal focus:ring-royal/20'
            }`}
          />
          {errors.phone && <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-sm font-medium text-ink-primary">
            Subject <span className="text-rose-600">*</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            value={values.subject}
            onChange={(e) => handleChange('subject', e.target.value)}
            placeholder="e.g., Package pricing or multi-branch setup"
            aria-invalid={Boolean(errors.subject)}
            className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-ink-primary outline-none transition focus:ring-2 ${
              errors.subject
                ? 'border-rose-400 focus:ring-rose-200'
                : 'border-slate-300 focus:border-royal focus:ring-royal/20'
            }`}
          />
          {errors.subject && <p className="mt-1 text-xs text-rose-600">{errors.subject}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-ink-primary">
          Message <span className="text-rose-600">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={values.message}
          onChange={(e) => handleChange('message', e.target.value)}
          placeholder="How can we help your hostel business?"
          aria-invalid={Boolean(errors.message)}
          className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-ink-primary outline-none transition focus:ring-2 ${
            errors.message
              ? 'border-rose-400 focus:ring-rose-200'
              : 'border-slate-300 focus:border-royal focus:ring-royal/20'
          }`}
        />
        {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message}</p>}
      </div>

      {submitState.status === 'success' && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
          <p>{submitState.note}</p>
        </div>
      )}

      {submitState.status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" aria-hidden="true" />
          <p>{submitState.note}</p>
        </div>
      )}

      {submitState.status === 'unconfigured' && (
        <div
          role="status"
          className="space-y-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
            <div>
              <p className="font-semibold">Form Backend Configuration Required</p>
              <p className="mt-1 text-xs leading-relaxed text-amber-900">
                Your inquiry passed validation, but <code>VITE_FORM_ENDPOINT</code> is not configured
                on this deployment yet.
              </p>
            </div>
          </div>

          {(mailtoHref || whatsappHref) && (
            <div className="flex flex-wrap gap-2.5 pt-1">
              {mailtoHref && (
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-navy-deep px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-royal"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Send via Email
                </a>
              )}
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Send via WhatsApp
                </a>
              )}
            </div>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={submitState.status === 'submitting'}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-royal px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-royal/25 transition hover:bg-electric disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitState.status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending Message...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Send Inquiry
          </>
        )}
      </button>
    </form>
  );
}
