import React, { useState } from 'react';
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Minus,
  Calculator,
  ArrowRightLeft,
  Coins,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  Newspaper,
  Scale,
  FileText,
} from 'lucide-react';
import { PortalData } from '../types/portal';
import {
  CurrencyCoinsCluster,
  GoldBarThumb,
  GuideThumbArt,
  NewsThumbArt,
  SilverBarThumb,
  UsFlagBadge,
} from './PortalGraphics';

export type PageSlug =
  | 'home'
  | 'latest-news'
  | 'contact-us'
  | 'about-us'
  | 'live-gold-rate'
  | 'live-silver-rate'
  | 'currency-rates'
  | 'dollar-rate-today'
  | 'tools'
  | 'privacy-policy'
  | 'disclaimer'
  | 'terms-conditions';

export const PAGE_TITLES: Record<PageSlug, string> = {
  home: 'Home',
  'latest-news': 'Latest News',
  'contact-us': 'Contact Us',
  'about-us': 'About Us',
  'live-gold-rate': 'Live Gold Rate',
  'live-silver-rate': 'Live Silver Rate',
  'currency-rates': 'Currency Rates',
  'dollar-rate-today': 'Dollar Rate Today',
  tools: 'Tools',
  'privacy-policy': 'Privacy Policy',
  disclaimer: 'Disclaimer',
  'terms-conditions': 'Terms & Conditions',
};

interface PortalPagesProps {
  page: Exclude<PageSlug, 'home'>;
  data: PortalData;
  onNavigate: (page: PageSlug) => void;
  onOpenCalculator: (tab: 'gold' | 'silver' | 'currency' | 'purity') => void;
}

