import { useState, type FormEvent, type MouseEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { COMPANY, INQUIRY_TYPES } from '../data/mahaznaData';

const INPUT_CLASS =
  'mt-2 w-full rounded-xl border border-white/15 bg-[#0A0B0D] px-4 py-3 text-sm text-white placeholder:text-[#6B7280] transition-colors focus:border-[#E5383B] focus:outline-none';

function TradeInquiryForm() {
  const [searchParams] = useSearchParams();
  const productParam = searchParams.get('product') ?? '';
  const typeParam = searchParams.get('type');
  const [submitted, setSubmitted] = useState(false);

  const defaultType =
    typeParam && INQUIRY_TYPES.includes(typeParam) ? typeParam : INQUIRY_TYPES[0];
  const defaultDetails = productParam
    ? `Interested in: ${productParam}\nTarget quantity / specs: `
    : '';

  const buildPayload = (form: HTMLFormElement) => {
    const data = new FormData(form);
    return [
      `Full Name: ${data.get('name')}`,
      `Company Name: ${data.get('company') || 'N/A'}`,
      `Email Address: ${data.get('email')}`,
      `Phone / WhatsApp Number: ${data.get('phone')}`,
      `Inquiry Type: ${data.get('type')}`,
      '',
      'Product / Service Details:',
      `${data.get('details')}`,
    ].join('\n');
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload = buildPayload(e.currentTarget);
    const subject = `Trade Inquiry: ${productParam || 'Mahazna International'}`;
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(payload)}`;
    setSubmitted(true);
  };

  const handleWhatsApp = (e: MouseEvent<HTMLButtonElement>) => {
    const form = e.currentTarget.form;
    if (!form || !form.reportValidity()) return;
    const payload = buildPayload(form);
    const anchor = document.createElement('a');
    anchor.href = `${COMPANY.whatsapp}?text=${encodeURIComponent(payload)}`;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
    setSubmitted(true);
  };

  return (
    <form
      key={productParam + (typeParam ?? '')}
      onSubmit={handleSubmit}
      className="rounded-3xl border border-white/10 bg-[#121418] p-7 sm:p-10"
    >
      <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
        Send a Trade Inquiry
      </h2>
      <p className="mt-1.5 text-sm text-[#9CA3AF]">
        Fields marked with <span className="font-semibold text-[#E5383B]">*</span> are required.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold text-white">
          Full Name <span className="text-[#E5383B]">*</span>
          <input
            name="name"
            required
            autoComplete="name"
            placeholder="Your full name"
            className={INPUT_CLASS}
          />
        </label>

        <label className="text-sm font-semibold text-white">
          Company Name
          <input
            name="company"
            autoComplete="organization"
            placeholder="Your business or mill name"
            className={INPUT_CLASS}
          />
        </label>

        <label className="text-sm font-semibold text-white">
          Email Address <span className="text-[#E5383B]">*</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className={INPUT_CLASS}
          />
        </label>

        <label className="text-sm font-semibold text-white">
          Phone / WhatsApp Number <span className="text-[#E5383B]">*</span>
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+92-300-0000000"
            className={INPUT_CLASS}
          />
        </label>
      </div>

      <label className="mt-5 block text-sm font-semibold text-white">
        Inquiry Type
        <select name="type" defaultValue={defaultType} className={INPUT_CLASS}>
          {INQUIRY_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>

      <label className="mt-5 block text-sm font-semibold text-white">
        Product / Service Details <span className="text-[#E5383B]">*</span>
        <textarea
          name="details"
          rows={5}
          required
          defaultValue={defaultDetails}
          placeholder="Specify product, GSM/specs, quantity, destination port, or machinery model..."
          className={INPUT_CLASS}
        />
      </label>

      <div className="mt-7 flex flex-wrap gap-3">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-[#E5383B] px-7 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#C8282B]"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Send Inquiry</span>
        </button>

        <button
          type="button"
          onClick={handleWhatsApp}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-transparent px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-white hover:text-[#0A0B0D]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Send via WhatsApp</span>
        </button>
      </div>

      {submitted && (
        <p
          role="status"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-white/15 bg-[#0A0B0D] p-4 text-sm text-white"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E5383B]" aria-hidden="true" />
          <span>
            Your email client has been opened with your inquiry details. You can also use “Send via
            WhatsApp” for an immediate reply.
          </span>
        </p>
      )}
    </form>
  );
}

export function ContactPage() {
  const whatsappUrl = `${COMPANY.whatsapp}?text=${encodeURIComponent(
    'Hello Mahazna International, I would like to discuss a trade inquiry.'
  )}`;

  return (
    <>
      <PageHeader
        eyebrow="Trade Desk & Inquiries"
        title="Contact Us"
        text="Have a sourcing inquiry, export requirement, or machinery import request? Reach out to our team for a prompt quotation."
      />

      <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <TradeInquiryForm />
          </Reveal>

          <Reveal delay={0.08} className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-white/10 bg-[#121418] p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E5383B]">
                Office &amp; Contact Information
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Karachi Head Office
              </h2>

              <ul className="mt-6 space-y-5 text-sm text-[#9CA3AF] sm:text-base">
                <li className="flex gap-3.5">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#E5383B]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white">
                      Head Office
                    </p>
                    <p className="mt-0.5">{COMPANY.address}</p>
                  </div>
                </li>

                <li className="flex gap-3.5">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-[#E5383B]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white">
                      Email
                    </p>
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="mt-0.5 block font-medium text-white underline decoration-[#E5383B]/60 underline-offset-4 hover:text-[#E5383B]"
                    >
                      {COMPANY.email}
                    </a>
                  </div>
                </li>

                <li className="flex gap-3.5">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-[#E5383B]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={`tel:${COMPANY.phone}`}
                      className="mt-0.5 block font-medium tabular-nums text-white hover:text-[#E5383B]"
                    >
                      {COMPANY.phone}
                    </a>
                  </div>
                </li>

                <li className="flex gap-3.5">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-[#E5383B]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white">
                      Business Hours
                    </p>
                    <p className="mt-0.5">{COMPANY.hours}</p>
                  </div>
                </li>
              </ul>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0A0B0D] transition-colors hover:bg-[#E5383B] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat Directly on WhatsApp</span>
              </a>
            </div>

            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#121418]">
              <iframe
                title="Mahazna International head office map"
                src={COMPANY.mapEmbed}
                loading="lazy"
                className="h-80 w-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
