import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, MessageCircle } from 'lucide-react';
import { COMPANY, PRODUCT_CATEGORIES, WHATSAPP_DEFAULT_URL } from '../data/mahaznaData';
import { Reveal } from './Reveal';

const FIELD_CLASS =
  'mt-2 w-full rounded-xl border border-white/15 bg-[#0A0B0D] px-4 py-3 text-sm text-white placeholder:text-[#6B7280] transition-colors focus:border-[#E5383B] focus:outline-none';

export function QuickQuoteSection() {
  const [sent, setSent] = useState(false);
  const categories = [...PRODUCT_CATEGORIES.filter((c) => c !== 'All'), 'Other / Not sure'];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const message = [
      'Hello Mahazna International, I would like a quick trade quote.',
      '',
      `Product / Category: ${data.get('product')}`,
      `Target quantity: ${data.get('qty')}`,
      `Destination: ${data.get('port')}`,
      `Contact: ${data.get('contact')}`,
    ].join('\n');

    const anchor = document.createElement('a');
    anchor.href = `${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();

    setSent(true);
    form.reset();
    setTimeout(() => setSent(false), 8000);
  };

  return (
    <section
      className="bg-[#0A0B0D] py-20 text-white lg:py-28"
      aria-labelledby="quote-heading"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5383B]">
              Quick Trade Desk
            </p>
            <h2
              id="quote-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-5xl"
            >
              Request a Quick Trade Quote
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
              Four fields, no account. Tell us what you need to buy or sell and we come back with
              price, terms and timeline.
            </p>

            <div className="mt-7 flex items-center gap-3 text-sm font-semibold text-white">
              <Clock className="h-5 w-5 text-[#E5383B]" aria-hidden="true" />
              <span>Quotation within 24 hours</span>
            </div>

            <a
              href={WHATSAPP_DEFAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#121418] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:border-[#E5383B] hover:bg-[#191C22]"
            >
              <MessageCircle className="h-4 w-4 text-[#E5383B]" aria-hidden="true" />
              <span className="tabular-nums">WhatsApp desk: {COMPANY.phone}</span>
            </a>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-white/10 bg-[#121418] p-7 sm:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-white">
                  Product / Category
                  <select name="product" required defaultValue="" className={FIELD_CLASS}>
                    <option value="" disabled>
                      Choose a category
                    </option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-sm font-semibold text-white">
                  Target quantity / MOQ
                  <input
                    name="qty"
                    required
                    placeholder="1 x 20ft Container, 5,000 Bags, 1 Unit"
                    className={FIELD_CLASS}
                  />
                </label>

                <label className="block text-sm font-semibold text-white">
                  Destination port / city
                  <input
                    name="port"
                    required
                    placeholder="Jebel Ali, Felixstowe, Karachi"
                    className={FIELD_CLASS}
                  />
                </label>

                <label className="block text-sm font-semibold text-white">
                  WhatsApp number or email
                  <input
                    name="contact"
                    required
                    placeholder="+92 300 0000000 or you@company.com"
                    className={FIELD_CLASS}
                  />
                </label>
              </div>

              <button
                type="submit"
                className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-[#E5383B] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#C8282B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Get Instant Quote
              </button>

              {sent && (
                <p
                  role="status"
                  className="mt-4 flex items-start gap-2.5 rounded-xl border border-white/15 bg-[#0A0B0D] p-3.5 text-sm text-white"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E5383B]" aria-hidden="true" />
                  <span>
                    WhatsApp opened with your details filled in. Press send there and we will reply
                    within 24 hours.
                  </span>
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
