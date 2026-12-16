import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  ShieldCheck,
  Home,
  MessageCircle,
  HardHat,
  BarChart3,
  Newspaper,
  BookOpen,
  Check,
  ArrowUp,
  ArrowDown,
  Pencil,
  Layers,
  Eye,
  EyeOff,
  Menu,
  X,
  Facebook,
  Crown,
  Coins,
  Wrench,
  Hammer,
  BrickWall,
  Mountain,
  Layers3,
} from 'lucide-react';
import { DEFAULT_PORTAL_DATA } from './data/defaultPortalData';
import { PortalData } from './types/portal';
import {
  CalculatorScalesArt,
  CementBricksArt,
  CurrencyCoinsCluster,
  GoldBarThumb,
  GuideThumbArt,
  HeroBullionBackdrop,
  LogoEmblem,
  NewsThumbArt,
  SilverBarThumb,
  UsFlagBadge,
} from './components/PortalGraphics';
import { CalculatorsModal, CalculatorTab } from './components/CalculatorsModal';
import { DetailModals, ModalView } from './components/DetailModals';
import { EditorDrawer } from './components/EditorDrawer';
import { AstraExportModal, ExportModalTab } from './components/AstraExportModal';
import { PageSlug, PortalPages } from './components/PortalPages';

const STORAGE_KEY = 'tekibin_portal_data_v1';

const VALID_PAGES: PageSlug[] = [
  'home',
  'latest-news',
  'contact-us',
  'about-us',
  'live-gold-rate',
  'live-silver-rate',
  'currency-rates',
  'dollar-rate-today',
  'tools',
  'privacy-policy',
  'disclaimer',
  'terms-conditions',
];

