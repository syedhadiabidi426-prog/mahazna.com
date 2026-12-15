import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { PRODUCT_CATEGORIES, PRODUCTS, type ProductItem } from '../data/mahaznaData';

function ProductCard({ product }: { product: ProductItem }) {
  return (
    <article className="card-zoom flex h-full flex-col overflow-hidden rounded-2xl border border-[#E6E8EF] bg-white transition-shadow duration-200 hover:shadow-lg">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <SafeImage src={product.img} alt={product.name} className="h-full w-full" />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0A0B10]/75 via-transparent to-transparent"
          aria-hidden="true"
        />
        <span className="absolute bottom-3 left-5 text-xs font-semibold uppercase tracking-[0.14em] text-white">
          {product.trade}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6251E8]">
          {product.categoryGroupLabel}
        </p>
        <h2 className="mt-2 font-display text-xl font-bold text-[#111318]">{product.name}</h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[#646873]">{product.desc}</p>

        <dl className="mt-5 divide-y divide-[#E6E8EF] rounded-xl border border-[#E6E8EF] bg-[#F5F6FA] text-xs sm:text-sm">
          {product.specs.map((spec) => (
            <div key={spec.label} className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5">
              <dt className="shrink-0 font-semibold text-[#111318]">{spec.label}</dt>
              <dd className="min-w-0 text-right font-mono text-xs tabular-nums text-[#646873]">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>

        <Link
          to={`/contact?product=${encodeURIComponent(product.name)}&type=${encodeURIComponent(
            product.inquiryType
          )}`}
          className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#111318] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6251E8]"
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

      <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div
          className="flex flex-wrap gap-2 sm:gap-2.5"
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
                className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors sm:min-h-[42px] sm:px-5 sm:text-sm ${
                  selected
                    ? 'bg-[#111318] text-white'
                    : 'border border-[#E6E8EF] bg-[#F5F6FA] text-[#646873] hover:border-[#111318] hover:text-[#111318]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-7 flex items-center justify-between border-b border-[#E6E8EF] pb-4">
          <p className="text-sm font-medium text-[#646873]" aria-live="polite">
            Showing{' '}
            <span className="font-bold tabular-nums text-[#111318]">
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
      </section>
    </>
  );
}
