"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useId, useState } from "react";

const CSS = String.raw`
/* All selectors are prefixed with "sp-" so they never clash with your global styles */
.sp{--bg:#f6f7f9;--card:#fff;--ink:#0b0d12;--muted:#6b7280;--line:#e8eaee;--red:#e5182a;--dark:#08090c;--radius:14px;--wrap:1360px;
  font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;background:var(--bg);color:var(--ink);padding-bottom:64px;min-height:100vh;-webkit-font-smoothing:antialiased}
.sp *{box-sizing:border-box}
.sp a{color:inherit;text-decoration:none}
.sp button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}
.sp img{max-width:100%;display:block}
.sp h1,.sp h2,.sp h3,.sp h4,.sp h5,.sp p{margin:0}
.sp-wrap{max-width:var(--wrap);margin:0 auto;padding:0 28px}

/* ---------- art / photos ---------- */
.sp-photo{position:absolute;inset:0;overflow:hidden;background:#0b0d12}
.sp-photo .sp-art{position:absolute;inset:0;width:100%;height:100%}
.sp-photo img.sp-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.sp-logo{object-fit:contain;flex:none}
.sp-badge{display:inline-grid;place-items:center;border-radius:50%;color:#fff;font-weight:800;flex:none;letter-spacing:-.02em}

/* ---------- header (white) ---------- */
.sp-header{position:sticky;top:0;z-index:40;background:#fff;border-bottom:1px solid var(--line)}
.sp-bar{display:flex;align-items:center;justify-content:space-between;height:60px}
.sp-logo-t{display:flex;align-items:center;gap:12px;font-weight:800;letter-spacing:.2em;font-size:14px;color:#000}
.sp-slash{width:2px;height:22px;background:#000;transform:rotate(22deg);display:block;border-radius:1px}
.sp-nav{display:flex;gap:34px;font-size:12.5px;font-weight:500;color:#4b5563}
.sp-nav a:hover,.sp-nav a.on{color:#000}
.sp-nav a.on{font-weight:600}
.sp-tools{display:flex;gap:18px;align-items:center}
.sp-tools svg{width:17px;height:17px;stroke:#111;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}

/* ---------- hero ---------- */
.sp-hero{position:relative;height:400px;background:var(--dark);color:#fff;overflow:hidden}
.sp-slide{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .8s ease,visibility .8s}
.sp-slide.on{opacity:1;visibility:visible}
.sp-slide::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#000d 0%,#000a 32%,#0000 64%),linear-gradient(0deg,#000a,#0000 38%)}
.sp-in{position:relative;z-index:2;height:100%;display:flex;align-items:center;justify-content:space-between}
.sp-tag{display:inline-flex;align-items:center;gap:8px;font-size:11px;font-weight:700;letter-spacing:.05em;margin-bottom:14px;text-transform:uppercase}
.sp-tag::before{content:"";width:10px;height:13px;background:var(--red);transform:skewX(-20deg);display:block}
.sp-hero h1{font-size:40px;line-height:1.08;font-weight:700;max-width:520px;letter-spacing:-.02em}
.sp-hero .d{font-size:13px;color:#ffffffd0;max-width:330px;margin:14px 0 22px;line-height:1.55}
.sp-btn{display:inline-flex;align-items:center;gap:14px;background:#fff;color:#000!important;font-weight:600;font-size:12px;padding:10px 18px;border-radius:8px}
.sp-score{width:310px;margin-right:6px}
.sp-score .t{font-size:13px;font-weight:600;margin-bottom:14px}
.sp-score .row{display:flex;align-items:center;gap:16px}
.sp-score .n{font-size:38px;font-weight:700;display:flex;align-items:center;gap:12px}
.sp-score .n small{font-size:11px;font-weight:500;color:#ffffffaa}
.sp-score .m{font-size:11px;color:#ffffffbb;margin-top:12px;padding-left:76px;line-height:1.7}
.sp-dots{position:absolute;z-index:5;left:max(28px,calc((100% - var(--wrap))/2 + 28px));bottom:22px;display:flex;gap:8px}
.sp-dots button{width:34px;height:3px;background:#ffffff55;border-radius:3px;overflow:hidden;position:relative}
.sp-dots button.on::after{content:"";position:absolute;inset:0;background:#fff;animation:spfill 6s linear forwards}
@keyframes spfill{from{transform:translateX(-100%)}to{transform:none}}

/* ---------- leagues ---------- */
.sp-leagues{background:#fff;border-bottom:1px solid var(--line)}
.sp-leagues .row{display:flex;gap:12px;padding:16px 28px;overflow-x:auto;scrollbar-width:none}
.sp-lg{flex:1 0 98px;display:flex;flex-direction:column;align-items:center;gap:9px;padding:13px 6px;border:1px solid var(--line);border-radius:12px;font-size:10px;font-weight:600;text-align:center;background:#fff;transition:.2s;line-height:1.25}
.sp-lg:hover{box-shadow:0 8px 22px #0001;transform:translateY(-2px)}

/* ---------- section titles ---------- */
.sp-sec{margin:44px 0 18px;font-size:22px;font-weight:700;letter-spacing:-.01em;display:flex;align-items:center;justify-content:space-between}
.sp-sec a{font-size:11px;font-weight:600;color:var(--muted)}

/* ---------- top stories ---------- */
.sp-ts{display:grid;grid-template-columns:minmax(0,1.9fr) minmax(0,.8fr) minmax(0,.95fr);gap:20px;align-items:start}
.sp-feat{position:relative;height:370px;border-radius:var(--radius);overflow:hidden;color:#fff}
.sp-fs{position:absolute;inset:0;opacity:0;transition:opacity .6s}
.sp-fs.on{opacity:1}
.sp-fs::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#000e 0%,#0006 45%,#0000 75%)}
.sp-feat .cap{position:absolute;z-index:2;left:26px;right:80px;bottom:56px}
.sp-feat h3{font-size:30px;line-height:1.1;margin:10px 0;font-weight:700}
.sp-feat .cap p{font-size:12px;color:#ffffffcc;max-width:380px;line-height:1.5}
.sp-feat .meta{position:absolute;z-index:2;left:26px;bottom:20px;font-size:11px;color:#ffffffcc;display:flex;gap:18px}
.sp-feat .ctr{position:absolute;z-index:3;right:22px;bottom:20px;font-size:11px}
.sp-arr{position:absolute;z-index:3;right:22px;top:50%;width:34px;height:34px;border-radius:50%;border:1px solid #fff9;display:grid;place-items:center;background:#0006;backdrop-filter:blur(6px)}
.sp-arr svg{width:14px;height:14px;stroke:#fff;fill:none;stroke-width:2}
.sp-list{display:flex;flex-direction:column;gap:10px}
.sp-li{display:flex;gap:12px;background:#fff;border-radius:12px;padding:7px;border:1px solid var(--line);align-items:center}
.sp-li .th{position:relative;width:86px;height:64px;border-radius:9px;flex:none;overflow:hidden}
.sp-li small{font-size:9px;font-weight:700;color:var(--red);letter-spacing:.04em;text-transform:uppercase}
.sp-li h4{font-size:12.5px;line-height:1.25;font-weight:600;margin:3px 0}
.sp-li span{font-size:10px;color:var(--muted)}

/* standings */
.sp-st{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:16px 16px 14px;box-shadow:0 6px 24px #0000000a}
.sp-st .top{position:relative}
.sp-dd{font-weight:700;font-size:14px;display:inline-flex;align-items:center;gap:8px;cursor:pointer}
.sp-dd svg{width:12px;height:12px;stroke:#000;fill:none;stroke-width:2.5}
.sp-menu{position:absolute;top:30px;left:0;background:#fff;border:1px solid var(--line);border-radius:10px;box-shadow:0 14px 32px #0002;padding:6px;z-index:10;min-width:190px}
.sp-menu button{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:8px 10px;font-size:12px;font-weight:500;border-radius:7px}
.sp-menu button:hover{background:var(--bg)}
.sp-tabs{display:flex;gap:14px;margin:14px 0 6px;border-bottom:1px solid var(--line);font-size:11px;color:var(--muted);font-weight:500;overflow-x:auto;scrollbar-width:none}
.sp-tabs button{padding-bottom:8px;border-bottom:2px solid transparent;margin-bottom:-1px;white-space:nowrap}
.sp-tabs button.on{color:var(--red);border-color:var(--red);font-weight:700}
.sp-st table{width:100%;border-collapse:collapse;font-size:11px}
.sp-st th{font-weight:500;color:var(--muted);text-align:center;padding:8px 2px}
.sp-st td{padding:8px 2px;text-align:center;border-top:1px solid #f1f2f4}
.sp-st th:nth-child(2),.sp-st td:nth-child(2){text-align:left}
.sp-st .club{display:flex;align-items:center;gap:8px;font-weight:600}
.sp-st .pts{font-weight:800}
.sp-full{display:block;margin:12px auto 0;width:max-content;border:1px solid var(--line);padding:8px 18px;border-radius:20px;font-size:11px;font-weight:600}

/* ---------- shorts ---------- */
.sp-shorts{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.sp-sh{position:relative;aspect-ratio:9/14;border-radius:var(--radius);overflow:hidden;color:#fff;display:block;transition:.3s}
.sp-sh:hover{transform:translateY(-4px);box-shadow:0 18px 40px #0004}
.sp-sh::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#000f 0%,#000a 30%,#0000 62%)}
.sp-sh .play{position:absolute;z-index:2;top:16px;right:16px;width:36px;height:36px;border-radius:50%;background:#0007;backdrop-filter:blur(6px);display:grid;place-items:center;border:1px solid #fff5}
.sp-sh .play svg{width:12px;height:12px;fill:#fff}
.sp-sh .dur{position:absolute;z-index:2;top:22px;left:16px;font-size:10px;font-weight:700;background:var(--red);padding:3px 8px;border-radius:5px}
.sp-sh .cap{position:absolute;z-index:2;left:18px;right:18px;bottom:18px}
.sp-sh small{font-size:10px;font-weight:700;letter-spacing:.06em;color:#ffffffbb}
.sp-sh h4{font-size:18px;line-height:1.2;font-weight:700;margin:6px 0}
.sp-sh p{font-size:11px;color:#ffffffbb;line-height:1.45}

/* ---------- middle ---------- */
.sp-mid{display:grid;grid-template-columns:minmax(0,2.2fr) minmax(0,1fr);gap:20px;margin-top:44px;align-items:stretch}
.sp-left{display:flex;flex-direction:column}
.sp-f1{position:relative;border-radius:var(--radius);overflow:hidden;color:#fff;min-height:170px;display:flex;align-items:center;padding:0 30px;background:#0b0d12}
.sp-f1::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#000 0%,#000c 40%,#0000 85%)}
.sp-f1 .tx{position:relative;z-index:2}
.sp-f1 h3{font-size:26px;margin:8px 0 6px;font-weight:700}
.sp-f1 p{font-size:12px;color:#ffffffbb;margin-bottom:14px}
.sp-f1 .sp-btn{padding:8px 14px;font-size:11px}
.sp-cd{position:absolute;z-index:2;right:30px;top:50%;transform:translateY(-50%);display:flex;gap:10px;text-align:center}
.sp-cd div{background:#ffffff18;backdrop-filter:blur(8px);border:1px solid #ffffff30;border-radius:10px;padding:10px 12px;min-width:58px}
.sp-cd b{font-size:22px;display:block}
.sp-cd span{font-size:9px;color:#ffffffaa;text-transform:uppercase;letter-spacing:.06em}
.sp-world{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;flex:1}
.sp-wc{background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden;transition:.25s;display:flex;flex-direction:column}
.sp-wc:hover{box-shadow:0 12px 28px #0001;transform:translateY(-3px)}
.sp-wc .im{position:relative;flex:1;min-height:130px}
.sp-wc .tx{padding:12px 14px 14px}
.sp-wc small{font-size:9px;font-weight:700;color:var(--red);letter-spacing:.05em;text-transform:uppercase}
.sp-wc h5{font-size:13px;line-height:1.3;margin:5px 0 6px;font-weight:700}
.sp-wc span{font-size:10px;color:var(--muted)}

/* today's matches */
.sp-match{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:16px 16px 8px;display:flex;flex-direction:column}
.sp-match h4{font-size:15px;font-weight:700;display:flex;justify-content:space-between;align-items:center}
.sp-match h4 span{font-size:10px;font-weight:600;color:var(--muted)}
.sp-cats{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:12px 0 6px}
.sp-cats button{display:flex;flex-direction:column;align-items:center;gap:5px;padding:8px 2px;border-radius:10px;border:1px solid var(--line);font-size:10px;font-weight:600;color:#4b5563}
.sp-cats button.on{background:#0b0d12;color:#fff;border-color:#0b0d12}
.sp-mrows{display:flex;flex-direction:column;flex:1}
.sp-mr{flex:1;min-height:58px;display:grid;grid-template-columns:48px minmax(0,1fr) auto;gap:10px;align-items:center;border-top:1px solid #f1f2f4;padding:6px 0}
.sp-mr .tm{font-size:12px;font-weight:700;line-height:1.2}
.sp-mr .tm em{display:block;font-style:normal;font-size:9px;font-weight:700;color:var(--red);margin-top:2px}
.sp-mr .cp{display:flex;align-items:center;gap:5px;font-size:9px;color:var(--muted);font-weight:600;margin-bottom:4px;text-transform:uppercase;letter-spacing:.03em;white-space:nowrap;overflow:hidden}
.sp-mr .tl{display:flex;align-items:center;gap:7px;font-size:12px;font-weight:600;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sp-tv{display:inline-flex;align-items:center;gap:5px;font-size:9.5px;font-weight:700;background:var(--bg);border:1px solid var(--line);border-radius:7px;padding:4px 7px;white-space:nowrap;color:#374151}
.sp-tv svg{width:11px;height:11px;stroke:#374151;fill:none;stroke-width:2}

/* newsletter + footer */
.sp-news{margin-top:44px;background:var(--dark);color:#fff;border-radius:var(--radius);padding:30px 34px;display:flex;align-items:center;justify-content:space-between;gap:30px;background-image:linear-gradient(120deg,#e5182a30,#0000 50%)}
.sp-news h3{font-size:22px}
.sp-news p{font-size:12px;color:#ffffffaa;margin-top:6px}
.sp-news form{display:flex;gap:10px}
.sp-news input{background:#ffffff14;border:1px solid #ffffff2a;color:#fff;padding:12px 16px;border-radius:9px;width:280px;font:inherit;font-size:12px;outline:0}
.sp-news button{background:var(--red);color:#fff;font-weight:600;font-size:12px;padding:0 22px;border-radius:9px}
.sp-foot{margin-top:50px;padding:26px 0 30px;border-top:1px solid var(--line);font-size:11px;color:var(--muted)}
.sp-foot .sp-wrap{display:flex;justify-content:space-between}

/* ---------- live ticker ---------- */
.sp-live{position:fixed;left:0;right:0;bottom:0;z-index:50;height:56px;background:#0a0b0f;color:#fff;display:flex;align-items:center;border-top:1px solid #ffffff1a}
.sp-live .lb{flex:none;height:100%;display:flex;align-items:center;gap:10px;padding:0 24px;font-size:11px;font-weight:800;letter-spacing:.08em;background:#0a0b0f;position:relative;z-index:2;box-shadow:12px 0 16px #0a0b0f}
.sp-live .lb::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--red);animation:spblink 1.2s infinite}
@keyframes spblink{50%{opacity:.25}}
.sp-mq{flex:1;overflow:hidden}
.sp-track{display:flex;gap:14px;width:max-content;animation:sprun 55s linear infinite}
.sp-mq:hover .sp-track{animation-play-state:paused}
@keyframes sprun{to{transform:translateX(-50%)}}
.sp-lm{display:flex;align-items:center;gap:10px;padding:7px 16px;border:1px solid #ffffff22;border-radius:10px;font-size:11px;font-weight:600;white-space:nowrap}
.sp-lm b{font-size:13px;margin:0 2px}
.sp-lm s{text-decoration:none;color:#ff4d5d;font-size:10px}

/* ---------- responsive ---------- */
@media(max-width:1100px){
  .sp-ts{grid-template-columns:1fr 1fr}.sp-feat{grid-column:1/-1}
  .sp-shorts{grid-template-columns:repeat(2,1fr)}.sp-mid{grid-template-columns:1fr}.sp-world{grid-template-columns:repeat(2,1fr)}
  .sp-score{display:none}.sp-nav{display:none}
}
@media(max-width:640px){
  .sp-hero h1{font-size:28px}.sp-ts{grid-template-columns:1fr}
  .sp-news{flex-direction:column;align-items:flex-start}.sp-news input{width:100%}.sp-news form{width:100%}
  .sp-cd{display:none}.sp-wrap{padding:0 16px}
}
`;