export const PortalPages: React.FC<PortalPagesProps> = ({
  page,
  data,
  onNavigate,
  onOpenCalculator,
}) => {
  const goldCard = data.heroCards.find((c) => c.id === 'gold');
  const silverCard = data.heroCards.find((c) => c.id === 'silver');
  const usdCard = data.heroCards.find((c) => c.id === 'usd');

  const gold24Tola = goldCard?.numericValue || 349500;
  const silverTola = silverCard?.numericValue || 3280;
  const usdSelling = usdCard?.numericValue || 281.0;
  const usdCurrency = data.currencies.find((c) => c.code === 'USD') || data.currencies[0];

  // Inline tools state (for Tools page)
  const [toolTab, setToolTab] = useState<'gold' | 'silver' | 'currency' | 'purity'>('gold');
  const [goldWeight, setGoldWeight] = useState('1');
  const [goldUnit, setGoldUnit] = useState<'tola' | 'gram' | '10gram' | 'masha'>('tola');
  const [goldKarat, setGoldKarat] = useState(24);
  const [silverWeight, setSilverWeight] = useState('1');
  const [silverUnit, setSilverUnit] = useState<'tola' | 'gram' | 'kg'>('tola');
  const [currAmount, setCurrAmount] = useState('100');
  const [currCode, setCurrCode] = useState('USD');
  const [currDir, setCurrDir] = useState<'toPKR' | 'fromPKR'>('toPKR');
  const [purityGram, setPurityGram] = useState('11.664');
  const [purityPct, setPurityPct] = useState('91.6');

  // Contact form state
  const [cName, setCName] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cSubject, setCSubject] = useState('Rate Inquiry');
  const [cMsg, setCMsg] = useState('');
  const [cErr, setCErr] = useState('');
  const [cSent, setCSent] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cName.trim() || !cEmail.includes('@') || cMsg.trim().length < 5) {
      setCErr('Please fill in your name, a valid email address, and your message.');
      return;
    }
    setCErr('');
    setCSent(true);
  };

  // Calculations for Tools page
  const goldGrams = (() => {
    const v = parseFloat(goldWeight) || 0;
    if (goldUnit === 'tola') return v * 11.664;
    if (goldUnit === '10gram') return v * 10;
    if (goldUnit === 'masha') return (v / 12) * 11.664;
    return v;
  })();
  const goldPerGram24 = gold24Tola / 11.664;
  const goldVal = goldGrams * goldPerGram24 * (goldKarat / 24);

  const silverGrams = (() => {
    const v = parseFloat(silverWeight) || 0;
    if (silverUnit === 'tola') return v * 11.664;
    if (silverUnit === 'kg') return v * 1000;
    return v;
  })();
  const silverVal = silverGrams * (silverTola / 11.664);

  const activeCurrency = data.currencies.find((c) => c.code === currCode) || data.currencies[0];
  const currNum = parseFloat(currAmount) || 0;
  const currOut = currDir === 'toPKR' ? currNum * activeCurrency.selling : currNum / activeCurrency.selling;

  const pureGoldGrams = (parseFloat(purityGram) || 0) * ((parseFloat(purityPct) || 0) / 100);
  const pureGoldVal = pureGoldGrams * goldPerGram24;

  return (
    <div className="max-w-[1260px] w-full mx-auto px-4 py-6 space-y-6">
      {/* Breadcrumb + Back */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <button onClick={() => onNavigate('home')} className="font-semibold hover:text-slate-900">
            Home
          </button>
          <span>/</span>
          <span className="font-bold text-slate-900">{PAGE_TITLES[page]}</span>
        </div>
        <button
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-slate-900 bg-white border border-slate-200 px-3 py-1.5 rounded-md shadow-2xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
        </button>
      </div>

      {/* 5. LIVE GOLD RATE */}
      {page === 'live-gold-rate' && (
        <div className="space-y-6">
          <div className="rounded-xl bg-[#131820] text-white p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <GoldBarThumb />
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold">Live Gold Rate in Pakistan Today</h1>
                <p className="text-sm text-slate-300 mt-1">
                  Updated {data.branding.dateTimeText} · 24K, 22K, 21K &amp; 18K Sarafa Market Rates
                </p>
              </div>
            </div>
            <div className="text-left md:text-right">
              <div className="text-xs text-slate-400">24K Gold (1 Tola)</div>
              <div className="text-3xl font-extrabold tabular-nums" style={{ color: data.theme.primaryGold }}>
                {goldCard?.value || `Rs. ${gold24Tola.toLocaleString()}`}
              </div>
              <div className="text-xs font-bold text-emerald-400 mt-0.5">{goldCard?.changeText} Today</div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { karat: '24K Pure Gold', factor: 1, purity: '99.9%' },
              { karat: '22K Jewellery Gold', factor: 22 / 24, purity: '91.6%' },
              { karat: '21K Standard Gold', factor: 21 / 24, purity: '87.5%' },
              { karat: '18K Gold', factor: 18 / 24, purity: '75.0%' },
            ].map((row) => (
              <div key={row.karat} className="rounded-xl bg-white border border-slate-200 p-5 shadow-xs">
                <div className="text-xs text-slate-500 font-semibold">{row.purity} Purity</div>
                <div className="text-base font-bold text-slate-900 mt-0.5">{row.karat}</div>
                <div className="text-2xl font-extrabold text-slate-900 tabular-nums mt-2">
                  Rs. {Math.round(gold24Tola * row.factor).toLocaleString()}
                </div>
                <div className="text-xs text-slate-500 mt-1 tabular-nums">
                  10 Grams: Rs. {Math.round(((gold24Tola * row.factor) / 11.664) * 10).toLocaleString()}
                </div>
                <div className="text-xs text-slate-500 tabular-nums">
                  1 Gram: Rs. {Math.round((gold24Tola * row.factor) / 11.664).toLocaleString()}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-white border border-slate-200 overflow-hidden shadow-xs">
            <div className="px-5 py-3.5 bg-[#1B222D] text-white flex items-center justify-between">
              <h2 className="font-bold text-base">City-Wise Gold Rates in Pakistan</h2>
              <button
                onClick={() => onOpenCalculator('gold')}
                style={{ backgroundColor: data.theme.primaryGold }}
                className="px-3.5 py-1.5 rounded-md text-xs font-bold text-slate-950"
              >
                Open Gold Calculator →
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-600 text-xs border-b border-slate-200">
                  <tr>
                    <th className="px-5 py-3 font-semibold">City</th>
                    <th className="px-5 py-3 font-semibold">24K (1 Tola)</th>
                    <th className="px-5 py-3 font-semibold">22K (1 Tola)</th>
                    <th className="px-5 py-3 font-semibold">21K (1 Tola)</th>
                    <th className="px-5 py-3 font-semibold">24K (10 Grams)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  {['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta'].map(
                    (city) => (
                      <tr key={city} className="hover:bg-slate-50">
                        <td className="px-5 py-3 font-bold text-slate-900">{city}</td>
                        <td className="px-5 py-3 font-semibold">Rs. {gold24Tola.toLocaleString()}</td>
                        <td className="px-5 py-3">Rs. {Math.round(gold24Tola * (22 / 24)).toLocaleString()}</td>
                        <td className="px-5 py-3">Rs. {Math.round(gold24Tola * (21 / 24)).toLocaleString()}</td>
                        <td className="px-5 py-3">Rs. {Math.round((gold24Tola / 11.664) * 10).toLocaleString()}</td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 6. LIVE SILVER RATE */}
      {page === 'live-silver-rate' && (
        <div className="space-y-6">
          <div className="rounded-xl bg-[#131820] text-white p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <SilverBarThumb />
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold">Live Silver (Chandi) Rate in Pakistan</h1>
                <p className="text-sm text-slate-300 mt-1">
                  Updated {data.branding.dateTimeText} · 999 Fine Silver Bullion &amp; Jewellery Quotes
                </p>
              </div>
            </div>
            <div className="text-left md:text-right">
              <div className="text-xs text-slate-400">999 Silver (1 Tola)</div>
              <div className="text-3xl font-extrabold tabular-nums text-white">
                {silverCard?.value || `Rs. ${silverTola.toLocaleString()}`}
              </div>
              <div className="text-xs font-bold text-emerald-400 mt-0.5">{silverCard?.changeText} Today</div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: '1 Tola Silver (11.664g)', price: `Rs. ${silverTola.toLocaleString()}` },
              { label: '10 Grams Silver', price: `Rs. ${Math.round((silverTola / 11.664) * 10).toLocaleString()}` },
              { label: '1 Gram Silver', price: `Rs. ${(silverTola / 11.664).toFixed(2)}` },
              { label: '1 Kilogram Silver', price: `Rs. ${Math.round((silverTola / 11.664) * 1000).toLocaleString()}` },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-white border border-slate-200 p-5 shadow-xs">
                <div className="text-xs font-semibold text-slate-500">{item.label}</div>
                <div className="text-2xl font-extrabold text-slate-900 tabular-nums mt-2">{item.price}</div>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-white border border-slate-200 overflow-hidden shadow-xs">
            <div className="px-5 py-3.5 bg-[#1B222D] text-white flex items-center justify-between">
              <h2 className="font-bold text-base">Major Cities Silver Rate Table</h2>
              <button
                onClick={() => onOpenCalculator('silver')}
                style={{ backgroundColor: data.theme.primaryGold }}
                className="px-3.5 py-1.5 rounded-md text-xs font-bold text-slate-950"
              >
                Open Silver Calculator →
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-600 text-xs border-b border-slate-200">
                  <tr>
                    <th className="px-5 py-3 font-semibold">City</th>
                    <th className="px-5 py-3 font-semibold">Per Tola (999)</th>
                    <th className="px-5 py-3 font-semibold">Per 10 Grams</th>
                    <th className="px-5 py-3 font-semibold">Per Kilogram</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  {['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Multan', 'Peshawar'].map((city) => (
                    <tr key={city} className="hover:bg-slate-50">
                      <td className="px-5 py-3 font-bold text-slate-900">{city}</td>
                      <td className="px-5 py-3 font-semibold">Rs. {silverTola.toLocaleString()}</td>
                      <td className="px-5 py-3">Rs. {Math.round((silverTola / 11.664) * 10).toLocaleString()}</td>
                      <td className="px-5 py-3">Rs. {Math.round((silverTola / 11.664) * 1000).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 7. CURRENCY RATES */}
      {page === 'currency-rates' && (
        <div className="space-y-6">
          <div className="rounded-xl bg-[#131820] text-white p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <CurrencyCoinsCluster />
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold">Today Currency Rates in Pakistan (PKR)</h1>
                <p className="text-sm text-slate-300 mt-1">
                  Open Market Forex Buying &amp; Selling Rates · Updated {data.branding.dateTimeText}
                </p>
              </div>
            </div>
            <button
              onClick={() => onOpenCalculator('currency')}
              style={{ backgroundColor: data.theme.primaryGold }}
              className="px-5 py-2.5 rounded-full text-sm font-bold text-slate-950 shrink-0"
            >
              Convert Currency →
            </button>
          </div>

          <div className="rounded-xl bg-white border border-slate-200 overflow-hidden shadow-xs">
            <div className="px-5 py-3.5 bg-[#1B222D] text-white font-bold text-base">
              All Foreign Exchange Rates Against Pakistani Rupee (PKR)
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-600 text-xs border-b border-slate-200">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Currency</th>
                    <th className="px-5 py-3 font-semibold">Code</th>
                    <th className="px-5 py-3 font-semibold">Buying (PKR)</th>
                    <th className="px-5 py-3 font-semibold">Selling (PKR)</th>
                    <th className="px-5 py-3 font-semibold">Daily Change</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  {data.currencies.map((c) => (
                    <tr key={c.code} className="hover:bg-slate-50">
                      <td className="px-5 py-3.5 font-bold text-slate-900">{c.name}</td>
                      <td className="px-5 py-3.5 font-semibold text-slate-600">{c.code}</td>
                      <td className="px-5 py-3.5">Rs. {c.buying.toFixed(2)}</td>
                      <td className="px-5 py-3.5 font-bold text-slate-900">Rs. {c.selling.toFixed(2)}</td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1 font-semibold ${
                            c.trend === 'up'
                              ? 'text-emerald-600'
                              : c.trend === 'down'
                              ? 'text-rose-600'
                              : 'text-slate-500'
                          }`}
                        >
                          {c.trend === 'up' && <TrendingUp className="w-3.5 h-3.5" />}
                          {c.trend === 'down' && <TrendingDown className="w-3.5 h-3.5" />}
                          {c.trend === 'neutral' && <Minus className="w-3.5 h-3.5" />}
                          {c.change}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 8. DOLLAR RATE TODAY */}
      {page === 'dollar-rate-today' && (
        <div className="space-y-6">
          <div className="rounded-xl bg-[#131820] text-white p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <UsFlagBadge />
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold">US Dollar Rate in Pakistan Today (USD to PKR)</h1>
                <p className="text-sm text-slate-300 mt-1">
                  Open Market &amp; Interbank USD Rate · Updated {data.branding.dateTimeText}
                </p>
              </div>
            </div>
            <div className="text-left md:text-right">
              <div className="text-xs text-slate-400">1 USD Selling Rate</div>
              <div className="text-3xl font-extrabold tabular-nums" style={{ color: data.theme.primaryGold }}>
                {usdCard?.value || `Rs. ${usdSelling.toFixed(2)}`}
              </div>
              <div className="text-xs font-bold text-emerald-400 mt-0.5">{usdCard?.changeText} Today</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-xs">
              <div className="text-xs font-semibold text-slate-500">Open Market Buying</div>
              <div className="text-2xl font-extrabold text-slate-900 tabular-nums mt-1">
                Rs. {usdCurrency.buying.toFixed(2)}
              </div>
            </div>
            <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-xs">
              <div className="text-xs font-semibold text-slate-500">Open Market Selling</div>
              <div className="text-2xl font-extrabold text-slate-900 tabular-nums mt-1">
                Rs. {usdSelling.toFixed(2)}
              </div>
            </div>
            <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-xs">
              <div className="text-xs font-semibold text-slate-500">100 USD to PKR</div>
              <div className="text-2xl font-extrabold text-emerald-700 tabular-nums mt-1">
                Rs. {(usdSelling * 100).toLocaleString()}
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white border border-slate-200 overflow-hidden shadow-xs">
            <div className="px-5 py-3.5 bg-[#1B222D] text-white flex items-center justify-between">
              <h2 className="font-bold text-base">Quick USD to PKR Conversion Reference</h2>
              <button
                onClick={() => onOpenCalculator('currency')}
                style={{ backgroundColor: data.theme.primaryGold }}
                className="px-3.5 py-1.5 rounded-md text-xs font-bold text-slate-950"
              >
                Open USD Converter →
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 tabular-nums">
              {[1, 10, 50, 100, 500, 1000, 2500, 5000].map((amt) => (
                <div key={amt} className="p-4">
                  <div className="text-xs text-slate-500 font-semibold">${amt.toLocaleString()} USD</div>
                  <div className="text-base font-extrabold text-slate-900 mt-1">
                    Rs. {Math.round(amt * usdSelling).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. LATEST NEWS */}
      {page === 'latest-news' && (
        <div className="space-y-6">
          <div className="rounded-xl bg-[#131820] text-white p-6 flex items-center gap-4">
            <Newspaper className="w-9 h-9 shrink-0" style={{ color: data.theme.primaryGold }} />
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold">Latest Market News — Pakistan</h1>
              <p className="text-sm text-slate-300 mt-1">
                Daily bullion updates, currency trends, construction rates, and expert market guides.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {data.news.map((item) => (
              <article
                key={item.id}
                className="rounded-xl bg-white border border-slate-200 overflow-hidden shadow-xs flex flex-col"
              >
                <div className="h-44 overflow-hidden border-b border-slate-200">
                  <NewsThumbArt type={item.thumbType} />
                </div>
                <div className="p-5 flex-1 flex flex-col space-y-3">
                  <div className="text-xs text-slate-500">
                    {item.category} · {item.timestamp}
                  </div>
                  <h2 className="text-lg font-extrabold text-slate-900 leading-snug">{item.title}</h2>
                  <p className="text-sm text-slate-700 leading-relaxed">{item.summary}</p>
                  <div className="space-y-2 text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
                    {item.body.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-xl bg-white border border-slate-200 overflow-hidden shadow-xs">
            <div className="px-5 py-3.5 bg-[#1B222D] text-white font-bold text-base">
              Featured Market Guides
            </div>
            <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
              {data.guides.map((g) => (
                <div key={g.id} className="rounded-lg border border-slate-200 overflow-hidden bg-slate-50">
                  <div className="h-32 overflow-hidden">
                    <GuideThumbArt type={g.thumbType} />
                  </div>
                  <div className="p-4 space-y-2">
                    <div className="text-xs text-slate-500">{g.readTime}</div>
                    <h3 className="font-bold text-slate-900 text-sm">{g.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{g.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 9. TOOLS (Full Calculators Page) */}
      {page === 'tools' && (
        <div className="space-y-6">
          <div className="rounded-xl bg-[#131820] text-white p-6">
            <h1 className="text-2xl sm:text-3xl font-extrabold">Free Online Rate &amp; Purity Tools</h1>
            <p className="text-sm text-slate-300 mt-1">
              Calculate 24K/22K/21K Gold, 999 Silver, Foreign Currency, and Jewellery Purity using live portal rates.
            </p>
          </div>

          <div className="rounded-xl bg-white border border-slate-200 overflow-hidden shadow-xs">
            <div className="flex flex-wrap gap-2 bg-slate-100 p-3 border-b border-slate-200">
              {[
                { id: 'gold' as const, label: 'Gold Calculator', icon: <Coins className="w-4 h-4" /> },
                { id: 'silver' as const, label: 'Silver Calculator', icon: <Calculator className="w-4 h-4" /> },
                { id: 'currency' as const, label: 'Currency Converter', icon: <ArrowRightLeft className="w-4 h-4" /> },
                { id: 'purity' as const, label: 'Gold Purity Calculator', icon: <ShieldCheck className="w-4 h-4" /> },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setToolTab(t.id)}
                  style={toolTab === t.id ? { backgroundColor: data.theme.primaryGold } : undefined}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition ${
                    toolTab === t.id ? 'text-slate-950 shadow-xs' : 'bg-white text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {t.icon} {t.label}
                </button>
              ))}
            </div>

            <div className="p-6 space-y-5">
              {toolTab === 'gold' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Gold Weight</label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={goldWeight}
                        onChange={(e) => setGoldWeight(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Unit</label>
                      <select
                        value={goldUnit}
                        onChange={(e) => setGoldUnit(e.target.value as typeof goldUnit)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold bg-white"
                      >
                        <option value="tola">Tola (11.664g)</option>
                        <option value="gram">Gram (g)</option>
                        <option value="10gram">10 Grams</option>
                        <option value="masha">Masha</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Karat</label>
                      <select
                        value={goldKarat}
                        onChange={(e) => setGoldKarat(Number(e.target.value))}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold bg-white"
                      >
                        <option value={24}>24K (99.9%)</option>
                        <option value={22}>22K (91.6%)</option>
                        <option value={21}>21K (87.5%)</option>
                        <option value={18}>18K (75.0%)</option>
                      </select>
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#131820] text-white p-5 flex flex-col sm:flex-row justify-between gap-3">
                    <div>
                      <div className="text-xs text-slate-400">
                        Calculated Value ({goldKarat}K · {goldGrams.toFixed(2)} Grams)
                      </div>
                      <div className="text-3xl font-extrabold tabular-nums mt-1" style={{ color: data.theme.primaryGold }}>
                        Rs. {Math.round(goldVal).toLocaleString()}
                      </div>
                    </div>
                    <div className="text-xs text-slate-300 tabular-nums space-y-1">
                      <div>24K Reference: Rs. {gold24Tola.toLocaleString()}/Tola</div>
                      <div>1 Tola = 11.664 Grams = 12 Masha</div>
                    </div>
                  </div>
                </>
              )}

              {toolTab === 'silver' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Silver Weight</label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={silverWeight}
                        onChange={(e) => setSilverWeight(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Unit</label>
                      <select
                        value={silverUnit}
                        onChange={(e) => setSilverUnit(e.target.value as typeof silverUnit)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold bg-white"
                      >
                        <option value="tola">Tola (11.664g)</option>
                        <option value="gram">Gram (g)</option>
                        <option value="kg">Kilogram (1000g)</option>
                      </select>
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#131820] text-white p-5">
                    <div className="text-xs text-slate-400">Estimated Silver Value ({silverGrams.toFixed(2)}g)</div>
                    <div className="text-3xl font-extrabold tabular-nums mt-1">
                      Rs. {Math.round(silverVal).toLocaleString()}
                    </div>
                  </div>
                </>
              )}

              {toolTab === 'currency' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Amount</label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={currAmount}
                        onChange={(e) => setCurrAmount(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Currency</label>
                      <select
                        value={currCode}
                        onChange={(e) => setCurrCode(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold bg-white"
                      >
                        {data.currencies.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.code} — {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Direction</label>
                      <select
                        value={currDir}
                        onChange={(e) => setCurrDir(e.target.value as typeof currDir)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold bg-white"
                      >
                        <option value="toPKR">{currCode} → PKR</option>
                        <option value="fromPKR">PKR → {currCode}</option>
                      </select>
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#131820] text-white p-5">
                    <div className="text-xs text-slate-400">Converted Result</div>
                    <div className="text-3xl font-extrabold tabular-nums mt-1" style={{ color: data.theme.primaryGold }}>
                      {currDir === 'toPKR'
                        ? `Rs. ${currOut.toLocaleString(undefined, { maximumFractionDigits: 2 })}`
                        : `${currOut.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${currCode}`}
                    </div>
                  </div>
                </>
              )}

              {toolTab === 'purity' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Weight (Grams)</label>
                      <input
                        type="number"
                        min="0"
                        step="0.001"
                        value={purityGram}
                        onChange={(e) => setPurityGram(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Purity %</label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        step="0.1"
                        value={purityPct}
                        onChange={(e) => setPurityPct(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold tabular-nums"
                      />
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#131820] text-white p-5 flex flex-col sm:flex-row justify-between gap-3">
                    <div>
                      <div className="text-xs text-slate-400">Pure 24K Gold Weight</div>
                      <div className="text-3xl font-extrabold tabular-nums mt-1" style={{ color: data.theme.primaryGold }}>
                        {pureGoldGrams.toFixed(3)} g
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Pure Gold Value</div>
                      <div className="text-2xl font-extrabold tabular-nums mt-1">
                        Rs. {Math.round(pureGoldVal).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 4. ABOUT US */}
      {page === 'about-us' && (
        <div className="rounded-xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">About {data.branding.brandName}</h1>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            <strong>{data.branding.brandName}</strong> ({data.branding.tagline}) is built to provide clear, fast, and dependable daily market rates for citizens, jewellers, builders, and overseas Pakistanis.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {[
              {
                title: 'Bullion & Forex Coverage',
                desc: 'Daily 24K, 22K, 21K, and 18K gold rates alongside 999 silver and open-market USD/EUR/GBP/SAR/AED currency rates.',
              },
              {
                title: 'Construction & Metals',
                desc: 'Track Cement, Bricks, Sand, Crush, Steel Sariya, Copper, Platinum, and Iron Scrap prices in one unified portal.',
              },
              {
                title: 'Practical Calculators & Guides',
                desc: 'Easy Tola-to-Gram conversion, purity checks, and Roman Urdu + English educational guides.',
              },
            ].map((box) => (
              <div key={box.title} className="rounded-lg bg-slate-50 border border-slate-200 p-4">
                <h2 className="font-bold text-slate-900 text-sm">{box.title}</h2>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{box.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. CONTACT US */}
      {page === 'contact-us' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 rounded-xl bg-[#131820] text-white p-6 space-y-5">
            <h1 className="text-2xl font-extrabold">Contact {data.branding.brandName}</h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Have a question about today&apos;s gold rate, bulk construction material quotes, or VIP WhatsApp updates? Reach out directly.
            </p>
            <div className="space-y-3 text-sm text-slate-200">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 shrink-0" style={{ color: data.theme.primaryGold }} />
                <span className="tabular-nums">{data.whatsapp.phoneNumber}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 shrink-0" style={{ color: data.theme.primaryGold }} />
                <span>info@{data.branding.brandName.toLowerCase()}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 shrink-0" style={{ color: data.theme.primaryGold }} />
                <span>Karachi · Lahore · Islamabad, Pakistan</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-xl bg-white border border-slate-200 p-6 shadow-xs">
            {cSent ? (
              <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-5 text-emerald-900 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-sm">Thank you, {cName}!</div>
                  <p className="text-xs mt-1">
                    Your inquiry regarding <strong>{cSubject}</strong> has been received. We will contact you shortly.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900">Send a Message</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Full Name</label>
                    <input
                      type="text"
                      value={cName}
                      onChange={(e) => setCName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Email</label>
                    <input
                      type="email"
                      value={cEmail}
                      onChange={(e) => setCEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Topic</label>
                  <select
                    value={cSubject}
                    onChange={(e) => setCSubject(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                  >
                    <option>Rate Inquiry</option>
                    <option>VIP WhatsApp Group</option>
                    <option>Advertising / Partnership</option>
                    <option>Feedback &amp; Corrections</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Message</label>
                  <textarea
                    rows={4}
                    value={cMsg}
                    onChange={(e) => setCMsg(e.target.value)}
                    placeholder="Write your message..."
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                {cErr && <div className="text-xs font-semibold text-rose-600">{cErr}</div>}
                <button
                  type="submit"
                  style={{ backgroundColor: data.theme.primaryGold }}
                  className="px-5 py-2.5 rounded-lg text-sm font-bold text-slate-950"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 10. PRIVACY POLICY */}
      {page === 'privacy-policy' && (
        <div className="rounded-xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-6 h-6 text-amber-600" />
            <h1 className="text-2xl font-extrabold text-slate-900">Privacy Policy</h1>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            At <strong>{data.branding.brandName}</strong>, protecting visitor privacy is a priority. This policy outlines how basic browser data and contact inquiries are handled.
          </p>
          <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <h2 className="font-bold text-slate-900">1. Information We Collect</h2>
            <p>
              Calculator values run locally in your browser. We only receive personal details when you voluntarily submit a contact form or message us on WhatsApp.
            </p>
            <h2 className="font-bold text-slate-900">2. Cookies &amp; Local Preferences</h2>
            <p>
              Standard browser storage may be used to remember portal display preferences and improve page loading speed.
            </p>
            <h2 className="font-bold text-slate-900">3. Third-Party Links</h2>
            <p>
              External links such as WhatsApp or social channels are governed by their respective platform privacy policies.
            </p>
          </div>
        </div>
      )}

      {/* 11. DISCLAIMER */}
      {page === 'disclaimer' && (
        <div className="rounded-xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5">
            <Scale className="w-6 h-6 text-amber-600" />
            <h1 className="text-2xl font-extrabold text-slate-900">Disclaimer</h1>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            All Gold, Silver, Forex Currency, Metal, and Construction rates published on <strong>{data.branding.brandName}</strong> are compiled for informational and educational purposes only.
          </p>
          <p className="text-sm text-slate-700 leading-relaxed">
            Market prices fluctuate continuously across local Sarafa associations, open market exchange counters, and wholesale dealers. Always verify final buying/selling quotes directly with an authorized jeweller, bank, or supplier before completing any financial transaction.
          </p>
        </div>
      )}

      {/* 12. TERMS & CONDITIONS */}
      {page === 'terms-conditions' && (
        <div className="rounded-xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5">
            <FileText className="w-6 h-6 text-amber-600" />
            <h1 className="text-2xl font-extrabold text-slate-900">Terms &amp; Conditions</h1>
          </div>
          <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <p>
              By accessing and using <strong>{data.branding.brandName}</strong>, you agree to comply with the following terms:
            </p>
            <h2 className="font-bold text-slate-900">1. Informational Use</h2>
            <p>
              Rate tables, news summaries, and calculators are provided as reference tools and do not constitute formal financial or investment advice.
            </p>
            <h2 className="font-bold text-slate-900">2. Content &amp; Intellectual Property</h2>
            <p>
              Market guides, graphics, and site structure belong to {data.branding.brandName} and may not be republished commercially without prior permission.
            </p>
            <h2 className="font-bold text-slate-900">3. Updates to Terms</h2>
            <p>
              We reserve the right to update rates, features, and terms at any time without prior notice.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
