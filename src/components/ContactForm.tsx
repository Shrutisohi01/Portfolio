import { useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { Send } from 'lucide-react';
import { Button } from './Button';

const serviceId = import.meta.env['VITE_EMAILJS_SERVICE_ID'] as string | undefined;
const templateId = import.meta.env['VITE_EMAILJS_TEMPLATE_ID'] as string | undefined;
const publicKey = import.meta.env['VITE_EMAILJS_PUBLIC_KEY'] as string | undefined;

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!serviceId || !templateId || !publicKey) {
      setStatus('error');
      return;
    }

    try {
      setStatus('sending');
      await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-[28px] border border-border bg-card p-6 shadow-glow backdrop-blur-xl sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm text-ink-soft">
          Name
          <input
            name="name"
            required
            className="rounded-2xl border border-border bg-paper px-4 py-3 text-ink outline-none transition placeholder:text-ink-muted focus:border-pink-strong"
            placeholder="Your name"
          />
        </label>
        <label className="grid gap-2 text-sm text-ink-soft">
          Email
          <input
            type="email"
            name="email"
            required
            className="rounded-2xl border border-border bg-paper px-4 py-3 text-ink outline-none transition placeholder:text-ink-muted focus:border-pink-strong"
            placeholder="you@company.com"
          />
        </label>
      </div>

      <label className="grid gap-2 text-sm text-ink-soft">
        What would you like to build?
        <input
          name="subject"
          required
          className="rounded-2xl border border-border bg-paper px-4 py-3 text-ink outline-none transition placeholder:text-ink-muted focus:border-pink-strong"
          placeholder="A premium product website, landing page, or web app"
        />
      </label>

      <label className="grid gap-2 text-sm text-ink-soft">
        Project details
        <textarea
          name="message"
          rows={6}
          required
          className="rounded-2xl border border-border bg-paper px-4 py-3 text-ink outline-none transition placeholder:text-ink-muted focus:border-pink-strong"
          placeholder="Tell me about your goals, timeline, and what success looks like."
        />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-ink-muted">
          {status === 'sent'
            ? 'Message sent successfully.'
            : status === 'error'
              ? 'Set your EmailJS credentials to enable sending, or use the email CTA.'
              : 'I usually respond within 1-2 business days.'}
        </p>
        <Button type="submit" variant="primary" disabled={status === 'sending'} className="disabled:cursor-not-allowed disabled:opacity-60">
          {status === 'sending' ? 'Sending...' : 'Send Inquiry'}
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}