const fb = (id: number | string) => `https://crests.football-data.org/${id}.png`;
const nba = (id: number) => `https://cdn.nba.com/logos/nba/${id}/primary/L/logo.svg`;
const loc = (f: string) => `/logos/${f}.png`;

type Team = { n: string; s: string; c: string; u?: string; flag?: string };

const T: Record<string, Team> = {
  arsenal: { n: "Arsenal", s: "ARS", c: "#e5182a", u: fb(57) },
  mancity: { n: "Man City", s: "MCI", c: "#6cabdd", u: fb(65) },
  liverpool: { n: "Liverpool", s: "LIV", c: "#c8102e", u: fb(64) },
  villa: { n: "Aston Villa", s: "AVL", c: "#7a003c", u: fb(58) },
  spurs: { n: "Tottenham", s: "TOT", c: "#132257", u: fb(73) },
  realmadrid: { n: "Real Madrid", s: "RMA", c: "#555a66", u: fb(86) },
  barcelona: { n: "Barcelona", s: "BAR", c: "#a50044", u: fb(81) },
  girona: { n: "Girona", s: "GIR", c: "#d11a2a", u: fb(298) },
  atletico: { n: "Atlético Madrid", s: "ATM", c: "#c8102e", u: fb(78) },
  athletic: { n: "Athletic Club", s: "ATH", c: "#c8102e", u: fb(77) },
  inter: { n: "Inter", s: "INT", c: "#0a2a6b", u: fb(108) },
  milan: { n: "Milan", s: "MIL", c: "#c8102e", u: fb(98) },
  juventus: { n: "Juventus", s: "JUV", c: "#222222", u: fb(109) },
  napoli: { n: "Napoli", s: "NAP", c: "#1c7ed6", u: fb(113) },
  atalanta: { n: "Atalanta", s: "ATA", c: "#1c5fa8", u: fb(102) },
  leverkusen: { n: "Leverkusen", s: "B04", c: "#e32219", u: fb(3) },
  bayern: { n: "Bayern", s: "FCB", c: "#dc052d", u: fb(5) },
  stuttgart: { n: "Stuttgart", s: "VFB", c: "#c8102e", u: fb(10) },
  dortmund: { n: "Dortmund", s: "BVB", c: "#b59f00", u: fb(4) },
  leipzig: { n: "Leipzig", s: "RBL", c: "#cc1e4a", u: fb(721) },
  psg: { n: "PSG", s: "PSG", c: "#004170", u: fb(524) },
  monaco: { n: "Monaco", s: "ASM", c: "#e32219", u: fb(548) },
  marseille: { n: "Marseille", s: "OM", c: "#2faee0", u: fb(516) },
  lille: { n: "Lille", s: "LOSC", c: "#c8102e", u: fb(521) },
  lyon: { n: "Lyon", s: "OL", c: "#1c3f94", u: fb(523) },
  galatasaray: { n: "Galatasaray", s: "GS", c: "#e5182a", u: loc("galatasaray") },
  fenerbahce: { n: "Fenerbahçe", s: "FB", c: "#0a2a6b", u: loc("fenerbahce") },
  besiktas: { n: "Beşiktaş", s: "BJK", c: "#222222", u: loc("besiktas") },
  trabzonspor: { n: "Trabzonspor", s: "TS", c: "#7a003c", u: loc("trabzonspor") },
  basaksehir: { n: "Başakşehir", s: "İBFK", c: "#f26b21", u: loc("basaksehir") },
  lakers: { n: "Lakers", s: "LAL", c: "#552583", u: nba(1610612747) },
  celtics: { n: "Celtics", s: "BOS", c: "#007a33", u: nba(1610612738) },
  warriors: { n: "Warriors", s: "GSW", c: "#1d428a", u: nba(1610612744) },
  nuggets: { n: "Nuggets", s: "DEN", c: "#0e2240", u: nba(1610612743) },
  bucks: { n: "Bucks", s: "MIL", c: "#00471b", u: nba(1610612749) },
  heat: { n: "Heat", s: "MIA", c: "#98002e", u: nba(1610612748) },
  knicks: { n: "Knicks", s: "NYK", c: "#006bb6", u: nba(1610612752) },
  suns: { n: "Suns", s: "PHX", c: "#e56020", u: nba(1610612756) },
  thunder: { n: "Thunder", s: "OKC", c: "#007ac1", u: nba(1610612760) },
  mavs: { n: "Mavericks", s: "DAL", c: "#00538c", u: nba(1610612742) },
  sixers: { n: "76ers", s: "PHI", c: "#006bb6", u: nba(1610612755) },
  cavs: { n: "Cavaliers", s: "CLE", c: "#860038", u: nba(1610612739) },
  efes: { n: "Anadolu Efes", s: "EFS", c: "#0b2a6b", u: loc("efes") },
  rmbasket: { n: "Real Madrid", s: "RMA", c: "#555a66", u: fb(86) },
  fenerbasket: { n: "Fenerbahçe Beko", s: "FB", c: "#0a2a6b", u: loc("fenerbahce") },
  olympiacos: { n: "Olympiacos", s: "OLY", c: "#d4002a", u: loc("olympiacos") },
  barcabasket: { n: "Barcelona", s: "BAR", c: "#a50044", u: fb(81) },
  panathinaikos: { n: "Panathinaikos", s: "PAO", c: "#0a7a3a", u: loc("panathinaikos") },
  monacobasket: { n: "Monaco", s: "ASM", c: "#e32219", u: fb(548) },
  partizan: { n: "Partizan", s: "PAR", c: "#222222", u: loc("partizan") },
  alcaraz: { n: "C. Alcaraz", s: "CA", c: "#c60b1e", flag: "🇪🇸" },
  sinner: { n: "J. Sinner", s: "JS", c: "#008c45", flag: "🇮🇹" },
  djokovic: { n: "N. Djokovic", s: "ND", c: "#0c4076", flag: "🇷🇸" },
  medvedev: { n: "D. Medvedev", s: "DM", c: "#555", flag: "🇷🇺" },
  swiatek: { n: "I. Świątek", s: "IS", c: "#dc143c", flag: "🇵🇱" },
  sabalenka: { n: "A. Sabalenka", s: "AS", c: "#555", flag: "🇧🇾" },
  gauff: { n: "C. Gauff", s: "CG", c: "#3c3b6e", flag: "🇺🇸" },
  rybakina: { n: "E. Rybakina", s: "ER", c: "#00afca", flag: "🇰🇿" },
  zverev: { n: "A. Zverev", s: "AZ", c: "#222", flag: "🇩🇪" },
  fritz: { n: "T. Fritz", s: "TF", c: "#3c3b6e", flag: "🇺🇸" },
};

