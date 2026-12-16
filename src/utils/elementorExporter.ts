import { PortalData } from '../types/portal';

function uid(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function generateElementorCalculatorWidgetHtml(data: PortalData): string {
  const goldTola = data.heroCards.find((c) => c.id === 'gold')?.numericValue || 349500;
  const silverTola = data.heroCards.find((c) => c.id === 'silver')?.numericValue || 3280;
  const usdRate = data.heroCards.find((c) => c.id === 'usd')?.numericValue || 281;

  return `<!-- ${escapeHtml(data.branding.brandName)} Interactive Calculator (Elementor Free HTML Widget) -->
<div id="tekibin-calc-box" style="background:#141923;color:#ffffff;border-radius:12px;padding:24px;font-family:'Outfit','Plus Jakarta Sans',sans-serif;border:1px solid #2a3342;">
  <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">
    <button type="button" onclick="tkTab('gold')" id="tk-btn-gold" style="background:${data.theme.primaryGold};color:#111827;border:none;padding:8px 14px;border-radius:6px;font-weight:700;cursor:pointer;">Gold Calculator</button>
    <button type="button" onclick="tkTab('silver')" id="tk-btn-silver" style="background:#263040;color:#fff;border:none;padding:8px 14px;border-radius:6px;font-weight:600;cursor:pointer;">Silver Calculator</button>
    <button type="button" onclick="tkTab('usd')" id="tk-btn-usd" style="background:#263040;color:#fff;border:none;padding:8px 14px;border-radius:6px;font-weight:600;cursor:pointer;">USD to PKR</button>
  </div>

  <div id="tk-panel-gold">
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;">
      <div>
        <label style="display:block;font-size:12px;color:#9ca3af;margin-bottom:4px;">Weight (Tola)</label>
        <input id="tk-g-w" type="number" value="1" step="0.01" oninput="tkCalcGold()" style="width:100%;padding:9px;border-radius:6px;border:1px solid #374151;background:#0f131a;color:#fff;" />
      </div>
      <div>
        <label style="display:block;font-size:12px;color:#9ca3af;margin-bottom:4px;">Karat</label>
        <select id="tk-g-k" onchange="tkCalcGold()" style="width:100%;padding:9px;border-radius:6px;border:1px solid #374151;background:#0f131a;color:#fff;">
          <option value="24">24K (Pure)</option>
          <option value="22">22K (Jewellery)</option>
          <option value="21">21K</option>
          <option value="18">18K</option>
        </select>
      </div>
    </div>
    <div style="margin-top:14px;padding:12px;background:#0f131a;border-radius:8px;">
      <div style="font-size:12px;color:#9ca3af;">Estimated Value</div>
      <div id="tk-g-out" style="font-size:24px;font-weight:800;color:${data.theme.primaryGold};">Rs. ${goldTola.toLocaleString()}</div>
    </div>
  </div>

  <div id="tk-panel-silver" style="display:none;">
    <label style="display:block;font-size:12px;color:#9ca3af;margin-bottom:4px;">Silver Weight (Tola)</label>
    <input id="tk-s-w" type="number" value="1" step="0.01" oninput="tkCalcSilver()" style="width:100%;padding:9px;border-radius:6px;border:1px solid #374151;background:#0f131a;color:#fff;" />
    <div style="margin-top:14px;padding:12px;background:#0f131a;border-radius:8px;">
      <div style="font-size:12px;color:#9ca3af;">Estimated Silver Value</div>
      <div id="tk-s-out" style="font-size:24px;font-weight:800;color:#e5e7eb;">Rs. ${silverTola.toLocaleString()}</div>
    </div>
  </div>

  <div id="tk-panel-usd" style="display:none;">
    <label style="display:block;font-size:12px;color:#9ca3af;margin-bottom:4px;">Amount in USD</label>
    <input id="tk-u-w" type="number" value="100" step="1" oninput="tkCalcUsd()" style="width:100%;padding:9px;border-radius:6px;border:1px solid #374151;background:#0f131a;color:#fff;" />
    <div style="margin-top:14px;padding:12px;background:#0f131a;border-radius:8px;">
      <div style="font-size:12px;color:#9ca3af;">Value in PKR</div>
      <div id="tk-u-out" style="font-size:24px;font-weight:800;color:${data.theme.primaryGold};">Rs. ${(usdRate * 100).toLocaleString()}</div>
    </div>
  </div>
</div>
<script>
  var TK_GOLD_24 = ${goldTola};
  var TK_SILVER = ${silverTola};
  var TK_USD = ${usdRate};
  function tkTab(t){
    ['gold','silver','usd'].forEach(function(id){
      document.getElementById('tk-panel-'+id).style.display = (id===t)?'block':'none';
      var b = document.getElementById('tk-btn-'+id);
      b.style.background = (id===t)?'${data.theme.primaryGold}':'#263040';
      b.style.color = (id===t)?'#111827':'#ffffff';
    });
  }
  function tkCalcGold(){
    var w = parseFloat(document.getElementById('tk-g-w').value)||0;
    var k = parseFloat(document.getElementById('tk-g-k').value)||24;
    var res = Math.round(w * TK_GOLD_24 * (k/24));
    document.getElementById('tk-g-out').innerText = 'Rs. ' + res.toLocaleString();
  }
  function tkCalcSilver(){
    var w = parseFloat(document.getElementById('tk-s-w').value)||0;
    document.getElementById('tk-s-out').innerText = 'Rs. ' + Math.round(w * TK_SILVER).toLocaleString();
  }
  function tkCalcUsd(){
    var w = parseFloat(document.getElementById('tk-u-w').value)||0;
    document.getElementById('tk-u-out').innerText = 'Rs. ' + Math.round(w * TK_USD).toLocaleString();
  }
</script>`;
}

export function generateAstraCustomizerCss(data: PortalData): string {
  return `/* =========================================================
   TEKIBIN.COM - Astra Theme (Free) + Elementor (Free) CSS
   Paste into: Appearance -> Customize -> Additional CSS
   ========================================================= */

:root {
  --tk-gold: ${data.theme.primaryGold};
  --tk-gold-hover: ${data.theme.goldHover};
  --tk-dark-header: ${data.theme.darkHeader};
  --tk-dark-surface: ${data.theme.darkSurface};
  --tk-green: ${data.theme.whatsappGreen};
  --tk-page-bg: ${data.theme.pageBg};
}

body {
  background-color: var(--tk-page-bg);
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
}

/* Astra Header Styling */
.ast-above-header-bar {
  background-color: #0e1218 !important;
  border-bottom: 1px solid rgba(255,255,255,0.08);
  font-size: 13px;
}

.ast-primary-header-bar {
  background-color: var(--tk-dark-header) !important;
}

.ast-below-header-bar {
  background-color: #0f1319 !important;
  border-top: 1px solid rgba(255,255,255,0.08);
  border-bottom: 2px solid var(--tk-gold);
}

/* Active Yellow Home Nav Link in Astra Menu */
.main-header-menu > li.current-menu-item > a {
  background-color: var(--tk-gold) !important;
  color: #111827 !important;
  font-weight: 700 !important;
  border-radius: 6px;
  padding: 8px 16px !important;
}

/* Green VIP Group CTA in Astra Header */
.tk-vip-header-btn a,
.ast-header-button-1 .ast-custom-button {
  background-color: var(--tk-green) !important;
  color: #ffffff !important;
  border-radius: 6px !important;
  font-weight: 700 !important;
  padding: 8px 16px !important;
}

/* Elementor Free Rate Cards */
.tk-rate-card {
  background: linear-gradient(180deg, #252d3a 0%, #171c25 100%);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 10px;
  transition: transform 0.2s ease, border-color 0.2s ease;
}
.tk-rate-card:hover {
  transform: translateY(-2px);
  border-color: var(--tk-gold);
}

/* Astra Dark Footer */
.site-footer,
.ast-footer-overlay {
  background-color: #0f131a !important;
  color: #cbd5e1 !important;
}
.site-footer a:hover {
  color: var(--tk-gold) !important;
}
`;
}

export function generateElementorFreeTemplate(data: PortalData): string {
  const metalRowsHtml = data.metalRates
    .map(
      (m) =>
        `<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid #e5e7eb;font-size:14px;">
          <span style="font-weight:600;color:#111827;">${escapeHtml(m.name)}</span>
          <span style="font-weight:700;color:#111827;">${escapeHtml(m.price)} <span style="color:${m.trend === 'down' ? '#dc2626' : '#16a34a'};">${m.trend === 'down' ? '▼' : '▲'}</span></span>
        </div>`
    )
    .join('');

  const constructionRowsHtml = data.constructionRates
    .map(
      (c) =>
        `<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid #e5e7eb;font-size:14px;">
          <span style="font-weight:600;color:#111827;">${escapeHtml(c.name)}</span>
          <span style="font-weight:700;color:#111827;">${escapeHtml(c.price)} <span style="color:${c.trend === 'down' ? '#dc2626' : '#16a34a'};">${c.trend === 'down' ? '▼' : '▲'}</span></span>
        </div>`
    )
    .join('');

  const newsHtml = data.news
    .map(
      (n) =>
        `<div style="padding:12px 14px;border-bottom:1px solid #e5e7eb;">
          <div style="font-weight:700;color:#111827;font-size:14px;">${escapeHtml(n.title)}</div>
          <div style="font-size:12px;color:#6b7280;margin-top:3px;">${escapeHtml(n.timestamp)}</div>
        </div>`
    )
    .join('');

  const guidesHtml = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;padding:14px;">
    ${data.guides
      .map(
        (g) =>
          `<div style="border:1px solid #e5e7eb;border-radius:8px;padding:14px;background:#f9fafb;">
            <div style="font-weight:700;color:#111827;font-size:14px;line-height:1.4;">${escapeHtml(g.title)}</div>
            <div style="font-size:12px;color:#6b7280;margin-top:6px;">${escapeHtml(g.readTime)}</div>
          </div>`
      )
      .join('')}
  </div>`;

  const heroCardsContainers = data.heroCards.map((card) => ({
    id: uid('col'),
    elType: 'container',
    isInner: true,
    settings: {
      content_width: 'full',
      width: { unit: '%', size: 24 },
      background_background: 'classic',
      background_color: '#1C232E',
      border_border: 'solid',
      border_width: { unit: 'px', top: '1', right: '1', bottom: '1', left: '1', isLinked: true },
      border_color: '#374151',
      border_radius: { unit: 'px', top: '10', right: '10', bottom: '10', left: '10', isLinked: true },
      padding: { unit: 'px', top: '16', right: '16', bottom: '16', left: '16', isLinked: true },
    },
    elements: [
      {
        id: uid('h'),
        elType: 'widget',
        widgetType: 'heading',
        settings: {
          title: card.title,
          header_size: 'h4',
          title_color: '#E5E7EB',
          typography_typography: 'custom',
          typography_font_size: { unit: 'px', size: 15 },
          typography_font_weight: '600',
        },
      },
      {
        id: uid('v'),
        elType: 'widget',
        widgetType: 'heading',
        settings: {
          title: card.value,
          header_size: 'h3',
          title_color: '#FFFFFF',
          typography_typography: 'custom',
          typography_font_size: { unit: 'px', size: 22 },
          typography_font_weight: '800',
        },
      },
      {
        id: uid('s'),
        elType: 'widget',
        widgetType: 'text-editor',
        settings: {
          editor: `<p style="color:#4ADE80;font-size:12px;margin:0;">${escapeHtml(card.changeText)} · <span style="color:#9CA3AF;">${escapeHtml(card.subLabel)}</span></p>`,
        },
      },
      {
        id: uid('b'),
        elType: 'widget',
        widgetType: 'button',
        settings: {
          text: card.buttonText,
          align: 'left',
          background_color: data.theme.primaryGold,
          button_text_color: '#111827',
          typography_typography: 'custom',
          typography_font_size: { unit: 'px', size: 12 },
          typography_font_weight: '700',
          border_radius: { unit: 'px', top: '6', right: '6', bottom: '6', left: '6', isLinked: true },
          button_padding: { unit: 'px', top: '6', right: '12', bottom: '6', left: '12', isLinked: false },
        },
      },
    ],
  }));

  const template = {
    title: `${data.branding.brandName} Home (Astra + Free Elementor)`,
    type: 'page',
    version: '0.4',
    page_settings: {
      template: 'elementor_header_footer',
    },
    content: [
      // 1. HERO CONTAINER
      {
        id: uid('sec_hero'),
        elType: 'container',
        isInner: false,
        settings: {
          content_width: 'boxed',
          boxed_width: { unit: 'px', size: 1220 },
          background_background: 'classic',
          background_color: data.theme.darkHeader,
          padding: { unit: 'px', top: '48', right: '20', bottom: '36', left: '20', isLinked: false },
        },
        elements: [
          {
            id: uid('hero_h1'),
            elType: 'widget',
            widgetType: 'heading',
            settings: {
              title: data.hero.headline,
              header_size: 'h1',
              title_color: '#FFFFFF',
              typography_typography: 'custom',
              typography_font_size: { unit: 'px', size: 42 },
              typography_font_weight: '800',
            },
          },
          {
            id: uid('hero_sub'),
            elType: 'widget',
            widgetType: 'text-editor',
            settings: {
              editor: `<p style="color:#D1D5DB;font-size:18px;max-width:600px;">${escapeHtml(data.hero.subtitle)}</p>`,
            },
          },
          {
            id: uid('hero_btn'),
            elType: 'widget',
            widgetType: 'button',
            settings: {
              text: data.hero.ctaLabel,
              background_color: data.theme.primaryGold,
              button_text_color: '#111827',
              typography_typography: 'custom',
              typography_font_weight: '700',
              border_radius: { unit: 'px', top: '999', right: '999', bottom: '999', left: '999', isLinked: true },
            },
          },
          {
            id: uid('hero_cards_row'),
            elType: 'container',
            isInner: true,
            settings: {
              flex_direction: 'row',
              flex_wrap: 'wrap',
              flex_gap: { unit: 'px', size: 16, column: '16', row: '16' },
              margin: { unit: 'px', top: '28', right: '0', bottom: '0', left: '0', isLinked: false },
            },
            elements: heroCardsContainers,
          },
        ],
      },

      // 2. METAL + CALCULATORS + CONSTRUCTION 3-COLUMN GRID
      {
        id: uid('sec_rates_grid'),
        elType: 'container',
        isInner: false,
        settings: {
          content_width: 'boxed',
          boxed_width: { unit: 'px', size: 1220 },
          flex_direction: 'row',
          flex_wrap: 'wrap',
          flex_gap: { unit: 'px', size: 20, column: '20', row: '20' },
          background_background: 'classic',
          background_color: data.theme.pageBg,
          padding: { unit: 'px', top: '28', right: '20', bottom: '20', left: '20', isLinked: false },
        },
        elements: [
          {
            id: uid('col_metal'),
            elType: 'container',
            isInner: true,
            settings: {
              width: { unit: '%', size: 28 },
              background_background: 'classic',
              background_color: '#FFFFFF',
              border_radius: { unit: 'px', top: '10', right: '10', bottom: '10', left: '10', isLinked: true },
              padding: { unit: 'px', top: '0', right: '0', bottom: '10', left: '0', isLinked: false },
            },
            elements: [
              {
                id: uid('metal_hdr'),
                elType: 'widget',
                widgetType: 'html',
                settings: {
                  html: `<div style="background:${data.theme.darkSurface};color:#fff;padding:12px 16px;font-weight:700;border-radius:10px 10px 0 0;">Metal Rates</div>${metalRowsHtml}`,
                },
              },
            ],
          },
          {
            id: uid('col_calc'),
            elType: 'container',
            isInner: true,
            settings: {
              width: { unit: '%', size: 42 },
              background_background: 'classic',
              background_color: '#141923',
              border_radius: { unit: 'px', top: '10', right: '10', bottom: '10', left: '10', isLinked: true },
              padding: { unit: 'px', top: '20', right: '20', bottom: '20', left: '20', isLinked: true },
            },
            elements: [
              {
                id: uid('calc_h'),
                elType: 'widget',
                widgetType: 'heading',
                settings: {
                  title: data.calculatorCard.title,
                  header_size: 'h3',
                  title_color: data.theme.primaryGold,
                },
              },
              {
                id: uid('calc_widget'),
                elType: 'widget',
                widgetType: 'html',
                settings: {
                  html: generateElementorCalculatorWidgetHtml(data),
                },
              },
            ],
          },
          {
            id: uid('col_const'),
            elType: 'container',
            isInner: true,
            settings: {
              width: { unit: '%', size: 26 },
              background_background: 'classic',
              background_color: '#FFFFFF',
              border_radius: { unit: 'px', top: '10', right: '10', bottom: '10', left: '10', isLinked: true },
              padding: { unit: 'px', top: '0', right: '0', bottom: '10', left: '0', isLinked: false },
            },
            elements: [
              {
                id: uid('const_hdr'),
                elType: 'widget',
                widgetType: 'html',
                settings: {
                  html: `<div style="background:${data.theme.darkSurface};color:#fff;padding:12px 16px;font-weight:700;border-radius:10px 10px 0 0;">Construction Rates</div>${constructionRowsHtml}`,
                },
              },
            ],
          },
        ],
      },

      // 3. NEWS + FEATURED GUIDES
      {
        id: uid('sec_news_guides'),
        elType: 'container',
        isInner: false,
        settings: {
          content_width: 'boxed',
          boxed_width: { unit: 'px', size: 1220 },
          flex_direction: 'row',
          flex_wrap: 'wrap',
          flex_gap: { unit: 'px', size: 20, column: '20', row: '20' },
          background_background: 'classic',
          background_color: data.theme.pageBg,
          padding: { unit: 'px', top: '10', right: '20', bottom: '28', left: '20', isLinked: false },
        },
        elements: [
          {
            id: uid('col_news'),
            elType: 'container',
            isInner: true,
            settings: {
              width: { unit: '%', size: 38 },
              background_background: 'classic',
              background_color: '#FFFFFF',
              border_radius: { unit: 'px', top: '10', right: '10', bottom: '10', left: '10', isLinked: true },
              padding: { unit: 'px', top: '0', right: '0', bottom: '10', left: '0', isLinked: false },
            },
            elements: [
              {
                id: uid('news_html'),
                elType: 'widget',
                widgetType: 'html',
                settings: {
                  html: `<div style="background:${data.theme.darkSurface};color:#fff;padding:12px 16px;font-weight:700;border-radius:10px 10px 0 0;">Latest Market News</div>${newsHtml}`,
                },
              },
            ],
          },
          {
            id: uid('col_guides'),
            elType: 'container',
            isInner: true,
            settings: {
              width: { unit: '%', size: 59 },
              background_background: 'classic',
              background_color: '#FFFFFF',
              border_radius: { unit: 'px', top: '10', right: '10', bottom: '10', left: '10', isLinked: true },
              padding: { unit: 'px', top: '0', right: '0', bottom: '10', left: '0', isLinked: false },
            },
            elements: [
              {
                id: uid('guides_html'),
                elType: 'widget',
                widgetType: 'html',
                settings: {
                  html: `<div style="background:${data.theme.darkSurface};color:#fff;padding:12px 16px;font-weight:700;border-radius:10px 10px 0 0;">Our Featured Guides</div>${guidesHtml}`,
                },
              },
            ],
          },
        ],
      },

      // 4. TEKIBIN SOCIAL & WHATSAPP COMMUNITY CARD (tks-social)
      {
        id: uid('sec_tks_social'),
        elType: 'container',
        isInner: false,
        settings: {
          content_width: 'boxed',
          boxed_width: { unit: 'px', size: 1220 },
          background_background: 'classic',
          background_color: data.theme.pageBg,
          padding: { unit: 'px', top: '0', right: '20', bottom: '24', left: '20', isLinked: false },
        },
        elements: [
          {
            id: uid('tks_social_html'),
            elType: 'widget',
            widgetType: 'html',
            settings: {
              html: `<style>
.tks-social{--tks-gold:#d9b96e;--tks-navy:#111c2e;margin:0;padding:18px;background:var(--tks-navy);border:1px solid #d9b96e;border-radius:16px;color:#fff;font-family:Arial,sans-serif;box-sizing:border-box}
.tks-social *{box-sizing:border-box}
.tks-social-head{display:flex;align-items:center;gap:12px;margin-bottom:16px}
.tks-social-logo{width:52px;height:52px;flex-shrink:0;display:flex;align-items:center;justify-content:center;border-radius:12px;background:var(--tks-gold);color:#111c2e;font-size:25px;font-weight:800}
.tks-social-title{margin:0;color:#f4d58a;font-size:21px;font-weight:800;letter-spacing:.4px}
.tks-social-subtitle{margin:5px 0 0;color:#d3dbe7;font-size:13px;line-height:1.5}
.tks-social-links{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.tks-social-btn{display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:12px 10px;border-radius:10px;color:#fff!important;text-align:center;text-decoration:none!important;font-size:13px;font-weight:700;transition:transform .2s,opacity .2s}
.tks-social-btn:hover{transform:translateY(-2px);opacity:.9}
.tks-vip{background:#176b47}.tks-free{background:#23885c}.tks-tiktok{background:#292a32;border:1px solid #555661}.tks-facebook{background:#2056a4}
.tks-social-note{margin:14px 0 0;color:#bdc7d6;text-align:center;font-size:12px}
@media(max-width:600px){.tks-social{padding:14px}.tks-social-links{grid-template-columns:repeat(2,minmax(0,1fr))}.tks-social-title{font-size:19px}}
</style>
<div class="tks-social">
  <div class="tks-social-head">
    <div class="tks-social-logo">T</div>
    <div>
      <h3 class="tks-social-title">${escapeHtml(data.socialLinks.title)}</h3>
      <p class="tks-social-subtitle">Gold Rate Today · Pakistan<br>Follow us for daily market updates</p>
    </div>
  </div>
  <div class="tks-social-links">
    <a class="tks-social-btn tks-vip" href="${escapeHtml(data.socialLinks.whatsappVipUrl)}" target="_blank" rel="noopener noreferrer">👑 WhatsApp VIP</a>
    <a class="tks-social-btn tks-free" href="${escapeHtml(data.socialLinks.whatsappFreeUrl)}" target="_blank" rel="noopener noreferrer">💬 Free Group</a>
    <a class="tks-social-btn tks-tiktok" href="${escapeHtml(data.socialLinks.tiktokUrl)}" target="_blank" rel="noopener noreferrer">♪ TikTok</a>
    <a class="tks-social-btn tks-facebook" href="${escapeHtml(data.socialLinks.facebookUrl)}" target="_blank" rel="noopener noreferrer">f Facebook</a>
  </div>
  <p class="tks-social-note">${escapeHtml(data.socialLinks.note)}</p>
</div>`,
            },
          },
        ],
      },

      // 5. WHATSAPP VIP BANNER
      {
        id: uid('sec_wa'),
        elType: 'container',
        isInner: false,
        settings: {
          content_width: 'boxed',
          boxed_width: { unit: 'px', size: 1220 },
          flex_direction: 'row',
          flex_align_items: 'center',
          flex_justify_content: 'space-between',
          background_background: 'classic',
          background_color: data.theme.whatsappGreen,
          padding: { unit: 'px', top: '22', right: '28', bottom: '22', left: '28', isLinked: false },
        },
        elements: [
          {
            id: uid('wa_text'),
            elType: 'widget',
            widgetType: 'text-editor',
            settings: {
              editor: `<h3 style="color:#fff;margin:0 0 4px 0;font-size:22px;font-weight:800;">${escapeHtml(data.whatsapp.title)}</h3><p style="color:#ecfdf5;margin:0;font-size:15px;">${escapeHtml(data.whatsapp.subtitle)}</p>`,
            },
          },
          {
            id: uid('wa_btn'),
            elType: 'widget',
            widgetType: 'button',
            settings: {
              text: `${data.whatsapp.buttonText} (${data.whatsapp.phoneNumber})`,
              link: { url: data.socialLinks.whatsappVipUrl, is_external: true, nofollow: true },
              background_color: data.theme.primaryGold,
              button_text_color: '#111827',
              typography_typography: 'custom',
              typography_font_weight: '700',
              border_radius: { unit: 'px', top: '999', right: '999', bottom: '999', left: '999', isLinked: true },
            },
          },
        ],
      },
    ],
  };

  return JSON.stringify(template, null, 2);
}

export function generateHostingerStandaloneHtml(data: PortalData): string {
  const goldCard = data.heroCards.find((c) => c.id === 'gold');
  const silverCard = data.heroCards.find((c) => c.id === 'silver');
  const usdCard = data.heroCards.find((c) => c.id === 'usd');
  const goldTola = goldCard?.numericValue || 349500;
  const silverTola = silverCard?.numericValue || 3280;
  const usdSelling = usdCard?.numericValue || 281;

  const heroCardsHtml = data.heroCards
    .map(
      (c) => `
      <div class="kpi-card">
        <div class="kpi-title">${escapeHtml(c.title)}</div>
        <div class="kpi-val">${escapeHtml(c.value)}</div>
        <div class="kpi-meta"><span class="${c.trend === 'down' ? 'down' : 'up'}">${escapeHtml(c.changeText)}</span> · ${escapeHtml(c.subLabel)}</div>
        <button class="btn-gold-sm" onclick="tkPage('${c.id === 'gold' ? 'live-gold-rate' : c.id === 'silver' ? 'live-silver-rate' : c.id === 'usd' ? 'dollar-rate-today' : 'currency-rates'}')">${escapeHtml(c.buttonText)}</button>
      </div>`
    )
    .join('');

  const metalRows = data.metalRates
    .map(
      (m) =>
        `<div class="rate-row"><span>${escapeHtml(m.name)}</span><strong>${escapeHtml(m.price)} <span class="${m.trend === 'down' ? 'down' : 'up'}">${m.trend === 'down' ? '▼' : '▲'}</span></strong></div>`
    )
    .join('');

  const constRows = data.constructionRates
    .map(
      (c) =>
        `<div class="rate-row"><span>${escapeHtml(c.name)}</span><strong>${escapeHtml(c.price)} <span class="${c.trend === 'down' ? 'down' : 'up'}">${c.trend === 'down' ? '▼' : '▲'}</span></strong></div>`
    )
    .join('');

  const newsRows = data.news
    .map(
      (n) =>
        `<div class="news-item"><div class="news-t">${escapeHtml(n.title)}</div><div class="news-d">${escapeHtml(n.timestamp)}</div><p class="news-s">${escapeHtml(n.summary)}</p></div>`
    )
    .join('');

  const guideCards = data.guides
    .map(
      (g) =>
        `<div class="guide-box"><div class="guide-t">${escapeHtml(g.title)}</div><p class="guide-s">${escapeHtml(g.summary)}</p></div>`
    )
    .join('');

  const currencyRows = data.currencies
    .map(
      (c) =>
        `<tr><td><strong>${escapeHtml(c.name)} (${escapeHtml(c.code)})</strong></td><td>Rs. ${c.buying.toFixed(2)}</td><td><strong>Rs. ${c.selling.toFixed(2)}</strong></td><td class="${c.trend === 'down' ? 'down' : 'up'}">${escapeHtml(c.change)}</td></tr>`
    )
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(data.branding.brandName)} — ${escapeHtml(data.branding.tagline)}</title>
  <meta name="description" content="${escapeHtml(data.hero.subtitle)}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet" />
  <style>
    :root{--gold:${data.theme.primaryGold};--dark:${data.theme.darkHeader};--surface:${data.theme.darkSurface};--green:${data.theme.whatsappGreen};--bg:${data.theme.pageBg};}
    *{box-sizing:border-box} body{margin:0;background:var(--bg);color:#111827;font-family:'Plus Jakarta Sans',system-ui,sans-serif}
    .wrap{max-width:1240px;margin:0 auto;padding:0 16px}
    .topbar{background:#0f131a;color:#cbd5e1;font-size:12px;border-bottom:1px solid rgba(255,255,255,.1);padding:8px 0}
    .topbar-in{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px}
    .topbar-links{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
    .topbar-links a,.topbar-links button{background:none;border:none;color:#cbd5e1;font-size:11px;cursor:pointer;text-decoration:none;padding:2px 4px}
    .topbar-links button:hover{color:var(--gold)}
    header{background:var(--dark);color:#fff}
    .masthead{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;padding:14px 16px}
    .brand{font-family:'Outfit',sans-serif;font-size:26px;font-weight:800;color:var(--gold);text-decoration:none}
    .brand span{color:#fff}
    .tagline{font-size:12px;color:#cbd5e1}
    .trust{border:1px solid rgba(245,184,46,.35);background:#1b212c;padding:8px 14px;border-radius:6px;font-size:12px;font-weight:600}
    nav{background:#0f131a;border-top:1px solid rgba(255,255,255,.1)}
    .nav-in{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding:8px 16px}
    .nav-links{display:flex;flex-wrap:wrap;gap:6px}
    .nav-btn{background:none;border:none;color:#e2e8f0;padding:8px 13px;border-radius:6px;font-size:13px;font-weight:600;cursor:pointer}
    .nav-btn.active{background:var(--gold);color:#111827;font-weight:700}
    .vip-nav{background:var(--green);color:#fff;text-decoration:none;padding:8px 14px;border-radius:6px;font-size:13px;font-weight:700}
    .hero{background:linear-gradient(120deg,#0e1218 50%,#3b2806 100%);color:#fff;padding:38px 0 28px}
    .hero h1{font-family:'Outfit',sans-serif;font-size:38px;margin:0 0 10px;line-height:1.15}
    .hero p{color:#e2e8f0;font-size:16px;max-width:560px;margin:0 0 18px}
    .cta-gold{background:var(--gold);color:#111827;border:none;padding:11px 22px;border-radius:999px;font-weight:800;cursor:pointer;font-size:14px}
    .kpi-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:26px}
    .kpi-card{background:linear-gradient(180deg,#232a36,#151a23);border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:16px}
    .kpi-title{font-size:14px;color:#e2e8f0;font-weight:600}
    .kpi-val{font-size:22px;font-weight:800;margin:4px 0}
    .kpi-meta{font-size:12px;color:#94a3b8;margin-bottom:12px}
    .up{color:#22c55e;font-weight:700}.down{color:#ef4444;font-weight:700}
    .btn-gold-sm{background:var(--gold);color:#111827;border:none;padding:6px 12px;border-radius:6px;font-size:12px;font-weight:700;cursor:pointer}
    .grid-3{display:grid;grid-template-columns:1fr 1.5fr 1fr;gap:18px;margin:22px 0}
    .grid-2{display:grid;grid-template-columns:1fr 1.4fr;gap:18px;margin-bottom:22px}
    .card{background:#fff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden}
    .card-hdr{background:var(--surface);color:#fff;padding:12px 16px;font-weight:700;font-size:15px}
    .rate-row{display:flex;justify-content:space-between;padding:11px 16px;border-bottom:1px solid #f1f5f9;font-size:14px}
    .calc-card{background:#141923;color:#fff;border-radius:12px;padding:20px}
    .news-item{padding:12px 16px;border-bottom:1px solid #f1f5f9}
    .news-t{font-weight:700;font-size:14px}.news-d{font-size:11px;color:#64748b;margin-top:2px}.news-s{font-size:12px;color:#475569;margin:6px 0 0}
    .guides-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding:14px}
    .guide-box{border:1px solid #e2e8f0;border-radius:8px;padding:14px;background:#f8fafc}
    .guide-t{font-weight:700;font-size:14px}.guide-s{font-size:12px;color:#475569;margin:6px 0 0}
    .tks-social{--tks-gold:#d9b96e;--tks-navy:#111c2e;margin:0 0 22px;padding:18px;background:var(--tks-navy);border:1px solid #d9b96e;border-radius:16px;color:#fff}
    .tks-social-head{display:flex;align-items:center;gap:12px;margin-bottom:16px}
    .tks-social-logo{width:52px;height:52px;display:flex;align-items:center;justify-content:center;border-radius:12px;background:var(--tks-gold);color:#111c2e;font-size:25px;font-weight:800}
    .tks-social-title{margin:0;color:#f4d58a;font-size:21px;font-weight:800}
    .tks-social-subtitle{margin:4px 0 0;color:#d3dbe7;font-size:13px}
    .tks-social-links{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
    .tks-social-btn{display:flex;align-items:center;justify-content:center;min-height:48px;padding:12px 10px;border-radius:10px;color:#fff;text-decoration:none;font-size:13px;font-weight:700}
    .tks-vip{background:#176b47}.tks-free{background:#23885c}.tks-tiktok{background:#292a32;border:1px solid #555661}.tks-facebook{background:#2056a4}
    .tks-social-note{margin:14px 0 0;color:#bdc7d6;text-align:center;font-size:12px}
    .wa-banner{background:var(--green);color:#fff;padding:20px 0}
    .wa-in{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px}
    footer{background:#0f131a;color:#cbd5e1;padding:34px 0 0}
    .ft-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;padding-bottom:28px}
    .ft-grid h4{color:#fff;margin:0 0 10px;font-size:14px}
    .ft-grid button,.ft-grid a{display:block;background:none;border:none;color:#cbd5e1;font-size:12px;padding:3px 0;cursor:pointer;text-decoration:none;text-align:left}
    .ft-grid button:hover{color:var(--gold)}
    .copy{border-top:1px solid rgba(255,255,255,.1);background:#0a0d12;padding:12px 0;font-size:12px;color:#94a3b8}
    .subpage{display:none;padding:24px 0}.subpage.active{display:block}
    table{width:100%;border-collapse:collapse;font-size:14px} th,td{padding:11px 14px;border-bottom:1px solid #e2e8f0;text-align:left} th{background:#f8fafc;font-size:12px}
    @media(max-width:900px){.kpi-grid,.grid-3,.grid-2,.guides-grid,.ft-grid,.tks-social-links{grid-template-columns:1fr}}
  </style>
</head>
<body>
  <div class="topbar"><div class="wrap topbar-in">
    <div>${escapeHtml(data.branding.dateTimeText)}</div>
    <div class="topbar-links">
      <button onclick="tkPage('home')">Home</button>|
      <button onclick="tkPage('live-gold-rate')">Live Gold Rate</button>|
      <button onclick="tkPage('live-silver-rate')">Live Silver Rate</button>|
      <button onclick="tkPage('dollar-rate-today')">Dollar Rate Today</button>|
      <button onclick="tkPage('currency-rates')">Currency Rates</button>|
      <button onclick="tkPage('about-us')">About Us</button>|
      <button onclick="tkPage('contact-us')">Contact Us</button>|
      <button onclick="tkPage('privacy-policy')">Privacy Policy</button>|
      <button onclick="tkPage('disclaimer')">Disclaimer</button>
    </div>
  </div></div>

  <header>
    <div class="wrap masthead">
      <div>
        <a href="#home" onclick="tkPage('home');return false;" class="brand">${escapeHtml(data.branding.brandName.split('.')[0])}<span>.${escapeHtml(data.branding.brandName.split('.').slice(1).join('.') || 'COM')}</span></a>
        <div class="tagline">${escapeHtml(data.branding.tagline)}</div>
      </div>
      <div class="trust">${escapeHtml(data.branding.trustBadgeText)}</div>
    </div>
    <nav><div class="wrap nav-in">
      <div class="nav-links">
        <button class="nav-btn active" data-nav="home" onclick="tkPage('home')">Home</button>
        <button class="nav-btn" data-nav="live-gold-rate" onclick="tkPage('live-gold-rate')">Live Gold Rate</button>
        <button class="nav-btn" data-nav="live-silver-rate" onclick="tkPage('live-silver-rate')">Live Silver Rate</button>
        <button class="nav-btn" data-nav="dollar-rate-today" onclick="tkPage('dollar-rate-today')">Dollar Rate Today</button>
        <button class="nav-btn" data-nav="currency-rates" onclick="tkPage('currency-rates')">Currency Rates</button>
        <button class="nav-btn" data-nav="latest-news" onclick="tkPage('latest-news')">Latest News</button>
        <button class="nav-btn" data-nav="tools" onclick="tkPage('tools')">Tools</button>
      </div>
      <a class="vip-nav" href="${escapeHtml(data.socialLinks.whatsappVipUrl)}" target="_blank" rel="noopener noreferrer">VIP Group</a>
    </div></nav>
  </header>

  <main id="page-home" class="subpage active">
    <section class="hero"><div class="wrap">
      <h1>${escapeHtml(data.hero.headline)}</h1>
      <p>${escapeHtml(data.hero.subtitle)}</p>
      <button class="cta-gold" onclick="tkPage('live-gold-rate')">${escapeHtml(data.hero.ctaLabel)}</button>
      <div class="kpi-grid">${heroCardsHtml}</div>
    </div></section>

    <div class="wrap">
      <div class="grid-3">
        <div class="card"><div class="card-hdr">Metal Rates</div>${metalRows}</div>
        <div class="calc-card">${generateElementorCalculatorWidgetHtml(data)}</div>
        <div class="card"><div class="card-hdr">Construction Rates</div>${constRows}</div>
      </div>

      <div class="grid-2">
        <div class="card"><div class="card-hdr">Latest Market News</div>${newsRows}</div>
        <div class="card"><div class="card-hdr">Our Featured Guides</div><div class="guides-grid">${guideCards}</div></div>
      </div>

      <div class="tks-social">
        <div class="tks-social-head">
          <div class="tks-social-logo">T</div>
          <div><h3 class="tks-social-title">${escapeHtml(data.socialLinks.title)}</h3><p class="tks-social-subtitle">Gold Rate Today · Pakistan — Follow us for daily market updates</p></div>
        </div>
        <div class="tks-social-links">
          <a class="tks-social-btn tks-vip" href="${escapeHtml(data.socialLinks.whatsappVipUrl)}" target="_blank" rel="noopener noreferrer">👑 WhatsApp VIP</a>
          <a class="tks-social-btn tks-free" href="${escapeHtml(data.socialLinks.whatsappFreeUrl)}" target="_blank" rel="noopener noreferrer">💬 Free Group</a>
          <a class="tks-social-btn tks-tiktok" href="${escapeHtml(data.socialLinks.tiktokUrl)}" target="_blank" rel="noopener noreferrer">♪ TikTok</a>
          <a class="tks-social-btn tks-facebook" href="${escapeHtml(data.socialLinks.facebookUrl)}" target="_blank" rel="noopener noreferrer">f Facebook</a>
        </div>
        <p class="tks-social-note">${escapeHtml(data.socialLinks.note)}</p>
      </div>
    </div>
  </main>

  <section id="page-live-gold-rate" class="subpage"><div class="wrap"><div class="card" style="padding:24px;">
    <h2>Live Gold Rate in Pakistan Today — Rs. ${goldTola.toLocaleString()} / Tola (24K)</h2>
    <table><tr><th>Karat</th><th>Per Tola</th><th>Per 10 Grams</th></tr>
      <tr><td>24K Pure Gold</td><td>Rs. ${goldTola.toLocaleString()}</td><td>Rs. ${Math.round((goldTola / 11.664) * 10).toLocaleString()}</td></tr>
      <tr><td>22K Jewellery Gold</td><td>Rs. ${Math.round(goldTola * (22 / 24)).toLocaleString()}</td><td>Rs. ${Math.round(((goldTola * (22 / 24)) / 11.664) * 10).toLocaleString()}</td></tr>
      <tr><td>21K Standard Gold</td><td>Rs. ${Math.round(goldTola * (21 / 24)).toLocaleString()}</td><td>Rs. ${Math.round(((goldTola * (21 / 24)) / 11.664) * 10).toLocaleString()}</td></tr>
    </table>
  </div></div></section>

  <section id="page-live-silver-rate" class="subpage"><div class="wrap"><div class="card" style="padding:24px;">
    <h2>Live Silver Rate Today — Rs. ${silverTola.toLocaleString()} / Tola (999 Fine Silver)</h2>
    <p>10 Grams Silver: Rs. ${Math.round((silverTola / 11.664) * 10).toLocaleString()} · 1 Gram: Rs. ${(silverTola / 11.664).toFixed(2)}</p>
  </div></div></section>

  <section id="page-dollar-rate-today" class="subpage"><div class="wrap"><div class="card" style="padding:24px;">
    <h2>Dollar Rate Today in Pakistan (USD to PKR) — Rs. ${usdSelling.toFixed(2)}</h2>
    <p>100 USD = Rs. ${(usdSelling * 100).toLocaleString()} · 1,000 USD = Rs. ${(usdSelling * 1000).toLocaleString()}</p>
  </div></div></section>

  <section id="page-currency-rates" class="subpage"><div class="wrap"><div class="card" style="padding:24px;">
    <h2>Currency Rates in Pakistan (PKR)</h2>
    <table><tr><th>Currency</th><th>Buying</th><th>Selling</th><th>Change</th></tr>${currencyRows}</table>
  </div></div></section>

  <section id="page-latest-news" class="subpage"><div class="wrap"><div class="card"><div class="card-hdr">Latest Market News</div>${newsRows}</div></div></section>
  <section id="page-tools" class="subpage"><div class="wrap"><div class="calc-card">${generateElementorCalculatorWidgetHtml(data)}</div></div></section>
  <section id="page-about-us" class="subpage"><div class="wrap"><div class="card" style="padding:24px;"><h2>About ${escapeHtml(data.branding.brandName)}</h2><p>${escapeHtml(data.branding.tagline)} covering daily Gold, Silver, Forex, Metal &amp; Construction rates across Pakistan.</p></div></div></section>
  <section id="page-contact-us" class="subpage"><div class="wrap"><div class="card" style="padding:24px;"><h2>Contact Us</h2><p>WhatsApp: ${escapeHtml(data.whatsapp.phoneNumber)} · Email: info@${escapeHtml(data.branding.brandName.toLowerCase())}</p></div></div></section>
  <section id="page-privacy-policy" class="subpage"><div class="wrap"><div class="card" style="padding:24px;"><h2>Privacy Policy</h2><p>Calculator inputs stay in your browser and we do not sell personal contact details.</p></div></div></section>
  <section id="page-disclaimer" class="subpage"><div class="wrap"><div class="card" style="padding:24px;"><h2>Disclaimer</h2><p>Rates are for informational reference only; verify final transaction rates with your local Sarafa dealer.</p></div></div></section>
  <section id="page-terms-conditions" class="subpage"><div class="wrap"><div class="card" style="padding:24px;"><h2>Terms &amp; Conditions</h2><p>By using ${escapeHtml(data.branding.brandName)}, you agree to use published rates for personal or informational reference.</p></div></div></section>

  <section class="wa-banner"><div class="wrap wa-in">
    <div><h2 style="margin:0 0 4px;">${escapeHtml(data.whatsapp.title)}</h2><div>${escapeHtml(data.whatsapp.subtitle)}</div></div>
    <div><a class="cta-gold" style="text-decoration:none;display:inline-block;" href="${escapeHtml(data.socialLinks.whatsappVipUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(data.whatsapp.buttonText)} · ${escapeHtml(data.whatsapp.phoneNumber)}</a></div>
  </div></section>

  <footer>
    <div class="wrap ft-grid">
      <div><h4>${escapeHtml(data.branding.brandName)}</h4><div style="font-size:12px;">${escapeHtml(data.branding.tagline)}</div></div>
      <div><h4>Rates Pages</h4>
        <button onclick="tkPage('home')">Home</button>
        <button onclick="tkPage('live-gold-rate')">Live Gold Rate</button>
        <button onclick="tkPage('live-silver-rate')">Live Silver Rate</button>
        <button onclick="tkPage('dollar-rate-today')">Dollar Rate Today</button>
        <button onclick="tkPage('currency-rates')">Currency Rates</button>
      </div>
      <div><h4>Explore &amp; Tools</h4>
        <button onclick="tkPage('latest-news')">Latest News</button>
        <button onclick="tkPage('tools')">Tools</button>
        <button onclick="tkPage('about-us')">About Us</button>
        <button onclick="tkPage('contact-us')">Contact Us</button>
      </div>
      <div><h4>Legal Pages</h4>
        <button onclick="tkPage('privacy-policy')">Privacy Policy</button>
        <button onclick="tkPage('disclaimer')">Disclaimer</button>
        <button onclick="tkPage('terms-conditions')">Terms &amp; Conditions</button>
      </div>
    </div>
    <div class="copy"><div class="wrap" style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;">
      <span>${escapeHtml(data.branding.copyrightText)}</span>
      <span>${escapeHtml(data.branding.updatedFooterText)}</span>
    </div></div>
  </footer>

  <script>
    function tkPage(id){
      var pages=document.querySelectorAll('.subpage');
      for(var i=0;i<pages.length;i++){pages[i].classList.remove('active');}
      var el=document.getElementById('page-'+id);
      if(el){el.classList.add('active');}
      var btns=document.querySelectorAll('.nav-btn');
      for(var j=0;j<btns.length;j++){
        btns[j].classList.toggle('active', btns[j].getAttribute('data-nav')===id);
      }
      window.scrollTo({top:0,behavior:'smooth'});
    }
  </script>
</body>
</html>`;
}
