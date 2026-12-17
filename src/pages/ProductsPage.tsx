import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Layers } from 'lucide-react';
import { GetItDoneVisual } from '../components/GetItDoneVisual';
import { CONFIRMED_PRODUCTS } from '../data/confirmedData';
import { usePageMeta } from '../hooks/usePageMeta';
import { fetchPublicProducts } from '../lib/dataService';
import type { ProductListing } from '../types';

type FilterOption = 'all' | 'live' | 'development';

export function ProductsPage() {
  usePageMeta(
    'Our Products – CoreStack Digital',
    'Explore CoreStack Digital products including Learnora (EdTech) and upcoming platform concepts like GetItDone.'
  );

  const [products, setProducts] = useState<ProductListing[]>(CONFIRMED_PRODUCTS);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterOption>('all');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchPublicProducts()
      .then((data) => {
        if (active) setProducts(data);
      })
      .catch(() => {
        // Keep confirmed fallback data if Firestore read fails
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredProducts = products.filter((product) => {
    if (filter === 'live') return product.status === 'Live';
    if (filter === 'development') {
      return product.status === 'In Development' || product.status === 'Planned';
    }
    return true;
  });

  return (
    <div>
      {/* Header */}
      <section className="bg-[#050B24] text-white py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-semibold tracking-wider text-[#168BFF] uppercase">
            Product Portfolio
          </p>
          <h1
            className="mt-3 font-display font-extrabold tracking-tight text-white max-w-3xl leading-[1.1]"
            style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)' }}
          >
            Digital products engineered for everyday utility.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            CoreStack Digital builds and operates independent software platforms across high-impact
            sectors, combining focused design with dependable engineering.
          </p>

          {/* Interactive Filter Controls */}
          <div
            className="mt-8 inline-flex items-center gap-1 p-1 bg-white/10 rounded-lg"
            role="group"
            aria-label="Filter products by release stage"
          >
            {(
              [
                { id: 'all', label: 'All Products' },
                { id: 'live', label: 'Live' },
                { id: 'development', label: 'In Development' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? 'bg-white text-[#050B24]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product Showcase List */}
      <section className="bg-[#F5F8FF] py-20 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          {loading && products.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-sm text-slate-500">
              Loading CoreStack Digital products...
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-sm text-slate-600">
              No products match the selected filter.
            </div>
          ) : (
            filteredProducts.map((product) => {
              const isGetItDone = product.slug === 'getitdone';
              const isConcept = product.status !== 'Live';
              const hasPhoto = Boolean(product.imageUrl) && !brokenImages[product.id];

              return (
                <article
                  key={product.id}
                  id={product.slug}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                        <span className="text-[#0866F5] font-semibold">{product.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {product.status === 'In Development'
                            ? 'Planned / In Development'
                            : product.status}
                        </span>
                      </div>

                      <h2 className="mt-3 font-display text-3xl font-bold text-[#050B24] tracking-tight">
                        {product.name}
                      </h2>

                      <p className="mt-4 text-base text-slate-700 leading-relaxed">
                        {product.description}
                      </p>

                      {product.features && product.features.length > 0 && (
                        <div className="mt-7">
                          <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase mb-3">
                            {isConcept ? 'Planned Capabilities' : 'Core Capabilities'}
                          </p>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                            {product.features.map((feature) => (
                              <li
                                key={feature}
                                className="inline-flex items-center gap-2 text-sm text-[#050B24]"
                              >
                                <Check className="w-4 h-4 text-[#0866F5] shrink-0" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                      {product.websiteUrl ? (
                        <a
                          href={product.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0866F5] hover:bg-[#0654cc] rounded-lg transition-colors whitespace-nowrap"
                        >
                          <span>Explore {product.name}</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      ) : (
                        <span className="text-sm font-medium text-slate-500">
                          Status: Planned / In Development — Not yet launched
                        </span>
                      )}

                      {product.websiteUrl && (
                        <span className="text-xs text-slate-500 break-all">
                          {product.websiteUrl}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-6 bg-[#F5F8FF] border-t lg:border-t-0 lg:border-l border-slate-200 p-6 sm:p-8 flex items-center justify-center">
                    {isGetItDone && !product.imageUrl ? (
                      <GetItDoneVisual />
                    ) : hasPhoto ? (
                      <img
                        src={product.imageUrl}
                        alt={`${product.name} application interface`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [product.id]: true }))
                        }
                        className="w-full rounded-lg border border-slate-200 shadow-sm object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full min-h-[260px] rounded-lg bg-[#050B24] text-white p-8 flex flex-col items-center justify-center text-center">
                        <Layers className="w-8 h-8 text-[#168BFF] mb-3" />
                        <p className="font-display text-lg font-bold">{product.name}</p>
                        <p className="text-xs text-slate-300 mt-1">{product.category}</p>
                      </div>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>

      {/* Multi-Industry Product Vision */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#0866F5] uppercase">
              Long-Term Product Strategy
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#050B24] tracking-tight">
              Expanding across industries with focused digital products.
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Learnora and GetItDone represent the opening chapters of a broader product roadmap.
              CoreStack Digital will continue identifying underserved workflows across education,
              local commerce, productivity, and digital infrastructure—building independent
              products designed to scale reliably.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0866F5] hover:bg-[#0654cc] rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Discuss a Partnership</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/careers"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#050B24] bg-[#F5F8FF] border border-slate-200 hover:border-[#0866F5] rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Contribute as a Builder</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