type League = { n: string; s: string; c: string; u: string };
const L: Record<string, League> = {
  pl: { n: "Premier League", s: "PL", c: "#3d195b", u: fb("PL") },
  la: { n: "LaLiga", s: "LL", c: "#e5182a", u: fb("PD") },
  sa: { n: "Serie A", s: "SA", c: "#0a6cff", u: fb("SA") },
  bl: { n: "Bundesliga", s: "BL", c: "#d20515", u: fb("BL1") },
  l1: { n: "Ligue 1", s: "L1", c: "#0b1d4d", u: fb("FL1") },
  ucl: { n: "Champions League", s: "UCL", c: "#0a2a6b", u: fb("CL") },
  sl: { n: "Super Lig", s: "SL", c: "#e5182a", u: loc("league-super-lig") },
  nba: { n: "NBA", s: "NBA", c: "#c8102e", u: "https://cdn.nba.com/logos/leagues/logo-nba.svg" },
  el: { n: "EuroLeague", s: "EL", c: "#f26b21", u: loc("league-euroleague") },
  f1: { n: "Formula 1", s: "F1", c: "#e10600", u: loc("league-f1") },
  atp: { n: "ATP Tour", s: "ATP", c: "#0b2a6b", u: loc("league-atp") },
  wta: { n: "WTA", s: "WTA", c: "#8a2be2", u: loc("league-wta") },
  motogp: { n: "MotoGP", s: "GP", c: "#111111", u: loc("league-motogp") },
};

