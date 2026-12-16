import React, { useState } from 'react';
import { X, Calculator, ArrowRightLeft, Coins, ShieldCheck } from 'lucide-react';
import { PortalData } from '../types/portal';

export type CalculatorTab = 'gold' | 'silver' | 'currency' | 'purity';

interface CalculatorsModalProps {
  isOpen: boolean;
  initialTab: CalculatorTab;
  data: PortalData;
  onClose: () => void;
}

export const CalculatorsModal: React.FC<CalculatorsModalProps> = ({
  isOpen,
  initialTab,
  data,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<CalculatorTab>(initialTab);

  // Sync tab when opened with a specific tab
  React.useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, isOpen]);

  const gold24Tola = data.heroCards.find((c) => c.id === 'gold')?.numericValue || 349500;
  const silverTola = data.heroCards.find((c) => c.id === 'silver')?.numericValue || 3280;

  // Gold Calc State
  const [goldWeight, setGoldWeight] = useState<string>('1');
  const [goldUnit, setGoldUnit] = useState<'tola' | 'gram' | '10gram' | 'masha'>('tola');
  const [goldKarat, setGoldKarat] = useState<number>(24);

  // Silver Calc State
  const [silverWeight, setSilverWeight] = useState<string>('1');
  const [silverUnit, setSilverUnit] = useState<'tola' | 'gram' | 'kg'>('tola');

  // Currency Calc State
  const [currAmount, setCurrAmount] = useState<string>('100');
  const [currCode, setCurrCode] = useState<string>('USD');
  const [currDirection, setCurrDirection] = useState<'toPKR' | 'fromPKR'>('toPKR');

  // Purity Calc State
  const [purityWeightGram, setPurityWeightGram] = useState<string>('11.664');
  const [purityPercent, setPurityPercent] = useState<string>('91.6');

  if (!isOpen) return null;

  const goldInGrams = (() => {
    const val = parseFloat(goldWeight) || 0;
    if (goldUnit === 'tola') return val * 11.664;
    if (goldUnit === '10gram') return val * 10;
    if (goldUnit === 'masha') return (val / 12) * 11.664;
    return val;
  })();

  const goldPerGram24 = gold24Tola / 11.664;
  const goldResultPKR = goldInGrams * goldPerGram24 * (goldKarat / 24);

  const silverInGrams = (() => {
    const val = parseFloat(silverWeight) || 0;
    if (silverUnit === 'tola') return val * 11.664;
    if (silverUnit === 'kg') return val * 1000;
    return val;
  })();
  const silverResultPKR = silverInGrams * (silverTola / 11.664);

  const selectedCurr = data.currencies.find((c) => c.code === currCode) || data.currencies[0];
  const currNum = parseFloat(currAmount) || 0;
  const currResult =
    currDirection === 'toPKR'
      ? currNum * selectedCurr.selling
      : currNum / selectedCurr.selling;

  const pureGrams = (parseFloat(purityWeightGram) || 0) * ((parseFloat(purityPercent) || 0) / 100);
  const pureValuePKR = pureGrams * goldPerGram24;

  const tabs: { id: CalculatorTab; label: string; icon: React.ReactNode }[] = [
    { id: 'gold', label: 'Gold Calculator', icon: <Coins className="w-4 h-4" /> },
    { id: 'silver', label: 'Silver Calculator', icon: <Calculator className="w-4 h-4" /> },
    { id: 'currency', label: 'Currency Converter', icon: <ArrowRightLeft className="w-4 h-4" /> },
    { id: 'purity', label: 'Gold Purity', icon: <ShieldCheck className="w-4 h-4" /> },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
      <div className="w-full max-w-2xl rounded-xl bg-white shadow-2xl overflow-hidden border border-slate-200">
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4 text-white"
          style={{ backgroundColor: data.theme.darkHeader }}
        >
          <div className="flex items-center gap-2.5">
            <Calculator className="w-5 h-5" style={{ color: data.theme.primaryGold }} />
            <h2 className="text-lg font-bold tracking-tight">Free Online Calculators</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close calculators"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-1.5 bg-slate-100 p-2 border-b border-slate-200">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                }`}
                style={active ? { backgroundColor: data.theme.primaryGold } : undefined}
              >
                {tab.icon}
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Calculator Body */}
        <div className="p-6">
          {activeTab === 'gold' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
                <span>Live 24K Rate: <strong className="text-slate-900 tabular-nums">Rs. {gold24Tola.toLocaleString()}/Tola</strong></span>
                <span className="text-xs text-slate-500">1 Tola = 11.664 Grams = 12 Masha</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Weight</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={goldWeight}
                    onChange={(e) => setGoldWeight(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Unit</label>
                  <select
                    value={goldUnit}
                    onChange={(e) => setGoldUnit(e.target.value as typeof goldUnit)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                  >
                    <option value="tola">Tola (11.664g)</option>
                    <option value="gram">Gram (g)</option>
                    <option value="10gram">10 Grams</option>
                    <option value="masha">Masha</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Karat (Purity)</label>
                  <select
                    value={goldKarat}
                    onChange={(e) => setGoldKarat(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                  >
                    <option value={24}>24K (99.9% Pure)</option>
                    <option value={22}>22K (91.6% Jewellery)</option>
                    <option value={21}>21K (87.5% Standard)</option>
                    <option value={18}>18K (75.0%)</option>
                  </select>
                </div>
              </div>

              <div className="rounded-xl bg-[#131820] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-slate-400">Estimated Gold Value ({goldKarat}K · {goldInGrams.toFixed(2)}g)</div>
                  <div className="text-3xl font-extrabold tabular-nums mt-1" style={{ color: data.theme.primaryGold }}>
                    Rs. {Math.round(goldResultPKR).toLocaleString()}
                  </div>
                </div>
                <div className="text-xs text-slate-300 tabular-nums space-y-1">
                  <div>Per Gram ({goldKarat}K): Rs. {Math.round(goldPerGram24 * (goldKarat / 24)).toLocaleString()}</div>
                  <div>Per 10g ({goldKarat}K): Rs. {Math.round(goldPerGram24 * 10 * (goldKarat / 24)).toLocaleString()}</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'silver' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
                <span>Live 999 Silver Rate: <strong className="text-slate-900 tabular-nums">Rs. {silverTola.toLocaleString()}/Tola</strong></span>
                <span className="text-xs text-slate-500">999 Fine Silver Standard</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Silver Weight</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={silverWeight}
                    onChange={(e) => setSilverWeight(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Unit</label>
                  <select
                    value={silverUnit}
                    onChange={(e) => setSilverUnit(e.target.value as typeof silverUnit)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                  >
                    <option value="tola">Tola (11.664g)</option>
                    <option value="gram">Gram (g)</option>
                    <option value="kg">Kilogram (1000g)</option>
                  </select>
                </div>
              </div>

              <div className="rounded-xl bg-[#131820] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-slate-400">Estimated Silver Value ({silverInGrams.toFixed(2)}g)</div>
                  <div className="text-3xl font-extrabold tabular-nums mt-1 text-slate-100">
                    Rs. {Math.round(silverResultPKR).toLocaleString()}
                  </div>
                </div>
                <div className="text-xs text-slate-300 tabular-nums space-y-1">
                  <div>Per Gram: Rs. {(silverTola / 11.664).toFixed(2)}</div>
                  <div>Per 10g: Rs. {Math.round((silverTola / 11.664) * 10).toLocaleString()}</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'currency' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Amount</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={currAmount}
                    onChange={(e) => setCurrAmount(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Currency</label>
                  <select
                    value={currCode}
                    onChange={(e) => setCurrCode(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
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
                    value={currDirection}
                    onChange={(e) => setCurrDirection(e.target.value as typeof currDirection)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                  >
                    <option value="toPKR">{currCode} → PKR</option>
                    <option value="fromPKR">PKR → {currCode}</option>
                  </select>
                </div>
              </div>

              <div className="rounded-xl bg-[#131820] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-slate-400">
                    {currDirection === 'toPKR'
                      ? `${currNum.toLocaleString()} ${currCode} in Pakistani Rupees`
                      : `${currNum.toLocaleString()} PKR in ${selectedCurr.name}`}
                  </div>
                  <div className="text-3xl font-extrabold tabular-nums mt-1" style={{ color: data.theme.primaryGold }}>
                    {currDirection === 'toPKR'
                      ? `Rs. ${currResult.toLocaleString(undefined, { maximumFractionDigits: 2 })}`
                      : `${currResult.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${currCode}`}
                  </div>
                </div>
                <div className="text-xs text-slate-300 tabular-nums space-y-1">
                  <div>Buying: Rs. {selectedCurr.buying.toFixed(2)}</div>
                  <div>Selling: Rs. {selectedCurr.selling.toFixed(2)}</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'purity' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Total Jewellery Weight (Grams)</label>
                  <input
                    type="number"
                    min="0"
                    step="0.001"
                    value={purityWeightGram}
                    onChange={(e) => setPurityWeightGram(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Purity % (e.g., 91.6 for 22K, 87.5 for 21K)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    value={purityPercent}
                    onChange={(e) => setPurityPercent(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { label: '24K (99.9%)', pct: '99.9' },
                  { label: '22K (91.6%)', pct: '91.6' },
                  { label: '21K (87.5%)', pct: '87.5' },
                  { label: '18K (75.0%)', pct: '75.0' },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setPurityPercent(preset.pct)}
                    className="px-3 py-1.5 text-xs font-semibold rounded-md bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="rounded-xl bg-[#131820] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-slate-400">Net Pure 24K Gold Content</div>
                  <div className="text-3xl font-extrabold tabular-nums mt-1" style={{ color: data.theme.primaryGold }}>
                    {pureGrams.toFixed(3)} Grams
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400">Pure Gold Value</div>
                  <div className="text-xl font-bold tabular-nums text-white mt-0.5">
                    Rs. {Math.round(pureValuePKR).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
