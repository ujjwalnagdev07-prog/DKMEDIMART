import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckSquare,
  Package,
  PackageCheck,
  Truck,
  Globe,
  MessageSquare,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Headset,
  ShoppingCart,
  Check,
  ClipboardList,
  CreditCard,
  type LucideIcon,
} from 'lucide-react';
import {
  CATEGORIES,
  BRAND_INFO,
  PRODUCTS,
  formatCurrencyPrice,
  type CategoryId,
  type CurrencyCode,
  type PackOption,
  type Product,
} from '../data/catalog';
import { CategoryIcon } from './CategoryIcon';
import { Testimonials } from './Testimonials';
import { GlobalExportBackdrop } from './GlobalExportBackdrop';
import type { PageView } from './Navbar';
import type { CartItem } from './ProductsView';

interface HomeViewProps {
  onSelectCategory: (categoryId: CategoryId) => void;
  onNavigate: (page: PageView) => void;
  onOpenCart: () => void;
  cart: CartItem[];
  onAddToCart: (product: Product, pack: PackOption) => void;
  currency: CurrencyCode;
}

const TRUST_METRICS = [
  { value: '16+ Years', label: 'Industry Experience' },
  { value: '1000+ Daily', label: 'Orders Shipped' },
  { value: '7–15 Days', label: 'Global Delivery' },
  { value: '100% Genuine', label: 'Verified Products' },
];

interface TrustIndicatorItem {
  title: string;
  description: string;
  highlights: string;
  icon: LucideIcon;
  iconStyle: string;
  actionLabel: string;
  targetPage: PageView;
}

const TRUST_INDICATORS: TrustIndicatorItem[] = [
  {
    title: 'Secure Payments',
    description:
      'Protected international settlement via Wise, Remitly, Bank Transfer, Revolut, Western Union, MoneyGram, or Crypto.',
    highlights: 'Wise · Remitly · Bank Transfer · Crypto',
    icon: ShieldCheck,
    iconStyle: 'bg-amber-50 text-amber-700 border-amber-200',
    actionLabel: 'Build Your Quote →',
    targetPage: 'quote',
  },
  {
    title: 'Discreet Packaging',
    description:
      'Plain, unbranded, tamper-evident parcels prepared using specialised export protocols refined over 16+ years.',
    highlights: 'Plain Outer Box · Tamper-Evident · Customs Ready',
    icon: PackageCheck,
    iconStyle: 'bg-sky-50 text-[#0284C7] border-sky-200',
    actionLabel: 'Shipping Policy →',
    targetPage: 'shipping',
  },
  {
    title: '24/7 Customer Support',
    description:
      'Round-the-clock order guidance from inquiry to delivery across WhatsApp, Telegram (@dkmedimart), Signal, and iMessage.',
    highlights: 'WhatsApp · Telegram · Signal · iMessage',
    icon: Headset,
    iconStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    actionLabel: 'Contact Support →',
    targetPage: 'contact',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    title: '100% Genuine Products',
    description:
      'India is the #2 exporter of medicines in the world. We source only from verified manufacturers.',
    icon: CheckSquare,
    iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  },
  {
    title: 'Specialised Packing',
    description:
      'Refined over 16+ years of export experience — designed for safe, discreet global transit.',
    icon: Package,
    iconBg: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    title: 'Same-Day Dispatch',
    description:
      'Orders ship the same day payment is confirmed, with tracking provided immediately.',
    icon: Truck,
    iconBg: 'bg-sky-50 text-sky-600 border-sky-200',
  },
  {
    title: 'Global Delivery',
    description:
      'We ship worldwide across North America, Europe, and APAC — with a strong track record on international routes.',
    icon: Globe,
    iconBg: 'bg-blue-50 text-blue-600 border-blue-200',
  },
  {
    title: 'Dedicated Support',
    description:
      'We stay with you from inquiry to delivery. Available on WhatsApp, Telegram, iMessage, and Signal.',
    icon: MessageSquare,
    iconBg: 'bg-slate-100 text-slate-700 border-slate-200',
  },
  {
    title: 'Reshipment Policy',
    description:
      'If a parcel is stuck in customs for 10 days, we offer free reshipment. No hidden surprises.',
    icon: RefreshCw,
    iconBg: 'bg-sky-50 text-sky-700 border-sky-200',
  },
];