function Logo({ item, size = 20 }: { item: Team | League; size?: number }) {
  const [bad, setBad] = useState(false);
  const flag = (item as Team).flag;
  if (flag)
    return (
      <span className="sp-badge" style={{ width: size, height: size, fontSize: size * 0.8, background: "#f1f2f4" }}>
        {flag}
      </span>
    );
  if (!item.u || bad)
    return (
      <span
        className="sp-badge"
        style={{ width: size, height: size, background: item.c, fontSize: Math.max(7, size * 0.3) }}
      >
        {item.s.slice(0, 3)}
      </span>
    );
  return (
    <img
      className="sp-logo"
      src={item.u}
      alt={item.n}
      width={size}
      height={size}
      style={{ width: size, height: size }}
      onError={() => setBad(true)}
      loading="lazy"
    />
  );
}

type Kind = "football" | "basketball" | "tennis" | "f1" | "arena";
const PAL: Record<Kind, string[][]> = {
  football: [["#0f5a3f", "#04140f"], ["#14506b", "#050e12"], ["#2a5a2e", "#06100b"]],
  basketball: [["#9a3a0f", "#150703"], ["#7a2424", "#120606"], ["#8a4a0c", "#140a02"]],
  tennis: [["#24704f", "#06120d"], ["#2f5f8f", "#070d14"]],
  f1: [["#a30f1c", "#0e0204"], ["#2e323b", "#050608"]],
  arena: [["#35395a", "#07080d"], ["#4a2a47", "#0a050a"]],
};

