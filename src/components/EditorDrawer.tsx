import React, { useState } from 'react';
import { X, RotateCcw, Plus, Trash2, Check } from 'lucide-react';
import { PortalData, TrendDirection } from '../types/portal';

interface EditorDrawerProps {
  isOpen: boolean;
  data: PortalData;
  onChange: (next: PortalData) => void;
  onReset: () => void;
  onClose: () => void;
}

type EditorSection = 'brand' | 'hero' | 'metals' | 'construction' | 'news' | 'guides' | 'whatsapp' | 'colors';

export const EditorDrawer: React.FC<EditorDrawerProps> = ({
  isOpen,
  data,
  onChange,
  onReset,
  onClose,
}) => {
  const [section, setSection] = useState<EditorSection>('hero');
  const [savedNotice, setSavedNotice] = useState(false);

  if (!isOpen) return null;

  const notifySaved = () => {
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1500);
  };

  const updateData = (updater: (prev: PortalData) => PortalData) => {
    onChange(updater(data));
    notifySaved();
  };

  const navItems: { id: EditorSection; label: string }[] = [
    { id: 'hero', label: 'Hero & 4 Rates' },
    { id: 'metals', label: 'Metal Rates' },
    { id: 'construction', label: 'Construction' },
    { id: 'news', label: 'Market News' },
    { id: 'guides', label: 'Featured Guides' },
    { id: 'whatsapp', label: 'WhatsApp VIP' },
    { id: 'brand', label: 'Header & Footer' },
    { id: 'colors', label: 'Theme Colors' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
      <div className="w-full max-w-xl bg-white h-full shadow-2xl flex flex-col border-l border-slate-200">
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#131820] text-white shrink-0">
          <div>
            <h2 className="text-base font-bold">Live Website Editor</h2>
            <p className="text-xs text-slate-300">Changes update the site &amp; Elementor export immediately</p>
          </div>
          <div className="flex items-center gap-2">
            {savedNotice && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                <Check className="w-3.5 h-3.5" /> Saved
              </span>
            )}
            <button
              onClick={onReset}
              title="Reset to default template"
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-xs font-semibold text-slate-200 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
            <button
              onClick={onClose}
              aria-label="Close editor"
              className="p-1.5 rounded-md hover:bg-white/10 text-slate-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="flex flex-wrap gap-1.5 p-2.5 bg-slate-100 border-b border-slate-200 shrink-0">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setSection(item.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                section === item.id
                  ? 'bg-[#131820] text-white'
                  : 'bg-white text-slate-700 hover:bg-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Section Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {section === 'brand' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Website Name</label>
                <input
                  type="text"
                  value={data.branding.brandName}
                  onChange={(e) =>
                    updateData((d) => ({ ...d, branding: { ...d.branding, brandName: e.target.value } }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Tagline</label>
                <input
                  type="text"
                  value={data.branding.tagline}
                  onChange={(e) =>
                    updateData((d) => ({ ...d, branding: { ...d.branding, tagline: e.target.value } }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Top Bar Date &amp; Time</label>
                <input
                  type="text"
                  value={data.branding.dateTimeText}
                  onChange={(e) =>
                    updateData((d) => ({ ...d, branding: { ...d.branding, dateTimeText: e.target.value } }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Trust Badge Text</label>
                <input
                  type="text"
                  value={data.branding.trustBadgeText}
                  onChange={(e) =>
                    updateData((d) => ({ ...d, branding: { ...d.branding, trustBadgeText: e.target.value } }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Copyright Line</label>
                <input
                  type="text"
                  value={data.branding.copyrightText}
                  onChange={(e) =>
                    updateData((d) => ({ ...d, branding: { ...d.branding, copyrightText: e.target.value } }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>
          )}

          {section === 'hero' && (
            <div className="space-y-5">
              <div className="space-y-3 rounded-lg border border-slate-200 p-4 bg-slate-50">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Hero Banner Text</h3>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Main Headline</label>
                  <input
                    type="text"
                    value={data.hero.headline}
                    onChange={(e) =>
                      updateData((d) => ({ ...d, hero: { ...d.hero, headline: e.target.value } }))
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Subtitle</label>
                  <textarea
                    rows={2}
                    value={data.hero.subtitle}
                    onChange={(e) =>
                      updateData((d) => ({ ...d, hero: { ...d.hero, subtitle: e.target.value } }))
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Button Label</label>
                  <input
                    type="text"
                    value={data.hero.ctaLabel}
                    onChange={(e) =>
                      updateData((d) => ({ ...d, hero: { ...d.hero, ctaLabel: e.target.value } }))
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Hero 4 KPI Rate Cards</h3>
                {data.heroCards.map((card, idx) => (
                  <div key={card.id} className="rounded-lg border border-slate-200 p-3.5 space-y-2.5 bg-white">
                    <div className="font-bold text-sm text-slate-900">{card.title}</div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500">Display Price</label>
                        <input
                          type="text"
                          value={card.value}
                          onChange={(e) => {
                            const val = e.target.value;
                            const num = parseFloat(val.replace(/[^0-9.]/g, ''));
                            updateData((d) => {
                              const next = [...d.heroCards];
                              next[idx] = {
                                ...card,
                                value: val,
                                numericValue: Number.isFinite(num) && num > 0 ? num : card.numericValue,
                              };
                              return { ...d, heroCards: next };
                            });
                          }}
                          className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500">Change (+ / -)</label>
                        <input
                          type="text"
                          value={card.changeText}
                          onChange={(e) =>
                            updateData((d) => {
                              const next = [...d.heroCards];
                              next[idx] = { ...card, changeText: e.target.value };
                              return { ...d, heroCards: next };
                            })
                          }
                          className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500">Sub Label</label>
                        <input
                          type="text"
                          value={card.subLabel}
                          onChange={(e) =>
                            updateData((d) => {
                              const next = [...d.heroCards];
                              next[idx] = { ...card, subLabel: e.target.value };
                              return { ...d, heroCards: next };
                            })
                          }
                          className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500">Trend</label>
                        <select
                          value={card.trend}
                          onChange={(e) =>
                            updateData((d) => {
                              const next = [...d.heroCards];
                              next[idx] = { ...card, trend: e.target.value as TrendDirection };
                              return { ...d, heroCards: next };
                            })
                          }
                          className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs bg-white"
                        >
                          <option value="up">Up (Green)</option>
                          <option value="down">Down (Red)</option>
                          <option value="neutral">Neutral</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {section === 'metals' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Metal Rates Rows</h3>
                <button
                  onClick={() =>
                    updateData((d) => ({
                      ...d,
                      metalRates: [
                        ...d.metalRates,
                        { id: `metal-${Date.now()}`, name: 'Brass', price: 'Rs. 1,850', unit: 'per Kg', trend: 'up', iconKey: 'copper' },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-900 text-white text-xs font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Metal
                </button>
              </div>
              {data.metalRates.map((item, idx) => (
                <div key={item.id} className="grid grid-cols-12 gap-2 items-center rounded-lg border border-slate-200 p-2.5">
                  <input
                    className="col-span-4 rounded border border-slate-300 px-2 py-1.5 text-xs font-semibold"
                    value={item.name}
                    onChange={(e) =>
                      updateData((d) => {
                        const next = [...d.metalRates];
                        next[idx] = { ...item, name: e.target.value };
                        return { ...d, metalRates: next };
                      })
                    }
                  />
                  <input
                    className="col-span-4 rounded border border-slate-300 px-2 py-1.5 text-xs font-semibold"
                    value={item.price}
                    onChange={(e) =>
                      updateData((d) => {
                        const next = [...d.metalRates];
                        next[idx] = { ...item, price: e.target.value };
                        return { ...d, metalRates: next };
                      })
                    }
                  />
                  <select
                    className="col-span-3 rounded border border-slate-300 px-2 py-1.5 text-xs bg-white"
                    value={item.trend}
                    onChange={(e) =>
                      updateData((d) => {
                        const next = [...d.metalRates];
                        next[idx] = { ...item, trend: e.target.value as TrendDirection };
                        return { ...d, metalRates: next };
                      })
                    }
                  >
                    <option value="up">Up ▲</option>
                    <option value="down">Down ▼</option>
                  </select>
                  <button
                    onClick={() =>
                      updateData((d) => ({
                        ...d,
                        metalRates: d.metalRates.filter((_, i) => i !== idx),
                      }))
                    }
                    className="col-span-1 flex justify-center text-slate-400 hover:text-rose-600"
                    title="Remove row"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {section === 'construction' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Construction Rates Rows</h3>
                <button
                  onClick={() =>
                    updateData((d) => ({
                      ...d,
                      constructionRates: [
                        ...d.constructionRates,
                        { id: `con-${Date.now()}`, name: 'Tiles', price: 'Rs. 1,450', unit: 'per Sq Meter', trend: 'up', iconKey: 'cement' },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-900 text-white text-xs font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Material
                </button>
              </div>
              {data.constructionRates.map((item, idx) => (
                <div key={item.id} className="grid grid-cols-12 gap-2 items-center rounded-lg border border-slate-200 p-2.5">
                  <input
                    className="col-span-4 rounded border border-slate-300 px-2 py-1.5 text-xs font-semibold"
                    value={item.name}
                    onChange={(e) =>
                      updateData((d) => {
                        const next = [...d.constructionRates];
                        next[idx] = { ...item, name: e.target.value };
                        return { ...d, constructionRates: next };
                      })
                    }
                  />
                  <input
                    className="col-span-4 rounded border border-slate-300 px-2 py-1.5 text-xs font-semibold"
                    value={item.price}
                    onChange={(e) =>
                      updateData((d) => {
                        const next = [...d.constructionRates];
                        next[idx] = { ...item, price: e.target.value };
                        return { ...d, constructionRates: next };
                      })
                    }
                  />
                  <select
                    className="col-span-3 rounded border border-slate-300 px-2 py-1.5 text-xs bg-white"
                    value={item.trend}
                    onChange={(e) =>
                      updateData((d) => {
                        const next = [...d.constructionRates];
                        next[idx] = { ...item, trend: e.target.value as TrendDirection };
                        return { ...d, constructionRates: next };
                      })
                    }
                  >
                    <option value="up">Up ▲</option>
                    <option value="down">Down ▼</option>
                  </select>
                  <button
                    onClick={() =>
                      updateData((d) => ({
                        ...d,
                        constructionRates: d.constructionRates.filter((_, i) => i !== idx),
                      }))
                    }
                    className="col-span-1 flex justify-center text-slate-400 hover:text-rose-600"
                    title="Remove row"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {section === 'news' && (
            <div className="space-y-4">
              {data.news.map((item, idx) => (
                <div key={item.id} className="rounded-lg border border-slate-200 p-3.5 space-y-2.5">
                  <input
                    className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs font-bold"
                    value={item.title}
                    onChange={(e) =>
                      updateData((d) => {
                        const next = [...d.news];
                        next[idx] = { ...item, title: e.target.value };
                        return { ...d, news: next };
                      })
                    }
                  />
                  <input
                    className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs text-slate-600"
                    value={item.timestamp}
                    onChange={(e) =>
                      updateData((d) => {
                        const next = [...d.news];
                        next[idx] = { ...item, timestamp: e.target.value };
                        return { ...d, news: next };
                      })
                    }
                  />
                  <textarea
                    rows={2}
                    className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                    value={item.summary}
                    onChange={(e) =>
                      updateData((d) => {
                        const next = [...d.news];
                        next[idx] = { ...item, summary: e.target.value };
                        return { ...d, news: next };
                      })
                    }
                  />
                </div>
              ))}
            </div>
          )}

          {section === 'guides' && (
            <div className="space-y-4">
              {data.guides.map((guide, idx) => (
                <div key={guide.id} className="rounded-lg border border-slate-200 p-3.5 space-y-2.5">
                  <input
                    className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs font-bold"
                    value={guide.title}
                    onChange={(e) =>
                      updateData((d) => {
                        const next = [...d.guides];
                        next[idx] = { ...guide, title: e.target.value };
                        return { ...d, guides: next };
                      })
                    }
                  />
                  <textarea
                    rows={2}
                    className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                    value={guide.summary}
                    onChange={(e) =>
                      updateData((d) => {
                        const next = [...d.guides];
                        next[idx] = { ...guide, summary: e.target.value };
                        return { ...d, guides: next };
                      })
                    }
                  />
                </div>
              ))}
            </div>
          )}

          {section === 'whatsapp' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Banner Headline</label>
                <input
                  type="text"
                  value={data.whatsapp.title}
                  onChange={(e) =>
                    updateData((d) => ({ ...d, whatsapp: { ...d.whatsapp, title: e.target.value } }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Banner Subtitle</label>
                <input
                  type="text"
                  value={data.whatsapp.subtitle}
                  onChange={(e) =>
                    updateData((d) => ({ ...d, whatsapp: { ...d.whatsapp, subtitle: e.target.value } }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">WhatsApp Phone Number</label>
                <input
                  type="text"
                  value={data.whatsapp.phoneNumber}
                  onChange={(e) =>
                    updateData((d) => ({ ...d, whatsapp: { ...d.whatsapp, phoneNumber: e.target.value } }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Button Text</label>
                <input
                  type="text"
                  value={data.whatsapp.buttonText}
                  onChange={(e) =>
                    updateData((d) => ({ ...d, whatsapp: { ...d.whatsapp, buttonText: e.target.value } }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <hr className="border-slate-200 my-2" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Social &amp; Group Links
              </h3>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">WhatsApp VIP Group URL</label>
                <input
                  type="url"
                  value={data.socialLinks.whatsappVipUrl}
                  onChange={(e) =>
                    updateData((d) => ({
                      ...d,
                      socialLinks: { ...d.socialLinks, whatsappVipUrl: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">WhatsApp Free Group URL</label>
                <input
                  type="url"
                  value={data.socialLinks.whatsappFreeUrl}
                  onChange={(e) =>
                    updateData((d) => ({
                      ...d,
                      socialLinks: { ...d.socialLinks, whatsappFreeUrl: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">TikTok URL</label>
                <input
                  type="url"
                  value={data.socialLinks.tiktokUrl}
                  onChange={(e) =>
                    updateData((d) => ({
                      ...d,
                      socialLinks: { ...d.socialLinks, tiktokUrl: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Facebook Page URL</label>
                <input
                  type="url"
                  value={data.socialLinks.facebookUrl}
                  onChange={(e) =>
                    updateData((d) => ({
                      ...d,
                      socialLinks: { ...d.socialLinks, facebookUrl: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono"
                />
              </div>
            </div>
          )}

          {section === 'colors' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { key: 'primaryGold', label: 'Primary Gold Accent' },
                { key: 'darkHeader', label: 'Dark Header & Hero' },
                { key: 'darkSurface', label: 'Card Header Surface' },
                { key: 'whatsappGreen', label: 'WhatsApp VIP Green' },
                { key: 'pageBg', label: 'Page Background' },
              ].map((c) => {
                const k = c.key as keyof PortalData['theme'];
                return (
                  <div key={c.key} className="rounded-lg border border-slate-200 p-3 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-slate-800">{c.label}</div>
                      <div className="text-xs text-slate-500 font-mono">{data.theme[k]}</div>
                    </div>
                    <input
                      type="color"
                      value={data.theme[k]}
                      onChange={(e) =>
                        updateData((d) => ({
                          ...d,
                          theme: { ...d.theme, [k]: e.target.value },
                        }))
                      }
                      className="w-10 h-9 rounded cursor-pointer border border-slate-300"
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