const BEST_SELLER_NAMES = [
  'Cenforce 100mg',
  'Vidalista 20mg',
  'Modalert 200mg',
  'Nervigesic 300mg',
  'Iverheal 12mg',
  'Ozempic 1mg',
  'Mounjaro 2.5mg Kwikpen',
  'Rybelsus 14mg',
];

const HOW_TO_ORDER_STEPS: {
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
  iconStyle: string;
}[] = [
  {
    step: '01',
    title: 'Select Products & Build Quote',
    description:
      'Browse our 378+ genuine export medicines, add items to your cart, and choose your destination country.',
    icon: ClipboardList,
    iconStyle: 'bg-sky-50 text-[#0284C7] border-sky-200',
  },
  {
    step: '02',
    title: 'Confirm on WhatsApp or Telegram',
    description:
      'Send your itemized quote directly to +91 8010814430 or @dkmedimart for instant stock & shipping confirmation.',
    icon: MessageCircle,
    iconStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    step: '03',
    title: 'Complete Secure Payment',
    description:
      'Settle safely via Wise, Remitly, Bank Transfer, Revolut, Western Union, MoneyGram, or Crypto.',
    icon: CreditCard,
    iconStyle: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    step: '04',
    title: 'Same-Day Dispatch & Tracking',
    description:
      'Orders ship the same day payment clears in discreet export packing with live courier tracking.',
    icon: Truck,
    iconStyle: 'bg-blue-50 text-blue-700 border-blue-200',
  },
];

