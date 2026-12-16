import React, { useState } from 'react';
import { X, TrendingUp, TrendingDown, Minus, BookOpen, Newspaper, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { GuideItem, NewsItem, PortalData } from '../types/portal';
import { GuideThumbArt, NewsThumbArt } from './PortalGraphics';

export type ModalView =
  | { type: 'none' }
  | { type: 'rate-detail'; category: 'gold' | 'silver' | 'usd' | 'currency' | 'metals' | 'construction' }
  | { type: 'news-item'; item: NewsItem }
  | { type: 'all-news' }
  | { type: 'guide-item'; item: GuideItem }
  | { type: 'all-guides' }
  | { type: 'info'; page: 'about' | 'contact' | 'privacy' | 'disclaimer' | 'terms' }
  | { type: 'shop' };

interface DetailModalsProps {
  view: ModalView;
  data: PortalData;
  onClose: () => void;
  onOpenView: (view: ModalView) => void;
  onOpenCalculator: (tab: 'gold' | 'silver' | 'currency' | 'purity') => void;
}

export const DetailModals: React.FC<DetailModalsProps> = ({
  view,
  data,
  onClose,
  onOpenView,
  onOpenCalculator,
}) => {
  const [contactSent, setContactSent] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');

  if (view.type === 'none') return null;

  const gold24Tola = data.heroCards.find((c) => c.id === 'gold')?.numericValue || 349500;
  const silverTola = data.heroCards.find((c) => c.id === 'silver')?.numericValue || 3280;

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.includes('@') || contactMessage.trim().length < 5) {
      setContactError('Please enter your name, a valid email, and a short message.');
      return;
    }
    setContactError('');
    setContactSent(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
      <div className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-xl bg-white shadow-2xl overflow-hidden border border-slate-200">
        {/* Top bar */}
        <div
          className="flex items-center justify-between px-5 py-4 text-white shrink-0"
          style={{ backgroundColor: data.theme.darkHeader }}
        >
          <div className="font-bold text-base sm:text-lg tracking-tight truncate pr-4">
            {view.type === 'rate-detail' &&
              (view.category === 'gold'
                ? 'Live Gold Rates in Pakistan (24K, 22K, 21K, 18K)'
                : view.category === 'silver'
                ? 'Live Silver (Chandi) Rates in Pakistan'
                : view.category === 'usd' || view.category === 'currency'
                ? 'Pakistan Open Market Currency Rates'
                : view.category === 'metals'
                ? 'Pakistan Industrial & Metal Market Rates'
                : 'Pakistan Construction Material Rates')}
            {view.type === 'news-item' && view.item.title}
            {view.type === 'all-news' && 'Latest Market News — Pakistan'}
            {view.type === 'guide-item' && view.item.title}
            {view.type === 'all-guides' && 'Our Featured Guides'}
            {view.type === 'shop' && 'TEKIBIN Verified Bullion & Tools Shop'}
            {view.type === 'info' &&
              ({
                about: 'About TEKIBIN.COM',
                contact: 'Contact Us',
                privacy: 'Privacy Policy',
                disclaimer: 'Market Rate Disclaimer',
                terms: 'Terms & Conditions',
              }[view.page])}
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-5">
          {view.type === 'rate-detail' && view.category === 'gold' && (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { k: '24K Gold', factor: 1 },
                  { k: '22K Gold', factor: 22 / 24 },
                  { k: '21K Gold', factor: 21 / 24 },
                  { k: '18K Gold', factor: 18 / 24 },
                ].map((row) => (
                  <div key={row.k} className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                    <div className="text-xs font-semibold text-slate-500">{row.k} per Tola</div>
                    <div className="text-lg font-extrabold text-slate-900 tabular-nums mt-1">
                      Rs. {Math.round(gold24Tola * row.factor).toLocaleString()}
                    </div>
                    <div className="text-xs text-slate-500 tabular-nums mt-0.5">
                      10g: Rs. {Math.round(((gold24Tola * row.factor) / 11.664) * 10).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-100 text-slate-700 text-xs">
                    <tr>
                      <th className="px-4 py-2.5 font-semibold">City Sarafa Market</th>
                      <th className="px-4 py-2.5 font-semibold">24K (1 Tola)</th>
                      <th className="px-4 py-2.5 font-semibold">22K (1 Tola)</th>
                      <th className="px-4 py-2.5 font-semibold">24K (10 Grams)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 tabular-nums">
                    {['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Multan', 'Peshawar'].map((city) => (
                      <tr key={city} className="hover:bg-slate-50">
                        <td className="px-4 py-2.5 font-semibold text-slate-900">{city}</td>
                        <td className="px-4 py-2.5">Rs. {gold24Tola.toLocaleString()}</td>
                        <td className="px-4 py-2.5">Rs. {Math.round(gold24Tola * (22 / 24)).toLocaleString()}</td>
                        <td className="px-4 py-2.5">Rs. {Math.round((gold24Tola / 11.664) * 10).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex justify-end">
                <button
                  onClick={() => onOpenCalculator('gold')}
                  className="px-4 py-2 rounded-lg text-sm font-bold text-slate-900"
                  style={{ backgroundColor: data.theme.primaryGold }}
                >
                  Open Gold Calculator →
                </button>
              </div>
            </>
          )}

          {view.type === 'rate-detail' && view.category === 'silver' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-semibold text-slate-500">999 Silver per Tola</div>
                  <div className="text-xl font-extrabold text-slate-900 tabular-nums mt-1">
                    Rs. {silverTola.toLocaleString()}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-semibold text-slate-500">10 Grams Silver</div>
                  <div className="text-xl font-extrabold text-slate-900 tabular-nums mt-1">
                    Rs. {Math.round((silverTola / 11.664) * 10).toLocaleString()}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-semibold text-slate-500">1 Gram Silver</div>
                  <div className="text-xl font-extrabold text-slate-900 tabular-nums mt-1">
                    Rs. {(silverTola / 11.664).toFixed(2)}
                  </div>
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  onClick={() => onOpenCalculator('silver')}
                  className="px-4 py-2 rounded-lg text-sm font-bold text-slate-900"
                  style={{ backgroundColor: data.theme.primaryGold }}
                >
                  Open Silver Calculator →
                </button>
              </div>
            </>
          )}

          {view.type === 'rate-detail' && (view.category === 'usd' || view.category === 'currency') && (
            <>
              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-100 text-slate-700 text-xs">
                    <tr>
                      <th className="px-4 py-2.5 font-semibold">Currency</th>
                      <th className="px-4 py-2.5 font-semibold">Buying (PKR)</th>
                      <th className="px-4 py-2.5 font-semibold">Selling (PKR)</th>
                      <th className="px-4 py-2.5 font-semibold">Change</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 tabular-nums">
                    {data.currencies.map((c) => (
                      <tr key={c.code} className="hover:bg-slate-50">
                        <td className="px-4 py-2.5 font-semibold text-slate-900">
                          {c.code} <span className="text-slate-500 font-normal">· {c.name}</span>
                        </td>
                        <td className="px-4 py-2.5">Rs. {c.buying.toFixed(2)}</td>
                        <td className="px-4 py-2.5 font-bold">Rs. {c.selling.toFixed(2)}</td>
                        <td className="px-4 py-2.5">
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
              <div className="flex justify-end">
                <button
                  onClick={() => onOpenCalculator('currency')}
                  className="px-4 py-2 rounded-lg text-sm font-bold text-slate-900"
                  style={{ backgroundColor: data.theme.primaryGold }}
                >
                  Open Currency Converter →
                </button>
              </div>
            </>
          )}

          {view.type === 'rate-detail' && view.category === 'metals' && (
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
              {data.metalRates.map((m) => (
                <div key={m.id} className="flex items-center justify-between px-4 py-3 bg-white">
                  <div>
                    <div className="font-semibold text-slate-900">{m.name}</div>
                    <div className="text-xs text-slate-500">{m.unit}</div>
                  </div>
                  <div className="text-right tabular-nums font-bold text-slate-900">{m.price}</div>
                </div>
              ))}
            </div>
          )}

          {view.type === 'rate-detail' && view.category === 'construction' && (
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
              {data.constructionRates.map((c) => (
                <div key={c.id} className="flex items-center justify-between px-4 py-3 bg-white">
                  <div>
                    <div className="font-semibold text-slate-900">{c.name}</div>
                    <div className="text-xs text-slate-500">{c.unit}</div>
                  </div>
                  <div className="text-right tabular-nums font-bold text-slate-900">{c.price}</div>
                </div>
              ))}
            </div>
          )}

          {view.type === 'news-item' && (
            <article className="space-y-4">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Newspaper className="w-4 h-4 text-amber-600" />
                <span>{view.item.category}</span>
                <span>·</span>
                <span>{view.item.timestamp}</span>
              </div>
              <div className="h-44 rounded-lg overflow-hidden border border-slate-200">
                <NewsThumbArt type={view.item.thumbType} />
              </div>
              <p className="text-base font-semibold text-slate-800 leading-relaxed">{view.item.summary}</p>
              <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                {view.item.body.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </article>
          )}

          {view.type === 'all-news' && (
            <div className="space-y-3">
              {data.news.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onOpenView({ type: 'news-item', item })}
                  className="w-full text-left flex gap-4 p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
                >
                  <div className="w-28 h-20 rounded-md overflow-hidden shrink-0">
                    <NewsThumbArt type={item.thumbType} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500">{item.category} · {item.timestamp}</div>
                    <div className="font-bold text-slate-900 mt-0.5">{item.title}</div>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">{item.summary}</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {view.type === 'guide-item' && (
            <article className="space-y-4">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <BookOpen className="w-4 h-4 text-amber-600" />
                <span>Expert Market Guide</span>
                <span>·</span>
                <span>{view.item.readTime}</span>
              </div>
              <div className="h-44 rounded-lg overflow-hidden border border-slate-200">
                <GuideThumbArt type={view.item.thumbType} />
              </div>
              <p className="text-base font-semibold text-slate-800 leading-relaxed">{view.item.summary}</p>
              <div className="space-y-4">
                {view.item.sections.map((sec, idx) => (
                  <div key={idx} className="rounded-lg bg-slate-50 border border-slate-200 p-4">
                    <h3 className="font-bold text-slate-900 text-sm">{sec.heading}</h3>
                    <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">{sec.content}</p>
                  </div>
                ))}
              </div>
            </article>
          )}

          {view.type === 'all-guides' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {data.guides.map((guide) => (
                <button
                  key={guide.id}
                  onClick={() => onOpenView({ type: 'guide-item', item: guide })}
                  className="text-left rounded-lg border border-slate-200 overflow-hidden hover:shadow-md transition-shadow bg-white"
                >
                  <div className="h-28 overflow-hidden">
                    <GuideThumbArt type={guide.thumbType} />
                  </div>
                  <div className="p-3">
                    <div className="text-xs text-slate-500">{guide.readTime}</div>
                    <div className="font-bold text-sm text-slate-900 mt-1">{guide.title}</div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {view.type === 'shop' && (
            <div className="space-y-4">
              <p className="text-sm text-slate-600">
                Explore verified bullion products, digital precision scales, and market tools listed on {data.branding.brandName}.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { title: '24K Gold Bullion Bar (1 Tola)', price: `Rs. ${gold24Tola.toLocaleString()}`, note: '999.9 Certified Assay Card' },
                  { title: '999 Fine Silver Coin (10 Tola)', price: `Rs. ${(silverTola * 10).toLocaleString()}`, note: 'Sealed Mint Packaging' },
                  { title: 'Digital Jewellery Scale (0.01g)', price: 'Rs. 3,450', note: 'Tola / Gram / Masha Modes' },
                ].map((prod) => (
                  <div key={prod.title} className="rounded-lg border border-slate-200 p-4 bg-slate-50 flex flex-col justify-between gap-3">
                    <div>
                      <ShoppingBag className="w-6 h-6 text-amber-600 mb-2" />
                      <h4 className="font-bold text-slate-900 text-sm">{prod.title}</h4>
                      <p className="text-xs text-slate-500 mt-1">{prod.note}</p>
                    </div>
                    <div>
                      <div className="text-base font-extrabold text-slate-900 tabular-nums">{prod.price}</div>
                      <a
                        href={`https://wa.me/92${data.whatsapp.phoneNumber.replace(/[^0-9]/g, '').slice(-10)}?text=${encodeURIComponent(`Assalam-o-Alaikum, I want to inquire about: ${prod.title}`)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-block w-full text-center py-2 rounded-md text-xs font-bold text-white"
                        style={{ backgroundColor: data.theme.whatsappGreen }}
                      >
                        Order via WhatsApp
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {view.type === 'info' && view.page === 'contact' && (
            <div className="space-y-4">
              {contactSent ? (
                <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-5 text-emerald-900 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-sm">Message Received</div>
                    <p className="text-xs mt-1">
                      Thank you, {contactName}. Our {data.branding.brandName} desk will respond via email or WhatsApp ({data.whatsapp.phoneNumber}).
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Full Name</label>
                      <input
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Tariq Masood"
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Email Address</label>
                      <input
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Message</label>
                    <textarea
                      rows={4}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Write your rate inquiry or feedback..."
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                  {contactError && <div className="text-xs font-semibold text-rose-600">{contactError}</div>}
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg text-sm font-bold text-slate-900"
                    style={{ backgroundColor: data.theme.primaryGold }}
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          )}

          {view.type === 'info' && view.page !== 'contact' && (
            <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
              {view.page === 'about' && (
                <>
                  <p>
                    <strong>{data.branding.brandName}</strong> is Pakistan's comprehensive daily rate and market intelligence portal covering Gold, Silver, Forex Currency, Industrial Metals, and Construction Materials.
                  </p>
                  <p>
                    Our editorial team compiles daily bullion updates from major Sarafa markets (Karachi, Lahore, Islamabad, Multan, and Peshawar) alongside practical Roman Urdu and English guides for buyers and investors.
                  </p>
                </>
              )}
              {view.page === 'privacy' && (
                <p>
                  We respect visitor privacy. Any calculator inputs or site preferences remain locally in your browser. We do not sell personal contact details to third parties.
                </p>
              )}
              {view.page === 'disclaimer' && (
                <p>
                  Market rates displayed on {data.branding.brandName} are for informational reference only and reflect indicative daily bullion, forex, and construction quotes across Pakistan. Always confirm final transaction rates with your local Sarafa dealer or exchange counter.
                </p>
              )}
              {view.page === 'terms' && (
                <p>
                  By accessing {data.branding.brandName}, you agree to use published rate data and calculators for personal or business reference without automated scraping or misrepresentation.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