function Art({ kind, seed = 0 }: { kind: Kind; seed?: number }) {
  const id = useId().replace(/:/g, "");
  const p = PAL[kind][seed % PAL[kind].length];
  const dx = (seed % 4) * 38;
  const ln = { stroke: "#fff", strokeOpacity: 0.2, strokeWidth: 3, fill: "none" } as const;
  return (
    <svg className="sp-art" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={id + "b"} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p[0]} />
          <stop offset="1" stopColor={p[1]} />
        </linearGradient>
        <radialGradient id={id + "l"} cx=".72" cy=".2" r=".65">
          <stop offset="0" stopColor="#fff" stopOpacity=".42" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="500" fill={`url(#${id}b)`} />
      <rect width="800" height="500" fill={`url(#${id}l)`} />
      <g transform={`translate(${dx - 60} 0)`}>
        <polygon points="560,0 610,0 760,500 420,500" fill="#fff" opacity=".05" />
        <polygon points="300,0 340,0 470,500 150,500" fill="#fff" opacity=".04" />

        {kind === "football" && (
          <g>
            <path d="M-100 500 L260 250 H900 V500Z" fill="#fff" opacity=".05" />
            <circle cx="520" cy="360" r="120" {...ln} />
            <line x1="520" y1="250" x2="520" y2="500" {...ln} />
            <rect x="330" y="250" width="380" height="240" {...ln} />
            <circle cx="520" cy="360" r="6" fill="#fff" fillOpacity=".35" />
            <circle cx="640" cy="170" r="34" fill="#fff" fillOpacity=".92" />
            <polygon points="640,150 658,163 651,184 629,184 622,163" fill="#111" fillOpacity=".85" />
          </g>
        )}
        {kind === "basketball" && (
          <g>
            <path d="M260 500 A260 260 0 0 1 780 500" {...ln} />
            <rect x="420" y="330" width="200" height="170" {...ln} />
            <rect x="470" y="110" width="100" height="70" rx="4" {...ln} strokeOpacity=".35" />
            <ellipse cx="520" cy="205" rx="34" ry="9" fill="none" stroke="#ff7a1a" strokeWidth="5" />
            <circle cx="640" cy="290" r="44" fill="#ee6c1a" />
            <path d="M596 290h88M640 246v88M610 258c20 20 20 54 0 74M670 258c-20 20-20 54 0 74" stroke="#5a2306" strokeWidth="3" fill="none" />
          </g>
        )}
        {kind === "tennis" && (
          <g>
            <path d="M120 500 L300 230 H760 L900 500Z" fill="#fff" opacity=".05" />
            <path d="M210 500 L340 230 M780 500 L690 230 M300 360 H820 M520 230 V500" {...ln} />
            <line x1="250" y1="300" x2="760" y2="300" stroke="#fff" strokeOpacity=".4" strokeWidth="4" />
            <circle cx="650" cy="150" r="30" fill="#d6f24a" />
            <path d="M624 138c14 8 14 30 0 38M676 138c-14 8-14 30 0 38" stroke="#fff" strokeWidth="3" fill="none" strokeOpacity=".8" />
          </g>
        )}
        {kind === "f1" && (
          <g>
            <path d="M-40 430 C160 260 320 480 470 330 S700 200 860 270" stroke="#fff" strokeOpacity=".14" strokeWidth="64" fill="none" strokeLinecap="round" />
            <path d="M-40 430 C160 260 320 480 470 330 S700 200 860 270" stroke="#fff" strokeOpacity=".35" strokeWidth="3" strokeDasharray="18 16" fill="none" />
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1={80 + i * 40} y1={90 + i * 34} x2={330 + i * 40} y2={90 + i * 34} stroke="#fff" strokeOpacity=".16" strokeWidth="3" />
            ))}
            <g transform="translate(430 230)">
              <polygon points="0,40 150,26 188,34 230,30 236,50 150,64 20,64" fill="#fff" fillOpacity=".92" />
              <polygon points="214,18 246,18 246,60 232,60" fill="#e10600" />
              <circle cx="46" cy="66" r="20" fill="#111" />
              <circle cx="176" cy="66" r="20" fill="#111" />
              <ellipse cx="108" cy="30" rx="22" ry="12" fill="#111" fillOpacity=".8" />
            </g>
          </g>
        )}
        {kind === "arena" && (
          <g>
            <polygon points="140,0 190,0 330,300 40,300" fill="#fff" opacity=".07" />
            <polygon points="690,0 740,0 840,300 560,300" fill="#fff" opacity=".07" />
            <path d="M0 360 Q400 280 800 360 V500 H0Z" fill="#000" opacity=".35" />
            {Array.from({ length: 34 }).map((_, i) => (
              <circle key={i} cx={i * 25 + (i % 2) * 8} cy={380 + ((i * 37) % 70)} r={9 + (i % 3) * 2} fill="#000" opacity=".5" />
            ))}
            <path d="M520 130h120v40c0 40-30 66-60 66s-60-26-60-66z" fill="#f4c542" opacity=".9" />
            <rect x="560" y="236" width="40" height="22" fill="#f4c542" opacity=".9" />
            <rect x="540" y="258" width="80" height="14" rx="3" fill="#f4c542" opacity=".9" />
          </g>
        )}
      </g>
    </svg>
  );
}

function Photo({ src, kind, seed = 0 }: { src?: string; kind: Kind; seed?: number }) {
  const [ok, setOk] = useState(Boolean(src));
  return (
    <div className="sp-photo">
      <Art kind={kind} seed={seed} />
      {src && ok && <img className="sp-img" src={src} alt="" onError={() => setOk(false)} loading="lazy" />}
    </div>
  );
}

/* =========================================================
   DATA WITH REAL PLAYER / ATHLETE IMAGES
   ========================================================= */
