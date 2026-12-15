/* Bloc « Veille informatique » du portfolio de Titouan Dumange (titouandumange.fr).
 * Chargé par le petit code collé une seule fois dans Odoo (voir bloc/odoo.html).
 * Lit veille.json dans le même dépôt GitHub : comptes rendus, actualités et boîte à veille.
 * Reprend l'ambiance des autres pages du portfolio (nuit violette, lueur ambre, Fraunces / Figtree / DM Mono),
 * avec le fil d'Ariane et la jauge « niveau d'accès » qui comptent les sections visitées.
 * Modifier ce fichier suffit à changer le bloc sur le site (délai : quelques minutes).
 */
(function () {
  "use strict";

  var DATA_URL = "https://raw.githubusercontent.com/titouandmg-design/portfolio-veille/main/veille.json";
  var REPO_URL = "https://github.com/titouandmg-design/portfolio-veille";
  var ROOT_ID = "veille-titouan";
  var FONT_URL = "https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Figtree:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,400;9..144,600&display=swap";
  var PAGE_ID = "veille";

  var root = document.getElementById(ROOT_ID);
  if (!root || root.getAttribute("data-veille-ready")) return;
  root.setAttribute("data-veille-ready", "1");

  var CSS = [
    "/* ============================================================",
    "   Portfolio · Titouan Dumange — style commun (nuit violette, lueur ambre)",
    "   Tout est limité à .tdx pour ne pas toucher à l'en-tête / au pied de page d'Odoo.",
    "   ============================================================ */",
    "html,body,#wrapwrap{background-color:#181526}",
    "/* Odoo : la section « Code intégré » qui contient le bloc ne doit ni ajouter de marges ni imposer un fond clair */",
    ".s_embed_code:has(> .s_embed_code_embedded > .tdx),.s_embed_code:has(> .s_embed_code_embedded > #veille-titouan > .tdx){padding-top:0!important;padding-bottom:0!important;background:transparent!important}",
    ".s_embed_code_embedded:has(> .tdx:not(.tdx--home)),.s_embed_code_embedded:has(> #veille-titouan > .tdx){max-width:none!important;width:100%;padding-left:0!important;padding-right:0!important}",
    ".tdx,.tdxm{",
    "  --ground:#181526;--surface:#221e33;--surface-2:#2b2640;--line:#3a3350;--line-2:#4b4264;",
    "  --ink:#f3e9d7;--muted:#b8ad9c;--dim:#8f869c;",
    "  --amber:#f0a85c;--coral:#ee8c75;--lav:#a99ad4;--sage:#8db69b;--cyan:#6fd3c4;",
    "  --r:14px;--r-sm:6px;--ease:cubic-bezier(.65,0,.35,1);",
    "  --glow:0 0 24px rgba(240,168,92,.35);",
    "  --display:'Fraunces',Georgia,'Times New Roman',serif;",
    "  --sans:'Figtree','Segoe UI',system-ui,-apple-system,Arial,sans-serif;",
    "  --mono:'DM Mono',ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;",
    "  font-family:var(--sans);font-size:16px;line-height:1.6;font-weight:400;color:var(--ink);text-align:left;letter-spacing:normal;",
    "  -webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility;",
    "}",
    ".tdx{position:relative;isolation:isolate;overflow-x:clip;width:100%;max-width:1180px;margin:0 auto;padding:0 20px 72px}",
    ".tdx *,.tdx *::before,.tdx *::after,.tdxm *,.tdxm *::before,.tdxm *::after{box-sizing:border-box}",
    ":is(.tdx,.tdxm) :where(h1,h2,h3,h4,p,ul,ol,figure){margin:0;padding:0}",
    ":is(.tdx,.tdxm) :where(ul,ol){list-style:none}",
    ":is(.tdx,.tdxm) :where(a){color:inherit;text-decoration:none;background:none}",
    ":is(.tdx,.tdxm) :where(a:hover){color:inherit}",
    ":is(.tdx,.tdxm) :where(button){font:inherit;color:inherit;cursor:pointer;background:none;border:0;padding:0;margin:0;border-radius:0;text-transform:none;letter-spacing:inherit;line-height:inherit}",
    ":is(.tdx,.tdxm) :where(img){max-width:100%;height:auto;border:0;vertical-align:middle}",
    ":is(.tdx,.tdxm) :where(strong,b){font-weight:600;color:inherit}",
    ":is(.tdx,.tdxm) ::selection{background:rgba(240,168,92,.35);color:#fff}",
    ":is(.tdx,.tdxm) :is(a,button,input,textarea,[tabindex]):focus-visible{outline:2px solid var(--amber);outline-offset:3px}",
    ".tdx::before{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;",
    "  background:radial-gradient(560px 340px at 92% 0%,rgba(169,154,212,.13),transparent 72%),radial-gradient(460px 300px at 6% 4%,rgba(240,168,92,.08),transparent 72%);",
    "  -webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}",
    "",
    "/* ---- guirlande lumineuse (décor) ---- */",
    ".tdx-garland{position:relative;height:48px;margin:0 -20px;pointer-events:none;overflow:hidden}",
    ".tdx-garland i{position:absolute;inset:0;background-repeat:repeat-x;background-position:center top;background-size:260px 48px}",
    ".tdx-garland i:nth-child(1){background-image:url(\"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22260%22 height=%2248%22 viewBox=%220 0 260 48%22%3E%3Cdefs%3E%3CradialGradient id=%22gf0a85c%22%3E%3Cstop offset=%220%22 stop-color=%22%23f0a85c%22 stop-opacity=%22.62%22/%3E%3Cstop offset=%22.5%22 stop-color=%22%23f0a85c%22 stop-opacity=%22.2%22/%3E%3Cstop offset=%221%22 stop-color=%22%23f0a85c%22 stop-opacity=%220%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle cx=%2265%22 cy=%2227%22 r=%2217%22 fill=%22url%28%23gf0a85c%29%22/%3E%3Crect x=%2263.3%22 y=%2220.2%22 width=%223.4%22 height=%224.5%22 fill=%22%230b0818%22/%3E%3Cellipse cx=%2265%22 cy=%2227%22 rx=%223.9%22 ry=%225%22 fill=%22%23f0a85c%22/%3E%3Cellipse cx=%2264.1%22 cy=%2225.4%22 rx=%221.2%22 ry=%221.7%22 fill=%22%23fff7e6%22/%3E%3Cdefs%3E%3CradialGradient id=%22ga99ad4%22%3E%3Cstop offset=%220%22 stop-color=%22%23a99ad4%22 stop-opacity=%22.62%22/%3E%3Cstop offset=%22.5%22 stop-color=%22%23a99ad4%22 stop-opacity=%22.2%22/%3E%3Cstop offset=%221%22 stop-color=%22%23a99ad4%22 stop-opacity=%220%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle cx=%22195%22 cy=%2227%22 r=%2217%22 fill=%22url%28%23ga99ad4%29%22/%3E%3Crect x=%22193.3%22 y=%2220.2%22 width=%223.4%22 height=%224.5%22 fill=%22%230b0818%22/%3E%3Cellipse cx=%22195%22 cy=%2227%22 rx=%223.9%22 ry=%225%22 fill=%22%23a99ad4%22/%3E%3Cellipse cx=%22194.1%22 cy=%2225.4%22 rx=%221.2%22 ry=%221.7%22 fill=%22%23fff7e6%22/%3E%3C/svg%3E\");animation:tdxTw 3.4s ease-in-out infinite alternate}",
    ".tdx-garland i:nth-child(2){background-image:url(\"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22260%22 height=%2248%22 viewBox=%220 0 260 48%22%3E%3Cdefs%3E%3CradialGradient id=%22gee8c75%22%3E%3Cstop offset=%220%22 stop-color=%22%23ee8c75%22 stop-opacity=%22.62%22/%3E%3Cstop offset=%22.5%22 stop-color=%22%23ee8c75%22 stop-opacity=%22.2%22/%3E%3Cstop offset=%221%22 stop-color=%22%23ee8c75%22 stop-opacity=%220%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle cx=%22130%22 cy=%2231.5%22 r=%2217%22 fill=%22url%28%23gee8c75%29%22/%3E%3Crect x=%22128.3%22 y=%2224.7%22 width=%223.4%22 height=%224.5%22 fill=%22%230b0818%22/%3E%3Cellipse cx=%22130%22 cy=%2231.5%22 rx=%223.9%22 ry=%225%22 fill=%22%23ee8c75%22/%3E%3Cellipse cx=%22129.1%22 cy=%2229.9%22 rx=%221.2%22 ry=%221.7%22 fill=%22%23fff7e6%22/%3E%3C/svg%3E\");animation:tdxTw 3.4s ease-in-out -1.7s infinite alternate}",
    ".tdx-garland i:nth-child(3){background-image:url(\"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22260%22 height=%2248%22 viewBox=%220 0 260 48%22%3E%3Cpath d=%22M0 5 Q130 40 260 5%22 fill=%22none%22 stroke=%22%235a4f80%22 stroke-width=%221.5%22/%3E%3C/svg%3E\")}",
    "@keyframes tdxTw{from{opacity:.35}to{opacity:1}}",
    "",
    "/* ---- barre HUD (fil d'Ariane + jauge) ---- */",
    ".tdx-hud{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:10px 0 0;font:500 11px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}",
    ".tdx-pill{display:inline-flex;align-items:center;gap:10px;padding:10px 15px 10px 12px;border:1px solid var(--line);border-radius:999px;background:rgba(34,30,51,.72);color:var(--muted);transition:border-color .3s var(--ease),color .3s var(--ease),box-shadow .3s var(--ease)}",
    ".tdx-pill svg{width:14px;height:14px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}",
    ".tdx-pill .sep{opacity:.4}",
    ".tdx-pill .cur{color:var(--ink)}",
    "a.tdx-pill:hover{border-color:var(--amber);color:var(--amber);box-shadow:var(--glow)}",
    "a.tdx-pill:hover .cur{color:var(--amber)}",
    ".tdx-gauge{padding:10px 15px}",
    ".tdx-gauge .bars{display:flex;gap:3px}",
    ".tdx-gauge .bars i{width:10px;height:4px;border-radius:2px;background:var(--line-2);transition:background .4s}",
    ".tdx-gauge .bars i.on{background:var(--amber);box-shadow:0 0 7px rgba(240,168,92,.65)}",
    ".tdx-gauge b{color:var(--amber);font-weight:500}",
    "",
    "/* ---- en-tête de page ---- */",
    ".tdx-head{padding:40px 0 34px;max-width:780px}",
    ".tdx-eyebrow{display:flex;align-items:center;gap:12px;margin:0 0 18px;font:500 12px/1 var(--mono);letter-spacing:.18em;text-transform:uppercase;color:var(--amber)}",
    ".tdx-eyebrow .bar{width:38px;height:1px;background:linear-gradient(90deg,var(--amber),transparent)}",
    ".tdx-h1{font:600 clamp(2.15rem,5.4vw,3.75rem)/1.04 var(--display);letter-spacing:-.022em;color:var(--ink)}",
    ".tdx-lead{margin-top:16px;max-width:62ch;font-size:clamp(1rem,1.5vw,1.14rem);line-height:1.65;color:var(--muted)}",
    ".tdx-lead strong{color:var(--ink)}",
    ".tdx-h2{font:600 clamp(1.4rem,2.4vw,1.8rem)/1.15 var(--display);letter-spacing:-.012em;color:var(--ink)}",
    ".tdx-label{font:500 11px/1.3 var(--mono);letter-spacing:.16em;text-transform:uppercase;color:var(--amber)}",
    "",
    "/* ---- composants ---- */",
    ".tdx-card{position:relative;background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:26px;transition:transform .4s var(--ease),border-color .4s var(--ease),box-shadow .4s var(--ease)}",
    ".tdx-card::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(180deg,rgba(255,255,255,.04),transparent 42%)}",
    ".tdx-card:hover{border-color:rgba(240,168,92,.5);box-shadow:0 18px 50px rgba(0,0,0,.4),0 0 0 1px rgba(240,168,92,.08)}",
    ".tdx-chip{display:inline-flex;align-items:center;gap:8px;width:fit-content;padding:6px 11px;border:1px solid var(--line-2);border-radius:999px;font:500 11px/1 var(--mono);letter-spacing:.12em;text-transform:uppercase;color:var(--muted);background:rgba(255,255,255,.02)}",
    ".tdx-chip i{width:6px;height:6px;border-radius:50%;background:var(--amber);box-shadow:0 0 8px var(--amber)}",
    ".tdx-chip--sage i{background:var(--sage);box-shadow:0 0 8px var(--sage)}",
    ".tdx-chip--cyan i{background:var(--cyan);box-shadow:0 0 8px var(--cyan)}",
    ".tdx-chip--lav i{background:var(--lav);box-shadow:0 0 8px var(--lav)}",
    ".tdx-chip--dim i{background:var(--dim);box-shadow:none}",
    ".tdx-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:14px 24px;border-radius:999px;border:1px solid transparent;font:600 .95rem/1 var(--sans);letter-spacing:.005em;background:var(--amber);color:#1b1428;box-shadow:var(--glow);transition:transform .3s var(--ease),box-shadow .3s var(--ease),background .3s var(--ease),border-color .3s,color .3s}",
    ".tdx-btn svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transition:transform .3s var(--ease)}",
    ".tdx-btn:hover{transform:translateY(-2px);background:#f5b872;box-shadow:0 0 36px rgba(240,168,92,.55);color:#1b1428}",
    ".tdx-btn:hover svg{transform:translateX(3px)}",
    ".tdx-btn--ghost{background:transparent;color:var(--ink);border-color:var(--line-2);box-shadow:none}",
    ".tdx-btn--ghost:hover{background:rgba(240,168,92,.07);border-color:var(--amber);color:var(--amber);box-shadow:none}",
    ".tdx-btn:disabled{opacity:.45;cursor:not-allowed;transform:none;box-shadow:none}",
    ".tdx-note{display:flex;gap:12px;align-items:flex-start;padding:14px 16px;border:1px dashed var(--line-2);border-radius:var(--r);color:var(--muted);font-size:.92rem;line-height:1.5}",
    "",
    "",
    "/* ---- fenêtres modales (placées HORS du bloc .tdx pour passer au-dessus de l'en-tête d'Odoo) ---- */",
    ".tdxm{position:fixed;inset:0;z-index:99999;display:none;align-items:center;justify-content:center;padding:20px;background:rgba(10,7,22,.84);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}",
    ".tdxm.open{display:flex}",
    ".tdxm-card{position:relative;width:100%;max-width:820px;max-height:88vh;overflow:auto;background:#1c1830;border:1px solid var(--line-2);border-radius:18px;box-shadow:0 40px 100px rgba(0,0,0,.6),0 0 0 1px rgba(240,168,92,.06);animation:tdxPop .45s var(--ease) both;scrollbar-width:thin;scrollbar-color:var(--line-2) transparent}",
    "@keyframes tdxPop{from{opacity:0;transform:translateY(20px) scale(.97)}to{opacity:1;transform:none}}",
    ".tdxm-x{flex:none;width:38px;height:38px;display:grid;place-items:center;border:1px solid var(--line-2);border-radius:50%;color:var(--muted);transition:color .3s,border-color .3s,transform .3s var(--ease)}",
    ".tdxm-x svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round}",
    ".tdxm-x:hover{color:var(--amber);border-color:var(--amber);transform:rotate(90deg)}",
    "",
    "/* ---- pied de page ---- */",
    ".tdx-foot{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:60px;padding-top:26px;border-top:1px solid var(--line);font:500 11px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--dim)}",
    ".tdx-foot .tdx-btn{font:500 11px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;padding:12px 18px}",
    "",
    "/* ---- apparition douce ---- */",
    ".tdx [data-rv]{animation:tdxIn .8s var(--ease) both;animation-delay:calc(var(--i,0) * 80ms + 60ms)}",
    "@keyframes tdxIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}",
    "",
    "@media(max-width:640px){",
    "  .tdx{padding:0 16px 56px}",
    "  .tdx-garland{margin:0 -16px}",
    "  .tdx-head{padding:30px 0 26px}",
    "  .tdx-hud{font-size:10px}",
    "  .tdx-pill{padding:9px 12px 9px 10px}",
    "  .tdx-gauge .bars i{width:7px}",
    "}",
    "@media(prefers-reduced-motion:reduce){",
    "  .tdx *,.tdx *::before,.tdx *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}",
    "}",
    "",
    "/* ---- icônes ---- */",
    ".tdx .tdx-ic,.tdxm .tdx-ic{width:1.1em;height:1.1em;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}",
    ".tdx .tdx-ico,.tdxm .tdx-ico{flex:none;display:grid;place-items:center;width:46px;height:46px;border:1px solid var(--line-2);border-radius:12px;background:rgba(169,154,212,.09);color:var(--lav)}",
    ".tdx .tdx-ico .tdx-ic,.tdxm .tdx-ico .tdx-ic{width:22px;height:22px}",
    "/* ===== VEILLE ===== */",
    ".tdx--veille .vl-tabbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px 18px;margin-bottom:26px}",
    ".tdx--veille .vl-tabs{display:flex;flex-wrap:wrap;gap:4px;padding:4px;border:1px solid var(--line);border-radius:26px;background:rgba(27,23,43,.72)}",
    ".tdx--veille .vl-tab{padding:11px 18px;border-radius:999px;font:500 11.5px/1.15 var(--mono);letter-spacing:.12em;text-transform:uppercase;color:var(--muted);transition:background .3s var(--ease),color .3s var(--ease)}",
    ".tdx--veille .vl-tab:hover{color:var(--ink)}",
    ".tdx--veille .vl-tab[aria-selected=true]{background:var(--amber);color:#1b1428}",
    ".tdx--veille .vl-layout{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:22px;align-items:start}",
    ".tdx--veille .vl-report{padding:30px 32px}",
    ".tdx--veille .vl-rhead{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 16px;margin-bottom:18px}",
    ".tdx--veille .vl-date{font:500 11px/1.3 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--amber)}",
    ".tdx--veille .vl-select{appearance:none;-webkit-appearance:none;background:#15111f url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23b8ad9c' stroke-width='2.5' stroke-linecap='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\") no-repeat right 13px center;border:1px solid var(--line-2);border-radius:999px;padding:9px 34px 9px 15px;font:500 11px/1 var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--ink);cursor:pointer;margin:0}",
    ".tdx--veille .vl-select:hover{border-color:var(--amber)}",
    ".tdx--veille .vl-select option{background:#1c1830;color:var(--ink)}",
    ".tdx--veille .vl-report h3{margin:0 0 16px;font:600 clamp(1.3rem,2.2vw,1.65rem)/1.22 var(--display);letter-spacing:-.015em;color:var(--ink)}",
    ".tdx--veille .vl-report p{margin:0 0 12px;color:#d9d0c0;line-height:1.7}",
    ".tdx--veille .vl-report h4{display:flex;align-items:center;gap:10px;margin:26px 0 12px;font:500 11px/1.2 var(--mono);letter-spacing:.16em;text-transform:uppercase;color:var(--amber)}",
    ".tdx--veille .vl-report h4::before{content:'';width:18px;height:1px;background:currentColor;opacity:.7}",
    ".tdx--veille .vl-points{display:grid;gap:10px}",
    ".tdx--veille .vl-points li{position:relative;padding-left:20px;color:#d9d0c0;line-height:1.65}",
    ".tdx--veille .vl-points li::before{content:'';position:absolute;left:3px;top:.68em;width:6px;height:6px;border-radius:50%;background:var(--amber);box-shadow:0 0 8px rgba(240,168,92,.6)}",
    ".tdx--veille .vl-sources{display:flex;flex-wrap:wrap;gap:8px}",
    ".tdx--veille .tdx-lead a{color:var(--amber);border-bottom:1px solid rgba(240,168,92,.45)}",
    ".tdx--veille .vl-tag{display:inline-flex;align-items:center;padding:6px 11px;border:1px solid var(--line-2);border-radius:8px;background:rgba(255,255,255,.025);font:500 12px/1.2 var(--mono);color:var(--ink);transition:border-color .3s,color .3s}",
    ".tdx--veille .vl-tag:hover{border-color:var(--amber);color:var(--amber)}",
    ".tdx--veille .vl-col-title{display:flex;align-items:center;gap:12px;margin:0 0 2px;font:600 1.2rem/1.2 var(--display);letter-spacing:-.005em;color:var(--ink)}",
    ".tdx--veille .vl-col-title svg{width:20px;height:20px;flex:none;stroke:var(--amber);fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}",
    ".tdx--veille .vl-news{display:grid;gap:14px}",
    ".tdx--veille .vl-item{display:grid;gap:8px;padding:20px 22px}",
    ".tdx--veille .vl-item .vl-date{color:var(--dim)}",
    ".tdx--veille .vl-item h5{margin:0;font:600 1rem/1.35 var(--display);letter-spacing:-.005em;color:var(--ink)}",
    ".tdx--veille .vl-item p{margin:0;font-size:.9rem;line-height:1.6;color:var(--muted)}",
    ".tdx--veille .vl-item .vl-meta{font-size:.82rem;color:var(--dim)}",
    ".tdx--veille .vl-item .vl-meta a{color:var(--amber);border-bottom:1px solid rgba(240,168,92,.4);transition:border-color .3s}",
    ".tdx--veille .vl-item .vl-meta a:hover{border-color:var(--amber)}",
    ".tdx--veille .vl-box{margin-top:72px}",
    ".tdx--veille .vl-box h3{margin:0;font:600 clamp(1.4rem,2.4vw,1.8rem)/1.15 var(--display);letter-spacing:-.012em;color:var(--ink)}",
    ".tdx--veille .vl-box>p{margin:8px 0 0;max-width:62ch;color:var(--muted)}",
    ".tdx--veille .vl-boxbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin:22px 0 16px}",
    ".tdx--veille .vl-chips{display:flex;flex-wrap:wrap;gap:8px}",
    ".tdx--veille .vl-chip{padding:9px 15px;border:1px solid var(--line-2);border-radius:999px;font:500 11px/1 var(--mono);letter-spacing:.12em;text-transform:uppercase;color:var(--muted);transition:background .3s var(--ease),color .3s var(--ease),border-color .3s}",
    ".tdx--veille .vl-chip:hover{color:var(--ink);border-color:var(--lav)}",
    ".tdx--veille .vl-chip[aria-pressed=true]{background:var(--amber);border-color:var(--amber);color:#1b1428}",
    ".tdx--veille .vl-count{font:500 11px/1 var(--mono);letter-spacing:.12em;text-transform:uppercase;color:var(--dim)}",
    ".tdx--veille .vl-table-card{padding:0;overflow-x:auto}",
    ".tdx--veille table.vl-table{width:100%;margin:0;border-collapse:collapse;font-size:.9rem;line-height:1.55;background:transparent;color:inherit}",
    ".tdx--veille .vl-table th{padding:14px 16px;border:0;border-bottom:1px solid var(--line-2);background:rgba(255,255,255,.02);font:500 10.5px/1.3 var(--mono);letter-spacing:.14em;text-transform:uppercase;text-align:left;white-space:nowrap;color:var(--dim)}",
    ".tdx--veille .vl-table th:nth-child(1){width:96px}.tdx--veille .vl-table th:nth-child(2){width:19%}.tdx--veille .vl-table th:nth-child(3){width:12%}.tdx--veille .vl-table th:nth-child(4){width:27%}.tdx--veille .vl-table th:nth-child(5){width:21%}.tdx--veille .vl-table th:nth-child(6){width:15%}",
    ".tdx--veille .vl-table td{vertical-align:top;padding:16px;border:0;border-top:1px solid var(--line);background:transparent;color:var(--muted)}",
    ".tdx--veille .vl-table tbody tr:first-child td{border-top:0}",
    ".tdx--veille .vl-table tbody tr:hover td{background:rgba(255,255,255,.02)}",
    ".tdx--veille .vl-table .vl-d{white-space:nowrap;font:500 12px/1.5 var(--mono);color:var(--dim)}",
    ".tdx--veille .vl-table .vl-s{min-width:10rem;font-weight:600;color:var(--ink)}",
    ".tdx--veille .vl-table .vl-src{min-width:8.5rem}",
    ".tdx--veille .vl-table .vl-src a{color:var(--amber);border-bottom:1px solid rgba(240,168,92,.4)}",
    ".tdx--veille .vl-table .vl-act{min-width:9rem;color:var(--ink)}",
    ".tdx--veille .vl-bloc{display:inline-block;margin-top:6px;padding:3px 8px;border:1px solid;border-radius:5px;font:500 10px/1.3 var(--mono);letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}",
    ".tdx--veille .vl-bloc--1{color:var(--lav);background:rgba(169,154,212,.1);border-color:rgba(169,154,212,.4)}",
    ".tdx--veille .vl-bloc--2{color:var(--sage);background:rgba(141,182,155,.1);border-color:rgba(141,182,155,.4)}",
    ".tdx--veille .vl-bloc--3{color:var(--coral);background:rgba(238,140,117,.1);border-color:rgba(238,140,117,.4)}",
    "@media(max-width:860px){.tdx--veille .vl-layout{grid-template-columns:1fr}}",
    "@media(max-width:760px){",
    "  .tdx--veille .vl-table-card{background:transparent;border:0;overflow:visible}",
    "  .tdx--veille .vl-table-card::after{display:none}",
    "  .tdx--veille .vl-table,.tdx--veille .vl-table tbody,.tdx--veille .vl-table tr,.tdx--veille .vl-table td{display:block;width:100%}",
    "  .tdx--veille .vl-table thead{display:none}",
    "  .tdx--veille .vl-table tr{margin-bottom:12px;padding:10px 4px;border:1px solid var(--line);border-radius:var(--r);background:var(--surface)}",
    "  .tdx--veille .vl-table td{padding:6px 16px;border:0}",
    "  .tdx--veille .vl-table tbody tr:hover td{background:transparent}",
    "  .tdx--veille .vl-table td::before{content:attr(data-label);display:block;margin-bottom:2px;font:500 10px/1.3 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--dim)}",
    "}",
    "@media(max-width:640px){.tdx--veille .vl-report{padding:22px 20px}.tdx--veille .vl-box{margin-top:56px}}",
    ""
  ].join("\n");

  /* ---- noyau commun (langue, progression, textes de l'interface) + barre HUD ---- */
/* ---- noyau commun : langue, progression, textes de l'interface ---- */
var KEY='tdx_seen_v1',RKEY='tdx_rank_v1',TOTAL=7;
var ORDER=['bts','parcours','certifs','competences','projets','veille','contact'];
var NAMES={
  fr:{bts:'BTS SIO',parcours:'Parcours',certifs:'Certifications',competences:'Compétences',projets:'Projets & stages',veille:'Veille',contact:'Contact'},
  en:{bts:'BTS SIO',parcours:'Journey',certifs:'Certifications',competences:'Skills',projets:'Projects & internships',veille:'Tech watch',contact:'Contact'}
};
var SHORT={fr:{projets:'Projets'},en:{projets:'Projects'}};
var UI={
  fr:{home:'Bureau',back:'Retour au bureau',access:'Accès',ranks:['Invité','Utilisateur','Technicien','Administrateur'],aria:"Niveau d'accès"},
  en:{home:'Desk',back:'Back to the desk',access:'Access',ranks:['Guest','User','Technician','Administrator'],aria:'Access level'}
};
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function lang(){var p=window.location.pathname;if(/(\/(en|en_US|en-US))(\/|$)/i.test(p))return'en';var l=(document.documentElement.getAttribute('lang')||'').toLowerCase();if(l.indexOf('en')===0)return'en';var c=document.cookie.match(/frontend_lang=([^;]+)/);if(c&&c[1].toLowerCase().indexOf('en')===0)return'en';return'fr';}
function prefix(){var m=window.location.pathname.match(/^\/(en|en_US|en-US|fr|fr_FR|fr-FR)(?=\/|$)/i);return m?m[0]:'';}
function seen(){try{var a=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(a)?a.filter(function(x){return ORDER.indexOf(x)>=0;}):[];}catch(e){return[];}}
function mark(id){try{var a=seen();if(a.indexOf(id)<0){a.push(id);localStorage.setItem(KEY,JSON.stringify(a));}}catch(e){}}
function wipe(){try{localStorage.removeItem(KEY);localStorage.removeItem(RKEY);}catch(e){}}
function rank(n){return n>=7?3:n>=3?2:n>=1?1:0;}
function pad2(n){return(n<10?'0':'')+n;}
function ready(fn){if(document.readyState!=='loading')fn();else document.addEventListener('DOMContentLoaded',fn);}
function watchLang(fn){if(window.MutationObserver)new MutationObserver(fn).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});}
function applyI18n(dict){
  var t=dict[lang()]||dict.fr;
  $$('[data-i18n]').forEach(function(el){var k=el.getAttribute('data-i18n');if(t[k]!==undefined)el.innerHTML=t[k];});
  $$('[data-i18n-ph]').forEach(function(el){var k=el.getAttribute('data-i18n-ph');if(t[k]!==undefined)el.placeholder=t[k];});
  $$('[data-i18n-aria]').forEach(function(el){var k=el.getAttribute('data-i18n-aria');if(t[k]!==undefined)el.setAttribute('aria-label',t[k]);});
  $$('[data-i18n-href]').forEach(function(el){var k=el.getAttribute('data-i18n-href');if(t[k]!==undefined)el.setAttribute('href',t[k]);});
}
function trapTab(e,box){
  if(e.key!=='Tab'||!box)return;
  var f=$$('a[href],button:not([disabled]),input,textarea,[tabindex]:not([tabindex="-1"])',box).filter(function(el){return el.offsetParent!==null;});
  if(!f.length)return;
  var first=f[0],last=f[f.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
}

/* ---- barre HUD des pages intérieures (fil d'Ariane + jauge) ---- */
var ACCUEIL='/'; /* adresse de la page d'accueil du site (à changer ici si elle est différente) */
function paintHud(){
  var L=lang(),u=UI[L],n=seen().length,r=rank(n);
  $$('[data-tdx]').forEach(function(el){
    var k=el.getAttribute('data-tdx');
    if(k==='home')el.textContent=u.home;
    else if(k==='back')el.textContent=u.back;
    else if(k==='cur')el.textContent=NAMES[L][PAGE_ID];
    else if(k==='num')el.textContent=pad2(ORDER.indexOf(PAGE_ID)+1);
    else if(k==='access')el.textContent=u.access;
    else if(k==='rank')el.textContent=u.ranks[r];
    else if(k==='count')el.textContent=n+'/'+TOTAL;
  });
  $$('.tdx-gauge .bars i').forEach(function(el,i){el.classList.toggle('on',i<n);});
  $$('.tdx-gauge').forEach(function(el){el.setAttribute('aria-label',u.aria+' : '+u.ranks[r]+', '+n+'/'+TOTAL);});
  $$('a[data-tdx-home]').forEach(function(a){a.setAttribute('href',prefix()+ACCUEIL);});
}
mark(PAGE_ID);
ready(paintHud);
watchLang(paintHud);


  var TT = {
    fr: {
      title: "Veille informatique",
      lead: "Trois sujets que je suis chaque semaine pour mon option SISR : un compte rendu par thème, les actualités qui l'appuient, et ma boîte à veille.",
      loading: "Chargement de la veille…",
      updated: "Mise à jour le ",
      themes: "Thèmes de veille",
      report: "Compte rendu du ",
      previous: "Choisir un compte rendu",
      analysis: "Analyse",
      impact: "Impacts",
      sources: "Sources",
      news: "Dernières actualités",
      read: "Lire l'article",
      box: "Boîte à veille",
      boxIntro: "Ma base de connaissances personnelle : les informations que j'ai jugées assez intéressantes pour les conserver.",
      all: "Tous les thèmes",
      cols: ["Date", "Sujet", "Source", "Ce que j'ai appris", "Pourquoi c'est intéressant ?", "Action éventuelle"],
      count: function (n) { return n + (n > 1 ? " entrées" : " entrée"); },
      empty: "Aucune entrée pour ce thème.",
      error: "La veille ne peut pas être chargée pour le moment.",
      repo: "Voir les données sur GitHub"
    },
    en: {
      title: "Tech watch",
      lead: "Three topics I follow every week for my network and systems option: one report per topic, the news behind it, and my watch log.",
      loading: "Loading the tech watch…",
      updated: "Updated on ",
      themes: "Watch topics",
      report: "Report of ",
      previous: "Choose a report",
      analysis: "Analysis",
      impact: "Impact",
      sources: "Sources",
      news: "Latest news",
      read: "Read the article",
      box: "Watch log",
      boxIntro: "My personal knowledge base: the information I found worth keeping.",
      all: "All topics",
      cols: ["Date", "Topic", "Source", "What I learned", "Why it matters", "Possible action"],
      count: function (n) { return n + (n > 1 ? " entries" : " entry"); },
      empty: "No entry for this topic.",
      error: "The tech watch cannot be loaded right now.",
      repo: "See the data on GitHub"
    }
  };
  var MO = {
    fr: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
  };
  var THEME_BADGE = { aiops: "vl-bloc--1", zerotrust: "vl-bloc--2", kubernetes: "vl-bloc--3" };
  var ICON_NEWS = "M4 5h12v14H6a2 2 0 0 1-2-2V5Z|M16 9h4v8a2 2 0 0 1-2 2h-2|M8 9h4|M8 13h4";

  var L = lang(), T = TT[L], DATA = null, FAILED = false;

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "class") n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  function tr(v) { return v && typeof v === "object" ? (v[L] || v.fr || "") : (v || ""); }
  function safeUrl(u) { return /^https?:\/\//i.test(String(u || "")) ? String(u) : ""; }
  function link(url, text, cls) {
    var a = el("a", { target: "_blank", rel: "noopener", text: text || url });
    var h = safeUrl(url);
    if (h) a.setAttribute("href", h);
    if (cls) a.className = cls;
    return a;
  }
  function host(url) {
    try { return new URL(url).hostname.replace(/^www\./, ""); } catch (e) { return String(url || ""); }
  }
  function icon(path) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    path.split("|").forEach(function (d) { var p = document.createElementNS(ns, "path"); p.setAttribute("d", d); svg.appendChild(p); });
    return svg;
  }
  function longDate(s) {
    var p = String(s || "").split("-");
    if (p.length === 3) return (L === "fr" && +p[2] === 1 ? "1er" : String(+p[2])) + " " + MO[L][+p[1] - 1] + " " + p[0];
    if (p.length === 2) return MO[L][+p[1] - 1] + " " + p[0];
    return p[0];
  }
  function shortDate(s) {
    var p = String(s || "").split("-");
    if (p.length === 3) return p[2] + "/" + p[1] + "/" + p[0];
    if (p.length === 2) return p[1] + "/" + p[0];
    return p[0];
  }
  function paragraphs(text) {
    return String(text || "").split(/\n\s*\n|\\n\\n/).filter(function (t) { return t.trim(); })
      .map(function (t) { return el("p", { text: t.trim() }); });
  }

  function renderReport(body, r) {
    body.textContent = "";
    if (!r) return;
    body.appendChild(el("h3", { text: tr(r.title) }));
    paragraphs(tr(r.summary)).forEach(function (p) { body.appendChild(p); });
    if (r.analysis && r.analysis.length) {
      body.appendChild(el("h4", { text: T.analysis }));
      body.appendChild(el("ul", { class: "vl-points" }, r.analysis.map(function (a) { return el("li", { text: tr(a) }); })));
    }
    if (tr(r.impact)) {
      body.appendChild(el("h4", { text: T.impact }));
      paragraphs(tr(r.impact)).forEach(function (p) { body.appendChild(p); });
    }
    if (r.sources && r.sources.length) {
      body.appendChild(el("h4", { text: T.sources }));
      body.appendChild(el("div", { class: "vl-sources" }, r.sources.map(function (u) { return link(u, host(u), "vl-tag"); })));
    }
  }

  function renderTheme(panel, theme) {
    panel.textContent = "";
    var layout = el("div", { class: "vl-layout" });
    var reports = theme.reports || [];
    var card = el("article", { class: "tdx-card vl-report" });
    if (reports.length) {
      var head = el("div", { class: "vl-rhead" });
      var dateLine = el("p", { class: "vl-date", text: T.report + longDate(reports[0].date) });
      head.appendChild(dateLine);
      var body = el("div");
      if (reports.length > 1) {
        var sel = el("select", { class: "vl-select", "aria-label": T.previous });
        reports.forEach(function (r, i) { sel.appendChild(el("option", { value: String(i), text: longDate(r.date) })); });
        sel.addEventListener("change", function () {
          var r = reports[+sel.value];
          dateLine.textContent = T.report + longDate(r.date);
          renderReport(body, r);
        });
        head.appendChild(sel);
      }
      card.appendChild(head);
      card.appendChild(body);
      renderReport(body, reports[0]);
    }
    layout.appendChild(card);

    var news = (theme.news || []).slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); }).slice(0, 3);
    var col = el("div", { class: "vl-news" });
    col.appendChild(el("h3", { class: "vl-col-title" }, [icon(ICON_NEWS), T.news]));
    news.forEach(function (n) {
      col.appendChild(el("article", { class: "tdx-card vl-item" }, [
        el("span", { class: "vl-date", text: tr(n.label) || longDate(n.date) }),
        el("h5", { text: tr(n.title) }),
        el("p", { text: tr(n.text) }),
        el("span", { class: "vl-meta" }, [(n.source || "") + " · ", link(n.url, T.read)])
      ]));
    });
    layout.appendChild(col);
    panel.appendChild(layout);
  }

  function renderBox(container, data) {
    var entries = (data.boite || []).slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
    if (!entries.length) return;
    var names = {};
    Object.keys(data.themes || {}).forEach(function (k) { names[k] = tr(data.themes[k].name) || k; });
    var section = el("section", { class: "vl-box", "aria-labelledby": "vl-box-title", "data-rv": "", style: "--i:3" });
    section.appendChild(el("h2", { id: "vl-box-title", class: "tdx-h2", text: T.box }));
    section.appendChild(el("p", { text: T.boxIntro }));
    var bar = el("div", { class: "vl-boxbar" });
    var chips = el("div", { class: "vl-chips", role: "group", "aria-label": T.themes });
    var count = el("span", { class: "vl-count" });
    bar.appendChild(chips); bar.appendChild(count);
    var tbody = el("tbody");
    var current = "";
    function fill() {
      tbody.textContent = "";
      var rows = entries.filter(function (e) { return !current || e.theme === current; });
      count.textContent = T.count(rows.length);
      if (!rows.length) {
        tbody.appendChild(el("tr", null, [el("td", { colspan: "6", text: T.empty })]));
        return;
      }
      rows.forEach(function (e) {
        tbody.appendChild(el("tr", null, [
          el("td", { class: "vl-d", "data-label": T.cols[0], text: shortDate(e.date) }),
          el("td", { class: "vl-s", "data-label": T.cols[1] }, [
            tr(e.sujet), el("br"), el("span", { class: "vl-bloc " + (THEME_BADGE[e.theme] || "vl-bloc--1"), text: names[e.theme] || e.theme })]),
          el("td", { class: "vl-src", "data-label": T.cols[2] }, [link(e.url, e.source || host(e.url))]),
          el("td", { "data-label": T.cols[3], text: tr(e.appris) }),
          el("td", { "data-label": T.cols[4], text: tr(e.interet) }),
          el("td", { class: "vl-act", "data-label": T.cols[5], text: tr(e.action) })
        ]));
      });
    }
    [""].concat(Object.keys(names)).forEach(function (k) {
      var b = el("button", { type: "button", class: "vl-chip", "aria-pressed": k === current ? "true" : "false", text: k ? names[k] : T.all });
      b.addEventListener("click", function () {
        current = k;
        Array.prototype.forEach.call(chips.children, function (c) { c.setAttribute("aria-pressed", c === b ? "true" : "false"); });
        fill();
      });
      chips.appendChild(b);
    });
    section.appendChild(bar);
    section.appendChild(el("div", { class: "tdx-card vl-table-card" }, [
      el("table", { class: "vl-table" }, [
        el("thead", null, [el("tr", null, T.cols.map(function (c) { return el("th", { scope: "col", text: c }); }))]),
        tbody
      ])
    ]));
    container.appendChild(section);
    fill();
  }

  /* onglets des thèmes + panneau + boîte à veille */
  function fillData(main, data) {
    main.textContent = "";
    var keys = Object.keys(data.themes || {});
    var tabs = el("div", { class: "vl-tabs", role: "tablist", "aria-label": T.themes });
    var panel = el("div", { role: "tabpanel", id: "vl-panel", "data-rv": "", style: "--i:2" });
    function select(k, focus) {
      Array.prototype.forEach.call(tabs.children, function (c) {
        var on = c.getAttribute("data-k") === k;
        c.setAttribute("aria-selected", on ? "true" : "false");
        c.setAttribute("tabindex", on ? "0" : "-1");
        if (on) { panel.setAttribute("aria-labelledby", c.id); if (focus) c.focus(); }
      });
      renderTheme(panel, data.themes[k]);
    }
    keys.forEach(function (k) {
      var b = el("button", { type: "button", class: "vl-tab", role: "tab", id: "vl-tab-" + k, "data-k": k, "aria-controls": "vl-panel",
                             "aria-selected": "false", tabindex: "-1", text: tr(data.themes[k].name) || k });
      b.addEventListener("click", function () { select(k, false); });
      tabs.appendChild(b);
    });
    tabs.addEventListener("keydown", function (e) {
      var kk = e.key;
      if (["ArrowLeft", "ArrowRight", "Home", "End"].indexOf(kk) < 0 || !keys.length) return;
      var i = keys.indexOf(document.activeElement && document.activeElement.getAttribute("data-k"));
      if (i < 0) return;
      e.preventDefault();
      var j = kk === "Home" ? 0 : kk === "End" ? keys.length - 1 : (i + (kk === "ArrowRight" ? 1 : -1) + keys.length) % keys.length;
      select(keys[j], true);
    });
    main.appendChild(el("div", { class: "vl-tabbar", "data-rv": "", style: "--i:1" }, [
      tabs,
      el("span", { class: "tdx-chip" }, [el("i"), T.updated + longDate(data.updated)])
    ]));
    main.appendChild(panel);
    if (keys.length) select(keys[0], false);
    renderBox(main, data);
  }

  /* structure fixe de la page : guirlande, barre HUD, titre, contenu, pied de page */
  function draw() {
    L = lang(); T = TT[L];
    root.textContent = "";
    var page = el("div", { class: "tdx tdx--veille", id: "tdx-veille" });
    var hud = el("div", { class: "tdx-hud", "data-rv": "" });
    hud.innerHTML =
      '<a class="tdx-pill" href="/" data-tdx-home><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>' +
      '<span data-tdx="home">Bureau</span><span class="sep">/</span><span class="cur" data-tdx="cur">Veille</span></a>' +
      '<a class="tdx-pill tdx-gauge" href="/" data-tdx-home><span class="bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>' +
      '<span><span data-tdx="access">Accès</span> · <b data-tdx="rank">Invité</b> · <span data-tdx="count">0/7</span></span></a>';
    var head = el("header", { class: "tdx-head", "data-rv": "" });
    head.innerHTML = '<p class="tdx-eyebrow"><span data-tdx="num">06</span><span class="bar"></span><span data-tdx="cur">Veille</span></p>';
    head.appendChild(el("h1", { class: "tdx-h1", text: T.title }));
    head.appendChild(el("p", { class: "tdx-lead", text: T.lead }));
    var main = el("div", { id: "vl-main" });
    var foot = el("footer", { class: "tdx-foot", "data-rv": "" });
    foot.innerHTML =
      '<a class="tdx-btn tdx-btn--ghost" href="/" data-tdx-home><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>' +
      '<span data-tdx="back">Retour au bureau</span></a>';
    foot.appendChild(el("span", { text: "Titouan Dumange · Portfolio" }));
    var garland = el("div", { class: "tdx-garland", "aria-hidden": "true" }, [el("i"), el("i"), el("i")]);
    [garland, hud, head, main, foot].forEach(function (n) { page.appendChild(n); });
    root.appendChild(page);
    paintHud();
    if (DATA) fillData(main, DATA);
    else if (FAILED) main.appendChild(el("p", { class: "tdx-lead" }, [T.error + " ", link(REPO_URL, T.repo)]));
    else main.appendChild(el("p", { class: "tdx-lead vl-wait", text: T.loading }));
  }

  if (!document.getElementById("vl-style")) {
    var style = document.createElement("style");
    style.id = "vl-style";
    style.textContent = CSS;
    document.head.appendChild(style);
  }
  if (!document.querySelector('link[href*="Fraunces"]')) {
    document.head.appendChild(el("link", { rel: "stylesheet", href: FONT_URL }));
  }

  draw();
  watchLang(draw);

  fetch(DATA_URL, { cache: "no-cache" })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) { DATA = data; draw(); })
    .catch(function () { FAILED = true; draw(); });
})();
