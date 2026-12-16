import React, { useEffect, useState } from 'react';
import { X, Download, Copy, Check, FileCode2, Layers, Paintbrush, BookOpen, Server } from 'lucide-react';
import { PortalData } from '../types/portal';
import {
  generateAstraCustomizerCss,
  generateElementorCalculatorWidgetHtml,
  generateElementorFreeTemplate,
  generateHostingerStandaloneHtml,
} from '../utils/elementorExporter';

export type ExportModalTab = 'hostinger' | 'json' | 'astra' | 'calc' | 'guide';

interface AstraExportModalProps {
  isOpen: boolean;
  initialTab?: ExportModalTab;
  data: PortalData;
  onClose: () => void;
}

export const AstraExportModal: React.FC<AstraExportModalProps> = ({
  isOpen,
  initialTab = 'json',
  data,
  onClose,
}) => {
  const [tab, setTab] = useState<ExportModalTab>(initialTab);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
    }
  }, [initialTab, isOpen]);

  if (!isOpen) return null;

  const elementorJson = generateElementorFreeTemplate(data);
  const astraCss = generateAstraCustomizerCss(data);
  const calcHtml = generateElementorCalculatorWidgetHtml(data);
  const hostingerHtml = generateHostingerStandaloneHtml(data);

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([elementorJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tekibin-astra-elementor-free.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadHostingerHtml = () => {
    const blob = new Blob([hostingerHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
      <div className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-xl bg-white shadow-2xl overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#131820] text-white shrink-0">
          <div>
            <h2 className="text-lg font-bold tracking-tight">Astra Theme + Free Elementor Export Kit</h2>
            <p className="text-xs text-slate-300">
              100% Free Elementor widgets only (no Elementor Pro required) · Synced with your live edits
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close export modal"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-1.5 p-2.5 bg-slate-100 border-b border-slate-200 shrink-0">
          <button
            onClick={() => setTab('hostinger')}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg transition-colors ${
              tab === 'hostinger' ? 'bg-emerald-600 text-white' : 'bg-white text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Server className="w-4 h-4" /> Hostinger Deploy (1-Click)
          </button>
          <button
            onClick={() => setTab('json')}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg transition-colors ${
              tab === 'json' ? 'bg-[#F5B82E] text-slate-900' : 'bg-white text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Layers className="w-4 h-4" /> Elementor Free JSON
          </button>
          <button
            onClick={() => setTab('astra')}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg transition-colors ${
              tab === 'astra' ? 'bg-[#F5B82E] text-slate-900' : 'bg-white text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Paintbrush className="w-4 h-4" /> Astra Theme CSS
          </button>
          <button
            onClick={() => setTab('calc')}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg transition-colors ${
              tab === 'calc' ? 'bg-[#F5B82E] text-slate-900' : 'bg-white text-slate-700 hover:bg-slate-200'
            }`}
          >
            <FileCode2 className="w-4 h-4" /> Calculator Widget
          </button>
          <button
            onClick={() => setTab('guide')}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg transition-colors ${
              tab === 'guide' ? 'bg-[#F5B82E] text-slate-900' : 'bg-white text-slate-700 hover:bg-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" /> WordPress Guide
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {tab === 'hostinger' && (
            <div className="space-y-4">
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-extrabold text-sm text-emerald-950">
                    Option 1 (Fastest — 1 Minute): Direct Upload to Hostinger <code>public_html</code>
                  </div>
                  <p className="text-xs text-emerald-900 leading-relaxed">
                    Download the complete standalone <code>index.html</code> file (includes all 12 pages, live calculators, rates &amp; social links) and upload it directly into Hostinger File Manager → <strong>public_html</strong>.
                  </p>
                </div>
                <button
                  onClick={handleDownloadHostingerHtml}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500 transition shrink-0"
                >
                  <Download className="w-4 h-4" /> Download index.html
                </button>
              </div>

              <div className="rounded-lg border border-slate-200 p-4 bg-slate-50 space-y-2">
                <h3 className="font-bold text-sm text-slate-900">
                  Hostinger File Manager Steps (Static Site Upload)
                </h3>
                <ol className="list-decimal pl-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                  <li>Hostinger hPanel login karein → <strong>Websites → Manage → File Manager</strong> open karein.</li>
                  <li><strong>public_html</strong> folder kholein (purani <code>default.php</code> file agar ho to delete kar dein).</li>
                  <li>Upar se download ki hui <strong>index.html</strong> file upload karein — aap ki website foran live ho jaye gi!</li>
                </ol>
              </div>

              <div className="rounded-lg border border-slate-200 p-4 bg-white space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-sm text-slate-900">
                    Option 2: Hostinger WordPress (Astra Free + Elementor Free)
                  </h3>
                  <button
                    onClick={() => setTab('json')}
                    className="px-3 py-1.5 rounded-md bg-[#F5B82E] text-slate-900 text-xs font-bold"
                  >
                    Get Elementor JSON →
                  </button>
                </div>
                <ol className="list-decimal pl-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                  <li>Hostinger hPanel → <strong>WordPress → Overview / Auto Installer</strong> se WordPress install karein.</li>
                  <li>WordPress Admin (<code>yourdomain.com/wp-admin</code>) mein <strong>Astra Theme (Free)</strong> aur <strong>Elementor (Free)</strong> install karein.</li>
                  <li><strong>Elementor Free JSON</strong> tab se <code>.json</code> file download karke <em>Templates → Saved Templates → Import</em> karein aur <strong>Astra Theme CSS</strong> tab ki CSS paste kar dein.</li>
                </ol>
              </div>

              <div className="rounded-lg border border-slate-200 p-4 bg-slate-50 space-y-1.5">
                <h3 className="font-bold text-sm text-slate-900">
                  Option 3: Full React Build Upload (<code>npm run build</code>)
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Agar aap source code Hostinger par deploy karna chahte hain to project folder mein <code>npm run build</code> run karein aur <code>dist/</code> folder ke andar ki saari files (including <code>.htaccess</code>) Hostinger ke <code>public_html</code> mein upload kar dein.
                </p>
              </div>
            </div>
          )}

          {tab === 'json' && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-amber-50 border border-amber-200 p-4">
                <div className="text-xs text-amber-950 space-y-1">
                  <div className="font-bold text-sm">Import Directly into Free Elementor</div>
                  <p>
                    Download this <code>.json</code> file and upload it in WordPress under{' '}
                    <strong>Templates → Saved Templates → Import Templates</strong>. Every heading, rate card, and color stays editable inside Elementor Free.
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleCopy(elementorJson)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-300 text-xs font-bold text-slate-800 hover:bg-slate-50"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied' : 'Copy JSON'}
                  </button>
                  <button
                    onClick={handleDownloadJson}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#131820] text-white text-xs font-bold hover:bg-slate-800"
                  >
                    <Download className="w-4 h-4 text-[#F5B82E]" /> Download .JSON
                  </button>
                </div>
              </div>
              <pre className="rounded-lg bg-[#0F131A] text-slate-200 p-4 text-xs overflow-x-auto max-h-96 font-mono">
                {elementorJson}
              </pre>
            </>
          )}

          {tab === 'astra' && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 border border-slate-200 p-4">
                <div className="text-xs text-slate-700 space-y-1">
                  <div className="font-bold text-sm text-slate-900">Astra Theme (Free) Additional CSS</div>
                  <p>
                    Go to <strong>WordPress → Appearance → Customize → Additional CSS</strong> and paste this code to style Astra&apos;s 3-row Header, Menu, Cards, and Dark Footer.
                  </p>
                </div>
                <button
                  onClick={() => handleCopy(astraCss)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#131820] text-white text-xs font-bold"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-[#F5B82E]" />}
                  {copied ? 'Copied CSS' : 'Copy Astra CSS'}
                </button>
              </div>
              <pre className="rounded-lg bg-[#0F131A] text-emerald-300 p-4 text-xs overflow-x-auto max-h-96 font-mono">
                {astraCss}
              </pre>
            </>
          )}

          {tab === 'calc' && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 border border-slate-200 p-4">
                <div className="text-xs text-slate-700 space-y-1">
                  <div className="font-bold text-sm text-slate-900">Free Elementor HTML Widget — Working Calculator</div>
                  <p>
                    Drag the free <strong>HTML</strong> widget in Elementor onto any section and paste this code for working Gold, Silver, and USD-to-PKR calculators.
                  </p>
                </div>
                <button
                  onClick={() => handleCopy(calcHtml)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#131820] text-white text-xs font-bold"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-[#F5B82E]" />}
                  {copied ? 'Copied HTML' : 'Copy Widget Code'}
                </button>
              </div>
              <pre className="rounded-lg bg-[#0F131A] text-amber-200 p-4 text-xs overflow-x-auto max-h-96 font-mono">
                {calcHtml}
              </pre>
            </>
          )}

          {tab === 'guide' && (
            <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
              <div className="rounded-lg border border-slate-200 p-4 bg-slate-50">
                <h3 className="font-bold text-slate-900">Step 1: Astra Theme (Free) &amp; Elementor (Free) Install Karein</h3>
                <p className="text-xs mt-1.5 text-slate-600">
                  WordPress Dashboard → <strong>Appearance → Themes → Add New</strong> se <strong>Astra</strong> install &amp; activate karein. Phir <strong>Plugins → Add New</strong> se <strong>Elementor Website Builder</strong> (Free version) install karein.
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 p-4 bg-slate-50">
                <h3 className="font-bold text-slate-900">Step 2: Astra 12-Page Header &amp; Footer Menu Setup</h3>
                <ul className="list-disc pl-5 text-xs mt-1.5 space-y-1.5 text-slate-600">
                  <li><strong>Top Utility Bar (Above Header):</strong> <em>Home | Live Gold Rate | Live Silver Rate | Dollar Rate Today | Currency Rates | About Us | Contact Us | Privacy Policy | Disclaimer</em></li>
                  <li><strong>Main Header Menu (Below Header):</strong> <em>Home</em> (active yellow), <em>Live Gold Rate</em>, <em>Live Silver Rate</em>, <em>Dollar Rate Today</em>, <em>Currency Rates</em>, <em>Latest News</em>, <em>Tools</em> + Green <em>VIP Group</em> button.</li>
                  <li><strong>Footer Columns (Astra Footer Builder):</strong> Col 2 (Rates Pages: Home, Live Gold Rate, Live Silver Rate, Dollar Rate Today, Currency Rates) · Col 3 (Explore &amp; Tools: Latest News, Tools, About Us, Contact Us) · Col 4 (Legal Pages: Privacy Policy, Disclaimer, Terms &amp; Conditions).</li>
                  <li><strong>Page Layout:</strong> Har page par Astra Settings → <em>Full Width / Stretched</em> aur <em>Disable Title</em> select karein, aur Tab 2 ki CSS <em>Appearance → Customize → Additional CSS</em> mein paste karein.</li>
                </ul>
              </div>
              <div className="rounded-lg border border-slate-200 p-4 bg-slate-50">
                <h3 className="font-bold text-slate-900">Step 3: Elementor Free Template Import Karein aur Edit Karein</h3>
                <p className="text-xs mt-1.5 text-slate-600">
                  Tab 1 se <strong>Download .JSON</strong> click karein. WordPress mein <strong>Templates → Saved Templates → Import Templates</strong> par upload karein. Naya Page banayein → <strong>Edit with Elementor</strong> → Folder icon click karein → <strong>My Templates</strong> se insert karein. Ab aap har text, rate, image aur button Elementor Free mein click karke badal sakte hain!
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