const SLIDES = [
  { league: "LaLiga", title: ["Real Madrid Lead", "the Title Race"], desc: "Real Madrid kept their grip on the top spot with another masterclass performance.", kind: "football" as Kind, src: "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?auto=format&fit=crop&w=1600&q=80", score: true },
  { league: "LaLiga", title: ["Barcelona Young Star", "Shines Bright"], desc: "Lamine Yamal continues to amaze fans and pundits with his breathtaking skills on the wing.", kind: "football" as Kind, src: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1600&q=80", score: false },
  { league: "Premier League", title: ["Haaland Smashes", "Another Record"], desc: "Manchester City's powerhouse striker adds another milestone to his incredible career.", kind: "football" as Kind, src: "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=1600&q=80", score: false },
  { league: "Bundesliga", title: ["Michael Olise Leads", "Bayern Attack"], desc: "The winger delivers decisive assists and crucial goals under the spotlight.", kind: "football" as Kind, src: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1600&q=80", score: false },
];

const LEAGUE_ROW = ["pl", "la", "sa", "bl", "l1", "ucl", "nba", "el", "f1", "atp", "wta", "motogp"];

const FEATURED = [
  { tag: "Legends", title: "Michael Jordan: The Last Dance Era", desc: "Revisiting the relentless drive and competitive mindset that defined an era of basketball history.", time: "12 min ago", c: "24 comments", kind: "basketball" as Kind, src: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80", seed: 0 },
  { tag: "Football", title: "Lionel Messi's Magical Nights", desc: "A look back at the defining moments that cemented his status as football royalty.", time: "1 hour ago", c: "18 comments", kind: "football" as Kind, src: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80", seed: 1 },
  { tag: "Formula 1", title: "Max Verstappen's Masterclass", desc: "How tactical perfection and raw pace brought another dominant victory.", time: "2 hours ago", c: "31 comments", kind: "f1" as Kind, src: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80", seed: 0 },
  { tag: "Football", title: "Ousmane Dembele's Explosive Form", desc: "Breaking down the winger's recent game-changing displays on the flank.", time: "3 hours ago", c: "9 comments", kind: "football" as Kind, src: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=800&q=80", seed: 0 },
];

const NEWS = [
  { tag: "Tennis", title: "Carlos Alcaraz Reaches Rome Final", time: "3 hours ago", kind: "tennis" as Kind, src: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=400&q=80", seed: 1 },
  { tag: "Legends", title: "Kobe Bryant's Mamba Mentality", desc: "The enduring legacy of hard work and dedication.", time: "5 hours ago", kind: "basketball" as Kind, src: "https://images.unsplash.com/photo-1519766304817-4f37bda74a26?auto=format&fit=crop&w=400&q=80", seed: 1 },
  { tag: "Tennis", title: "Rafael Nadal's Legacy on Clay", desc: "Reflecting on the greatest dominance in tennis history.", time: "7 hours ago", kind: "tennis" as Kind, src: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=400&q=80", seed: 1 },
  { tag: "Formula 1", title: "Lewis Hamilton's New Chapter", desc: "Inside the preparation and mindset for the upcoming Grand Prix.", time: "9 hours ago", kind: "f1" as Kind, src: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=400&q=80", seed: 2 },
];

type Row = [string, number, number, number, number, string, number];
const STANDINGS: Record<string, { key: string; rows: Row[] }> = {
  "Premier League": { key: "pl", rows: [["arsenal", 10, 8, 1, 1, "+14", 25], ["mancity", 10, 7, 2, 1, "+16", 23], ["liverpool", 10, 7, 1, 2, "+11", 22], ["villa", 10, 6, 2, 2, "+7", 20], ["spurs", 10, 5, 3, 2, "+6", 18]] },
  LaLiga: { key: "la", rows: [["realmadrid", 10, 8, 2, 0, "+17", 26], ["barcelona", 10, 8, 1, 1, "+15", 25], ["girona", 10, 6, 2, 2, "+8", 20], ["atletico", 10, 6, 1, 3, "+7", 19], ["athletic", 10, 5, 3, 2, "+5", 18]] },
  "Serie A": { key: "sa", rows: [["inter", 10, 8, 1, 1, "+16", 25], ["napoli", 10, 7, 2, 1, "+9", 23], ["milan", 10, 6, 3, 1, "+8", 21], ["juventus", 10, 6, 2, 2, "+7", 20], ["atalanta", 10, 5, 3, 2, "+6", 18]] },
  Bundesliga: { key: "bl", rows: [["bayern", 9, 8, 1, 0, "+22", 25], ["leverkusen", 9, 7, 1, 1, "+14", 22], ["stuttgart", 9, 6, 1, 2, "+9", 19], ["dortmund", 9, 5, 3, 1, "+8", 18], ["leipzig", 9, 5, 2, 2, "+7", 17]] },
  "Ligue 1": { key: "l1", rows: [["psg", 10, 8, 1, 1, "+18", 25], ["marseille", 10, 6, 2, 2, "+7", 20], ["monaco", 10, 6, 1, 3, "+6", 19], ["lille", 10, 5, 3, 2, "+4", 18], ["lyon", 10, 5, 2, 3, "+3", 17]] },
  "Super Lig": { key: "sl", rows: [["galatasaray", 10, 8, 1, 1, "+15", 25], ["fenerbahce", 10, 7, 2, 1, "+13", 23], ["trabzonspor", 10, 5, 3, 2, "+5", 18], ["besiktas", 10, 5, 2, 3, "+4", 17], ["basaksehir", 10, 4, 4, 2, "+3", 16]] },
};
const TAB_LEAGUES = ["Premier League", "LaLiga", "Serie A", "Bundesliga"];

const SHORTS = [
  { cat: "LEGENDS", title: "Michael Jordan: Unforgettable Moments", desc: "Relive the legendary shots and clutch plays.", dur: "0:45", kind: "basketball" as Kind, src: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=600&q=80", seed: 0 },
  { cat: "FOOTBALL", title: "Lamine Yamal: Rising Skill & Magic", desc: "Watch the incredible footwork and flair on display.", dur: "0:32", kind: "football" as Kind, src: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80", seed: 1 },
  { cat: "BASKETBALL", title: "LeBron James: Dominance on Court", desc: "Powerful drives and extraordinary vision in action.", dur: "0:28", kind: "basketball" as Kind, src: "https://images.unsplash.com/photo-1519766304817-4f37bda74a26?auto=format&fit=crop&w=600&q=80", seed: 0 },
  { cat: "FORMULA 1", title: "Lewis Hamilton: Speed & Precision", desc: "Navigating tight corners with unmatched mastery.", dur: "0:51", kind: "f1" as Kind, src: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80", seed: 1 },
];

const WORLD = [
  { tag: "NBA", title: "LeBron James Delivers a Historic Performance", time: "4 hours ago", kind: "basketball" as Kind, src: "https://images.unsplash.com/photo-1519766304817-4f37bda74a26?auto=format&fit=crop&w=400&q=80", seed: 2 },
  { tag: "Tennis", title: "Świątek Storms Into the Semi-Finals", time: "5 hours ago", kind: "tennis" as Kind, src: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=400&q=80", seed: 0 },
  { tag: "Formula 1", title: "Hamilton Opens Up in an Emotional Interview", time: "7 hours ago", kind: "f1" as Kind, src: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=400&q=80", seed: 0 },
  { tag: "Football", title: "Young Star Shines in the Big Derby", time: "8 hours ago", kind: "football" as Kind, src: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=400&q=80", seed: 2 },
];

type Match = { t: string; lg: string; h: string; a: string; tv: string; live?: boolean };
const MATCHES: Record<string, { icon: string; logo?: string; rows: Match[] }> = {
  Football: {
    icon: "⚽",
    rows: [
      { t: "17:30", lg: "pl", h: "mancity", a: "arsenal", tv: "Sky Sports" },
      { t: "18:30", lg: "bl", h: "bayern", a: "dortmund", tv: "Sky Bundesliga" },
      { t: "20:00", lg: "sl", h: "galatasaray", a: "fenerbahce", tv: "beIN Sports" },
      { t: "20:45", lg: "sa", h: "inter", a: "milan", tv: "DAZN" },
      { t: "21:00", lg: "la", h: "barcelona", a: "atletico", tv: "ESPN" },
      { t: "21:00", lg: "l1", h: "psg", a: "monaco", tv: "Canal+" },
    ],
  },
  NBA: {
    icon: "🏀",
    logo: "nba",
    rows: [
      { t: "01:00", lg: "nba", h: "celtics", a: "heat", tv: "ESPN" },
      { t: "01:30", lg: "nba", h: "knicks", a: "sixers", tv: "NBA TV" },
      { t: "02:00", lg: "nba", h: "bucks", a: "cavs", tv: "TNT" },
      { t: "03:00", lg: "nba", h: "nuggets", a: "thunder", tv: "ESPN" },
      { t: "04:30", lg: "nba", h: "lakers", a: "warriors", tv: "ABC" },
      { t: "04:30", lg: "nba", h: "suns", a: "mavs", tv: "TNT" },
    ],
  },
  EuroLeague: {
    icon: "🏀",
    logo: "el",
    rows: [
      { t: "19:00", lg: "el", h: "efes", a: "rmbasket", tv: "Euroleague TV" },
      { t: "20:30", lg: "el", h: "fenerbasket", a: "olympiacos", tv: "S Sport Plus" },
      { t: "21:00", lg: "el", h: "barcabasket", a: "panathinaikos", tv: "Movistar+" },
      { t: "21:30", lg: "el", h: "monacobasket", a: "partizan", tv: "Euroleague TV" },
    ],
  },
  Tennis: {
    icon: "🎾",
    logo: "atp",
    rows: [
      { t: "13:00", lg: "atp", h: "alcaraz", a: "sinner", tv: "Tennis Channel" },
      { t: "14:30", lg: "wta", h: "swiatek", a: "sabalenka", tv: "Sky Sports" },
      { t: "16:00", lg: "atp", h: "djokovic", a: "medvedev", tv: "Eurosport" },
      { t: "17:30", lg: "wta", h: "gauff", a: "rybakina", tv: "ESPN" },
      { t: "19:00", lg: "atp", h: "zverev", a: "fritz", tv: "Tennis Channel" },
    ],
  },
};

const TICKER: { h: string; a: string; s: string; m: string }[] = [
  { h: "realmadrid", a: "barcelona", s: "2 - 0", m: "78'" },
  { h: "galatasaray", a: "fenerbahce", s: "1 - 0", m: "62'" },
  { h: "inter", a: "milan", s: "3 - 2", m: "81'" },
  { h: "mancity", a: "arsenal", s: "1 - 1", m: "64'" },
  { h: "bayern", a: "dortmund", s: "2 - 1", m: "55'" },
  { h: "psg", a: "monaco", s: "3 - 0", m: "70'" },
  { h: "lakers", a: "celtics", s: "98 - 94", m: "Q4" },
  { h: "warriors", a: "nuggets", s: "71 - 69", m: "Q3" },
  { h: "efes", a: "rmbasket", s: "64 - 60", m: "Q3" },
  { h: "alcaraz", a: "sinner", s: "6-4 3-2", m: "Set 2" },
];

const RACE = { name: "Las Vegas GP", date: "2026-11-22T06:00:00Z" };

export default function SportsPage() {
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setSlide((s) => (s + 1) % SLIDES.length), 6000);
    return () => clearTimeout(t);
  }, [slide]);

  const [feat, setFeat] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setFeat((s) => (s + 1) % FEATURED.length), 7000);
    return () => clearTimeout(t);
  }, [feat]);

  const [lg, setLg] = useState("Premier League");
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const close = () => setMenu(false);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  const [cat, setCat] = useState("Football");

  const [cd, setCd] = useState([0, 0, 0, 0]);
  useEffect(() => {
    const tick = () => {
      let d = Math.max(0, new Date(RACE.date).getTime() - Date.now());
      const D = Math.floor(d / 864e5); d %= 864e5;
      const H = Math.floor(d / 36e5); d %= 36e5;
      const M = Math.floor(d / 6e4);
      const S = Math.floor((d % 6e4) / 1e3);
      setCd([D, H, M, S]);
    };
    tick();
    const i = setInterval(tick, 1000);
    return () => clearInterval(i);
  }, []);
  const pad = (n: number) => String(n).padStart(2, "0");

  const st = STANDINGS[lg];

  return (
    <div className="sp">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {/* HEADER */}
      <header className="sp-header">
        <div className="sp-wrap sp-bar">
          <a className="sp-logo-t" href="#">
            <span className="sp-slash" />
            SPORTS
          </a>
          <nav className="sp-nav">
            <a href="#" className="on">Football</a>
            <a href="#">Basketball</a>
            <a href="#">Tennis</a>
            <a href="#">Formula 1</a>
            <a href="#">More Sports</a>
            <a href="#">Live Scores</a>
          </nav>
          <div className="sp-tools">
            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
            <svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10" /></svg>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="sp-hero">
        {SLIDES.map((s, i) => (
          <div key={i} className={"sp-slide" + (i === slide ? " on" : "")}>
            <Photo src={s.src} kind={s.kind} seed={i} />
            <div className="sp-wrap sp-in">
              <div>
                <div className="sp-tag">{s.league}</div>
                <h1>{s.title[0]}<br />{s.title[1]}</h1>
                <p className="d">{s.desc}</p>
                <a className="sp-btn" href="#">Read Story <span>→</span></a>
              </div>
              {s.score && (
                <div className="sp-score">
                  <div className="sp-tag">LaLiga</div>
                  <div className="t">Real Madrid</div>
                  <div className="row">
                    <Logo item={T.realmadrid} size={46} />
                    <div className="n">2 <small>vs</small> 0</div>
                    <Logo item={T.girona} size={46} />
                  </div>
                  <div className="m">Full Time<br />90'</div>
                </div>
              )}
            </div>
          </div>
        ))}
        <div className="sp-dots">
          {SLIDES.map((_, i) => (
            <button key={i} className={i === slide ? "on" : ""} onClick={() => setSlide(i)} aria-label={`Slide ${i + 1}`} />
          ))}
        </div>
      </section>

      {/* LEAGUES */}
      <section className="sp-leagues">
        <div className="sp-wrap">
          <div className="row" style={{ padding: "16px 0", display: "flex", gap: 12, overflowX: "auto" }}>
            {LEAGUE_ROW.map((k) => (
              <a key={k} className="sp-lg" href="#">
                <Logo item={L[k]} size={36} />
                {L[k].n}
              </a>
            ))}
          </div>
        </div>
      </section>

      <main className="sp-wrap">
        {/* TOP STORIES */}
        <h2 className="sp-sec">Top Stories</h2>
        <div className="sp-ts">
          <div className="sp-feat">
            {FEATURED.map((f, i) => (
              <div key={i} className={"sp-fs" + (i === feat ? " on" : "")}>
                <Photo src={f.src} kind={f.kind} seed={f.seed} />
                <div className="cap">
                  <div className="sp-tag">{f.tag}</div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
                <div className="meta"><span>🕑 {f.time}</span><span>💬 {f.c}</span></div>
              </div>
            ))}
            <button className="sp-arr" onClick={() => setFeat((feat + 1) % FEATURED.length)} aria-label="Next story">
              <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg>
            </button>
            <div className="ctr">{feat + 1} / {FEATURED.length}</div>
          </div>

          <div className="sp-list">
            {NEWS.map((n, i) => (
              <a key={i} className="sp-li" href="#">
                <div className="th"><Photo src={n.src} kind={n.kind} seed={n.seed} /></div>
                <div>
                  <small>{n.tag}</small>
                  <h4>{n.title}</h4>
                  <span>🕑 {n.time}</span>
                </div>
              </a>
            ))}
          </div>

          <aside className="sp-st">
            <div className="top">
              <div className="sp-dd" onClick={(e) => { e.stopPropagation(); setMenu(!menu); }}>
                <Logo item={L[st.key]} size={20} />
                <span>{lg}</span>
                <svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></svg>
              </div>
              {menu && (
                <div className="sp-menu">
                  {Object.keys(STANDINGS).map((n) => (
                    <button key={n} onClick={() => { setLg(n); setMenu(false); }}>
                      <Logo item={L[STANDINGS[n].key]} size={18} />
                      {n}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="sp-tabs">
              {TAB_LEAGUES.map((n) => (
                <button key={n} className={n === lg ? "on" : ""} onClick={() => setLg(n)}>{n}</button>
              ))}
            </div>
            <table>
              <thead>
                <tr><th>#</th><th>Club</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GD</th><th>Pts</th></tr>
              </thead>
              <tbody>
                {st.rows.map((r, i) => (
                  <tr key={r[0]}>
                    <td>{i + 1}</td>
                    <td><div className="club"><Logo item={T[r[0]]} size={20} />{T[r[0]].n}</div></td>
                    <td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td>{r[4]}</td><td>{r[5]}</td>
                    <td className="pts">{r[6]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <a className="sp-full" href="#">View Full Table →</a>
          </aside>
        </div>

        {/* SHORTS */}
        <h2 className="sp-sec">Shorts <a href="#">See all →</a></h2>
        <div className="sp-shorts">
          {SHORTS.map((s, i) => (
            <a key={i} className="sp-sh" href="#">
              <Photo src={s.src} kind={s.kind} seed={s.seed} />
              <span className="dur">{s.dur}</span>
              <span className="play"><svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z" /></svg></span>
              <div className="cap"><small>{s.cat}</small><h4>{s.title}</h4><p>{s.desc}</p></div>
            </a>
          ))}
        </div>

        {/* MIDDLE */}
        <div className="sp-mid">
          <div className="sp-left">
            <div className="sp-f1">
              <Photo src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80" kind="f1" seed={0} />
              <div className="tx" style={{ position: "relative", zIndex: 2 }}>
                <div className="sp-tag">Formula 1</div>
                <h3>The Excitement Peaks in F1</h3>
                <p>Next up: the {RACE.name}. Don't miss a single lap.</p>
                <a className="sp-btn" href="#">View Details <span>→</span></a>
              </div>
              <div className="sp-cd">
                {["Days", "Hours", "Min", "Sec"].map((l, i) => (
                  <div key={l}><b>{pad(cd[i])}</b><span>{l}</span></div>
                ))}
              </div>
            </div>

            <h2 className="sp-sec" style={{ marginTop: 34, fontSize: 18 }}>Sports Around the World <a href="#">See all →</a></h2>
            <div className="sp-world">
              {WORLD.map((w, i) => (
                <a key={i} className="sp-wc" href="#">
                  <div className="im"><Photo src={w.src} kind={w.kind} seed={w.seed} /></div>
                  <div className="tx"><small>{w.tag}</small><h5>{w.title}</h5><span>{w.time}</span></div>
                </a>
              ))}
            </div>
          </div>

          {/* TODAY'S MATCHES */}
          <aside className="sp-match">
            <h4>Today&apos;s Matches <span>Sample schedule</span></h4>
            <div className="sp-cats">
              {Object.keys(MATCHES).map((k) => (
                <button key={k} className={k === cat ? "on" : ""} onClick={() => setCat(k)}>
                  {MATCHES[k].logo ? <Logo item={L[MATCHES[k].logo!]} size={22} /> : <span style={{ fontSize: 18, lineHeight: "22px" }}>{MATCHES[k].icon}</span>}
                  {k}
                </button>
              ))}
            </div>
            <div className="sp-mrows">
              {MATCHES[cat].rows.map((m, i) => (
                <div key={i} className="sp-mr">
                  <div className="tm">{m.t}</div>
                  <div style={{ minWidth: 0 }}>
                    <div className="cp"><Logo item={L[m.lg]} size={13} />{L[m.lg].n}</div>
                    <div className="tl">
                      <Logo item={T[m.h]} size={17} />{T[m.h].n}
                      <span style={{ color: "#9ca3af", fontWeight: 500, fontSize: 10 }}>vs</span>
                      <Logo item={T[m.a]} size={17} />{T[m.a].n}
                    </div>
                  </div>
                  <span className="sp-tv">
                    <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="12" rx="2" /><path d="M8 21h8" /></svg>
                    {m.tv}
                  </span>
                </div>
              ))}
            </div>
          </aside>
        </div>

        {/* NEWSLETTER */}
        <section className="sp-news">
          <div><h3>Never Miss a Match</h3><p>Top stories and scores in your inbox every morning.</p></div>
          <form onSubmit={(e) => { e.preventDefault(); (e.currentTarget.elements[0] as HTMLInputElement).value = ""; alert("Thanks for subscribing!"); }}>
            <input type="email" placeholder="Your email address" required />
            <button type="submit">Subscribe</button>
          </form>
        </section>
      </main>

      <footer className="sp-foot">
        <div className="sp-wrap"><span>© 2026 SPORTS. All rights reserved.</span><span>About · Contact · Privacy</span></div>
      </footer>

      {/* LIVE SCORES TICKER */}
      <div className="sp-live">
        <div className="lb">LIVE SCORES</div>
        <div className="sp-mq">
          <div className="sp-track">
            {[...TICKER, ...TICKER].map((m, i) => (
              <div key={i} className="sp-lm">
                <Logo item={T[m.h]} size={22} />{T[m.h].n}
                <b>{m.s}</b>
                {T[m.a].n}<Logo item={T[m.a]} size={22} />
                <s>{m.m}</s>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
