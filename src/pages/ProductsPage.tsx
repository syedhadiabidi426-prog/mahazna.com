import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { PRODUCT_CATEGORIES, PRODUCTS, type ProductItem } from '../data/mahaznaData';

function ProductCard({ product }: { product: ProductItem }) {
  return (
    <article className="card-zoom flex h-full flex-col overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white text-[#0A0B0D] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <SafeImage src={product.img} alt={product.name} className="h-full w-full" />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D]/80 via-transparent to-transparent"
          aria-hidden="true"
        />
        <span className="absolute bottom-3 left-5 text-xs font-semibold uppercase tracking-[0.14em] text-white">
          {product.trade}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E5383B]">
          {product.categoryGroupLabel}
        </p>
        <h2 className="mt-2 font-display text-xl font-bold text-[#0A0B0D]">{product.name}</h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">{product.desc}</p>

        <dl className="mt-5 divide-y divide-[#E5E7EB] rounded-2xl border border-[#E5E7EB] bg-[#F8F9FA] text-xs sm:text-sm">
          {product.specs.map((spec) => (
            <div key={spec.label} className="flex items-center justify-between gap-4 px-4 py-2.5">
              <dt className="shrink-0 font-semibold text-[#0A0B0D]">{spec.label}</dt>
              <dd className="text-right font-mono text-xs tabular-nums text-[#4B5563]">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>

        <Link
          to={`/contact?product=${encodeURIComponent(product.name)}&type=${encodeURIComponent(
            product.inquiryType
          )}`}
          className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#0A0B0D] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#E5383B]"
        >
          Inquire Now
        </Link>
      </div>
    </article>
  );
}

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get('category');
  const initialCategory =
    urlCategory && PRODUCT_CATEGORIES.includes(urlCategory) ? urlCategory : 'All';
  const [activeCategory, setActiveCategory] = useState(initialCategory);

  useEffect(() => {
    if (urlCategory && PRODUCT_CATEGORIES.includes(urlCategory)) {
      setActiveCategory(urlCategory);
    } else if (!urlCategory) {
      setActiveCategory('All');
    }
  }, [urlCategory]);

  const handleSelectCategory = (category: string) => {
    setActiveCategory(category);
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);

  return (
    <>
      <PageHeader
        eyebrow="Product Catalog"
        title="Products We Export, Import & Trade"
        text="Filter across our five core product categories—from Pakistani textiles, non-woven bags, and commodities to Chinese machinery and industrial supplies."
      />

      <section className="bg-[#F8F9FA] py-16 text-[#0A0B0D]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div
            className="flex flex-wrap gap-2.5"
            role="tablist"
            aria-label="Product categories"
          >
            {PRODUCT_CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectCategory(category)}
                  className={`min-h-[42px] rounded-full px-5 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                    selected
                      ? 'bg-[#E5383B] text-white'
                      : 'border border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#0A0B0D] hover:text-[#0A0B0D]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-7 flex items-center justify-between border-b border-[#E5E7EB] pb-4">
            <p className="text-sm font-medium text-[#4B5563]" aria-live="polite">
              Showing{' '}
              <span className="font-bold tabular-nums text-[#0A0B0D]">
                {filteredProducts.length}
              </span>{' '}
              {filteredProducts.length === 1 ? 'product line' : 'product lines'}
              {activeCategory !== 'All' ? ` in ${activeCategory}` : ' across all categories'}
            </p>
          </div>

          <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, idx) => (
              <Reveal key={product.name} delay={(idx % 3) * 0.04} immediate>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