function getInitialPageFromHash(): PageSlug {
  const hash = window.location.hash.replace(/^#\/?/, '') as PageSlug;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [data, setData] = useState<PortalData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<PortalData>;
        return {
          ...DEFAULT_PORTAL_DATA,
          ...parsed,
          socialLinks: {
            ...DEFAULT_PORTAL_DATA.socialLinks,
            ...(parsed.socialLinks || {}),
          },
        };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PORTAL_DATA;
  });

  const [currentPage, setCurrentPage] = useState<PageSlug>(getInitialPageFromHash);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [showStudioBar, setShowStudioBar] = useState(true);
  const [editorOpen, setEditorOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [exportTab, setExportTab] = useState<ExportModalTab>('json');

  const [calcModal, setCalcModal] = useState<{ open: boolean; tab: CalculatorTab }>({
    open: false,
    tab: 'gold',
  });
  const [detailModal, setDetailModal] = useState<ModalView>({ type: 'none' });

  useEffect(() => {
    const onHashChange = () => setCurrentPage(getInitialPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore storage errors
    }
  }, [data]);

  const navigateTo = (page: PageSlug) => {
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : `/${page}`;
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setData(DEFAULT_PORTAL_DATA);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const openCalc = (tab: CalculatorTab) => {
    setDetailModal({ type: 'none' });
    setCalcModal({ open: true, tab });
  };

  // Live search results across all 12 pages, rates, news, guides, calculators
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const items: { label: string; category: string; action: () => void }[] = [];

    const pageSearchList: { label: string; slug: PageSlug }[] = [
      { label: 'Live Gold Rate Today', slug: 'live-gold-rate' },
      { label: 'Live Silver Rate Today', slug: 'live-silver-rate' },
      { label: 'Dollar Rate Today (USD to PKR)', slug: 'dollar-rate-today' },
      { label: 'Currency Rates (Forex)', slug: 'currency-rates' },
      { label: 'Latest Market News', slug: 'latest-news' },
      { label: 'Online Tools & Calculators', slug: 'tools' },
      { label: 'About Us', slug: 'about-us' },
      { label: 'Contact Us', slug: 'contact-us' },
      { label: 'Privacy Policy', slug: 'privacy-policy' },
      { label: 'Disclaimer', slug: 'disclaimer' },
      { label: 'Terms & Conditions', slug: 'terms-conditions' },
    ];
    pageSearchList.forEach((p) => {
      if (p.label.toLowerCase().includes(q)) {
        items.push({ label: p.label, category: 'Page', action: () => navigateTo(p.slug) });
      }
    });

    data.metalRates.forEach((m) => {
      if (m.name.toLowerCase().includes(q)) {
        items.push({
          label: `${m.name} (${m.price})`,
          category: 'Metal Rate',
          action: () => setDetailModal({ type: 'rate-detail', category: 'metals' }),
        });
      }
    });
    data.constructionRates.forEach((c) => {
      if (c.name.toLowerCase().includes(q)) {
        items.push({
          label: `${c.name} (${c.price})`,
          category: 'Construction',
          action: () => setDetailModal({ type: 'rate-detail', category: 'construction' }),
        });
      }
    });
    data.news.forEach((n) => {
      if (n.title.toLowerCase().includes(q)) {
        items.push({
          label: n.title,
          category: 'News',
          action: () => setDetailModal({ type: 'news-item', item: n }),
        });
      }
    });
    data.guides.forEach((g) => {
      if (g.title.toLowerCase().includes(q)) {
        items.push({
          label: g.title,
          category: 'Guide',
          action: () => setDetailModal({ type: 'guide-item', item: g }),
        });
      }
    });

    return items.slice(0, 8);
  }, [searchQuery, data]);

  // Primary Navigation Bar Items (Clean, single-line, organized)
  const mainNavItems: { slug: PageSlug; label: string }[] = [
    { slug: 'home', label: 'Home' },
    { slug: 'live-gold-rate', label: 'Live Gold Rate' },
    { slug: 'live-silver-rate', label: 'Live Silver Rate' },
    { slug: 'dollar-rate-today', label: 'Dollar Rate Today' },
    { slug: 'currency-rates', label: 'Currency Rates' },
    { slug: 'latest-news', label: 'Latest News' },
    { slug: 'tools', label: 'Tools' },
  ];

  const waHref = data.socialLinks.whatsappVipUrl || `https://chat.whatsapp.com/ECIoKRnGlOaJBJs5fVEV6M`;

  const renderMetalIcon = (key: string) => {
    switch (key) {
      case 'platinum':
        return <Coins className="w-4 h-4 text-slate-500 shrink-0" />;
      case 'copper':
        return <Coins className="w-4 h-4 text-amber-700 shrink-0" />;
      case 'aluminium':
        return <Layers3 className="w-4 h-4 text-slate-400 shrink-0" />;
      case 'steel':
        return <Wrench className="w-4 h-4 text-slate-600 shrink-0" />;
      default:
        return <Hammer className="w-4 h-4 text-slate-500 shrink-0" />;
    }
  };

  const renderConstructionIcon = (key: string) => {
    switch (key) {
      case 'cement':
        return <Layers3 className="w-4 h-4 text-stone-500 shrink-0" />;
      case 'bricks':
        return <BrickWall className="w-4 h-4 text-rose-700 shrink-0" />;
      case 'sand':
        return <Mountain className="w-4 h-4 text-amber-600 shrink-0" />;
      case 'crush':
        return <Mountain className="w-4 h-4 text-slate-500 shrink-0" />;
      default:
        return <Hammer className="w-4 h-4 text-slate-600 shrink-0" />;
    }
  };

  const handleHeroCardDetails = (id: 'gold' | 'silver' | 'usd' | 'currency') => {
    if (id === 'gold') navigateTo('live-gold-rate');
    else if (id === 'silver') navigateTo('live-silver-rate');
    else if (id === 'usd') navigateTo('dollar-rate-today');
    else navigateTo('currency-rates');
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: data.theme.pageBg }}>
      {/* BUILDER STUDIO CONTROL BAR */}
      {showStudioBar ? (
        <div className="bg-[#0B0E14] text-white border-b border-amber-500/30 px-4 py-2">
          <div className="max-w-[1260px] mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span className="font-bold text-[#F5B82E]">Astra + Free Elementor Studio</span>
              <span className="hidden sm:inline text-slate-500">·</span>
              <span className="hidden sm:inline">All 12 Pages Ready · Edit content &amp; export directly to WordPress</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setEditorOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold bg-[#F5B82E] text-slate-900 hover:brightness-105 transition whitespace-nowrap shrink-0"
              >
                <Pencil className="w-3.5 h-3.5" /> Edit Website
              </button>
              <button
                onClick={() => {
                  setExportTab('json');
                  setExportOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold bg-sky-600 text-white hover:bg-sky-500 transition whitespace-nowrap shrink-0"
              >
                <Layers className="w-3.5 h-3.5" /> Export Astra + Elementor
              </button>
              <button
                onClick={() => {
                  setExportTab('hostinger');
                  setExportOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-500 transition whitespace-nowrap shrink-0"
              >
                Deploy on Hostinger
              </button>
              <button
                onClick={() => setShowStudioBar(false)}
                title="Hide studio toolbar for clean preview"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs text-slate-300 hover:text-white hover:bg-white/10 transition whitespace-nowrap shrink-0"
              >
                <EyeOff className="w-3.5 h-3.5" /> <span className="hidden md:inline">Hide Bar</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setShowStudioBar(true)}
          className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#131820] text-[#F5B82E] border border-amber-400/40 shadow-lg text-xs font-bold hover:scale-105 transition"
        >
          <Eye className="w-3.5 h-3.5" /> Studio &amp; Export
        </button>
      )}

      {/* 1. TOP UTILITY BAR (Astra Above Header) */}
      <div className="bg-[#0F131A] text-slate-300 border-b border-white/10 text-xs">
        <div className="max-w-[1260px] mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="tabular-nums font-medium text-slate-200">{data.branding.dateTimeText}</div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="hidden md:flex flex-wrap items-center gap-1.5 text-[11px] text-slate-300">
              {(
                [
                  { slug: 'home', label: 'Home' },
                  { slug: 'live-gold-rate', label: 'Live Gold Rate' },
                  { slug: 'live-silver-rate', label: 'Live Silver Rate' },
                  { slug: 'dollar-rate-today', label: 'Dollar Rate Today' },
                  { slug: 'currency-rates', label: 'Currency Rates' },
                  { slug: 'about-us', label: 'About Us' },
                  { slug: 'contact-us', label: 'Contact Us' },
                  { slug: 'privacy-policy', label: 'Privacy Policy' },
                  { slug: 'disclaimer', label: 'Disclaimer' },
                ] as { slug: PageSlug; label: string }[]
              ).map((lnk, idx) => (
                <React.Fragment key={lnk.slug}>
                  {idx > 0 && <span className="text-slate-600">|</span>}
                  <button
                    onClick={() => navigateTo(lnk.slug)}
                    className={`whitespace-nowrap transition-colors cursor-pointer ${
                      currentPage === lnk.slug
                        ? 'font-bold text-[#F5B82E]'
                        : 'hover:text-white'
                    }`}
                  >
                    {lnk.label}
                  </button>
                </React.Fragment>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <a
                href={data.socialLinks.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-6 h-6 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:opacity-90"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a
                href={data.socialLinks.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-6 h-6 rounded-full bg-[#292a32] border border-white/25 text-white flex items-center justify-center hover:opacity-90 text-[11px] font-bold"
              >
                ♪
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp VIP"
                className="w-6 h-6 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:opacity-90"
              >
                <MessageCircle className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER / MASTHEAD (Astra Primary Header) */}
      <header style={{ backgroundColor: data.theme.darkHeader }} className="text-white border-b border-white/10">
        <div className="max-w-[1260px] mx-auto px-4 py-3.5 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="w-full lg:w-auto flex items-center justify-between">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('home');
              }}
              className="flex items-center gap-3 shrink-0"
            >
              <LogoEmblem gold={data.theme.primaryGold} />
              <div>
                <div className="text-2xl sm:text-[26px] font-extrabold tracking-tight leading-none font-display">
                  <span style={{ color: data.theme.primaryGold }}>
                    {data.branding.brandName.split('.')[0]}
                  </span>
                  {data.branding.brandName.includes('.') && (
                    <span className="text-white">.{data.branding.brandName.split('.').slice(1).join('.')}</span>
                  )}
                </div>
                <div className="text-xs text-slate-300 mt-0.5">{data.branding.tagline}</div>
              </div>
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 rounded-md border border-white/15 text-slate-200 hover:bg-white/10"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative w-full lg:max-w-md">
            <div className="flex items-stretch rounded-md overflow-hidden bg-white shadow-sm">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search rates, news, tools..."
                className="w-full px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                aria-label="Search"
                onClick={() => {
                  if (searchResults[0]) {
                    searchResults[0].action();
                    setSearchQuery('');
                  }
                }}
                style={{ backgroundColor: data.theme.primaryGold }}
                className="px-4 flex items-center justify-center text-slate-900 hover:brightness-95 transition"
              >
                <Search className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

            {searchResults.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-1.5 z-40 rounded-lg bg-white text-slate-900 shadow-xl border border-slate-200 divide-y divide-slate-100 overflow-hidden">
                {searchResults.map((res, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      res.action();
                      setSearchQuery('');
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-amber-50 flex items-center justify-between gap-3"
                  >
                    <span className="font-medium truncate">{res.label}</span>
                    <span className="text-xs text-slate-500 shrink-0">{res.category}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Trust Badge Box */}
          <div className="hidden lg:flex items-center gap-2.5 rounded-md border border-amber-400/35 bg-[#1B212C] px-3.5 py-2 shrink-0">
            <ShieldCheck className="w-5 h-5 shrink-0" style={{ color: data.theme.primaryGold }} />
            <span className="text-xs font-semibold text-slate-100 whitespace-nowrap">
              {data.branding.trustBadgeText}
            </span>
          </div>
        </div>

        {/* 3. PRIMARY NAVIGATION BAR (Astra Below Header) */}
        <nav className="bg-[#0F131A] border-t border-white/10">
          <div className="max-w-[1260px] mx-auto px-4">
            <div
              className={`${
                mobileMenuOpen ? 'flex' : 'hidden'
              } lg:flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 py-2`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-1 lg:gap-1.5">
                {mainNavItems.map((item) => {
                  const isActive = currentPage === item.slug;
                  return (
                    <button
                      key={item.slug}
                      onClick={() => navigateTo(item.slug)}
                      style={isActive ? { backgroundColor: data.theme.primaryGold } : undefined}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs sm:text-[13px] transition whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'font-bold text-slate-950'
                          : 'font-medium text-slate-200 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {item.slug === 'home' && <Home className="w-4 h-4" />}
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                style={{ backgroundColor: data.theme.whatsappGreen }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md text-xs sm:text-sm font-bold text-white hover:brightness-110 transition whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" /> VIP Group
              </a>
            </div>
          </div>
        </nav>
      </header>

      {/* PAGE CONTENT ROUTER */}
      {currentPage !== 'home' ? (
        <main className="flex-1">
          <PortalPages
            page={currentPage}
            data={data}
            onNavigate={navigateTo}
            onOpenCalculator={(tab) => openCalc(tab)}
          />
        </main>
      ) : (
        <>
          {/* 4. HERO SECTION + 4-CARD KPI STRIP */}
          <section
            className="relative overflow-hidden text-white border-b border-slate-800"
            style={{ backgroundColor: '#0E1218' }}
          >
            <div className="absolute inset-y-0 right-0 w-full lg:w-[62%] opacity-85 pointer-events-none">
              <HeroBullionBackdrop />
            </div>
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(90deg, rgba(14,18,24,0.98) 0%, rgba(14,18,24,0.88) 42%, rgba(14,18,24,0.35) 100%)',
              }}
            />

            <div className="relative max-w-[1260px] mx-auto px-4 pt-9 pb-7">
              <div className="max-w-xl">
                <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.15] tracking-tight text-white [text-wrap:balance]">
                  {data.hero.headline}
                </h1>
                <p className="mt-3 text-base sm:text-lg text-slate-200 leading-relaxed max-w-md">
                  {data.hero.subtitle}
                </p>
                <div className="mt-5">
                  <button
                    onClick={() => navigateTo('live-gold-rate')}
                    style={{ backgroundColor: data.theme.primaryGold }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-slate-950 shadow-lg hover:brightness-105 transition cursor-pointer"
                  >
                    {data.hero.ctaLabel}
                  </button>
                </div>
              </div>

              {/* 4-Card Rate Strip */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {data.heroCards.map((card) => (
                  <div
                    key={card.id}
                    className="rounded-xl border border-white/15 bg-gradient-to-b from-[#232A36]/95 to-[#151A23]/95 p-4 flex flex-col justify-between gap-3 shadow-lg backdrop-blur-xs"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="shrink-0">
                        {card.id === 'gold' && <GoldBarThumb />}
                        {card.id === 'silver' && <SilverBarThumb />}
                        {card.id === 'usd' && <UsFlagBadge />}
                        {card.id === 'currency' && <CurrencyCoinsCluster />}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-slate-200 truncate">{card.title}</div>
                        <div className="text-xl font-extrabold text-white tabular-nums leading-tight mt-0.5 truncate">
                          {card.value}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs mt-1">
                          <span
                            className={`inline-flex items-center gap-0.5 font-bold tabular-nums ${
                              card.trend === 'up'
                                ? 'text-emerald-400'
                                : card.trend === 'down'
                                ? 'text-rose-400'
                                : 'text-slate-300'
                            }`}
                          >
                            {card.trend === 'up' && <ArrowUp className="w-3 h-3" />}
                            {card.trend === 'down' && <ArrowDown className="w-3 h-3" />}
                            {card.changeText}
                          </span>
                          <span className="text-slate-400 truncate">{card.subLabel}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center pt-1">
                      <button
                        onClick={() => handleHeroCardDetails(card.id)}
                        style={{ backgroundColor: data.theme.primaryGold }}
                        className="px-4 py-1.5 rounded-md text-xs font-bold text-slate-950 hover:brightness-105 transition cursor-pointer whitespace-nowrap"
                      >
                        {card.buttonText}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. MAIN PORTAL BODY */}
          <main className="flex-1 max-w-[1260px] w-full mx-auto px-4 py-6 space-y-6">
            {/* ROW 1: METAL RATES | FREE ONLINE CALCULATORS | CONSTRUCTION RATES */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Metal Rates */}
              <section className="lg:col-span-3 rounded-xl bg-white border border-slate-200 shadow-xs overflow-hidden flex flex-col">
                <div
                  style={{ backgroundColor: data.theme.darkSurface }}
                  className="px-4 py-3 text-white flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4" style={{ color: data.theme.primaryGold }} />
                    <h2 className="text-base font-bold">Metal Rates</h2>
                  </div>
                  <button
                    onClick={() => setDetailModal({ type: 'rate-detail', category: 'metals' })}
                    className="text-xs text-slate-300 hover:text-white"
                  >
                    Details
                  </button>
                </div>
                <div className="divide-y divide-slate-100 flex-1">
                  {data.metalRates.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setDetailModal({ type: 'rate-detail', category: 'metals' })}
                      className="w-full px-4 py-3 flex items-center justify-between hover:bg-slate-50 transition-colors text-left"
                    >
                      <span className="flex items-center gap-2.5 text-sm font-semibold text-slate-800">
                        {renderMetalIcon(item.iconKey)}
                        {item.name}
                      </span>
                      <span className="flex items-center gap-1.5 text-sm font-bold text-slate-900 tabular-nums">
                        {item.price}
                        {item.trend === 'down' ? (
                          <ArrowDown className="w-3.5 h-3.5 text-rose-600" />
                        ) : (
                          <ArrowUp className="w-3.5 h-3.5 text-emerald-600" />
                        )}
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              {/* Free Online Calculators Center Feature Card */}
              <section className="lg:col-span-5 rounded-xl bg-[#141923] text-white border border-slate-800 shadow-md overflow-hidden relative flex flex-col justify-between p-6">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center h-full">
                  <div className="sm:col-span-7 space-y-4 z-10">
                    <h2
                      className="text-2xl sm:text-[26px] font-extrabold leading-tight"
                      style={{ color: data.theme.primaryGold }}
                    >
                      {data.calculatorCard.title}
                    </h2>
                    <ul className="space-y-2.5">
                      {data.calculatorCard.items.map((item) => (
                        <li key={item.id}>
                          <button
                            onClick={() => openCalc(item.id)}
                            className="flex items-center gap-2.5 text-sm font-medium text-slate-100 hover:text-[#F5B82E] transition-colors cursor-pointer"
                          >
                            <Check className="w-4 h-4 shrink-0" style={{ color: data.theme.primaryGold }} />
                            <span>{item.label}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-1">
                      <button
                        onClick={() => navigateTo('tools')}
                        style={{ backgroundColor: data.theme.primaryGold }}
                        className="px-5 py-2 rounded-full text-xs sm:text-sm font-bold text-slate-950 hover:brightness-105 transition cursor-pointer"
                      >
                        {data.calculatorCard.buttonText}
                      </button>
                    </div>
                  </div>
                  <div className="sm:col-span-5 h-44 sm:h-52 flex items-center justify-center">
                    <CalculatorScalesArt />
                  </div>
                </div>
              </section>

              {/* Construction Rates */}
              <section className="lg:col-span-4 rounded-xl bg-white border border-slate-200 shadow-xs overflow-hidden flex flex-col">
                <div
                  style={{ backgroundColor: data.theme.darkSurface }}
                  className="px-4 py-3 text-white flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <HardHat className="w-4 h-4" style={{ color: data.theme.primaryGold }} />
                    <h2 className="text-base font-bold">Construction Rates</h2>
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div className="grid grid-cols-12 gap-3 items-stretch flex-1">
                    <div className="col-span-7 divide-y divide-slate-100">
                      {data.constructionRates.map((item) => (
                        <div
                          key={item.id}
                          className="py-2.5 flex items-center justify-between gap-2 text-xs sm:text-sm"
                        >
                          <span className="flex items-center gap-1.5 font-semibold text-slate-800 truncate">
                            {renderConstructionIcon(item.iconKey)}
                            <span className="truncate">{item.name}</span>
                          </span>
                          <span className="flex items-center gap-1 font-bold text-slate-900 tabular-nums shrink-0">
                            {item.price}
                            {item.trend === 'down' ? (
                              <ArrowDown className="w-3 h-3 text-rose-600" />
                            ) : (
                              <ArrowUp className="w-3 h-3 text-emerald-600" />
                            )}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="col-span-5 flex items-center justify-center">
                      <div className="w-full h-40 rounded-lg overflow-hidden">
                        <CementBricksArt />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center pt-1">
                    <button
                      onClick={() => setDetailModal({ type: 'rate-detail', category: 'construction' })}
                      style={{ backgroundColor: data.theme.primaryGold }}
                      className="px-5 py-2 rounded-full text-xs font-bold text-slate-950 hover:brightness-105 transition cursor-pointer"
                    >
                      View All Rates →
                    </button>
                  </div>
                </div>
              </section>
            </div>

            {/* ROW 2: LATEST MARKET NEWS | OUR FEATURED GUIDES */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Latest Market News */}
              <section className="lg:col-span-5 rounded-xl bg-white border border-slate-200 shadow-xs overflow-hidden flex flex-col">
                <div
                  style={{ backgroundColor: data.theme.darkSurface }}
                  className="px-4 py-3 text-white flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <Newspaper className="w-4 h-4" style={{ color: data.theme.primaryGold }} />
                    <h2 className="text-base font-bold">Latest Market News</h2>
                  </div>
                  <button
                    onClick={() => navigateTo('latest-news')}
                    className="text-xs font-semibold hover:underline"
                    style={{ color: data.theme.primaryGold }}
                  >
                    View All →
                  </button>
                </div>
                <div className="divide-y divide-slate-100 flex-1">
                  {data.news.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setDetailModal({ type: 'news-item', item })}
                      className="w-full p-3.5 flex items-center gap-3.5 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <div className="w-28 h-[72px] rounded-md overflow-hidden shrink-0 border border-slate-200">
                        <NewsThumbArt type={item.thumbType} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                          {item.title}
                        </h3>
                        <div className="text-xs text-slate-500 mt-1.5 tabular-nums">{item.timestamp}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              {/* Our Featured Guides */}
              <section className="lg:col-span-7 rounded-xl bg-white border border-slate-200 shadow-xs overflow-hidden flex flex-col">
                <div
                  style={{ backgroundColor: data.theme.darkSurface }}
                  className="px-4 py-3 text-white flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4" style={{ color: data.theme.primaryGold }} />
                    <h2 className="text-base font-bold">Our Featured Guides</h2>
                  </div>
                  <button
                    onClick={() => setDetailModal({ type: 'all-guides' })}
                    className="text-xs font-semibold hover:underline"
                    style={{ color: data.theme.primaryGold }}
                  >
                    View All →
                  </button>
                </div>
                <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1 items-stretch">
                  {data.guides.map((guide) => (
                    <button
                      key={guide.id}
                      onClick={() => setDetailModal({ type: 'guide-item', item: guide })}
                      className="rounded-lg border border-slate-200 bg-slate-50/70 hover:bg-white hover:shadow-md transition-all overflow-hidden flex flex-col text-center cursor-pointer"
                    >
                      <div className="h-32 w-full overflow-hidden">
                        <GuideThumbArt type={guide.thumbType} />
                      </div>
                      <div className="p-3.5 flex-1 flex items-center justify-center">
                        <h3 className="text-sm font-bold text-slate-900 leading-snug">{guide.title}</h3>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            </div>
          </main>
        </>
      )}

      {/* TEKIBIN SOCIAL & WHATSAPP COMMUNITY BOX */}
      <section className="max-w-[1260px] w-full mx-auto px-4 pb-6">
        <div className="rounded-2xl bg-[#111c2e] border border-[#d9b96e] p-4 sm:p-5 text-white shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 sm:w-[52px] sm:h-[52px] shrink-0 rounded-xl bg-[#d9b96e] text-[#111c2e] flex items-center justify-center text-2xl font-extrabold font-display">
              {data.socialLinks.title.charAt(0) || 'T'}
            </div>
            <div>
              <h3 className="text-lg sm:text-[21px] font-extrabold tracking-wide text-[#f4d58a] leading-tight">
                {data.socialLinks.title}
              </h3>
              <p className="text-xs sm:text-[13px] text-[#d3dbe7] mt-1 leading-snug">
                Gold Rate Today · Pakistan — Follow us for daily market updates
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-4 gap-2.5">
            <a
              href={data.socialLinks.whatsappVipUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-12 px-3 py-3 rounded-[10px] bg-[#176b47] hover:opacity-90 hover:-translate-y-0.5 transition flex items-center justify-center gap-2 text-xs sm:text-[13px] font-bold text-white whitespace-nowrap"
            >
              <Crown className="w-4 h-4 text-[#f4d58a] shrink-0" />
              <span>WhatsApp VIP</span>
            </a>

            <a
              href={data.socialLinks.whatsappFreeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-12 px-3 py-3 rounded-[10px] bg-[#23885c] hover:opacity-90 hover:-translate-y-0.5 transition flex items-center justify-center gap-2 text-xs sm:text-[13px] font-bold text-white whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Free Group</span>
            </a>

            <a
              href={data.socialLinks.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-12 px-3 py-3 rounded-[10px] bg-[#292a32] border border-[#555661] hover:opacity-90 hover:-translate-y-0.5 transition flex items-center justify-center gap-2 text-xs sm:text-[13px] font-bold text-white whitespace-nowrap"
            >
              <span>♪ TikTok</span>
            </a>

            <a
              href={data.socialLinks.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-12 px-3 py-3 rounded-[10px] bg-[#2056a4] hover:opacity-90 hover:-translate-y-0.5 transition flex items-center justify-center gap-2 text-xs sm:text-[13px] font-bold text-white whitespace-nowrap"
            >
              <Facebook className="w-4 h-4 shrink-0" />
              <span>Facebook</span>
            </a>
          </div>

          <p className="mt-3.5 text-center text-xs text-[#bdc7d6]">
            {data.socialLinks.note}
          </p>
        </div>
      </section>

      {/* 6. WHATSAPP VIP GROUP BANNER */}
      <section style={{ backgroundColor: data.theme.whatsappGreen }} className="text-white">
        <div className="max-w-[1260px] mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-14 h-14 rounded-full bg-white text-[#1E9E49] flex items-center justify-center shadow-md shrink-0">
              <MessageCircle className="w-8 h-8 fill-current" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">{data.whatsapp.title}</h2>
              <p className="text-sm text-emerald-50 mt-0.5">{data.whatsapp.subtitle}</p>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end gap-1 shrink-0">
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              style={{ backgroundColor: data.theme.primaryGold }}
              className="px-6 py-2 rounded-full text-sm font-extrabold text-slate-950 shadow hover:brightness-105 transition whitespace-nowrap"
            >
              {data.whatsapp.buttonText}
            </a>
            <div className="text-lg font-extrabold tracking-wide tabular-nums">{data.whatsapp.phoneNumber}</div>
          </div>
        </div>
      </section>

      {/* 7. DARK FOOTER (Organized across all 12 Pages) */}
      <footer className="bg-[#0F131A] text-slate-300">
        <div className="max-w-[1260px] mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-1 space-y-2">
            <div className="flex items-center gap-2.5">
              <LogoEmblem gold={data.theme.primaryGold} />
              <div>
                <div className="text-lg font-extrabold tracking-tight font-display">
                  <span style={{ color: data.theme.primaryGold }}>
                    {data.branding.brandName.split('.')[0]}
                  </span>
                  {data.branding.brandName.includes('.') && (
                    <span className="text-white">.{data.branding.brandName.split('.').slice(1).join('.')}</span>
                  )}
                </div>
                <div className="text-[11px] text-slate-400">{data.branding.tagline}</div>
              </div>
            </div>
          </div>

          {/* Rates Pages */}
          <div>
            <h3 className="text-sm font-bold text-white mb-3">Rates Pages</h3>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button onClick={() => navigateTo('home')} className="hover:text-[#F5B82E]">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('live-gold-rate')} className="hover:text-[#F5B82E]">
                  Live Gold Rate
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('live-silver-rate')} className="hover:text-[#F5B82E]">
                  Live Silver Rate
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('dollar-rate-today')} className="hover:text-[#F5B82E]">
                  Dollar Rate Today
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('currency-rates')} className="hover:text-[#F5B82E]">
                  Currency Rates
                </button>
              </li>
            </ul>
          </div>

          {/* Portal & Tools */}
          <div>
            <h3 className="text-sm font-bold text-white mb-3">Explore &amp; Tools</h3>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button onClick={() => navigateTo('latest-news')} className="hover:text-[#F5B82E]">
                  › Latest News
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('tools')} className="hover:text-[#F5B82E]">
                  › Tools &amp; Calculators
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('about-us')} className="hover:text-[#F5B82E]">
                  › About Us
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('contact-us')} className="hover:text-[#F5B82E]">
                  › Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Legal Pages */}
          <div>
            <h3 className="text-sm font-bold text-white mb-3">Legal Pages</h3>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button onClick={() => navigateTo('privacy-policy')} className="hover:text-[#F5B82E]">
                  › Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('disclaimer')} className="hover:text-[#F5B82E]">
                  › Disclaimer
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('terms-conditions')} className="hover:text-[#F5B82E]">
                  › Terms &amp; Conditions
                </button>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="text-sm font-bold text-white mb-3">Follow Us</h3>
            <div className="flex items-center gap-2.5">
              <a
                href={data.socialLinks.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:opacity-90"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={data.socialLinks.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-8 h-8 rounded-full bg-[#292a32] border border-white/20 text-white flex items-center justify-center hover:opacity-90 text-sm font-bold"
              >
                ♪
              </a>
              <a
                href={data.socialLinks.whatsappVipUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp VIP"
                className="w-8 h-8 rounded-full bg-[#176b47] text-white flex items-center justify-center hover:opacity-90"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={data.socialLinks.whatsappFreeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Free Group"
                className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:opacity-90"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
            <p className="text-xs text-slate-400 mt-3">Stay Connected with {data.branding.brandName.split('.')[0]}</p>
          </div>
        </div>

        <div className="border-t border-white/10 bg-[#0A0D12]">
          <div className="max-w-[1260px] mx-auto px-4 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
            <div>{data.branding.copyrightText}</div>
            <div className="tabular-nums">{data.branding.updatedFooterText}</div>
          </div>
        </div>
      </footer>

      {/* MODALS & DRAWERS */}
      <CalculatorsModal
        isOpen={calcModal.open}
        initialTab={calcModal.tab}
        data={data}
        onClose={() => setCalcModal((prev) => ({ ...prev, open: false }))}
      />

      <DetailModals
        view={detailModal}
        data={data}
        onClose={() => setDetailModal({ type: 'none' })}
        onOpenView={(v) => setDetailModal(v)}
        onOpenCalculator={(tab) => openCalc(tab)}
      />

      <EditorDrawer
        isOpen={editorOpen}
        data={data}
        onChange={setData}
        onReset={handleReset}
        onClose={() => setEditorOpen(false)}
      />

      <AstraExportModal
        isOpen={exportOpen}
        initialTab={exportTab}
        data={data}
        onClose={() => setExportOpen(false)}
      />
    </div>
  );
}