function buildQuickWhatsAppUrl(product: Product): string {
  const priceLine = `$${product.unitPrice.toFixed(2)} ${product.unitLabel}${
    product.perPillPrice !== undefined
      ? ` ($${product.perPillPrice.toFixed(2)} per pill)`
      : ''
  }`;
  const message = [
    `Hello ${BRAND_INFO.name}, I am interested in:`,
    `${product.name} (${product.manufacturer}, ${product.packaging}) — ${priceLine}.`,
    `Please share availability and order steps.`,
  ].join('\n');
  return `${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onSelectCategory,
  onNavigate,
  onOpenCart,
  cart,
  onAddToCart,
  currency,
}) => {
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const addedTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current !== null) {
        window.clearTimeout(addedTimerRef.current);
      }
    };
  }, []);

  const bestSellers = useMemo(() => {
    const byName = new Map(PRODUCTS.map((p) => [p.name, p]));
    return BEST_SELLER_NAMES.map((name) => byName.get(name)).filter(
      (item): item is Product => Boolean(item)
    );
  }, []);

  const handleAnimatedAddToCart = (product: Product) => {
    onAddToCart(product, product.packs[0]);
    setRecentlyAddedId(product.id);
    if (addedTimerRef.current !== null) {
      window.clearTimeout(addedTimerRef.current);
    }
    addedTimerRef.current = window.setTimeout(() => {
      setRecentlyAddedId(null);
    }, 1400);
  };

  const getProductCartQty = (product: Product) => {
    const key = `${product.id}::${product.packs[0].label}`;
    return cart.find((item) => item.key === key)?.quantity ?? 0;
  };
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#071A34] text-white">
        <GlobalExportBackdrop />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 lg:py-32 text-center">
          <h1
            className="font-bold tracking-tight text-white mx-auto max-w-3xl text-balance leading-[1.15] drop-shadow-[0_2px_14px_rgba(7,26,52,0.8)]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.15rem)' }}
          >
            Trusted Pharmaceutical Exporter Delivering Worldwide Since 2009
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-100 max-w-xl mx-auto leading-relaxed drop-shadow-[0_1px_10px_rgba(7,26,52,0.85)]">
            Genuine medications, specialised packing, and reliable global shipping — trusted by thousands of customers across the USA, UK, Australia, and beyond.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="px-6 py-3 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              Browse Products
            </button>
            <a
              href={`${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(
                'Hello DK MEDIMART, I would like to inquire about a pharmaceutical export order.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* 4-Column Trust KPI Strip */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-slate-200 text-center">
            {TRUST_METRICS.map((metric) => (
              <div key={metric.label} className="px-4">
                <div className="text-xl sm:text-2xl font-bold text-[#0B2545] tabular-nums tracking-tight">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators Section */}
      <section aria-labelledby="trust-indicators-heading" className="bg-white py-12 sm:py-14 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <h2
                id="trust-indicators-heading"
                className="text-xl sm:text-2xl font-bold text-[#0B2545] tracking-tight"
              >
                Trust Indicators
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Every international shipment is backed by verified payment security, unmarked export packing, and 24/7 specialist support.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('reshipment')}
              className="text-xs sm:text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] whitespace-nowrap self-start sm:self-auto transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded"
            >
              Read Reshipment Guarantee →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] divide-y md:divide-y-0 md:divide-x divide-slate-200 overflow-hidden">
            {TRUST_INDICATORS.map((indicator) => {
              const IconComponent = indicator.icon;
              return (
                <div key={indicator.title} className="p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div
                      className={`w-11 h-11 rounded-xl border inline-flex items-center justify-center mb-4 ${indicator.iconStyle}`}
                    >
                      <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-[#0B2545] tracking-tight">
                      {indicator.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {indicator.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-3">
                    <span className="text-[11px] font-medium text-slate-500 truncate">
                      {indicator.highlights}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        indicator.targetPage === 'quote'
                          ? onOpenCart()
                          : onNavigate(indicator.targetPage)
                      }
                      className="text-xs font-semibold text-[#0284C7] hover:text-[#0369A1] whitespace-nowrap shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded"
                    >
                      {indicator.actionLabel}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Best-Selling Products Section */}
      <section aria-labelledby="best-sellers-heading" className="bg-[#F8FAFC] py-16 sm:py-20 border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <h2
                id="best-sellers-heading"
                className="text-2xl sm:text-3xl font-bold text-[#0B2545] tracking-tight"
              >
                Best-Selling Products
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Most-ordered export formulations ready for same-day worldwide dispatch.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] whitespace-nowrap self-start sm:self-auto transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded"
            >
              View All {PRODUCTS.length} Products →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {bestSellers.map((product) => {
              const justAdded = recentlyAddedId === product.id;
              const qtyInCart = getProductCartQty(product);
              return (
                <article
                  key={product.id}
                  className="bg-white rounded-xl border border-slate-200 hover:border-[#0284C7]/45 hover:shadow-md p-5 flex flex-col justify-between gap-4 transition-all duration-150"
                >
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">
                      {product.categoryName} · {product.manufacturer}
                    </div>
                    <h3 className="mt-1 text-sm sm:text-base font-bold text-[#0B2545] leading-snug">
                      {product.name}
                    </h3>
                    <div className="mt-1 text-xs text-slate-500">
                      {product.generic} · <span className="text-slate-700 font-medium">{product.packaging}</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-end justify-between gap-2 mb-3 rounded-lg bg-slate-50/90 border border-slate-100 px-3 py-2">
                      <div>
                        <div className="text-base sm:text-lg font-bold text-[#0284C7] font-mono tabular-nums leading-tight">
                          {formatCurrencyPrice(product.unitPrice, currency)}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {product.unitLabel}
                        </div>
                      </div>
                      {product.perPillPrice !== undefined && (
                        <div className="text-right">
                          <div className="text-xs font-bold text-[#0B2545] font-mono tabular-nums leading-tight">
                            {formatCurrencyPrice(product.perPillPrice, currency)}
                          </div>
                          <div className="text-[11px] text-slate-500">per pill</div>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={buildQuickWhatsAppUrl(product)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold whitespace-nowrap transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleAnimatedAddToCart(product)}
                        className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                          justAdded
                            ? 'bg-[#16A34A] text-white ring-2 ring-emerald-500/30'
                            : 'bg-[#0284C7] hover:bg-[#0369A1] text-white'
                        }`}
                      >
                        {justAdded ? (
                          <>
                            <Check
                              className="w-3.5 h-3.5 shrink-0 animate-[cartPop_280ms_ease-out]"
                              aria-hidden="true"
                            />
                            <span>Added{qtyInCart > 1 ? ` (${qtyInCart})` : '!'}</span>
                          </>
                        ) : (
                          <>
                            <ShoppingCart className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{qtyInCart > 0 ? `In Cart (${qtyInCart})` : 'Add to Cart'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Categories Grid */}
      <section className="bg-white py-16 sm:py-20 border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545] tracking-tight">
              Product Categories
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              A wide range of pharmaceutical products, sourced from trusted manufacturers worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className="group text-left bg-[#F8FAFC] hover:bg-white rounded-xl border border-slate-200 hover:border-[#0284C7] p-5 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
              >
                <div className="mb-3.5">
                  <CategoryIcon id={category.id} className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-bold text-[#0B2545] group-hover:text-[#0284C7] transition-colors">
                  {category.name}
                </h3>
                <p className="mt-1 text-xs text-slate-500 leading-relaxed line-clamp-2">
                  {category.subtitle}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* How to Order 4-Step Process */}
      <section aria-labelledby="how-to-order-heading" className="bg-[#F8FAFC] py-16 sm:py-20 border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2
                id="how-to-order-heading"
                className="text-2xl sm:text-3xl font-bold text-[#0B2545] tracking-tight"
              >
                How to Order
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Simple 4-step international ordering process — from quote to doorstep delivery.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenCart}
              className="px-5 py-2.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold whitespace-nowrap self-start sm:self-auto transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
            >
              Start Your Quote →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOW_TO_ORDER_STEPS.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col"
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span
                      className={`w-10 h-10 rounded-xl border inline-flex items-center justify-center ${item.iconStyle}`}
                    >
                      <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-400 tabular-nums">
                      Step {item.step}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#0B2545] leading-snug">
                    {item.step}. {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose DK MEDIMART */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545] tracking-tight">
              Why Choose DK MEDIMART
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              We&apos;ve built our reputation on trust, quality, and consistency.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#F8FAFC] rounded-xl border border-slate-200 hover:border-[#0284C7]/40 hover:bg-white hover:shadow-sm p-6 transition-all duration-150"
                >
                  <div className="flex items-center gap-3 mb-2.5">
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border ${item.iconBg}`}
                    >
                      <IconComponent className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-sm font-bold text-[#0B2545]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Verified Customer Reviews */}
      <Testimonials />

      {/* Ready to Place Your Order? CTA Banner */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#071A34] via-[#0B2545] to-[#0D3363] text-white py-14 sm:py-16 border-t border-white/10">
        <div
          className="pointer-events-none absolute inset-0 opacity-15 [background-image:radial-gradient(rgba(186,230,253,0.45)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-24 -top-24 w-80 h-80 rounded-full bg-[#0284C7]/25 blur-3xl animate-hero-float-a"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-20 -bottom-24 w-80 h-80 rounded-full bg-sky-400/20 blur-3xl animate-hero-float-b"
          aria-hidden="true"
        />
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full opacity-45"
          viewBox="0 0 1200 260"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path
            d="M-40 210 Q 420 40 820 155 T 1240 60"
            stroke="#38BDF8"
            strokeWidth="1.2"
            className="animate-route-flow-slow"
          />
        </svg>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Ready to Place Your Order?
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-300">
            Build your own quote in seconds — select products, calculate shipping, and send your inquiry on WhatsApp.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenCart}
              className="px-7 py-3 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-bold whitespace-nowrap shrink-0 transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              Build Your Quote
            </button>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="px-6 py-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/25 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Browse Products
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
