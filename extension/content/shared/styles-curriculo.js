// SigaaUI — Styles Part 4 (Turmas do Currículo)
// IMPORTANTE: não alterar nenhum valor CSS — preservar front idêntico.

(function () {
    'use strict';
    var S = window.SigaaUI = window.SigaaUI || {};
    if (!S.Styles) S.Styles = {};

    S.Styles.TURMAS_CURRICULO_CSS = `
:root {
    --bg: #eef2f8; --card: #fff;
    --card-shadow: 0 1px 3px rgba(0,0,0,0.04);
    --card-shadow-hover: 0 4px 16px rgba(0,0,0,0.08);
    --border: #e2e8f0; --border-light: #f1f5f9;
    --text: #1a2233; --text-secondary: #475569;
    --text-muted: #4f5b6d; --text-dim: #5b6779;
    --accent: #1a4fa0; --accent-bg: rgba(26,79,160,0.10);
    --blue: #17428c; --blue-light: rgba(23,66,140,0.08);
    --green: #15803d; --green-bg: rgba(22,163,74,0.08);
    --red: #b91c1c; --red-bg: rgba(220,38,38,0.06);
    --amber: #d97706; --amber-bg: rgba(217,119,6,0.08);
    --purple: #6d28d9; --purple-bg: rgba(124,58,237,0.08);
    --pink: #db2777; --pink-bg: rgba(219,39,119,0.08);
    --radius: 12px; --radius-lg: 16px;
}

/* ======== Turmas Currículo — Card-Based Premium Redesign ======== */

/* === PAGE HEADER === */
.tc-page-top { margin-bottom: 20px; }
.tc-breadcrumb { display:flex; align-items:center; gap:6px; font-size:12px; color:var(--text-dim); margin-bottom:6px; }
.tc-breadcrumb a { color:var(--accent); text-decoration:none; font-weight:500; }
.tc-breadcrumb a:hover { text-decoration:underline; }
.tc-page-title { font-size:24px; font-weight:700; color:var(--text); letter-spacing:-0.5px; margin:0; font-family:'Montserrat','Gotham',system-ui,sans-serif; }
.tc-page-sub { font-size:13px; color:var(--text-muted); margin-top:4px; }

/* === INFO CARDS === */
.tc-info-row { display:flex; gap:12px; margin-bottom:16px; flex-wrap:wrap; }
.tc-info-card { display:flex; align-items:center; gap:12px; background:var(--card); padding:14px 18px; border-radius:var(--radius); box-shadow:var(--card-shadow); flex:1; min-width:200px; transition:all 0.2s; border:1px solid transparent; }
.tc-info-card:hover { box-shadow:var(--card-shadow-hover); border-color:var(--border); }
.tc-info-icon { width:40px; height:40px; border-radius:12px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
.tc-info-icon svg { width:20px; height:20px; }
.tc-info-icon.ci-user { background:var(--accent-bg); color:var(--accent); }
.tc-info-icon.ci-book { background:var(--blue-light); color:var(--blue); }
.tc-info-icon.ci-star { background:var(--purple-bg); color:var(--purple); }
.tc-info-label { font-size:10px; color:var(--text-dim); text-transform:uppercase; letter-spacing:0.8px; font-weight:700; }
.tc-info-value { font-size:15px; font-weight:700; color:var(--text); margin-top:2px; }
.tc-info-value.accent { color:var(--accent); font-size:18px; }

/* === ACTIONS === */
.tc-actions { display:flex; gap:8px; margin-bottom:20px; flex-wrap:wrap; }
.tc-action { display:flex; align-items:center; gap:6px; padding:7px 14px; border-radius:10px; font-size:12px; font-weight:600; text-decoration:none !important; cursor:pointer; border:1px solid var(--border); background:var(--card); color:var(--text-secondary) !important; box-shadow:var(--card-shadow); transition:all 0.2s; }
.tc-action:hover { border-color:var(--accent); color:var(--accent) !important; box-shadow:var(--card-shadow-hover); transform:translateY(-1px); }
.tc-action svg { width:14px; height:14px; opacity:0.5; }
.tc-action:hover svg { opacity:1; }

/* === PERIOD GROUP === */
.tc-period-group { background:var(--card); border-radius:var(--radius-lg); box-shadow:var(--card-shadow); overflow:hidden; margin-bottom:16px; border:1px solid var(--border-light); transition:box-shadow 0.2s; animation:tc-fadeInUp 0.4s ease-out both; }
.tc-period-group:hover { box-shadow:var(--card-shadow-hover); }
.tc-period-group:nth-child(2) { animation-delay:0.05s; }
.tc-period-group:nth-child(3) { animation-delay:0.1s; }
.tc-period-group:nth-child(4) { animation-delay:0.15s; }

.tc-period-header { display:flex; align-items:center; gap:12px; padding:14px 20px; background:linear-gradient(135deg,#07111F 0%,#0C1E3D 100%); color:#fff; position:relative; }
.tc-period-header::after { content:''; position:absolute; bottom:0; left:0; right:0; height:1px; background:linear-gradient(90deg,rgba(255,255,255,0.2),transparent 80%); }
.tc-period-header label { font-size:14px; font-weight:700; letter-spacing:0.2px; cursor:pointer; }
.tc-period-count { margin-left:auto; font-size:11px; font-weight:600; background:rgba(255,255,255,0.15); padding:3px 10px; border-radius:20px; color:rgba(255,255,255,0.8); }

/* Period checkbox */
.tc-check-period { -webkit-appearance:none; appearance:none; width:20px; height:20px; border:2px solid rgba(255,255,255,0.4); border-radius:6px; background:rgba(255,255,255,0.08); cursor:pointer; position:relative; flex-shrink:0; transition:all 0.2s ease; }
.tc-check-period:hover { border-color:rgba(255,255,255,0.8); background:rgba(255,255,255,0.15); }
.tc-check-period:checked { background:#fff; border-color:#fff; background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M4 8.5L7 11.5L12 5' stroke='%230C1E3D' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); background-size:14px; background-position:center; background-repeat:no-repeat; }

/* === DISCIPLINE ROW === */
.tc-disc { display:flex; align-items:center; gap:12px; padding:12px 20px; border-bottom:1px solid var(--border-light); background:#f8fafc; transition:background 0.15s; }
.tc-disc:hover { background:#f1f5f9; }
.tc-disc-status { flex-shrink:0; }
.tc-disc-status svg { width:20px; height:20px; }
.tc-disc.allowed .tc-disc-status { color:var(--green); }
.tc-disc.denied .tc-disc-status { color:var(--red); }
.tc-disc.denied { opacity:1; }
.tc-disc.denied .tc-disc-code, .tc-disc.denied .tc-disc-name { color:var(--text-muted) !important; }
.tc-disc-info { flex:1; display:flex; align-items:center; gap:8px; flex-wrap:wrap; min-width:0; }
.tc-disc-code { font-size:11px; font-weight:800; color:var(--blue); letter-spacing:0.5px; flex-shrink:0; }
.tc-disc-name { font-size:13px; font-weight:600; color:var(--text); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.tc-disc.denied .tc-disc-name { color:var(--text-muted); }
.tc-badge { font-size:9px; font-weight:700; padding:2px 8px; border-radius:6px; letter-spacing:0.3px; text-transform:uppercase; flex-shrink:0; }
.tc-badge.opt { background:var(--purple-bg); color:var(--purple); }
.tc-badge.req { background:var(--blue-light); color:var(--blue); }
.tc-equiv { font-size:10px; font-weight:700; color:var(--accent); text-decoration:none; padding:2px 8px; border-radius:6px; background:var(--accent-bg); transition:all 0.15s; flex-shrink:0; }
.tc-equiv:hover { background:rgba(26,79,160,0.15); }
.tc-disc-blocked { font-size:10px; font-weight:600; color:var(--red); background:var(--red-bg); padding:3px 10px; border-radius:6px; flex-shrink:0; }

/* === TURMA ROW === */
.tc-turma { display:flex; align-items:center; gap:14px; padding:14px 20px 14px 52px; border-bottom:1px solid var(--border-light); transition:all 0.15s; cursor:pointer; }
.tc-turma:last-child { border-bottom:none; }
.tc-turma:hover { background:#f0f5ff; }
.tc-turma:has(.tc-check:checked) { background:rgba(26,79,160,0.06); }

/* Turma checkbox */
.tc-check { -webkit-appearance:none; appearance:none; width:22px; height:22px; border:2.5px solid #64748b; border-radius:7px; background:#f8fafc; cursor:pointer; position:relative; flex-shrink:0; transition:all 0.2s cubic-bezier(0.4,0,0.2,1); box-shadow:inset 0 1px 2px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.1); }
.tc-check:hover { border-color:var(--accent); background:#fff; box-shadow:0 0 0 4px rgba(26,79,160,0.15); }
.tc-check:checked { background:var(--accent); border-color:var(--accent); box-shadow:0 2px 8px rgba(26,79,160,0.25); background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M4 8.5L7 11.5L12 5' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); background-size:14px; background-position:center; background-repeat:no-repeat; animation:tc-checkPop 0.2s ease-out; }

@keyframes tc-checkPop { 0%{transform:scale(0.8)} 60%{transform:scale(1.1)} 100%{transform:scale(1)} }
@keyframes tc-fadeInUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }

/* Badge */
.tc-turma-badge { width:38px; height:38px; border-radius:10px; display:flex; align-items:center; justify-content:center; font-size:14px; font-weight:800; flex-shrink:0; letter-spacing:-0.3px; }
.tc-turma-badge.c1 { background:var(--accent-bg); color:var(--accent); }
.tc-turma-badge.c2 { background:var(--purple-bg); color:var(--purple); }
.tc-turma-badge.c3 { background:var(--pink-bg); color:var(--pink); }
.tc-turma-badge.c4 { background:var(--green-bg); color:var(--green); }
.tc-turma-badge.c5 { background:var(--amber-bg); color:var(--amber); }

.tc-turma-info { flex:1; min-width:0; }
.tc-turma-name { font-size:14px; font-weight:600; color:var(--text); }
.tc-turma-sub { font-size:11px; font-weight:500; color:var(--text-muted); margin-left:6px; }
.tc-turma-prof { font-size:12px; color:var(--text-muted); margin-top:2px; }
.tc-turma-prof.dim { font-style:italic; color:var(--text-dim); }

.tc-turma-meta { display:flex; gap:8px; flex-shrink:0; }
.tc-turma-tag { display:flex; align-items:center; gap:4px; font-size:11px; font-weight:600; color:var(--text-secondary); background:#f1f5f9; padding:4px 10px; border-radius:8px; }
.tc-turma-tag svg { width:12px; height:12px; opacity:0.5; }
.tc-turma-tag.loc-tbd { color:var(--text-dim); font-style:italic; }

.tc-turma-zoom { width:32px; height:32px; border-radius:8px; border:1px solid var(--border); background:var(--card); display:flex; align-items:center; justify-content:center; color:var(--text-dim); cursor:pointer; flex-shrink:0; transition:all 0.2s; }
.tc-turma-zoom:hover { background:var(--accent-bg); border-color:rgba(26,79,160,0.30); color:var(--accent); transform:scale(1.05); }
.tc-turma-zoom svg { width:14px; height:14px; }

/* === STICKY FOOTER === */
.tc-footer-cta { position:absolute; bottom:0; left:0; right:0; display:flex; align-items:center; justify-content:center; gap:20px; padding:16px 28px; background:rgba(248,250,252,0.85); backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px); border-top:1px solid var(--border); box-shadow:0 -4px 20px rgba(0,0,0,0.04); z-index:50; }
.tc-footer-info { font-size:13px; color:var(--text-muted); font-weight:500; }
.tc-selected-count { font-weight:800; color:var(--accent); font-size:16px; }
.tc-btn-confirm { display:inline-flex; align-items:center; gap:8px; padding:12px 32px; background:linear-gradient(135deg,#16a34a,#15803d); color:#fff; border-radius:12px; font-size:14px; font-weight:700; font-family:inherit; letter-spacing:0.2px; border:none; cursor:pointer; box-shadow:0 4px 14px rgba(22,163,74,0.3),inset 0 1px 0 rgba(255,255,255,0.15); transition:all 0.25s cubic-bezier(0.4,0,0.2,1); position:relative; overflow:hidden; }
.tc-btn-confirm::before { content:''; position:absolute; inset:0; background:linear-gradient(180deg,rgba(255,255,255,0.12) 0%,transparent 60%); pointer-events:none; }
.tc-btn-confirm:hover { background:linear-gradient(135deg,#15803d,#166534); box-shadow:0 6px 24px rgba(22,163,74,0.4); transform:translateY(-2px); }
.tc-btn-confirm:active { transform:translateY(0); }
.tc-btn-confirm svg { width:16px; height:16px; }

/* === CONTENT AREA === */
.sr-content { flex:1; overflow-y:auto; padding:24px 28px 100px; }
.sr-container { max-width:100%; }

/* === Hide SIGAA chrome === */
#formDescricao { display:none !important; }
/* Modo escuro: fundos fixos claros dos componentes do currículo (contraste WCAG AA) */
body[data-sr-theme="dark"] .tc-disc, body[data-sr-theme="dark"] .tc-check { background:#2a2a2d !important; }
body[data-sr-theme="dark"] .tc-disc:hover { background:#2e2e31 !important; }
body[data-sr-theme="dark"] .tc-turma-tag { background:#333336 !important; color:var(--text-secondary) !important; }
body[data-sr-theme="dark"] .tc-footer-cta { background:rgba(28,28,30,0.92) !important; }
body[data-sr-theme="dark"] #tc-main .tc-footer-info, body[data-sr-theme="dark"] #tc-main .tc-footer-info span { color:#e8e8e8 !important; }
body[data-sr-theme="dark"] #tc-main .tc-badge.opt { color:#c4b5fd !important; }
body[data-sr-theme="dark"] #tc-main .tc-badge.req, body[data-sr-theme="dark"] #tc-main .tc-disc-code { color:var(--text-secondary) !important; }
body[data-sr-theme="dark"] #tc-main .tc-disc-name { color:#e8e8e8 !important; }
body[data-sr-theme="dark"] #tc-main .tc-disc-blocked { color:#fca5a5 !important; background:var(--red-bg) !important; }
body[data-sr-theme="dark"] #tc-main .tc-breadcrumb, body[data-sr-theme="dark"] #tc-main .tc-breadcrumb a, body[data-sr-theme="dark"] #tc-main .tc-breadcrumb span { color:var(--text-muted) !important; }
`;

})();
