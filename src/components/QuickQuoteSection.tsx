import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, MessageCircle } from 'lucide-react';
import { COMPANY, PRODUCT_CATEGORIES, WHATSAPP_DEFAULT_URL } from '../data/mahaznaData';
import { Reveal } from './Reveal';

const FIELD_CLASS =
  'mt-2 w-full rounded-xl border border-[#E6E8EF] bg-[#F5F6FA] px-4 py-3 text-sm text-[#111318] placeholder:text-[#646873] transition-colors focus:border-[#6251E8] focus:bg-white focus:outline-none';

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
      className="bg-[#F5F6FA] py-20 text-[#111318] lg:py-28"
      aria-labelledby="quote-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#646873]">
              Quick Trade Desk
            </p>
            <h2
              id="quote-heading"
              className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#111318] md:text-5xl"
            >
              Request a <span className="text-[#6251E8]">Quick Trade Quote.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#646873] sm:text-lg">
              Four fields, no account. Tell us what you need to buy or sell and we come back with
              price, terms and timeline.
            </p>

            <div className="mt-7 flex items-center gap-3 text-sm font-semibold text-[#111318]">
              <Clock className="h-5 w-5 text-[#6251E8]" aria-hidden="true" />
              <span>Quotation within 24 hours</span>
            </div>

            <a
              href={WHATSAPP_DEFAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-[#E6E8EF] bg-white px-6 py-3 text-sm font-semibold text-[#111318] whitespace-nowrap transition-colors hover:border-[#111318]"
            >
              <MessageCircle className="h-4 w-4 text-[#6251E8]" aria-hidden="true" />
              <span className="tabular-nums">WhatsApp desk: {COMPANY.phone}</span>
            </a>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[#E6E8EF] bg-white p-7 shadow-xs sm:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-[#111318]">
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

                <label className="block text-sm font-semibold text-[#111318]">
                  Target quantity / MOQ
                  <input
                    name="qty"
                    required
                    placeholder="1 x 20ft Container, 5,000 Bags, 1 Unit"
                    className={FIELD_CLASS}
                  />
                </label>

                <label className="block text-sm font-semibold text-[#111318]">
                  Destination port / city
                  <input
                    name="port"
                    required
                    placeholder="Jebel Ali, Felixstowe, Karachi"
                    className={FIELD_CLASS}
                  />
                </label>

                <label className="block text-sm font-semibold text-[#111318]">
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
                className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-[#111318] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#6251E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6251E8]"
              >
                Get Instant Quote
              </button>

              {sent && (
                <p
                  role="status"
                  className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#E6E8EF] bg-[#F5F6FA] p-3.5 text-sm text-[#111318]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6251E8]" aria-hidden="true" />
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
