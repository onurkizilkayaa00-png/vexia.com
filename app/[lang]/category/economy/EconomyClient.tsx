"use client";
import type { EcoLive } from '@/app/_lib/markets';
import { firstSentence, LIVE_FALLBACK_IMG } from '@/app/_lib/liveFill';
import { storyTag } from '@/app/_lib/categoryHref';
import type { LiveStory } from '@/app/_lib/live';
/* eslint-disable @next/next/no-img-element, @typescript-eslint/no-unused-vars */
/* Economy kategori sayfası (özel tasarım). Header/footer ortak SiteShell bileşeninden gelir. */
import T, { translatePhrase } from '@/app/_components/T';
import { useLocale } from '@/app/_components/LocaleLink';
import type { LiveShort } from '@/app/_lib/live';
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "@/app/_components/LocaleLink";
import SiteShell from "@/app/_components/SiteShell";
import ShortsModal from "../[slug]/ShortsModal";
import { siteLinks, slugify } from "../[slug]/categoryData";
import { regionFor, type RegionKey } from "@/app/_components/regionData";

// app/category/economy/EconomyClient.tsx  (sayfa: ./page.tsx ziyaretçinin ülkesini okur ve buraya iletir)
// Header + footer: app/_components/SiteShell.tsx (tüm sitede ortak)
// Haberler /article/<başlıktan-adres> sayfasına gider.
// Robotun haberlerinde başlık -> haber adresi (örnek içerikte başlıktan üretilir)
const LIVE_SLUGS = new Map<string, string>();
const articleHref = (title: string) => `/article/${LIVE_SLUGS.get(title) || slugify(title)}`;
// "More →" linkleri ilgili konuyu arama sayfasında açar (ör. /search?q=central%20banks)
const searchHref = (q: string) => `${siteLinks.search}?q=${encodeURIComponent(q.replace(/&/g, "and").toLowerCase())}`;

/* ============================================================
   THE VEXIA — ECONOMY PAGE  (tek dosya, page.tsx)
   Tum class isimleri "vx-" ile baslar, global stillerinizle cakismaz.
   ============================================================ */

const CSS = String.raw`
/* The Vexia - Economy. Tum class isimleri "vx-" ile baslar */
.vx{
  --ink:#ffffff; --panel:#f6f6f8; --panel-2:#eeeef1; --line:#e6e6ea; --line-2:#d0d0d6;
  --fg:#0a0a0b; --fg-dim:#55555c; --fg-mute:#85858d;
  --red:#f7071f; --red-deep:#b30015;
  --up:#0f9d62; --down:#e0283c; --amber:#d99a1c; --blue:#2f7fe0;
  /* Sitenin geri kalanıyla aynı yazı tipleri (Tailwind font-serif / font-sans / font-mono) */
  --serif:var(--font-serif,Georgia,'Times New Roman',serif);
  --sans:var(--font-sans,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif);
  --tech:var(--font-mono,ui-monospace,SFMono-Regular,Menlo,monospace);
  color-scheme:light;
}
.vx,.vx *{box-sizing:border-box}
:where(.vx) a{color:inherit;text-decoration:none}
:where(.vx) img{display:block;max-width:100%}
:where(.vx) button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
:where(.vx) :is(h1,h2,h3,p,dl,dd){margin:0}
:where(.vx) :focus-visible{outline:2px solid var(--red);outline-offset:3px}
.vx-wrap{max-width:1384px;margin:0 auto;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
.vx-eyebrow{font:600 11px/1.2 var(--tech);letter-spacing:.14em;text-transform:uppercase;color:var(--fg-dim)}
.vx-eyebrow.vx-red{color:var(--red)}
.vx-cut{clip-path:polygon(0 0,calc(100% - 26px) 0,100% 26px,100% 100%,0 100%)}
.vx-read{display:inline-flex;align-items:center;gap:7px;font:500 12px/1 var(--tech);letter-spacing:.04em;color:var(--fg-dim)}
.vx-num{font-family:var(--tech);font-variant-numeric:tabular-nums}
.vx-up{color:var(--up)} .vx-down{color:var(--down)}
canvas.vx-art{display:block;width:100%;height:100%;object-fit:cover}
.vx-site-head{position:sticky;top:env(safe-area-inset-top,0px);z-index:50;background:rgba(255,255,255,.94);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.vx-head-in{display:flex;align-items:center;gap:32px;min-height:68px;flex-wrap:wrap}
.vx-brand{display:flex;align-items:center;gap:12px;flex:none;padding:10px 0}
.vx-brand .vx-mark{height:34px;width:auto}
.vx-brand .vx-word{height:13px;width:auto;filter:brightness(0)}
.vx-main-nav{display:flex;gap:26px;flex:1;min-width:0;overflow-x:auto;scrollbar-width:none}
.vx-main-nav::-webkit-scrollbar{display:none}
.vx-main-nav a{font:500 13px/1 var(--tech);letter-spacing:.1em;text-transform:uppercase;color:var(--fg-dim);padding:26px 0 24px;border-bottom:2px solid transparent;white-space:nowrap}
.vx-main-nav a:hover{color:var(--fg)}
.vx-main-nav a[aria-current="page"]{color:var(--fg);border-bottom-color:var(--red)}
.vx-head-actions{display:flex;align-items:center;gap:18px;margin-left:auto}
.vx-icon-btn{width:36px;height:36px;display:grid;place-items:center;color:var(--fg-dim)}
.vx-icon-btn:hover{color:var(--fg)}
.vx-pill{background:var(--fg);color:var(--ink);font:600 13px/1 var(--tech);letter-spacing:.04em;padding:10px 18px;border-radius:999px}
.vx-pill:hover{background:#2a2a2e}
.vx-login{font:500 13px/1 var(--tech);letter-spacing:.04em;color:var(--fg-dim)}
@media(max-width:1060px){
  .vx-head-in{gap:0 18px}
  .vx-main-nav{order:3;flex:1 0 100%;gap:22px;border-top:1px solid var(--line)}
  .vx-main-nav a{padding:14px 0 12px}
}
@media(max-width:520px){.vx-login{display:none}.vx-brand .vx-word{height:11px}.vx-brand .vx-mark{height:28px}}
.vx-section-head{display:flex;justify-content:space-between;align-items:flex-end;gap:20px 40px;flex-wrap:wrap;padding-block:34px 18px}
.vx-sect-title{font:500 clamp(3rem,7vw,5.6rem)/.92 var(--serif);letter-spacing:-.03em;margin-top:12px}
.vx-hero-grid{padding-top:28px;display:grid;grid-template-columns:minmax(0,909px) minmax(0,1fr);gap:0 30px;align-items:stretch}
.vx-dek{font-size:clamp(15px,1.5vw,18px);line-height:1.5;color:var(--fg-dim);max-width:52ch}
.vx-play{display:inline-flex;color:var(--fg)}
.vx-play svg{display:block}
.vx-hero-left{min-width:0;display:flex;flex-direction:column;gap:20px}
.vx.vx-dark{--ink:#0a0a0b;--panel:#121214;--panel-2:#19191c;--line:#26262a;--line-2:#3b3b41;--fg:#f3f1ee;--fg-dim:#a6a4aa;--fg-mute:#74737a;--up:#3ddc97;--down:#ff5566;--amber:#f2b84b;--blue:#62aaff;color-scheme:dark}
.vx-ticker{position:fixed;left:0;right:0;bottom:0;z-index:55;padding-bottom:env(safe-area-inset-bottom,0px);overflow:hidden;--fg:#f3f1ee;--fg-dim:#a6a4aa;--fg-mute:#8f8e96;--line:#3d3f44;--line-2:#3d3f44;--up:#3ddc97;--down:#ff5566;color:#f3f1ee;background:#2b2d31;border-top:1px solid #3d3f44;-webkit-mask-image:linear-gradient(90deg,transparent,#000 36px,#000 calc(100% - 36px),transparent);mask-image:linear-gradient(90deg,transparent,#000 36px,#000 calc(100% - 36px),transparent)}
.vx-ticker-track{display:flex;width:max-content;animation:vx-tick 150s linear infinite}
.vx-ticker:hover .vx-ticker-track{animation-play-state:paused}
.vx-ticker-list{display:flex;list-style:none;margin:0;padding:0;flex:none}
.vx-tk{display:flex;align-items:baseline;gap:8px;padding:11px 22px;white-space:nowrap;border-right:1px solid var(--line);font:500 13px/1 var(--tech)}
.vx-tk-tag{font-style:normal;font:600 10px/1 var(--tech);letter-spacing:.12em;text-transform:uppercase;color:var(--fg-mute)}
.vx-tk-name{font-weight:600;letter-spacing:.03em}
.vx-tk-val{color:var(--fg)}
.vx-tk-chg{font-size:12px}
@keyframes vx-tick{to{transform:translateX(-50%)}}
@media(prefers-reduced-motion:reduce){.vx-ticker{overflow-x:auto;-webkit-mask-image:none;mask-image:none}.vx-ticker-track{animation:none}}
.vx-dark .vx-site-head{background:rgba(10,10,11,.94)}
.vx-dark .vx-brand .vx-word{filter:none}
.vx-dark .vx-pill:hover{background:#fff}
.vx-dark .vx-rowbox .vx-arrow:hover{background:#fff}
.vx-dark .vx-dek{color:#d8d6d2}
.vx-dark .vx-tip{background:#000;box-shadow:none}
.vx-hs,.vx-hs-strip,.vx-news{--ink:#0a0a0b;--fg:#f3f1ee;--fg-dim:#a6a4aa;--fg-mute:#74737a;--line:#26262a;--line-2:#3b3b41;color:#f3f1ee}
.vx-hs{position:relative;min-width:0}
.vx-hs-track{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain}
.vx-hs-track::-webkit-scrollbar{display:none}
.vx-hs-card{flex:0 0 100%;scroll-snap-align:start;min-width:0;background:#171717;display:flex}
.vx-hs-link{display:flex;flex-direction:column;width:100%}
.vx-hs-img{position:relative;width:100%;aspect-ratio:909/494;background:#000;overflow:hidden;flex:none}
.vx-hs-img canvas{position:absolute;inset:0}
.vx-hs-shade{position:absolute;inset:0;background:linear-gradient(0deg,rgba(10,10,11,.9) 0%,rgba(10,10,11,.5) 36%,rgba(10,10,11,0) 66%)}
.vx-hs-copy{position:absolute;left:0;right:0;bottom:0;padding:0 30px 26px;display:flex;flex-direction:column;gap:9px;z-index:2}
.vx-hs-eyebrow{font:600 11px/1.2 var(--tech);letter-spacing:.14em;text-transform:uppercase;color:var(--fg)}
.vx-hs-card h2{font:500 clamp(1.7rem,3.3vw,3rem)/1.05 var(--serif);letter-spacing:-.02em;text-wrap:balance;max-width:20ch}
.vx-hs-dek{font-size:15px;line-height:1.45;color:#e6e4e0;max-width:56ch}
.vx-hs-meta{display:flex;align-items:center;gap:16px;margin-top:4px}
.vx-hs-card .vx-rec{font:500 11px/1.3 var(--tech);letter-spacing:.04em;color:#d8d6d2}
.vx-hs-card .vx-read{color:var(--fg)}
.vx-hs-card:hover h2{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:5px;text-decoration-thickness:2px}
.vx-hs-strip{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;width:100%;flex:none}
.vx-hs-strip-item{position:relative;aspect-ratio:454/170;background:#000;overflow:hidden;min-width:0}
.vx-hs-strip-item canvas{position:absolute;inset:0}
.vx-hs-strip-link{position:absolute;inset:0;display:flex;align-items:flex-end;z-index:2;background:linear-gradient(90deg,rgba(10,10,11,.82) 0%,rgba(10,10,11,.5) 55%,rgba(10,10,11,.1) 100%)}
.vx-hs-strip-copy{padding:0 18px 14px;display:flex;flex-direction:column;gap:6px}
.vx-hs-strip-copy h3{font:500 clamp(1rem,1.55vw,1.4rem)/1.12 var(--serif);letter-spacing:-.015em;text-wrap:balance}
.vx-hs-strip-link:hover h3{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:4px;text-decoration-thickness:2px}
@media(max-width:700px){.vx-hs-strip-copy{padding:0 12px 10px}.vx-hs-strip-copy .vx-eyebrow{display:none}.vx-hs-strip-copy h3{font-size:.9rem}}
@media(max-width:480px){.vx-hs-strip{grid-template-columns:minmax(0,1fr)}.vx-hs-strip-item{aspect-ratio:909/300}.vx-hs-strip-copy h3{font-size:1rem}}
.vx-hs-dots{position:absolute;right:22px;bottom:18px;display:flex;gap:5px;pointer-events:auto}
.vx-hs-ui{position:absolute;left:0;right:0;top:0;aspect-ratio:909/494;pointer-events:none;z-index:3}
.vx-hs-ui .vx-arrow{top:50%;bottom:auto;margin-top:-20px;width:40px;height:40px;pointer-events:auto;background:none;color:#fff;border-radius:0;filter:drop-shadow(0 1px 4px rgba(0,0,0,.55));transition:transform .15s,opacity .15s}
.vx-hs-ui .vx-arrow:hover{background:none;transform:scale(1.15)}
.vx-hs-ui .vx-arrow svg{width:24px;height:24px}
.vx-hs-ui .vx-arrow.vx-prev{left:8px}.vx-hs-ui .vx-arrow.vx-next{right:8px}
.vx-hs-dots button{width:18px;height:15px;padding:6px 0;background:var(--line-2);background-clip:content-box}
.vx-hs-dots button[aria-current="true"]{background:var(--red);background-clip:content-box}
.vx-rail{display:flex;flex-direction:column}
.vx-rail-item{flex:1;display:grid;grid-template-columns:minmax(0,1fr) 240px;gap:6px 18px;align-items:center;padding:16px 0;border-bottom:1px solid var(--line)}
.vx-rail-item:first-child{padding-top:0}
.vx-rail-item:last-child{border-bottom:0;padding-bottom:0}
.vx-rail-item h3{font:500 clamp(18px,1.5vw,21px)/1.18 var(--serif);letter-spacing:-.01em;margin:8px 0 12px;text-wrap:balance}
.vx-rail-item:hover h3,.vx-story:hover h3,.vx-ep:hover h3{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:4px;text-decoration-thickness:2px}
.vx-thumb{position:relative;overflow:hidden;background:#000;aspect-ratio:16/10}
.vx-thumb canvas{position:absolute;inset:0}
.vx-rail-item .vx-thumb{aspect-ratio:4/3}
@media(max-width:1000px){
  .vx-hero-grid{grid-template-columns:minmax(0,1fr)}
  .vx-rail{margin-top:28px}
  .vx-rail-item:first-child{padding-top:16px;border-top:1px solid var(--line)}
}
@media(max-width:700px){
  .vx-hs-copy{padding:0 16px 20px}
  .vx-hs-dek,.vx-hs-dots{display:none}
  .vx-hs-card h2{font-size:1.5rem}
  .vx-hs-ui .vx-arrow{display:grid;width:30px;height:30px;margin-top:-15px}
  .vx-hs-ui .vx-arrow.vx-prev{left:0}.vx-hs-ui .vx-arrow.vx-next{right:0}
  .vx-rail-item{grid-template-columns:minmax(0,1fr) 150px}
}
.vx-strip-wrap{margin-top:34px}
.vx-strip-head{display:flex;align-items:center;gap:8px 24px;flex-wrap:wrap;padding-bottom:12px}
.vx-note{font:500 11px/1.4 var(--tech);letter-spacing:.06em;color:var(--fg-mute)}
.vx-more{margin-left:auto;font:600 12px/1 var(--tech);letter-spacing:.08em;text-transform:uppercase;color:var(--fg-dim)}
.vx-more:hover{color:var(--red)}
.vx-strip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1px;background:var(--line);border:1px solid var(--line)}
.vx-tile{background:var(--ink);padding:16px 18px 14px;display:grid;grid-template-columns:minmax(0,1fr) 92px;grid-template-areas:"name name" "val spark" "chg spark";gap:3px 12px;align-items:end;min-width:0}
.vx-t-name{grid-area:name;display:flex;gap:8px;align-items:baseline;font:600 11px/1.2 var(--tech);letter-spacing:.12em;text-transform:uppercase;color:var(--fg-dim)}
.vx-t-name i{font-style:normal;color:var(--fg-mute);font-weight:500;letter-spacing:.06em}
.vx-t-val{grid-area:val;font:600 24px/1.1 var(--tech);font-variant-numeric:tabular-nums;white-space:nowrap}
.vx-t-chg{grid-area:chg;font:600 12px/1.2 var(--tech);font-variant-numeric:tabular-nums}
.vx-t-spark{grid-area:spark;height:44px;width:92px}
@media(max-width:1100px){.vx-strip{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:420px){.vx-t-val{font-size:20px}.vx-tile{grid-template-columns:minmax(0,1fr) 70px}.vx-t-spark{width:70px}}
.vx-sec{padding-top:48px}
.vx-sec-head{display:flex;justify-content:space-between;align-items:flex-end;gap:12px 24px;flex-wrap:wrap;border-top:1px solid var(--line-2);padding-top:20px;margin-bottom:24px}
.vx-sec-title{font:500 clamp(2rem,3.6vw,3rem)/1 var(--serif);letter-spacing:-.02em;margin-top:10px}
.vx-sec-sub{max-width:56ch;color:var(--fg-dim);margin-top:10px}
.vx-grid12{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:20px}
.vx-c6{grid-column:span 6}.vx-c8{grid-column:span 8}.vx-c4{grid-column:span 4}.vx-c7{grid-column:span 7}.vx-c5{grid-column:span 5}.vx-c3{grid-column:span 3}
.vx-gap-top{margin-top:20px}
@media(max-width:1000px){.vx-c8,.vx-c6,.vx-c4,.vx-c7,.vx-c5,.vx-c3{grid-column:1/-1}}
.vx-panel{background:var(--panel);border:1px solid var(--line);padding:18px;min-width:0}
.vx-panel-title{font:600 11px/1.2 var(--tech);letter-spacing:.14em;text-transform:uppercase;color:var(--fg-dim);margin-bottom:16px}
.vx-stack{display:flex;flex-direction:column;gap:20px;min-width:0}
.vx-chart{position:relative;width:100%;min-width:0}
.vx-chart svg{display:block;max-width:100%;overflow:visible}
.vx-gridl{stroke:var(--line);stroke-width:1}
.vx-cross{stroke:var(--line-2);stroke-width:1;stroke-dasharray:3 3}
.vx-zero{stroke:var(--line-2);stroke-width:1}
.vx-ytick{fill:var(--fg-mute);font:500 11px var(--tech)}
.vx-ytick.vx-lab{fill:var(--fg);font:500 12px var(--sans)}
.vx-valt{fill:var(--fg);font:600 12px var(--tech)}
.vx-tip{position:absolute;z-index:5;pointer-events:none;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.12);border:1px solid var(--line-2);padding:8px 10px;font:500 12px/1.4 var(--tech);min-width:96px}
.vx-tip-x{display:block;color:var(--fg-dim);margin-bottom:3px;white-space:nowrap}
.vx-tip-row{display:flex;align-items:center;gap:7px;white-space:nowrap}
.vx-tip-row i{width:8px;height:8px;border-radius:50%;display:inline-block}
.vx-tip-row b{font-weight:600;margin-left:auto;padding-left:10px}
.vx-c4.vx-feature .vx-thumb,.vx-feature.vx-c4 .vx-thumb{aspect-ratio:16/9}
.vx-chart-top{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap;margin-bottom:14px}
.vx-px{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap}
.vx-btc-px{font:600 clamp(1.5rem,2.6vw,2rem)/1 var(--tech);font-variant-numeric:tabular-nums}
.vx-chg{font:600 15px/1 var(--tech);font-variant-numeric:tabular-nums}
.vx-sub{font:500 12px/1.4 var(--tech);letter-spacing:.05em;color:var(--fg-dim);margin-top:8px}
.vx-tabs{display:flex;border:1px solid var(--line-2)}
.vx-tabs button{font:600 12px/1 var(--tech);letter-spacing:.06em;padding:10px 14px;color:var(--fg-dim);border-right:1px solid var(--line-2)}
.vx-tabs button:last-child{border-right:0}
.vx-tabs button:hover{color:var(--fg)}
.vx-tabs button[aria-selected="true"]{background:var(--fg);color:var(--ink)}
.vx-kv{display:grid;gap:0}
.vx-kv div{display:flex;justify-content:space-between;gap:12px;padding:11px 0;border-bottom:1px solid var(--line)}
.vx-kv div:last-child{border-bottom:0}
.vx-kv dt{color:var(--fg-dim);font-size:13px}
.vx-kv dd{font:600 14px var(--tech);font-variant-numeric:tabular-nums;text-align:right}
.vx-gauge{display:flex;justify-content:center}
.vx-gauge svg{width:190px;height:auto}
.vx-gauge-read{text-align:center;font:500 13px var(--tech);letter-spacing:.06em;color:var(--fg-dim);margin-top:-6px}
.vx-gauge-read b{display:block;font:600 34px/1.1 var(--tech);color:var(--fg)}
.vx-tbl-wrap{overflow-x:auto}
:where(.vx) table{width:100%;border-collapse:collapse;min-width:560px}
:where(.vx) th{font:600 11px/1 var(--tech);letter-spacing:.12em;text-transform:uppercase;color:var(--fg-mute);text-align:right;padding:0 10px 12px;border-bottom:1px solid var(--line-2);white-space:nowrap}
:where(.vx) :is(th,td):first-child{text-align:left;padding-left:0}
:where(.vx) td{padding:11px 8px;border-bottom:1px solid var(--line);text-align:right;font:500 14px var(--tech);font-variant-numeric:tabular-nums;white-space:nowrap}
:where(.vx) tr:last-child td{border-bottom:0}
.vx-coin{display:flex;align-items:center;gap:12px;font-family:var(--sans);text-align:left}
.vx-coin b{font-weight:600}
.vx-coin span{color:var(--fg-mute);font:500 12px var(--tech)}
.vx-coin .vx-dot{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font:700 11px var(--tech);color:var(--ink);background:var(--fg)}
.vx-row-spark{height:30px;width:110px;margin-left:auto}
.vx-feature{display:flex;flex-direction:column;min-width:0}
.vx-feature .vx-thumb{aspect-ratio:4/3}
.vx-feature h3{font:500 clamp(22px,2.2vw,28px)/1.15 var(--serif);letter-spacing:-.01em;margin:14px 0 10px;text-wrap:balance}
.vx-feature p.vx-dek{font-size:15px;color:var(--fg-dim);margin-bottom:14px}
.vx-feature:hover h3{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:4px;text-decoration-thickness:2px}
.vx-cards3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
@media(max-width:1000px){.vx-cards3{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:640px){.vx-cards3{grid-template-columns:minmax(0,1fr)}}
.vx-card-top{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:12px}
.vx-card-top h3{font:600 13px/1.2 var(--tech);letter-spacing:.1em;text-transform:uppercase}
.vx-card-top p{font:500 11px/1.3 var(--tech);letter-spacing:.06em;color:var(--fg-mute);margin-top:4px}
.vx-card-val{text-align:right;font:600 22px/1.1 var(--tech);font-variant-numeric:tabular-nums}
.vx-card-val span{display:block;font-size:12px;margin-top:5px}
.vx-legend{display:flex;gap:16px;flex-wrap:wrap;margin-bottom:12px;font:500 12px var(--tech);color:var(--fg-dim)}
.vx-legend i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:7px}
.vx-heat{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:70px;gap:3px}
.vx-heat div{padding:12px;display:flex;flex-direction:column;justify-content:space-between;min-width:0;font:600 12px/1.2 var(--tech);letter-spacing:.04em}
.vx-heat div b{font:600 18px/1 var(--tech);font-variant-numeric:tabular-nums}
.vx-heat .vx-h1{grid-column:1/3;grid-row:1/3}
.vx-heat .vx-h4{grid-column:3/5}
.vx-heat .vx-h1 b{font-size:30px}
.vx-stories{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:36px 24px}
@media(max-width:1100px){.vx-stories{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:520px){.vx-stories{grid-template-columns:minmax(0,1fr)}}
.vx-story .vx-thumb{margin-bottom:14px}
.vx-story h3{font:500 21px/1.18 var(--serif);letter-spacing:-.01em;margin:9px 0 12px;text-wrap:balance}
.vx-rowbox{position:relative}
.vx-track{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:4px}
.vx-track::-webkit-scrollbar{display:none}
.vx-ep{flex:0 0 min(380px,82%);scroll-snap-align:start;background:var(--panel);display:flex;flex-direction:column;min-width:0}
.vx-ep .vx-thumb{aspect-ratio:16/9}
.vx-ep-body{padding:16px 18px 18px;display:flex;flex-direction:column;gap:8px;flex:1}
.vx-ep h3{font:500 21px/1.15 var(--serif);letter-spacing:-.01em}
.vx-ep p.vx-dek{font-size:13.5px;color:var(--fg-dim);line-height:1.45}
.vx-ep .vx-rec{font:500 11px/1.3 var(--tech);letter-spacing:.04em;color:var(--fg-dim)}
.vx-ep .vx-read{margin-top:auto;padding-top:6px;color:var(--fg)}
.vx-arrow{position:absolute;top:92px;z-index:3;width:34px;height:34px;display:grid;place-items:center;background:var(--fg);color:var(--ink);border-radius:2px}
.vx-arrow:hover{background:var(--fg-dim)}
.vx-arrow.vx-prev{left:-6px}.vx-arrow.vx-next{right:-6px}
@media(max-width:700px){.vx-arrow{display:none}}
.vx-news{position:relative;overflow:hidden;margin-top:72px;background:#000;min-height:300px;display:flex;align-items:center}
.vx-news canvas{position:absolute;inset:0}
.vx-news-shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,10,11,.94) 0%,rgba(10,10,11,.7) 55%,rgba(10,10,11,.25) 100%)}
.vx-news-in{position:relative;padding:clamp(24px,5vw,56px);max-width:640px}
.vx-news h2{font:500 clamp(2rem,4vw,3.2rem)/1.02 var(--serif);letter-spacing:-.02em;margin:12px 0 12px;text-wrap:balance}
.vx-news form{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}
.vx-news input{flex:1 1 220px;min-width:0;background:rgba(0,0,0,.6);border:1px solid var(--line-2);color:var(--fg);font:400 15px var(--sans);padding:13px 14px;border-radius:2px}
.vx-news input::placeholder{color:var(--fg-mute)}
.vx-news button{background:var(--red);color:#fff;font:600 13px/1 var(--tech);letter-spacing:.08em;text-transform:uppercase;padding:14px 22px;border-radius:2px}
.vx-news button:hover{background:#ff2338}
.vx-news-msg{margin-top:12px;font:500 12px var(--tech);letter-spacing:.04em;color:var(--fg-dim);min-height:18px}
:where(.vx) footer{margin-top:72px;border-top:1px solid var(--line-2);padding-block:44px 104px}
.vx-foot{display:grid;grid-template-columns:minmax(0,1.6fr) repeat(3,minmax(0,1fr));gap:32px}
.vx-foot .vx-brand{padding:0 0 18px}
.vx-foot p.vx-fine{font-size:12.5px;color:var(--fg-mute);max-width:46ch}
.vx-foot h4{margin:0 0 14px;font:600 11px/1 var(--tech);letter-spacing:.14em;text-transform:uppercase;color:var(--fg-dim)}
.vx-foot ul{list-style:none;margin:0;padding:0;display:grid;gap:10px;font-size:14px;color:var(--fg-dim)}
.vx-foot ul a:hover{color:var(--fg)}
@media(max-width:800px){.vx-foot{grid-template-columns:repeat(2,minmax(0,1fr))}.vx-foot>div:first-child{grid-column:1/-1}}
.vx{background:var(--ink);color:var(--fg);font-family:var(--sans);font-size:15px;line-height:1.5;-webkit-font-smoothing:antialiased;overflow-x:clip}
.vx::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);background:var(--ink);z-index:60}
/* ===== Yeni bloklar: piyasa özeti, faiz-enflasyon tablosu, tema blokları ===== */
.vx-sec{padding-top:40px}
.vx-glance-val{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap}
.vx-glance-val b{font:600 clamp(1.4rem,2.4vw,1.8rem)/1 var(--tech);font-variant-numeric:tabular-nums}
.vx-glance-tabs{flex-wrap:wrap}
.vx-glance-tabs button{padding:8px 10px;font-size:11px}
.vx-rates table{min-width:0}
.vx-rates td,.vx-rates th{padding-left:6px;padding-right:6px}
.vx-rates td:first-child b{display:block;font:600 14px/1.2 var(--sans)}
.vx-rates td:first-child span{font:500 11px var(--tech);color:var(--fg-mute)}
.vx-rates td.vx-meet{font-size:12px;color:var(--fg-dim)}
.vx-rates-note{margin-top:12px}
.vx-themes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:40px 36px}
@media(max-width:1000px){.vx-themes{grid-template-columns:minmax(0,1fr)}}
.vx-theme-head{display:flex;justify-content:space-between;align-items:center;gap:12px;border-bottom:1px solid var(--fg);padding-bottom:8px;margin-bottom:16px}
.vx-theme-head h3{display:flex;align-items:center;gap:8px;font:700 18px/1.1 var(--sans);letter-spacing:-.01em;text-transform:uppercase}
.vx-theme-head h3::before{content:"";width:4.5px;height:18px;background:var(--red);transform:skewX(-12deg);display:inline-block}
.vx-theme-head a:hover h3{color:var(--red)}
.vx-theme-body{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:22px}
@media(max-width:560px){.vx-theme-body{grid-template-columns:minmax(0,1fr)}}
.vx-theme-lead{display:flex;flex-direction:column;min-width:0}
.vx-theme-lead .vx-thumb{aspect-ratio:16/10;margin-bottom:12px}
.vx-theme-lead h4{font:500 22px/1.15 var(--serif);letter-spacing:-.01em;margin:8px 0 8px;text-wrap:balance}
.vx-theme-lead p.vx-dek{font-size:14px;margin-bottom:10px}
.vx-theme-list{display:flex;flex-direction:column}
.vx-theme-item{display:grid;grid-template-columns:84px minmax(0,1fr);gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line)}
.vx-theme-item:first-child{padding-top:0}
.vx-theme-item:last-child{border-bottom:0;padding-bottom:0}
.vx-theme-item .vx-thumb{aspect-ratio:1}
.vx-theme-item h5{font:500 16px/1.2 var(--serif);margin:0 0 6px;text-wrap:balance}
.vx-theme-lead:hover h4,.vx-theme-item:hover h5{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:4px;text-decoration-thickness:2px}
.vx-crypto table{min-width:480px}
/* ===== tvshows ile ayni menu + footer (vx-tv-*) ===== */
.vx-tv-bar{position:fixed;top:0;left:0;z-index:60;width:100%;height:3px;background:#000}
.vx-tv-head{--tvbg:#fff;--tvfg:#1f2937;--tvline:#e5e7eb;width:100%;z-index:50;border-bottom:1px solid var(--tvline);background:var(--tvbg);transition:all .3s;font-family:var(--font-sans,ui-sans-serif,system-ui,sans-serif);color:var(--tvfg)}
.vx-dark .vx-tv-head{--tvbg:#0a0a0b;--tvfg:#d1d5db;--tvline:#262626}
.vx-tv-head.is-top{position:relative;padding:16px 0;margin-top:3px}
.vx-tv-head.is-fixed{position:fixed;top:3px;left:0;padding:8px 0;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.vx-tv-pad{width:100%;padding:0 16px;position:relative}
.vx-tv-in{max-width:1280px;margin:0 auto;position:relative;z-index:10;display:flex;align-items:center;justify-content:space-between;min-height:50px}
.vx-tv-left{display:flex;align-items:center;gap:20px;padding:4px 16px 4px 0;z-index:10;background:var(--tvbg)}
.vx-tv-right{display:flex;align-items:center;gap:16px;padding:4px 0 4px 16px;z-index:10;background:var(--tvbg)}
.vx-tv-vlogo{display:flex;align-items:center;overflow:hidden;transition:all .3s;width:0;opacity:0;pointer-events:none}
.vx-tv-vlogo.on{width:24px;opacity:1;margin-right:8px;pointer-events:auto}
.vx-tv-vlogo img{width:24px;height:auto;object-fit:contain}
.vx-tv-ib{display:flex;align-items:center;justify-content:center;padding:4px;color:var(--tvfg);cursor:pointer;background:none;border:0}
.vx-tv-ib:hover{color:#000}
.vx-dark .vx-tv-ib:hover{color:#fff}
.vx-tv-txt{display:none;font-size:13px;letter-spacing:.025em;cursor:pointer;color:var(--tvfg)}
.vx-tv-txt:hover{opacity:.75}
@media(min-width:768px){.vx-tv-txt{display:inline}}
.vx-tv-mid{position:absolute;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;pointer-events:none;z-index:10;margin-top:64px}
@media(min-width:640px){.vx-tv-mid{margin-top:100px}}
.vx-tv-logo{display:flex;align-items:center;justify-content:center;padding:4px 24px;pointer-events:auto;background:var(--tvbg);transition:all .3s}
.vx-tv-logo.s0{height:80px;opacity:1}
@media(min-width:768px){.vx-tv-logo.s0{height:144px}}
.vx-tv-logo.s1{height:40px;opacity:.5;transform:translateY(-4px)}
.vx-tv-logo.s2{display:none;height:0;opacity:0;overflow:hidden}
.vx-tv-logo img{height:100%;width:auto;object-fit:contain}
.vx-tv-word{display:none;padding:0 16px;pointer-events:auto;background:var(--tvbg);transition:all .3s;height:0;opacity:0;overflow:hidden}
.vx-tv-word.on{display:block;height:24px;opacity:1;margin-top:-44px}
@media(min-width:640px){.vx-tv-word.on{margin-top:-60px}}
.vx-tv-word img{height:100%;width:auto;object-fit:contain}
.vx-dark .vx-tv-word img{filter:brightness(2) invert(1)}
.vx-tv-signin{display:none;font-size:12px;letter-spacing:.025em;color:#111827}
.vx-dark .vx-tv-signin{color:#d1d5db}
.vx-tv-signin:hover{opacity:.75}
@media(min-width:640px){.vx-tv-signin{display:inline}}
.vx-tv-follow{background:#e7000b;color:#fff;font-size:12px;font-weight:500;padding:8px 16px;border-radius:2px}
.vx-tv-follow:hover{background:#c10007}
.vx-tv-gap{width:100%}
@media(min-width:640px){.vx-tv-pad{padding:0 32px}}

.vx-tv-foot{--tvf-bg:#f5f5f5;--tvf-fg:#171717;--tvf-sub:#262626;--tvf-line:#d4d4d4;width:100%;margin-top:64px;padding:56px 0 96px;border-top:4px solid #e7000b;background:var(--tvf-bg);color:var(--tvf-fg);font-family:var(--font-serif,ui-serif,Georgia,Cambria,"Times New Roman",Times,serif)}
.vx-dark .vx-tv-foot{--tvf-bg:#0a0a0a;--tvf-fg:#e5e5e5;--tvf-sub:#d4d4d4;--tvf-line:#262626}
.vx-tv-foot-in{max-width:1280px;margin:0 auto;padding:0 16px;display:flex;flex-direction:column;gap:40px}
.vx-tv-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:32px;row-gap:40px;padding-bottom:40px;border-bottom:1px solid var(--tvf-line)}
@media(min-width:768px){.vx-tv-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(min-width:1024px){.vx-tv-grid{grid-template-columns:1.5fr 1fr 1fr 1fr 2fr}}
.vx-tv-grid>.span{grid-column:span 2}
@media(min-width:768px){.vx-tv-grid>.span{grid-column:span 4}}
@media(min-width:1024px){.vx-tv-grid>.span{grid-column:span 1}}
.vx-tv-col{display:flex;flex-direction:column;gap:16px}
.vx-tv-foot h4{margin:0;font-family:var(--font-mono,ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace);font-size:14px;line-height:1.43;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#e7000b}
.vx-tv-foot h4.c{text-align:center}
.vx-tv-foot ul{list-style:none;margin:0;padding:0;font-size:14px;line-height:1.43;color:var(--tvf-sub)}
.vx-tv-foot ul.list{display:flex;flex-direction:column;gap:10px}
.vx-tv-foot ul.two{display:grid;grid-auto-flow:column;grid-template-rows:repeat(10,minmax(0,1fr));grid-template-columns:repeat(2,minmax(0,1fr));column-gap:40px;row-gap:10px;width:fit-content;margin:0 auto}
.vx-tv-foot a{color:inherit;text-decoration:none;transition:color .15s}
.vx-tv-foot a:hover{color:#e7000b}
.vx-tv-card{display:flex;flex-direction:column;justify-content:space-between;gap:16px;padding:24px;border:1px solid #d4d4d4;background:#fff}
.vx-dark .vx-tv-card{background:#171717;border-color:#262626}
.vx-tv-card .brand{display:flex;flex-direction:column;align-items:center;gap:8px}
.vx-tv-card .brand .v{width:56px;height:auto;object-fit:contain}
.vx-tv-card .brand .t{height:12px;width:auto;object-fit:contain;filter:brightness(0)}
.vx-dark .vx-tv-card .brand .t{filter:brightness(2) invert(1)}
.vx-tv-card .quote{margin:16px 0 0;font-size:14px;line-height:1.625;font-style:italic;color:#404040}
.vx-dark .vx-tv-card .quote{color:#a3a3a3}
.vx-tv-card .est{padding-top:12px;border-top:1px solid #e5e5e5;font-family:var(--font-mono,ui-monospace,SFMono-Regular,Menlo,monospace);font-size:12px;line-height:1.33;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#111827}
.vx-dark .vx-tv-card .est{border-color:#262626;color:#a3a3a3}
.vx-tv-bottom{display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:16px;font-family:var(--font-mono,ui-monospace,SFMono-Regular,Menlo,monospace);font-size:12px;line-height:1.33;color:#404040}
.vx-dark .vx-tv-bottom{color:#a3a3a3}
@media(min-width:768px){.vx-tv-bottom{flex-direction:row;gap:0}}
.vx-tv-bottom .l{display:flex;align-items:center;gap:12px}
.vx-tv-bottom .l img{height:20px;width:auto;opacity:.9}
.vx-tv-bottom .r{display:flex;gap:24px;font-weight:700}
/* ===== mobil menu + footer (worlds_revize ile ayni) ===== */
.vx-tv-ib.dm-m{display:none}
@media(max-width:639.98px){
.vx-tv-left{gap:2px;padding-right:4px}
.vx-tv-right{padding-left:4px}
.vx-tv-vlogo.on{margin-right:6px}
.vx-tv-ib{padding:2px}
.vx-tv-ib.dm-m{display:flex}
.vx-tv-ib.dm-d{display:none}
.vx-tv-ib .ic-menu{width:16px;height:16px}
.vx-tv-ib .ic-search{width:14px;height:14px}
.vx-tv-gap{margin-bottom:-60px}
.vx-tv-word{padding:0;background:transparent}
.vx-tv-word.on{height:14px;margin-top:-40px}
.vx-tv-follow{padding:8px 14px}
}
@media(max-width:767.98px){
.vx-tv-foot{padding-top:40px}
.vx-tv-foot-in{gap:24px}
.vx-tv-grid{column-gap:24px;row-gap:28px;padding-bottom:24px}
.vx-tv-col{gap:12px}
.vx-tv-foot h4{font-size:12px}
.vx-tv-foot h4.c{text-align:left}
.vx-tv-foot ul{font-size:13px}
.vx-tv-foot ul.list{gap:8px}
.vx-tv-foot ul.two{grid-auto-flow:row;grid-template-rows:none;grid-template-columns:repeat(3,minmax(0,1fr));column-gap:16px;row-gap:8px;width:auto;margin:0}
.vx-tv-col.fol{grid-column:span 2}
.vx-tv-foot ul.list.wrap{flex-direction:row;flex-wrap:wrap;column-gap:20px;row-gap:8px}
.vx-tv-card{padding:16px;gap:12px}
.vx-tv-card .brand .v{width:40px}
.vx-tv-card .quote{margin-top:12px;font-size:13px;text-align:center}
.vx-tv-card .est{font-size:10px;text-align:center}
.vx-tv-bottom{gap:12px;font-size:11px}
.vx-tv-bottom .l{gap:8px}
.vx-tv-bottom .l img{height:16px}
.vx-tv-bottom .l span{text-align:left}
.vx-tv-bottom .r{flex-wrap:wrap;justify-content:center;column-gap:16px;row-gap:4px;font-size:11px}
}
`;

/* Logolar (orijinal HTML'deki gorsellerle birebir ayni) */
const LOGO_MARK = "data:image/png;base64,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";
const LOGO_WORD = "data:image/png;base64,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";

/* ------------------------------------------------------------------ */
/* yardimcilar                                                          */
/* ------------------------------------------------------------------ */
type Ctx = CanvasRenderingContext2D;
type Rnd = () => number;
type Scene = (c: Ctx, w: number, h: number, r: Rnd) => void;

const NS = "http://www.w3.org/2000/svg";
const THEME_LIGHT = { up: "#0f9d62", down: "#e0283c", white: "#0a0a0b", dot: "#ffffff", bar: "rgba(10,10,11,.07)", grey: "#aab0bb", blue: "#2f7fe0", amber: "#d99a1c", heatUp: "rgba(15,157,98,", heatDown: "rgba(224,40,60," };
const THEME_DARK = { up: "#3ddc97", down: "#ff5566", white: "#f3f1ee", dot: "#0a0a0b", bar: "rgba(255,255,255,.2)", grey: "#c9ced6", blue: "#62aaff", amber: "#f2b84b", heatUp: "rgba(61,220,151,", heatDown: "rgba(255,85,102," };
const C = { ...THEME_LIGHT };
const MUTE = "#74737a";

function svgEl(tag: string, attrs?: Record<string, string | number>, parent?: Element): SVGElement {
  const e = document.createElementNS(NS, tag);
  if (attrs) for (const k in attrs) e.setAttribute(k, String(attrs[k]));
  if (parent) parent.appendChild(e);
  return e as SVGElement;
}

function rng(seed: number): Rnd {
  let s = seed >>> 0;
  return function () {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function g(v: number): string {
  const n = Math.max(0, Math.min(255, v | 0));
  return "rgb(" + n + "," + n + "," + n + ")";
}

/* ------------------------------------------------------------------ */
/* boyali gorsel motoru (canvas)                                        */
/* ------------------------------------------------------------------ */
const S: Record<string, Scene> = {};

S.columns = (c, w, h, r) => {
  const gr = c.createLinearGradient(0, 0, w, h);
  gr.addColorStop(0, "#8e8e8e");
  gr.addColorStop(1, "#161616");
  c.fillStyle = gr;
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < 6; i++) {
    const x = w * (0.66 + i * 0.075),
      tw = w * (0.06 + r() * 0.04),
      th = h * (0.5 + r() * 0.45);
    const gg = c.createLinearGradient(x, 0, x + tw, 0);
    gg.addColorStop(0, g(70 + r() * 60));
    gg.addColorStop(1, g(14));
    c.fillStyle = gg;
    c.fillRect(x, h - th, tw, th);
    c.strokeStyle = "rgba(255,255,255,.12)";
    c.lineWidth = 1;
    for (let y = h - th; y < h; y += h * 0.028) {
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + tw, y);
      c.stroke();
    }
  }
  c.save();
  c.transform(1, -0.11, 0, 1, 0, h * 0.14);
  const baseY = h * 0.9,
    top = h * 0.32,
    n = 7,
    left = w * 0.27,
    span = w * 0.56,
    cw = (span / n) * 0.62;
  c.fillStyle = g(150);
  c.fillRect(left - w * 0.02, top - h * 0.1, span + w * 0.04, h * 0.1);
  c.fillStyle = g(90);
  c.fillRect(left - w * 0.02, top - h * 0.03, span + w * 0.04, h * 0.03);
  for (let j = 0; j < n; j++) {
    const cx = left + j * (span / n) + (span / n - cw) / 2;
    const cg = c.createLinearGradient(cx, 0, cx + cw, 0);
    cg.addColorStop(0, g(220));
    cg.addColorStop(0.45, g(120));
    cg.addColorStop(1, g(22));
    c.fillStyle = cg;
    c.fillRect(cx, top, cw, baseY - top);
    c.fillStyle = g(175);
    c.fillRect(cx - cw * 0.12, top, cw * 1.24, h * 0.03);
    c.fillStyle = g(60);
    c.fillRect(cx - cw * 0.1, baseY - h * 0.03, cw * 1.2, h * 0.03);
    c.strokeStyle = "rgba(0,0,0,.35)";
    c.lineWidth = 1.2;
    for (let k = 1; k < 7; k++) {
      c.beginPath();
      c.moveTo(cx + (cw * k) / 7, top + h * 0.03);
      c.lineTo(cx + (cw * k) / 7, baseY - h * 0.03);
      c.stroke();
    }
  }
  for (let s = 0; s < 5; s++) {
    c.fillStyle = g(185 - s * 30);
    c.fillRect(left - w * 0.03 - s * w * 0.01, baseY + s * h * 0.024, span + w * 0.06 + s * w * 0.02, h * 0.024);
  }
  c.restore();
};

S.ship = (c, w, h, r) => {
  const sk = c.createLinearGradient(0, 0, 0, h * 0.62);
  sk.addColorStop(0, g(70));
  sk.addColorStop(1, g(215));
  c.fillStyle = sk;
  c.fillRect(0, 0, w, h);
  const wt = c.createLinearGradient(0, h * 0.62, 0, h);
  wt.addColorStop(0, g(125));
  wt.addColorStop(1, g(16));
  c.fillStyle = wt;
  c.fillRect(0, h * 0.62, w, h * 0.38);
  c.strokeStyle = "rgba(255,255,255,.14)";
  for (let i = 0; i < 60; i++) {
    const yy = h * 0.64 + r() * h * 0.34,
      xx = r() * w,
      l = 20 + r() * 90;
    c.lineWidth = 1 + r() * 1.5;
    c.beginPath();
    c.moveTo(xx, yy);
    c.lineTo(xx + l, yy);
    c.stroke();
  }
  const hy = h * 0.62,
    x0 = w * 0.08,
    x1 = w * 0.92;
  c.fillStyle = g(22);
  c.beginPath();
  c.moveTo(x0, hy - h * 0.1);
  c.lineTo(x1 + w * 0.04, hy - h * 0.1);
  c.lineTo(x1 - w * 0.03, hy + h * 0.06);
  c.lineTo(x0 + w * 0.04, hy + h * 0.06);
  c.closePath();
  c.fill();
  c.fillStyle = g(150);
  c.fillRect(x0 + w * 0.04, hy - h * 0.04, (x1 - x0) * 0.9, h * 0.012);
  const cwid = w * 0.045,
    chei = h * 0.05;
  for (let row = 0; row < 5; row++) {
    for (let q = 0; q < 16; q++) {
      const bx = x0 + w * 0.2 + q * cwid;
      if (bx + cwid > x1) break;
      c.fillStyle = g(40 + r() * 140);
      c.fillRect(bx, hy - h * 0.1 - (row + 1) * chei, cwid - 2, chei - 2);
      c.strokeStyle = "rgba(0,0,0,.4)";
      c.lineWidth = 1;
      for (let k = 1; k < 5; k++) {
        c.beginPath();
        c.moveTo(bx + (k * cwid) / 5, hy - h * 0.1 - (row + 1) * chei);
        c.lineTo(bx + (k * cwid) / 5, hy - h * 0.1 - row * chei);
        c.stroke();
      }
    }
  }
  c.fillStyle = g(205);
  c.fillRect(x0 + w * 0.02, hy - h * 0.3, w * 0.11, h * 0.2);
  c.fillStyle = g(40);
  c.fillRect(x0 + w * 0.025, hy - h * 0.27, w * 0.1, h * 0.025);
  c.fillRect(x0 + w * 0.025, hy - h * 0.22, w * 0.1, h * 0.02);
  c.fillStyle = g(120);
  c.fillRect(x0 + w * 0.05, hy - h * 0.36, w * 0.012, h * 0.06);
  c.fillStyle = "rgba(0,0,0,.35)";
  c.fillRect(x0 + w * 0.05, hy + h * 0.06, (x1 - x0) * 0.85, h * 0.05);
};

S.skyline = (c, w, h, r) => {
  const sk = c.createLinearGradient(0, 0, 0, h);
  sk.addColorStop(0, g(210));
  sk.addColorStop(1, g(90));
  c.fillStyle = sk;
  c.fillRect(0, 0, w, h);
  const vx = w * 0.5,
    vy = -h * 0.4,
    xs = [-0.05, 0.12, 0.28, 0.62, 0.8, 0.97];
  xs.forEach((fx) => {
    const bx = w * fx,
      bw = w * (0.16 + r() * 0.08),
      top = h * (0.02 + r() * 0.2),
      k = (top - vy) / (h - vy),
      tx = vx + (bx - vx) * k,
      tw = bw * k;
    const gr = c.createLinearGradient(bx - bw / 2, 0, bx + bw / 2, 0);
    gr.addColorStop(0, g(30 + r() * 40));
    gr.addColorStop(0.5, g(110 + r() * 60));
    gr.addColorStop(1, g(15));
    c.fillStyle = gr;
    c.beginPath();
    c.moveTo(bx - bw / 2, h);
    c.lineTo(bx + bw / 2, h);
    c.lineTo(tx + tw / 2, top);
    c.lineTo(tx - tw / 2, top);
    c.closePath();
    c.fill();
    c.strokeStyle = "rgba(255,255,255,.17)";
    c.lineWidth = 1;
    for (let j = 1; j < 22; j++) {
      const y = top + ((h - top) * j) / 22,
        kk = (y - vy) / (h - vy),
        xx = vx + (bx - vx) * kk,
        ww = bw * kk;
      c.beginPath();
      c.moveTo(xx - ww / 2, y);
      c.lineTo(xx + ww / 2, y);
      c.stroke();
    }
    for (let m = 1; m < 6; m++) {
      const t = m / 6;
      c.beginPath();
      c.moveTo(tx - tw / 2 + tw * t, top);
      c.lineTo(bx - bw / 2 + bw * t, h);
      c.stroke();
    }
  });
};

S.turbines = (c, w, h, r) => {
  const sk = c.createLinearGradient(0, 0, 0, h);
  sk.addColorStop(0, g(40));
  sk.addColorStop(0.6, g(200));
  sk.addColorStop(1, g(235));
  c.fillStyle = sk;
  c.fillRect(0, 0, w, h);
  const sg = c.createRadialGradient(w * 0.35, h * 0.7, 2, w * 0.35, h * 0.7, h * 0.5);
  sg.addColorStop(0, "rgba(255,255,255,.95)");
  sg.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = sg;
  c.fillRect(0, 0, w, h);
  c.fillStyle = g(14);
  c.beginPath();
  c.moveTo(0, h);
  c.lineTo(0, h * 0.86);
  for (let x = 0; x <= w; x += w / 12) c.lineTo(x, h * 0.84 + Math.sin(x * 0.01) * h * 0.03 + r() * h * 0.015);
  c.lineTo(w, h);
  c.fill();
  const spots: number[][] = [
    [0.18, 1],
    [0.4, 0.78],
    [0.62, 1.1],
    [0.82, 0.72],
    [0.95, 0.9],
  ];
  spots.forEach((p) => {
    const x = w * p[0],
      s = p[1],
      gy = h * 0.86,
      th = h * 0.52 * s,
      hy = gy - th,
      bl = h * 0.26 * s,
      a = r() * 6.28;
    c.fillStyle = g(12);
    c.beginPath();
    c.moveTo(x - w * 0.004 * s, gy);
    c.lineTo(x + w * 0.004 * s, gy);
    c.lineTo(x + w * 0.0016 * s, hy);
    c.lineTo(x - w * 0.0016 * s, hy);
    c.fill();
    for (let k = 0; k < 3; k++) {
      c.save();
      c.translate(x, hy);
      c.rotate(a + k * 2.0944);
      c.beginPath();
      c.moveTo(0, -w * 0.004 * s);
      c.lineTo(bl, 0);
      c.lineTo(0, w * 0.004 * s);
      c.closePath();
      c.fill();
      c.restore();
    }
    c.beginPath();
    c.arc(x, hy, w * 0.006 * s, 0, 7);
    c.fill();
  });
};

S.screens = (c, w, h, r) => {
  c.fillStyle = g(10);
  c.fillRect(0, 0, w, h);
  const cols = 3,
    rows = 2,
    pad = w * 0.02,
    mw = (w - pad * (cols + 1)) / cols,
    mh = (h * 0.92 - pad * (rows + 1)) / rows;
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      const x = pad + i * (mw + pad),
        y = pad + j * (mh + pad);
      c.fillStyle = g(28);
      c.fillRect(x, y, mw, mh);
      c.strokeStyle = "rgba(255,255,255,.35)";
      c.lineWidth = 1.5;
      c.strokeRect(x, y, mw, mh);
      let v = 0.5;
      const n = 22;
      for (let k = 0; k < n; k++) {
        const o = v;
        v += (r() - 0.5) * 0.2;
        v = Math.max(0.15, Math.min(0.85, v));
        const cx = x + mw * 0.06 + k * ((mw * 0.88) / n),
          y1 = y + mh * (1 - o),
          y2 = y + mh * (1 - v);
        c.strokeStyle = g(200);
        c.fillStyle = v >= o ? g(235) : g(110);
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(cx + 2, y + mh * (1 - Math.max(o, v) - 0.05));
        c.lineTo(cx + 2, y + mh * (1 - Math.min(o, v) + 0.05));
        c.stroke();
        c.fillRect(cx, Math.min(y1, y2), 4, Math.abs(y2 - y1) + 1);
      }
    }
  const gl = c.createRadialGradient(w / 2, h * 0.4, 10, w / 2, h * 0.4, w * 0.6);
  gl.addColorStop(0, "rgba(255,255,255,.2)");
  gl.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = gl;
  c.fillRect(0, 0, w, h);
};

S.coin = (c, w, h) => {
  const bg = c.createRadialGradient(w * 0.55, h * 0.45, 10, w * 0.55, h * 0.45, w * 0.7);
  bg.addColorStop(0, g(125));
  bg.addColorStop(1, g(8));
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);
  const coin = (x: number, y: number, R: number, rot: number) => {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    const cg = c.createLinearGradient(-R, -R, R, R);
    cg.addColorStop(0, g(250));
    cg.addColorStop(0.5, g(150));
    cg.addColorStop(1, g(50));
    c.fillStyle = cg;
    c.beginPath();
    c.arc(0, 0, R, 0, 7);
    c.fill();
    c.strokeStyle = g(25);
    c.lineWidth = R * 0.07;
    c.beginPath();
    c.arc(0, 0, R * 0.82, 0, 7);
    c.stroke();
    c.fillStyle = g(30);
    c.font = "800 " + R * 1.15 + "px Arial, Helvetica, sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("B", 0, R * 0.04);
    c.fillRect(-R * 0.12, -R * 0.64, R * 0.07, R * 0.2);
    c.fillRect(R * 0.05, -R * 0.64, R * 0.07, R * 0.2);
    c.fillRect(-R * 0.12, R * 0.44, R * 0.07, R * 0.2);
    c.fillRect(R * 0.05, R * 0.44, R * 0.07, R * 0.2);
    c.restore();
  };
  coin(w * 0.26, h * 0.74, h * 0.16, -0.5);
  coin(w * 0.84, h * 0.24, h * 0.12, 0.6);
  coin(w * 0.55, h * 0.48, h * 0.3, 0.18);
};

S.gold = (c, w, h) => {
  const bg = c.createRadialGradient(w * 0.5, h * 0.2, 10, w * 0.5, h * 0.4, w * 0.8);
  bg.addColorStop(0, g(95));
  bg.addColorStop(1, g(6));
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);
  const bw = w * 0.24,
    bh = h * 0.13,
    rows = 4;
  for (let row = 0; row < rows; row++) {
    const n = rows - row;
    for (let i = 0; i < n; i++) {
      const x = w * 0.5 - (n * bw) / 2 + i * bw,
        y = h * 0.92 - (row + 1) * bh * 1.05;
      const gr = c.createLinearGradient(x, y, x, y + bh);
      gr.addColorStop(0, g(245));
      gr.addColorStop(0.35, g(190));
      gr.addColorStop(1, g(70));
      c.fillStyle = gr;
      c.beginPath();
      c.moveTo(x + bw * 0.08, y);
      c.lineTo(x + bw * 0.92, y);
      c.lineTo(x + bw, y + bh);
      c.lineTo(x, y + bh);
      c.closePath();
      c.fill();
      c.fillStyle = "rgba(255,255,255,.55)";
      c.fillRect(x + bw * 0.12, y + bh * 0.1, bw * 0.76, bh * 0.06);
      c.strokeStyle = "rgba(0,0,0,.5)";
      c.lineWidth = 2;
      c.stroke();
    }
  }
};

S.crowd = (c, w, h, r) => {
  c.fillStyle = g(72);
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < 14; i++) {
    c.fillStyle = g(225);
    c.save();
    c.translate(w * 0.5, h * 0.5);
    c.rotate(-0.35);
    c.fillRect(-w, -h * 0.7 + i * h * 0.11, w * 2, h * 0.05);
    c.restore();
  }
  for (let p = 0; p < 260; p++) {
    const x = r() * w,
      y = r() * h,
      s = w * 0.008 + r() * w * 0.006;
    c.fillStyle = "rgba(0,0,0,.35)";
    c.beginPath();
    c.ellipse(x + s * 0.8, y + s * 0.8, s * 1.1, s * 0.8, 0, 0, 7);
    c.fill();
    c.fillStyle = g(10 + r() * 50);
    c.beginPath();
    c.arc(x, y, s, 0, 7);
    c.fill();
    c.fillStyle = g(95);
    c.beginPath();
    c.arc(x - s * 0.2, y - s * 0.2, s * 0.45, 0, 7);
    c.fill();
  }
};

S.chip = (c, w, h, r) => {
  c.fillStyle = g(8);
  c.fillRect(0, 0, w, h);
  c.lineWidth = 2;
  for (let i = 0; i < 46; i++) {
    let x = r() * w,
      y = r() * h;
    c.strokeStyle = "rgba(255,255,255," + (0.15 + r() * 0.4).toFixed(2) + ")";
    c.beginPath();
    c.moveTo(x, y);
    for (let k = 0; k < 4; k++) {
      if (k % 2) x += (r() - 0.5) * w * 0.3;
      else y += (r() - 0.5) * h * 0.3;
      c.lineTo(x, y);
    }
    c.stroke();
    c.fillStyle = g(230);
    c.beginPath();
    c.arc(x, y, 3, 0, 7);
    c.fill();
  }
  const cx = w * 0.5,
    cy = h * 0.5,
    s = h * 0.5,
    gl = c.createRadialGradient(cx, cy, 10, cx, cy, s * 1.2);
  gl.addColorStop(0, "rgba(255,255,255,.5)");
  gl.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = gl;
  c.fillRect(0, 0, w, h);
  c.fillStyle = g(22);
  c.fillRect(cx - s / 2, cy - s / 2, s, s);
  c.strokeStyle = g(220);
  c.lineWidth = 3;
  c.strokeRect(cx - s / 2, cy - s / 2, s, s);
  c.lineWidth = 1.5;
  c.strokeStyle = g(150);
  for (let a = 1; a < 8; a++) {
    c.beginPath();
    c.moveTo(cx - s / 2 + (a * s) / 8, cy - s / 2);
    c.lineTo(cx - s / 2 + (a * s) / 8, cy + s / 2);
    c.moveTo(cx - s / 2, cy - s / 2 + (a * s) / 8);
    c.lineTo(cx + s / 2, cy - s / 2 + (a * s) / 8);
    c.stroke();
  }
  c.fillStyle = g(235);
  c.fillRect(cx - s * 0.18, cy - s * 0.18, s * 0.36, s * 0.36);
  c.fillStyle = g(20);
  c.fillRect(cx - s * 0.1, cy - s * 0.1, s * 0.2, s * 0.2);
  c.fillStyle = g(180);
  for (let b = 0; b < 9; b++) {
    c.fillRect(cx - s / 2 - s * 0.08, cy - s / 2 + s * 0.06 + b * s * 0.11, s * 0.08, s * 0.05);
    c.fillRect(cx + s / 2, cy - s / 2 + s * 0.06 + b * s * 0.11, s * 0.08, s * 0.05);
    c.fillRect(cx - s / 2 + s * 0.06 + b * s * 0.11, cy - s / 2 - s * 0.08, s * 0.05, s * 0.08);
    c.fillRect(cx - s / 2 + s * 0.06 + b * s * 0.11, cy + s / 2, s * 0.05, s * 0.08);
  }
};

S.pump = (c, w, h) => {
  const sk = c.createLinearGradient(0, 0, 0, h);
  sk.addColorStop(0, g(60));
  sk.addColorStop(0.7, g(215));
  sk.addColorStop(1, g(250));
  c.fillStyle = sk;
  c.fillRect(0, 0, w, h);
  const sg = c.createRadialGradient(w * 0.7, h * 0.72, 2, w * 0.7, h * 0.72, h * 0.45);
  sg.addColorStop(0, "rgba(255,255,255,1)");
  sg.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = sg;
  c.fillRect(0, 0, w, h);
  c.fillStyle = g(10);
  c.strokeStyle = g(10);
  c.beginPath();
  c.moveTo(0, h);
  c.lineTo(0, h * 0.82);
  c.lineTo(w, h * 0.8);
  c.lineTo(w, h);
  c.fill();
  const x = w * 0.38,
    y = h * 0.82;
  c.lineWidth = w * 0.012;
  c.beginPath();
  c.moveTo(x - w * 0.1, y);
  c.lineTo(x, y - h * 0.34);
  c.lineTo(x + w * 0.1, y);
  c.stroke();
  c.save();
  c.translate(x, y - h * 0.34);
  c.rotate(-0.12);
  c.fillRect(-w * 0.26, -h * 0.02, w * 0.5, h * 0.04);
  c.beginPath();
  c.moveTo(-w * 0.26, -h * 0.06);
  c.quadraticCurveTo(-w * 0.3, 0, -w * 0.26, h * 0.12);
  c.lineTo(-w * 0.22, h * 0.1);
  c.quadraticCurveTo(-w * 0.25, 0, -w * 0.22, -h * 0.05);
  c.fill();
  c.restore();
  c.beginPath();
  c.arc(x + w * 0.2, y - h * 0.1, h * 0.1, 0, 7);
  c.fill();
  c.lineWidth = w * 0.006;
  c.beginPath();
  c.moveTo(x + w * 0.2, y - h * 0.1);
  c.lineTo(x + w * 0.12, y - h * 0.3);
  c.stroke();
  c.fillRect(x - w * 0.12, y - h * 0.03, w * 0.3, h * 0.04);
};

S.currency = (c, w, h) => {
  const bg = c.createRadialGradient(w * 0.5, h * 0.45, 10, w * 0.5, h * 0.5, w * 0.7);
  bg.addColorStop(0, g(110));
  bg.addColorStop(1, g(8));
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillStyle = "rgba(255,255,255,.22)";
  c.font = "700 " + h * 1.15 + "px Georgia, serif";
  c.fillText("$", w * 0.28, h * 0.52);
  c.fillStyle = "rgba(255,255,255,.9)";
  c.font = "700 " + h * 1.0 + "px Georgia, serif";
  c.fillText("€", w * 0.64, h * 0.52);
  c.strokeStyle = "rgba(255,255,255,.18)";
  c.lineWidth = 1.5;
  for (let i = 0; i < 14; i++) {
    c.beginPath();
    c.moveTo(0, h * (i / 14));
    c.lineTo(w, h * (i / 14) + h * 0.08);
    c.stroke();
  }
};

/* ---- siyasi / finans sahneleri ---- */
function person(c: Ctx, x: number, y: number, s: number, tone: number, hair: number) {
  const sh = c.createLinearGradient(x - s * 3.4, 0, x + s * 3.4, 0);
  sh.addColorStop(0, g(tone * 0.42));
  sh.addColorStop(0.55, g(tone * 0.2));
  sh.addColorStop(1, g(tone * 0.07));
  c.fillStyle = sh;
  c.beginPath();
  c.moveTo(x - s * 3.5, y + s * 8);
  c.lineTo(x - s * 3.3, y + s * 2.8);
  c.quadraticCurveTo(x - s * 2.9, y + s * 1.8, x - s * 1.1, y + s * 1.5);
  c.lineTo(x + s * 1.1, y + s * 1.5);
  c.quadraticCurveTo(x + s * 2.9, y + s * 1.8, x + s * 3.3, y + s * 2.8);
  c.lineTo(x + s * 3.5, y + s * 8);
  c.closePath();
  c.fill();
  c.fillStyle = g(228);
  c.beginPath();
  c.moveTo(x - s * 0.8, y + s * 1.45);
  c.lineTo(x + s * 0.8, y + s * 1.45);
  c.lineTo(x, y + s * 3.9);
  c.closePath();
  c.fill();
  c.fillStyle = g(30 + tone * 0.12);
  c.beginPath();
  c.moveTo(x - s * 0.2, y + s * 1.75);
  c.lineTo(x + s * 0.2, y + s * 1.75);
  c.lineTo(x + s * 0.32, y + s * 4.9);
  c.lineTo(x, y + s * 5.3);
  c.lineTo(x - s * 0.32, y + s * 4.9);
  c.closePath();
  c.fill();
  c.fillStyle = g(tone * 0.62);
  c.fillRect(x - s * 0.45, y + s * 0.6, s * 0.9, s * 1.1);
  const hg = c.createLinearGradient(x - s, 0, x + s, 0);
  hg.addColorStop(0, g(tone * 0.5));
  hg.addColorStop(0.5, g(tone));
  hg.addColorStop(1, g(tone * 0.42));
  c.fillStyle = hg;
  c.beginPath();
  c.ellipse(x, y, s * 0.82, s * 1.05, 0, 0, 7);
  c.fill();
  c.fillStyle = g(hair);
  c.beginPath();
  c.ellipse(x, y - s * 0.35, s * 0.9, s * 0.78, 0, Math.PI, Math.PI * 2);
  c.fill();
}

/* Kursude konusan siyasetci + bayrak */
S.podium = (c, w, h, r) => {
  const bg = c.createLinearGradient(0, 0, w, 0);
  bg.addColorStop(0, g(70));
  bg.addColorStop(0.55, g(34));
  bg.addColorStop(1, g(10));
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);
  c.save();
  c.transform(1, -0.05, 0, 1, 0, h * 0.07);
  const fw = w * 0.56,
    st = h * 0.066;
  for (let i = 0; i < 13; i++) {
    c.fillStyle = i % 2 ? g(120) : g(236);
    c.fillRect(0, h * 0.04 + i * st, fw, st * 0.9);
  }
  c.fillStyle = g(52);
  c.fillRect(0, h * 0.04, fw * 0.42, st * 7);
  c.fillStyle = g(215);
  for (let a = 0; a < 5; a++) for (let b = 0; b < 6; b++) c.fillRect(fw * 0.03 + b * fw * 0.065 + (a % 2) * fw * 0.03, h * 0.07 + a * st * 1.35, 3, 3);
  c.restore();
  const fs = c.createLinearGradient(0, 0, w * 0.62, 0);
  fs.addColorStop(0, "rgba(0,0,0,0)");
  fs.addColorStop(1, "rgba(0,0,0,.8)");
  c.fillStyle = fs;
  c.fillRect(0, 0, w * 0.62, h);
  person(c, w * 0.7, h * 0.3, h * 0.085, 175, 38);
  const lg = c.createLinearGradient(0, h * 0.72, 0, h);
  lg.addColorStop(0, g(54));
  lg.addColorStop(1, g(10));
  c.fillStyle = lg;
  c.beginPath();
  c.moveTo(w * 0.5, h * 0.74);
  c.lineTo(w * 0.96, h * 0.74);
  c.lineTo(w, h);
  c.lineTo(w * 0.46, h);
  c.closePath();
  c.fill();
  c.fillStyle = g(125);
  c.fillRect(w * 0.5, h * 0.74, w * 0.46, h * 0.008);
  c.fillStyle = g(85);
  c.beginPath();
  c.arc(w * 0.73, h * 0.88, h * 0.07, 0, 7);
  c.fill();
  c.strokeStyle = g(150);
  c.lineWidth = 2;
  c.beginPath();
  c.arc(w * 0.73, h * 0.88, h * 0.055, 0, 7);
  c.stroke();
  c.strokeStyle = g(16);
  c.lineWidth = Math.max(2, w * 0.004);
  [-1, 1].forEach((k) => {
    c.beginPath();
    c.moveTo(w * 0.7 + k * w * 0.035, h * 0.74);
    c.lineTo(w * 0.7 + k * w * 0.014, h * 0.55);
    c.stroke();
    c.fillStyle = g(30);
    c.beginPath();
    c.ellipse(w * 0.7 + k * w * 0.012, h * 0.545, w * 0.011, h * 0.026, 0.3 * k, 0, 7);
    c.fill();
  });
  void r;
};

/* Kongre / hukumet binasi */
S.capitol = (c, w, h, r) => {
  const sk = c.createLinearGradient(0, 0, 0, h * 0.8);
  sk.addColorStop(0, g(60));
  sk.addColorStop(1, g(212));
  c.fillStyle = sk;
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < 6; i++) {
    const cx = r() * w,
      cy = h * (0.1 + r() * 0.35),
      rd = w * (0.1 + r() * 0.12),
      cg = c.createRadialGradient(cx, cy, 0, cx, cy, rd);
    cg.addColorStop(0, "rgba(255,255,255,.28)");
    cg.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = cg;
    c.fillRect(cx - rd, cy - rd, rd * 2, rd * 2);
  }
  const y0 = h * 0.8;
  const wall = (x0: number, x1: number, y1: number) => {
    const gr = c.createLinearGradient(x0, 0, x1, 0);
    gr.addColorStop(0, g(150));
    gr.addColorStop(0.5, g(228));
    gr.addColorStop(1, g(105));
    c.fillStyle = gr;
    c.fillRect(x0, y1, x1 - x0, y0 - y1);
  };
  const dg = c.createLinearGradient(w * 0.4, 0, w * 0.6, 0);
  dg.addColorStop(0, g(170));
  dg.addColorStop(0.5, g(240));
  dg.addColorStop(1, g(100));
  c.fillStyle = dg;
  c.fillRect(w * 0.41, h * 0.3, w * 0.18, h * 0.22);
  c.beginPath();
  c.ellipse(w * 0.5, h * 0.3, w * 0.1, h * 0.17, 0, Math.PI, Math.PI * 2);
  c.fill();
  c.strokeStyle = "rgba(0,0,0,.28)";
  c.lineWidth = 1.5;
  for (let i = -3; i <= 3; i++) {
    c.beginPath();
    c.moveTo(w * 0.5 + i * w * 0.013, h * 0.31);
    c.quadraticCurveTo(w * 0.5 + i * w * 0.008, h * 0.19, w * 0.5 + i * w * 0.002, h * 0.135);
    c.stroke();
  }
  c.fillStyle = g(235);
  c.fillRect(w * 0.485, h * 0.1, w * 0.03, h * 0.04);
  c.fillRect(w * 0.4985, h * 0.04, w * 0.003, h * 0.07);
  wall(w * 0.04, w * 0.96, h * 0.62);
  wall(w * 0.34, w * 0.66, h * 0.5);
  c.fillStyle = g(206);
  c.beginPath();
  c.moveTo(w * 0.33, h * 0.5);
  c.lineTo(w * 0.5, h * 0.4);
  c.lineTo(w * 0.67, h * 0.5);
  c.closePath();
  c.fill();
  c.fillStyle = g(245);
  c.fillRect(w * 0.33, h * 0.495, w * 0.34, h * 0.018);
  c.fillRect(w * 0.03, h * 0.6, w * 0.94, h * 0.02);
  for (let x = w * 0.06; x < w * 0.94; x += w * 0.026) {
    if (x > w * 0.33 && x < w * 0.67) continue;
    c.fillStyle = g(248);
    c.fillRect(x, h * 0.64, w * 0.012, h * 0.14);
    c.fillStyle = "rgba(0,0,0,.35)";
    c.fillRect(x + w * 0.009, h * 0.64, w * 0.003, h * 0.14);
  }
  for (let x = w * 0.35; x < w * 0.66; x += w * 0.032) {
    c.fillStyle = g(250);
    c.fillRect(x, h * 0.52, w * 0.015, h * 0.26);
    c.fillStyle = "rgba(0,0,0,.4)";
    c.fillRect(x + w * 0.011, h * 0.52, w * 0.004, h * 0.26);
  }
  for (let s = 0; s < 6; s++) {
    c.fillStyle = g(238 - s * 30);
    c.fillRect(w * (0.28 - s * 0.02), y0 + s * h * 0.035, w * (0.44 + s * 0.04), h * 0.036);
  }
  c.fillStyle = g(200);
  c.fillRect(w * 0.06, h * 0.12, 3, h * 0.5);
  for (let i = 0; i < 5; i++) {
    c.fillStyle = i % 2 ? g(120) : g(240);
    c.fillRect(w * 0.06 + 3, h * 0.12 + i * h * 0.02, w * 0.09, h * 0.017);
  }
};

/* Zirve: bayraklar ve masada liderler */
S.summit = (c, w, h, r) => {
  const bg = c.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, g(110));
  bg.addColorStop(1, g(14));
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < 7; i++) {
    const x = w * (0.04 + i * 0.145);
    c.fillStyle = g(170);
    c.fillRect(x, h * 0.08, 3, h * 0.66);
    c.fillStyle = g(70 + r() * 140);
    c.fillRect(x + 3, h * 0.08, w * 0.1, h * 0.22);
    c.fillStyle = g(236);
    c.fillRect(x + 3, h * 0.08 + h * 0.07, w * 0.1, h * 0.05);
    c.fillStyle = g(30);
    c.fillRect(x + 3, h * 0.08, w * 0.035, h * 0.11);
  }
  const dk = c.createLinearGradient(0, 0, 0, h);
  dk.addColorStop(0, "rgba(0,0,0,0)");
  dk.addColorStop(0.5, "rgba(0,0,0,.35)");
  dk.addColorStop(1, "rgba(0,0,0,.7)");
  c.fillStyle = dk;
  c.fillRect(0, 0, w, h);
  [0.16, 0.39, 0.62, 0.85].forEach((fx) => {
    person(c, w * fx, h * 0.4, h * (0.058 + r() * 0.01), 130 + r() * 90, 15 + r() * 190);
  });
  const tb = c.createLinearGradient(0, h * 0.76, 0, h);
  tb.addColorStop(0, g(60));
  tb.addColorStop(1, g(8));
  c.fillStyle = tb;
  c.fillRect(0, h * 0.76, w, h * 0.24);
  c.fillStyle = g(150);
  c.fillRect(0, h * 0.76, w, h * 0.01);
  for (let i = 0; i < 6; i++) {
    c.fillStyle = g(190 + r() * 40);
    c.fillRect(w * (0.08 + i * 0.16), h * 0.82, w * 0.07, h * 0.035);
  }
};

/* Basin toplantisi: mikrofonlar ve isiklar */
S.press = (c, w, h, r) => {
  const bg = c.createRadialGradient(w * 0.6, h * 0.35, 10, w * 0.6, h * 0.35, w * 0.8);
  bg.addColorStop(0, g(88));
  bg.addColorStop(1, g(6));
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);
  c.globalAlpha = 0.55;
  person(c, w * 0.66, h * 0.28, h * 0.1, 160, 34);
  c.globalAlpha = 1;
  for (let i = 0; i < 36; i++) {
    const x = r() * w,
      y = r() * h * 0.8,
      rd = h * (0.025 + r() * 0.08),
      q = c.createRadialGradient(x, y, 0, x, y, rd);
    q.addColorStop(0, "rgba(255,255,255," + (0.1 + r() * 0.38).toFixed(2) + ")");
    q.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = q;
    c.fillRect(x - rd, y - rd, rd * 2, rd * 2);
  }
  for (let k = 0; k < 5; k++) {
    c.save();
    c.translate(w * (0.3 + k * 0.075), h * (0.6 - k * 0.025 + (k % 2) * 0.04));
    c.rotate(-0.28 + k * 0.1);
    const bw = w * 0.024;
    c.fillStyle = g(14);
    c.fillRect(-bw / 2, 0, bw, h * 0.7);
    c.fillStyle = g(150);
    c.fillRect(-bw / 2, h * 0.06, bw, h * 0.012);
    c.fillStyle = g(38);
    c.beginPath();
    c.ellipse(0, 0, bw * 1.05, bw * 1.5, 0, 0, 7);
    c.fill();
    c.fillStyle = "rgba(255,255,255,.35)";
    c.beginPath();
    c.ellipse(-bw * 0.35, -bw * 0.35, bw * 0.3, bw * 0.6, 0, 0, 7);
    c.fill();
    c.restore();
  }
};

/* Wall Street boga heykeli */
S.bull = (c, w, h, r) => {
  const sk = c.createLinearGradient(0, 0, 0, h);
  sk.addColorStop(0, g(38));
  sk.addColorStop(1, g(150));
  c.fillStyle = sk;
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < 11; i++) {
    const bx = w * (i / 11) - w * 0.01,
      bh = h * (0.28 + r() * 0.4);
    c.fillStyle = g(52 + r() * 55);
    c.fillRect(bx, h * 0.8 - bh, w * 0.1, bh);
    c.fillStyle = "rgba(255,255,255,.22)";
    for (let wy = h * 0.8 - bh + 8; wy < h * 0.78; wy += h * 0.045) for (let wx = bx + 5; wx < bx + w * 0.095; wx += w * 0.02) if (r() < 0.55) c.fillRect(wx, wy, 3, 4);
  }
  const gg = c.createLinearGradient(0, h * 0.78, 0, h);
  gg.addColorStop(0, g(130));
  gg.addColorStop(1, g(20));
  c.fillStyle = gg;
  c.fillRect(0, h * 0.78, w, h * 0.22);
  c.strokeStyle = "rgba(0,0,0,.35)";
  c.lineWidth = 1;
  for (let i = 0; i < 90; i++) {
    const cx = r() * w,
      cy = h * 0.79 + r() * h * 0.21;
    c.beginPath();
    c.ellipse(cx, cy, 10 + r() * 14, 5 + r() * 6, 0, 0, 7);
    c.stroke();
  }
  const bx = w * 0.2,
    by = h * 0.2,
    bw = w * 0.66,
    bh = h * 0.7;
  const X = (u: number) => bx + u * bw,
    Y = (v: number) => by + v * bh;
  c.fillStyle = "rgba(0,0,0,.45)";
  c.beginPath();
  c.ellipse(X(0.55), Y(0.96), bw * 0.42, bh * 0.045, 0, 0, 7);
  c.fill();
  const mg = c.createLinearGradient(bx, by, bx + bw * 0.8, by + bh);
  mg.addColorStop(0, g(250));
  mg.addColorStop(0.45, g(125));
  mg.addColorStop(1, g(16));
  c.fillStyle = mg;
  c.beginPath();
  c.moveTo(X(0.28), Y(0.3));
  c.quadraticCurveTo(X(0.42), Y(0.16), X(0.55), Y(0.28));
  c.quadraticCurveTo(X(0.78), Y(0.3), X(0.9), Y(0.4));
  c.lineTo(X(0.87), Y(0.62));
  c.lineTo(X(0.85), Y(0.95));
  c.lineTo(X(0.76), Y(0.95));
  c.lineTo(X(0.74), Y(0.66));
  c.quadraticCurveTo(X(0.56), Y(0.74), X(0.4), Y(0.66));
  c.lineTo(X(0.38), Y(0.95));
  c.lineTo(X(0.29), Y(0.95));
  c.lineTo(X(0.27), Y(0.63));
  c.lineTo(X(0.18), Y(0.63));
  c.lineTo(X(0.08), Y(0.68));
  c.lineTo(X(0.05), Y(0.57));
  c.lineTo(X(0.1), Y(0.46));
  c.lineTo(X(0.2), Y(0.38));
  c.closePath();
  c.fill();
  c.strokeStyle = g(250);
  c.lineCap = "round";
  c.lineWidth = bw * 0.022;
  c.beginPath();
  c.moveTo(X(0.14), Y(0.42));
  c.quadraticCurveTo(X(0.05), Y(0.38), X(0.07), Y(0.2));
  c.stroke();
  c.lineWidth = 2;
  c.strokeStyle = "rgba(255,255,255,.65)";
  c.beginPath();
  c.moveTo(X(0.3), Y(0.29));
  c.quadraticCurveTo(X(0.42), Y(0.18), X(0.55), Y(0.28));
  c.stroke();
};

/* Borsa salonu: ekranlar ve kalabalik */
S.floor = (c, w, h, r) => {
  c.fillStyle = g(8);
  c.fillRect(0, 0, w, h);
  const cols = 9,
    rows = 3,
    pw = w / cols,
    ph = (h * 0.5) / rows;
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      const x = i * pw + 3,
        y = j * ph + 3;
      c.fillStyle = g(30 + r() * 45);
      c.fillRect(x, y, pw - 6, ph - 6);
      c.strokeStyle = "rgba(255,255,255,.4)";
      c.strokeRect(x, y, pw - 6, ph - 6);
      for (let k = 0; k < 6; k++) {
        c.fillStyle = g(150 + r() * 100);
        c.fillRect(x + 6, y + 6 + k * ((ph - 18) / 6), (pw - 20) * (0.25 + r() * 0.6), 2.5);
      }
    }
  const gl = c.createLinearGradient(0, 0, 0, h * 0.6);
  gl.addColorStop(0, "rgba(255,255,255,.24)");
  gl.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = gl;
  c.fillRect(0, 0, w, h * 0.6);
  for (let row = 0; row < 4; row++) {
    const s = h * (0.032 + row * 0.014),
      y = h * (0.52 + row * 0.13);
    for (let x = -s; x < w + s; x += s * (2.5 + r() * 0.8)) {
      c.fillStyle = g(16 + row * 5);
      c.beginPath();
      c.ellipse(x, y + s * 1.7, s * 1.6, s * 1.3, 0, Math.PI, Math.PI * 2);
      c.rect(x - s * 1.6, y + s * 1.7, s * 3.2, h);
      c.fill();
      c.beginPath();
      c.arc(x, y, s * 0.58, 0, 7);
      c.fill();
      c.strokeStyle = "rgba(255,255,255,.28)";
      c.lineWidth = 1.5;
      c.beginPath();
      c.arc(x, y, s * 0.58, -2.4, -0.7);
      c.stroke();
      if (r() < 0.22) {
        c.strokeStyle = g(16 + row * 5);
        c.lineWidth = s * 0.5;
        c.lineCap = "round";
        c.beginPath();
        c.moveTo(x + s * 1.1, y + s * 1.2);
        c.lineTo(x + s * 1.6, y - s * 1.1);
        c.stroke();
      }
    }
  }
};

/* ---- kirmizi sis efekti (sol koseden, her kutu icin farkli) ---- */
/* [x, y, erisim, yogunluk]  x=0 hep sol kenar; y koseyi/yuksekligi belirler */
S.bankfront = S.columns;

const FOG: Record<string, number[]> = {
  TL: [0, 0, 0.82, 1],
  BL: [0, 1, 0.8, 1],
  L: [0, 0.5, 0.66, 1.05],
  LT: [0, 0.3, 0.7, 1],
  LB: [0, 0.75, 0.7, 1],
  XL: [0, 0.5, 1.05, 1.3],
};

function fogMask(w: number, h: number, r: Rnd, key: string): HTMLCanvasElement {
  const m = document.createElement("canvas");
  m.width = w;
  m.height = h;
  const x = m.getContext("2d") as Ctx;
  const f = FOG[key] || FOG.L,
    ax = f[0] * w,
    ay = f[1] * h,
    reach = f[2] * w,
    pw = f[3],
    vr = reach * (0.55 + r() * 0.35);
  const lo = ay <= 1 ? 0 : ay >= h - 1 ? -Math.PI / 2 : -Math.PI / 2;
  const hi = ay <= 1 ? Math.PI / 2 : ay >= h - 1 ? 0 : Math.PI / 2;
  const blob = (cx: number, cy: number, rad: number, a: number) => {
    const A = Math.min(1, a),
      q = x.createRadialGradient(cx, cy, 0, cx, cy, rad);
    q.addColorStop(0, "rgba(255,255,255," + A.toFixed(3) + ")");
    q.addColorStop(0.45, "rgba(255,255,255," + (A * 0.5).toFixed(3) + ")");
    q.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = q;
    x.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
  };
  blob(ax, ay, reach * 0.55, 0.95 * pw);
  for (let i = 0; i < 46; i++) {
    const d = Math.pow(r(), 1.25),
      ang = lo + (hi - lo) * r(),
      cx = ax + Math.cos(ang) * d * reach,
      cy = ay + Math.sin(ang) * d * vr,
      rad = w * (0.07 + r() * 0.2) * (1.15 - d * 0.6),
      a = (0.62 * (1 - d) + 0.06) * pw * (0.45 + r() * 0.55);
    blob(cx, cy, rad, a);
  }
  for (let i = 0; i < 9; i++) {
    const d = 0.15 + r() * 0.75,
      ang = lo + (hi - lo) * r(),
      cx = ax + Math.cos(ang) * d * reach,
      cy = ay + Math.sin(ang) * d * vr;
    x.save();
    x.translate(cx, cy);
    x.rotate((r() - 0.5) * 1.4);
    x.scale(1, 0.28 + r() * 0.25);
    blob(0, 0, w * (0.12 + r() * 0.2), (0.5 * (1 - d) + 0.08) * pw);
    x.restore();
  }
  return m;
}

let NOISE: HTMLCanvasElement | null = null;
function noiseTile(): HTMLCanvasElement {
  if (NOISE) return NOISE;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const x = c.getContext("2d") as Ctx,
    d = x.createImageData(128, 128),
    r = rng(99);
  for (let i = 0; i < d.data.length; i += 4) {
    const v = r() * 255;
    d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
    d.data[i + 3] = 255;
  }
  x.putImageData(d, 0, 0);
  NOISE = c;
  return c;
}

/* Gercek fotograf kullanmak icin: PHOTOS["podium"] = "/img/x.jpg" ya da PHOTOS["podium-41"] = "..." (tur-seed).
   Fotograf renkli kalir, kirmizi sis efekti uygulanir. */
const PHOTOS: Record<string, string> = {
  /* Trump / siyaset */
  podium: "https://imageio.forbes.com/specials-images/imageserve/69cdc567d25e0de685a4b3b2/0x0.jpg?crop=1898%2C1266%2Cx0%2Cy0%2Csafe&fit=bounds&format=jpg&height=900&width=1600",
  capitol: "https://chronicle.brightspotcdn.com/dims4/default/b4343c2/2147483647/strip/true/crop/2294x1529%2B327%2B0/resize/840x560%21/quality/90/?url=http%3A%2F%2Fchronicle-brightspot.s3.us-east-1.amazonaws.com%2F52%2F6f%2Fda52b931441bab4cf5245e56646d%2Fcapitol052820.jpg",
  summit: "https://static.euronews.com/articles/stories/03/99/02/34/1440x810_cmsv2_5fcde12a-554b-5b85-9c3d-27db36ac60ed-3990234.jpg",
  press: "https://imageio.forbes.com/specials-images/imageserve/69cdc567d25e0de685a4b3b2/0x0.jpg?crop=1898%2C1266%2Cx0%2Cy0%2Csafe&fit=bounds&format=jpg&height=900&width=1600",

  /* Bankalar ve merkez bankalari */
  bankfront: "https://assets.bwbx.io/images/users/iqjWHBFdfxIU/iJOa4oKkMmRQ/v0/-1x-1.webp",
  columns: "https://static.euronews.com/articles/stories/08/10/91/10/1200x675_cmsv2_286828e8-8c1e-50b0-a5cf-fde90c9a2ca6-8109110.jpg",

  /* Piyasalar ve kripto */
  floor: "https://cdn.imweb.me/upload/S20190804d9792b26dca27/bf1da33260889.png",
  screens: "https://cdn.imweb.me/upload/S20190804d9792b26dca27/bf1da33260889.png",
  bull: "https://media.tacdn.com/media/attractions-splice-spp-674x446/07/0b/77/de.jpg",
  coin: "https://g.foolcdn.com/editorial/images/655346/bitcoin-cryptocurrency-digital-ethereum-dollar-gold-investment-getty.jpg",
};

/* Fotoğraflar uzaktaki yayıncı/CDN adreslerinden yüklenir. Kaynakların kullanım
   koşullarını yayına almadan önce kontrol edin; editoryal görseller ticari
   kullanım için ayrıca lisans gerektirebilir. */
/* TASLAK: true iken her kutuya picsum.photos'tan rastgele (konuyla ilgisiz) foto gelir. Gercek fotolari PHOTOS'a yazinca onlar kullanilir. Internet yoksa cizim gorsel gosterilir. */
const PLACEHOLDER_PHOTOS = true;
/* Konuya gore etiketli foto (loremflickr). Etiketler sahne turune gore. Gercek foto icin PHOTOS'u kullan. */
const PHOTO_TAGS: Record<string, string> = {
  podium: "politician,podium,speech",
  capitol: "capitol,congress,government",
  summit: "summit,world leaders,meeting",
  press: "press conference,microphones",
  columns: "bank,building,columns",
  bankfront: "jpmorgan,bank,headquarters",
  bull: "wall street,bull,new york",
  floor: "stock exchange,trading floor",
  skyline: "financial district,skyscrapers",
  screens: "stock market,trading screens",
  coin: "bitcoin,cryptocurrency",
  gold: "gold bars,vault",
  ship: "container ship,port",
  chip: "microchip,semiconductor",
  pump: "oil,refinery",
  currency: "dollar,banknotes",
  turbines: "wind turbines,energy",
  crowd: "protest,crowd,workers",
};

function paintArt(cv: HTMLCanvasElement, kind: string, key: string, seed: number, w: number, h: number) {
  // Robotun haberinde "kind" doğrudan fotoğraf adresidir
  const photo = (/^https?:\/\//.test(kind) ? kind : "") || PHOTOS[kind + "-" + seed] || PHOTOS[kind] || (PLACEHOLDER_PHOTOS && PHOTO_TAGS[kind] ? "https://loremflickr.com/" + w + "/" + h + "/" + encodeURIComponent(PHOTO_TAGS[kind]) + "?lock=" + seed : "");
  if (!S[kind] && !photo) return;
  cv.width = w;
  cv.height = h;
  const c = cv.getContext("2d");
  if (!c) return;
  const r = rng(seed * 7919 + 13);
  const finish = () => {
    const m = fogMask(w, h, r, key),
      t = document.createElement("canvas");
    t.width = w;
    t.height = h;
    const tc = t.getContext("2d") as Ctx;
    tc.drawImage(cv, 0, 0);
    tc.fillStyle = "rgba(255,255,255,.1)";
    tc.fillRect(0, 0, w, h);
    tc.globalCompositeOperation = "multiply";
    tc.fillStyle = "#ff1228";
    tc.fillRect(0, 0, w, h);
    tc.globalCompositeOperation = "destination-in";
    tc.drawImage(m, 0, 0);
    c.drawImage(t, 0, 0);
    const hz = document.createElement("canvas");
    hz.width = w;
    hz.height = h;
    const hc = hz.getContext("2d") as Ctx;
    hc.fillStyle = "#f7071f";
    hc.fillRect(0, 0, w, h);
    hc.globalCompositeOperation = "destination-in";
    hc.drawImage(m, 0, 0);
    c.globalAlpha = 0.38;
    c.drawImage(hz, 0, 0);
    c.globalAlpha = 1;
    c.fillStyle = "rgba(0,0,0,.14)";
    c.fillRect(0, 0, w, h);
    c.save();
    c.globalAlpha = 0.1;
    c.globalCompositeOperation = "overlay";
    c.fillStyle = c.createPattern(noiseTile(), "repeat") as CanvasPattern;
    c.fillRect(0, 0, w, h);
    c.restore();
    const v = c.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.max(w, h) * 0.75);
    v.addColorStop(0, "rgba(0,0,0,0)");
    v.addColorStop(1, "rgba(0,0,0,.5)");
    c.fillStyle = v;
    c.fillRect(0, 0, w, h);
  };
  if (photo) {
    const im = new Image();
    im.onload = () => {
      const k = Math.max(w / im.width, h / im.height),
        iw = im.width * k,
        ih = im.height * k;
      c.fillStyle = "#000";
      c.fillRect(0, 0, w, h);
      c.drawImage(im, (w - iw) / 2, (h - ih) / 2, iw, ih);
      finish();
    };
    im.onerror = () => {
      if (S[kind]) {
        S[kind](c, w, h, r);
        finish();
      }
    };
    im.src = photo;
  } else {
    S[kind](c, w, h, r);
    finish();
  }
}

/* ------------------------------------------------------------------ */
/* grafik yardimcilari (SVG)                                            */
/* ------------------------------------------------------------------ */
let uid = 0;

function fmtNum(v: number, d: number): string {
  return v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}

function nice(min: number, max: number, n: number): number[] {
  if (max === min) {
    max += 1;
    min -= 1;
  }
  const raw = (max - min) / n,
    p = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)),
    f = raw / p,
    st = (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p;
  const a = Math.floor(min / st + 1e-9) * st,
    b = Math.ceil(max / st - 1e-9) * st,
    t: number[] = [];
  for (let v = a; v <= b + st / 2; v += st) t.push(+v.toFixed(10));
  return t;
}

function walk(seed: number, n: number, start: number, end: number, vol: number): number[] {
  const r = rng(seed),
    acc = [0];
  let v = 0;
  for (let i = 1; i < n; i++) {
    v += (r() - 0.5) * 2 * vol * Math.abs(start);
    acc.push(v);
  }
  const last = acc[n - 1];
  return acc.map((x, i) => {
    const k = i / (n - 1);
    return start + (end - start) * k + (x - last * k);
  });
}

type Series = { name: string; color: string; data: number[]; area?: boolean; w?: number; dash?: string };
type LineCfg = {
  h?: number;
  label?: string;
  x: string[];
  xs?: string[];
  xn?: number;
  series: Series[];
  min?: number;
  max?: number;
  ticks?: number;
  pre?: string;
  suf?: string;
  dec?: number;
  ydec?: number;
  vol?: number[];
  dots?: boolean;
  endDot?: boolean;
};

function lineChart(host: HTMLElement, cfg: LineCfg) {
  const W = Math.max(240, host.clientWidth || 480),
    H = cfg.h || 240;
  host.innerHTML = "";
  const svg = svgEl("svg", { width: W, height: H, viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": cfg.label || "Chart" });
  host.appendChild(svg);
  let all: number[] = [];
  cfg.series.forEach((s) => {
    all = all.concat(s.data);
  });
  let lo = cfg.min != null ? cfg.min : Math.min(...all),
    hi = cfg.max != null ? cfg.max : Math.max(...all);
  const pad = (hi - lo) * 0.08 || 1;
  if (cfg.min == null) lo -= pad;
  if (cfg.max == null) hi += pad;
  const ticks = nice(lo, hi, cfg.ticks || 4);
  lo = ticks[0];
  hi = ticks[ticks.length - 1];
  const ydec = cfg.ydec != null ? cfg.ydec : cfg.dec || 0;
  const fmt = (v: number) => (cfg.pre || "") + fmtNum(v, ydec) + (cfg.suf || "");
  const fmtTip = (v: number) => (cfg.pre || "") + fmtNum(v, cfg.dec || 0) + (cfg.suf || "");
  const labs = ticks.map(fmt),
    volH = cfg.vol ? 44 : 0;
  const m = { l: 8, r: Math.max(...labs.map((s) => s.length)) * 6.8 + 14, t: 10, b: 26 + volH };
  const pw = W - m.l - m.r,
    ph = H - m.t - m.b,
    n = cfg.x.length;
  const X = (i: number) => m.l + pw * (i / (n - 1));
  const Y = (v: number) => m.t + ph * (1 - (v - lo) / (hi - lo));
  ticks.forEach((t, i) => {
    const y = Y(t);
    svgEl("line", { x1: m.l, x2: W - m.r, y1: y, y2: y, class: "vx-gridl" }, svg);
    const tx = svgEl("text", { x: W - m.r + 8, y: y + 4, class: "vx-ytick" }, svg);
    tx.textContent = labs[i];
  });
  const xs = cfg.xs || cfg.x;
  let cnt = cfg.xn || (W < 420 ? 3 : 5);
  if (cnt > n) cnt = n;
  for (let k = 0; k < cnt; k++) {
    const idx = Math.round((k * (n - 1)) / (cnt - 1)),
      tt = svgEl(
        "text",
        { x: X(idx), y: H - 6, class: "vx-ytick", "text-anchor": k === 0 ? "start" : k === cnt - 1 ? "end" : "middle" },
        svg
      );
    tt.textContent = xs[idx];
  }
  if (cfg.vol) {
    const vmax = Math.max(...cfg.vol),
      vT = m.t + ph + 8,
      vB = m.t + ph + volH,
      bw = Math.max(1, (pw / n) * 0.7);
    cfg.vol.forEach((v, i) => {
      const bh = (v / vmax) * (vB - vT);
      svgEl("rect", { x: X(i) - bw / 2, y: vB - bh, width: bw, height: bh, fill: C.bar }, svg);
    });
  }
  const defs = svgEl("defs", undefined, svg);
  cfg.series.forEach((s) => {
    const pts = s.data.map((v, i) => X(i).toFixed(1) + "," + Y(v).toFixed(1));
    if (s.area) {
      const id = "vxga" + ++uid,
        lg = svgEl("linearGradient", { id: id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
      svgEl("stop", { offset: "0%", "stop-color": s.color, "stop-opacity": 0.3 }, lg);
      svgEl("stop", { offset: "100%", "stop-color": s.color, "stop-opacity": 0 }, lg);
      svgEl(
        "path",
        {
          d: "M" + pts.join("L") + "L" + X(n - 1).toFixed(1) + "," + (m.t + ph) + "L" + X(0).toFixed(1) + "," + (m.t + ph) + "Z",
          fill: "url(#" + id + ")",
        },
        svg
      );
    }
    const p = svgEl(
      "path",
      { d: "M" + pts.join("L"), fill: "none", stroke: s.color, "stroke-width": s.w || 2, "stroke-linejoin": "round", "stroke-linecap": "round" },
      svg
    );
    if (s.dash) p.setAttribute("stroke-dasharray", s.dash);
    if (cfg.dots)
      s.data.forEach((v, i) => {
        svgEl("circle", { cx: X(i), cy: Y(v), r: 3, fill: C.dot, stroke: s.color, "stroke-width": 1.6 }, svg);
      });
  });
  if (cfg.endDot) {
    const s0 = cfg.series[0];
    svgEl("circle", { cx: X(n - 1), cy: Y(s0.data[n - 1]), r: 9, fill: s0.color, "fill-opacity": 0.2 }, svg);
    svgEl("circle", { cx: X(n - 1), cy: Y(s0.data[n - 1]), r: 3.6, fill: s0.color }, svg);
  }
  const cross = svgEl("line", { y1: m.t, y2: m.t + ph, class: "vx-cross", visibility: "hidden" }, svg);
  const dots = cfg.series.map((s) =>
    svgEl("circle", { r: 4.2, fill: s.color, stroke: C.dot, "stroke-width": 2, visibility: "hidden" }, svg)
  );
  const tip = document.createElement("div");
  tip.className = "vx-tip";
  tip.hidden = true;
  host.appendChild(tip);
  const hit = svgEl("rect", { x: m.l, y: 0, width: pw, height: H, fill: "transparent" }, svg);
  const show = (e: PointerEvent) => {
    const b = svg.getBoundingClientRect(),
      px = (e.clientX - b.left) * (W / b.width);
    let i = Math.round(((px - m.l) / pw) * (n - 1));
    i = Math.max(0, Math.min(n - 1, i));
    cross.setAttribute("x1", String(X(i)));
    cross.setAttribute("x2", String(X(i)));
    cross.setAttribute("visibility", "visible");
    cfg.series.forEach((s, q) => {
      dots[q].setAttribute("cx", String(X(i)));
      dots[q].setAttribute("cy", String(Y(s.data[i])));
      dots[q].setAttribute("visibility", "visible");
    });
    tip.innerHTML =
      '<span class="vx-tip-x">' +
      cfg.x[i] +
      "</span>" +
      cfg.series
        .map(
          (s) =>
            '<span class="vx-tip-row"><i style="background:' +
            s.color +
            '"></i>' +
            (cfg.series.length > 1 ? s.name : "") +
            "<b>" +
            fmtTip(s.data[i]) +
            "</b></span>"
        )
        .join("");
    tip.hidden = false;
    const tw = tip.offsetWidth;
    let left = X(i) + 14;
    if (left + tw > W - 4) left = X(i) - tw - 14;
    tip.style.left = Math.max(4, left) + "px";
    tip.style.top = m.t + 4 + "px";
  };
  const hide = () => {
    cross.setAttribute("visibility", "hidden");
    dots.forEach((d) => d.setAttribute("visibility", "hidden"));
    tip.hidden = true;
  };
  hit.addEventListener("pointermove", show);
  hit.addEventListener("pointerdown", show);
  hit.addEventListener("pointerleave", hide);
}

function spark(host: HTMLElement, data: number[], color: string) {
  const W = host.clientWidth || 100,
    H = host.clientHeight || 36;
  host.innerHTML = "";
  const svg = svgEl("svg", { width: W, height: H, viewBox: "0 0 " + W + " " + H, "aria-hidden": "true" });
  host.appendChild(svg);
  const lo = Math.min(...data),
    hi = Math.max(...data),
    p = 3,
    n = data.length;
  const X = (i: number) => p + ((W - 2 * p) * i) / (n - 1);
  const Y = (v: number) => p + (H - 2 * p) * (1 - (v - lo) / (hi - lo || 1));
  const pts = data.map((v, i) => X(i).toFixed(1) + "," + Y(v).toFixed(1));
  const id = "vxsp" + ++uid,
    defs = svgEl("defs", undefined, svg),
    lg = svgEl("linearGradient", { id: id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  svgEl("stop", { offset: "0%", "stop-color": color, "stop-opacity": 0.3 }, lg);
  svgEl("stop", { offset: "100%", "stop-color": color, "stop-opacity": 0 }, lg);
  svgEl("path", { d: "M" + pts.join("L") + "L" + X(n - 1).toFixed(1) + "," + H + "L" + X(0).toFixed(1) + "," + H + "Z", fill: "url(#" + id + ")" }, svg);
  svgEl("path", { d: "M" + pts.join("L"), fill: "none", stroke: color, "stroke-width": 1.6, "stroke-linejoin": "round" }, svg);
  svgEl("circle", { cx: X(n - 1), cy: Y(data[n - 1]), r: 2.6, fill: color }, svg);
}

type BarRow = { name: string; v: number; color?: string };
function bars(host: HTMLElement, rows: BarRow[], opts: { rh?: number; label?: string; labW?: number; valW?: number; fmt: (v: number) => string }) {
  const W = Math.max(240, host.clientWidth || 480),
    rh = opts.rh || 36,
    H = rows.length * rh + 8;
  host.innerHTML = "";
  const svg = svgEl("svg", { width: W, height: H, viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": opts.label || "Bar chart" });
  host.appendChild(svg);
  const vals = rows.map((r) => r.v),
    lo = Math.min(0, ...vals),
    hi = Math.max(0, ...vals);
  const labW = opts.labW || (W < 420 ? 92 : 124),
    x0 = labW + (lo < 0 ? 44 : 0),
    x1 = W - (opts.valW || 58),
    sc = (x1 - x0) / (hi - lo || 1),
    zx = x0 + (0 - lo) * sc;
  rows.forEach((r, i) => {
    const y = 4 + i * rh,
      bh = rh * 0.48,
      t = svgEl("text", { x: 0, y: y + rh / 2 + 4, class: "vx-ytick vx-lab" }, svg);
    t.textContent = r.name;
    const bx = r.v >= 0 ? zx : zx + r.v * sc,
      bw = Math.max(1.5, Math.abs(r.v) * sc);
    svgEl("rect", { x: bx, y: y + (rh - bh) / 2, width: bw, height: bh, fill: r.color || (r.v >= 0 ? C.up : C.down) }, svg);
    const vt = svgEl(
      "text",
      { x: r.v >= 0 ? bx + bw + 7 : bx - 7, y: y + rh / 2 + 4, "text-anchor": r.v >= 0 ? "start" : "end", class: "vx-valt" },
      svg
    );
    vt.textContent = opts.fmt(r.v);
  });
  svgEl("line", { x1: zx, x2: zx, y1: 0, y2: H, class: "vx-zero" }, svg);
}

function gauge(host: HTMLElement, val: number) {
  host.innerHTML = "";
  const cx = 120,
    cy = 116,
    R = 92,
    svg = svgEl("svg", { width: 240, height: 132, viewBox: "0 0 240 132", role: "img", "aria-label": "Fear and Greed index " + val });
  host.appendChild(svg);
  const pt = (p: number, rr: number): number[] => {
    const a = Math.PI * (1 - p / 100);
    return [cx + rr * Math.cos(a), cy - rr * Math.sin(a)];
  };
  const segs: [string, number, number][] = [
    ["#ff5566", 0, 20],
    ["#ff9a62", 20, 40],
    ["#a6a4aa", 40, 60],
    ["#7fd9a8", 60, 80],
    ["#3ddc97", 80, 100],
  ];
  segs.forEach((s) => {
    const a = pt(s[1] + 1, R),
      b = pt(s[2] - 1, R);
    svgEl(
      "path",
      {
        d: "M" + a[0].toFixed(1) + "," + a[1].toFixed(1) + "A" + R + "," + R + " 0 0 1 " + b[0].toFixed(1) + "," + b[1].toFixed(1),
        fill: "none",
        stroke: s[0],
        "stroke-width": 12,
      },
      svg
    );
  });
  const n = pt(val, R - 20);
  svgEl("line", { x1: cx, y1: cy, x2: n[0].toFixed(1), y2: n[1].toFixed(1), stroke: C.white, "stroke-width": 3, "stroke-linecap": "round" }, svg);
  svgEl("circle", { cx: cx, cy: cy, r: 7, fill: C.white }, svg);
  const l = svgEl("text", { x: cx - R, y: cy + 16, class: "vx-ytick", "text-anchor": "middle" }, svg);
  l.textContent = "Fear";
  const rr = svgEl("text", { x: cx + R, y: cy + 16, class: "vx-ytick", "text-anchor": "middle" }, svg);
  rr.textContent = "Greed";
}

/* ------------------------------------------------------------------ */
/* kucuk React bilesenleri                                              */
/* ------------------------------------------------------------------ */
function Art({ kind, paint, seed, w, h, label }: { kind: string; paint: string; seed: number; w: number; h: number; label?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (ref.current) paintArt(ref.current, kind, paint, seed, w, h);
  }, [kind, paint, seed, w, h]);
  return label ? (
    <canvas ref={ref} className="vx-art" width={w} height={h} role="img" aria-label={label} />
  ) : (
    <canvas ref={ref} className="vx-art" width={w} height={h} aria-hidden="true" />
  );
}

function Thumb({ kind, paint, seed, label, w = 640, h = 480, cut = true }: { kind: string; paint: string; seed: number; label: string; w?: number; h?: number; cut?: boolean }) {
  return (
    <div className={"vx-thumb" + (cut ? " vx-cut" : "")}>
      <Art kind={kind} paint={paint} seed={seed} w={w} h={h} label={label} />
    </div>
  );
}

/* Grafik kutusu: genislik degisince ya da sig degisince yeniden cizer */
function Mount({ draw, className, sig = "" }: { draw: (host: HTMLDivElement) => void; className?: string; sig?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const drawRef = useRef(draw);
  useEffect(() => {
    drawRef.current = draw;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let lastW = 0;
    const run = (force: boolean) => {
      const w = el.clientWidth;
      if (!w) return;
      if (force || Math.abs(w - lastW) > 1) {
        lastW = w;
        drawRef.current(el);
      }
    };
    run(true);
    const ro = new ResizeObserver(() => run(false));
    ro.observe(el);
    return () => ro.disconnect();
  }, [sig]);
  return <div ref={ref} className={className} />;
}

function Brand() {
  return (
    <a className="vx-brand" href="#vx-top" aria-label="The Vexia home">
      <img className="vx-mark" src={LOGO_MARK} alt="" />
      <img className="vx-word" src={LOGO_WORD} alt="The Vexia" />
    </a>
  );
}

function Clock() {
  return (
    <span style={{ display: "inline-flex" }}>
      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <circle cx="8" cy="8" r="6.2" />
        <path d="M8 4.6V8l2.3 1.4" />
      </svg>
    </span>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true">
      <circle cx="14" cy="14" r="14" fill="currentColor" />
      <path d="M11 8.6v10.8l9-5.4z" style={{ fill: "var(--ink)" }} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* veri                                                                 */
/* ------------------------------------------------------------------ */
let NOW = Date.UTC(2026, 10, 6, 19, 45); // canlı veriyle güncellenir (applyEcoLive)
const dfmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", Object.assign({ timeZone: "Europe/Istanbul" }, o));
const F_TIME = dfmt({ hour: "2-digit", minute: "2-digit", hour12: false });
const F_DM = dfmt({ day: "numeric", month: "short" });
const F_FULL = dfmt({ day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hour12: false });
const F_Y = dfmt({ day: "numeric", month: "short", year: "numeric" });
const F_MY = dfmt({ month: "short", year: "2-digit" });
const F_WD = dfmt({ weekday: "short", day: "numeric" });

function stamps(n: number, step: number): Date[] {
  const a: Date[] = [];
  for (let i = 0; i < n; i++) a.push(new Date(NOW - (n - 1 - i) * step));
  return a;
}

type Asset = { id: string; name: string; sub: string; v: number; start: number; pre?: string; suf?: string; dec: number; d?: number; bp?: number; seed: number; vol: number };
const MK: Asset[] = [
  { id: "btc", name: "Bitcoin", sub: "BTC/USD", v: 98440, start: 92693, pre: "$", dec: 0, d: 2.31, seed: 11, vol: 0.018 },
  { id: "spx", name: "S&P 500", sub: "Index", v: 7502, start: 7298, dec: 0, d: 0.42, seed: 12, vol: 0.0045 },
  { id: "ndx", name: "Nasdaq 100", sub: "Index", v: 28230, start: 27118, dec: 0, d: 0.68, seed: 13, vol: 0.006 },
  { id: "xau", name: "Gold", sub: "USD/oz", v: 4910.4, start: 4753, pre: "$", dec: 2, d: 0.91, seed: 14, vol: 0.007 },
  { id: "brent", name: "Brent crude", sub: "USD/bbl", v: 55.04, start: 57.7, pre: "$", dec: 2, d: -1.12, seed: 15, vol: 0.012 },
  { id: "eur", name: "EUR/USD", sub: "Spot", v: 1.1584, start: 1.1538, dec: 4, d: 0.08, seed: 16, vol: 0.0017 },
  { id: "try", name: "USD/TRY", sub: "Spot", v: 48.92, start: 48.15, dec: 2, d: 0.06, seed: 17, vol: 0.0007 },
  { id: "us10", name: "US 10-year", sub: "Yield", v: 4.08, start: 4.2, suf: "%", dec: 2, bp: -3, seed: 18, vol: 0.008 },
  // Bölgeye özel varlıklar (ziyaretçinin ülkesine göre gösterilir)
  { id: "bist", name: "BIST 100", sub: "Index", v: 10852, start: 10415, dec: 0, d: 0.84, seed: 19, vol: 0.009 },
  { id: "dxy", name: "Dollar index", sub: "DXY", v: 99.2, start: 100.1, dec: 2, d: -0.12, seed: 20, vol: 0.002 },
  { id: "ftse", name: "FTSE 100", sub: "Index", v: 9712, start: 9580, dec: 0, d: 0.31, seed: 21, vol: 0.004 },
  { id: "gbp", name: "GBP/USD", sub: "Spot", v: 1.3124, start: 1.3051, dec: 4, d: 0.11, seed: 22, vol: 0.0018 },
  { id: "dax", name: "DAX", sub: "Index", v: 24130, start: 23690, dec: 0, d: 0.52, seed: 23, vol: 0.005 },
  { id: "cac", name: "CAC 40", sub: "Index", v: 8142, start: 8050, dec: 0, d: 0.27, seed: 24, vol: 0.005 },
  { id: "nikkei", name: "Nikkei 225", sub: "Index", v: 50215, start: 48730, dec: 0, d: 1.08, seed: 25, vol: 0.007 },
  { id: "jpy", name: "USD/JPY", sub: "Spot", v: 153.42, start: 151.8, dec: 2, d: 0.21, seed: 26, vol: 0.002 },
];
const assetById = (id: string) => MK.filter((m) => m.id === id)[0];

/* ------------------------------------------------------------------ */
/* BÖLGEYE GÖRE VERİLER                                                */
/* Ziyaretçinin ülkesi page.tsx'te okunur (regionData.ts).             */
/* Yeni bir bölge eklemek için aşağıdaki REGION_ECO'ya kayıt ekle.     */
/* ------------------------------------------------------------------ */
type EcoRegion = {
  local: string[];                        // piyasa şeridi ve grafik sekmelerine eklenen 2 yerel varlık
  bank: string;                           // faiz tablosunda en üste çıkan merkez bankası
  ytd?: BarRow;                           // "Year to date" listesine eklenen yerel endeks
  sectors?: boolean;                      // alttaki kayan bantta ABD sektörleri gösterilsin mi
  theme?: Theme;                          // tema bloklarının başına eklenen yerel ekonomi bloğu
};
const GLOBAL_STRIP = ["spx", "xau", "brent", "btc", "eur", "us10"];
const GLOBAL_TABS = ["spx", "xau", "brent", "eur"];
const LABEL: Record<string, string> = {
  spx: "S&P 500", ndx: "Nasdaq", xau: "Gold", brent: "Brent", eur: "EUR/USD", try: "USD/TRY", bist: "BIST 100",
  dxy: "DXY", ftse: "FTSE 100", gbp: "GBP/USD", dax: "DAX", cac: "CAC 40", nikkei: "Nikkei", jpy: "USD/JPY",
};
/* Faiz ve enflasyon: merkez bankası -> [ekonomi, kısaltma, politika faizi %, yıllık enflasyon %, sonraki toplantı] */
const BANKS: Record<string, [string, string, number, number, string]> = {
  Fed: ["United States", "Fed", 3.75, 3.0, "Dec 9–10"],
  ECB: ["Euro area", "ECB", 2.0, 2.1, "Dec 17–18"],
  BoE: ["Britain", "BoE", 3.75, 3.4, "Dec 18"],
  BoJ: ["Japan", "BoJ", 0.75, 2.6, "Dec 18–19"],
  PBoC: ["China", "PBoC", 3.0, 0.2, "Dec 22"],
  CBRT: ["Turkey", "CBRT", 31.0, 32.9, "Dec 11"],
};
const BASE_BANKS = ["Fed", "ECB", "BoE", "BoJ", "PBoC"];
const s30 = (a: Asset) => walk(a.seed, 30, a.start, a.v, a.vol);
const dir = (a: Asset) => (a.bp != null ? a.bp : a.d || 0) >= 0;
const valText = (a: Asset) => (a.pre || "") + fmtNum(a.v, a.dec) + (a.suf || "");
const chgText = (a: Asset) => {
  if (a.bp != null) return (a.bp >= 0 ? "▲ " : "▼ ") + Math.abs(a.bp) + " bp";
  const d = a.d || 0;
  return (d >= 0 ? "▲ " : "▼ ") + Math.abs(d).toFixed(2) + "%";
};

type Story = [string, string, number, string, string, string];
/* [gorsel, sis, seed, kategori, baslik, sure] */
const RAIL: Story[] = [
  ["bull", "BL", 31, "Markets", "Wall Street's rally leans on a handful of AI giants", "5 min read"],
  ["summit", "LT", 32, "Diplomacy", "Finance ministers hunt for common ground on a global tax", "6 min read"],
  ["gold", "L", 33, "Commodities", "Gold's long climb meets its first real test", "5 min read"],
];

/* Ana manset slider: [gorsel, sis, seed, kategori, baslik, aciklama, sure, tarih] */
type Hero = [string, string, number, string, string, string, string, string];
const HERO: Hero[] = [
  ["podium", "TL", 3, "Politics & economy", "Tariff threats from Washington rattle global supply chains", "Allies weigh retaliation while importers rush to stockpile goods ahead of the deadline.", "7 min read", "Nov 6th 2026"],
  ["bankfront", "BL", 4, "Central banks", "Central banks run into a wall of sticky prices", "Rate cuts are still on the table, but stubborn inflation leaves few easy moves.", "7 min read", "Nov 6th 2026"],
  ["capitol", "LB", 5, "Fiscal policy", "A budget standoff on Capitol Hill puts the bond market on edge", "Lawmakers trade blame as investors demand a higher premium to hold government debt.", "6 min read", "Nov 5th 2026"],
  ["bull", "LT", 6, "Markets", "Wall Street's rally leans on a handful of AI giants", "Index gains look broad on the surface, but a few firms are doing most of the lifting.", "6 min read", "Nov 5th 2026"],
  ["summit", "XL", 7, "Trade", "Leaders gather for a summit as the trade truce nears its deadline", "Negotiators say a deal is within reach. Markets are not yet convinced.", "8 min read", "Nov 4th 2026"],
  ["press", "TL", 8, "Central banks", "At the podium, the Fed chair keeps markets guessing", "A cautious press conference leaves traders split on whether the next move is a cut.", "5 min read", "Nov 4th 2026"],
  ["floor", "L", 9, "Markets", "Traders brace for a volatile close as yields climb", "A sharp move in Treasuries is spilling into equities, currencies and credit.", "4 min read", "Nov 3rd 2026"],
  ["bankfront", "BL", 10, "Banking", "Wall Street's biggest banks brace for tougher capital rules", "Lenders warn that higher buffers could squeeze lending just as growth slows.", "6 min read", "Nov 3rd 2026"],
  ["coin", "LB", 11, "Crypto", "Bitcoin holds its range as fund inflows return", "Spot funds have pulled in fresh money for a second week, but the breakout is still missing.", "4 min read", "Nov 2nd 2026"],
  ["ship", "LT", 12, "Trade", "Freight rates ease as shipping lines add capacity", "Cheaper container rates are good news for retailers and a worry for carriers.", "5 min read", "Nov 2nd 2026"],
];

const ST: Story[] = [
  ["podium", "BL", 41, "Politics", "Campaign promises meet the arithmetic of a ballooning deficit", "6 min read"],
  ["bankfront", "TL", 42, "Banking", "Regional lenders face a reckoning over commercial property", "6 min read"],
  ["capitol", "LB", 43, "Fiscal policy", "Congress edges toward another shutdown deadline", "5 min read"],
  ["chip", "LT", 44, "Technology", "AI spending is propping up growth. For how long?", "7 min read"],
  ["bull", "L", 45, "Markets", "Retail investors pile back into stocks as valuations stretch", "5 min read"],
  ["summit", "XL", 46, "Diplomacy", "Finance ministers seek common ground on a minimum tax", "6 min read"],
  ["press", "BL", 47, "Central banks", "Rate-cut hopes fade after a hawkish press conference", "4 min read"],
  ["floor", "TL", 48, "Markets", "Why traders are watching the yield curve again", "5 min read"],
];

type Episode = [string, string, number, string, string, string, string];
const EP: Episode[] = [
  ["podium", "TL", 51, "Will tariffs reshape the world economy?", "Our editors weigh what a new wave of trade barriers means for growth and prices", "Oct 30th 2026", "41 min"],
  ["columns", "BL", 52, "Can central banks stick the landing?", "Inflation, jobs and the long road back to normal interest rates", "Oct 23rd 2026", "38 min"],
  ["bull", "LT", 53, "Is the AI rally a bubble?", "A handful of firms now carry the market. Who blinks first?", "Oct 16th 2026", "44 min"],
  ["summit", "XL", 54, "Can Europe grow again?", "Cheaper energy, tighter budgets and a patient central bank", "Oct 9th 2026", "36 min"],
  ["capitol", "L", 55, "Who pays for the deficit?", "Politicians, bond investors and the arithmetic nobody wants to face", "Oct 2nd 2026", "39 min"],
];

let BTC = 98440; // canlı veriyle güncellenir
type RangeKey = "1D" | "1W" | "1M" | "3M" | "1Y";
const RANGES: Record<RangeKey, { n: number; step: number; chg: number; vol: number; sub: string; f: Intl.DateTimeFormat; xs: Intl.DateTimeFormat }> = {
  "1D": { n: 96, step: 900000, chg: 2.31, vol: 0.0011, sub: "Past 24 hours", f: F_FULL, xs: F_TIME },
  "1W": { n: 168, step: 3600000, chg: 4.8, vol: 0.0022, sub: "Past 7 days", f: F_FULL, xs: F_WD },
  "1M": { n: 120, step: 21600000, chg: 6.2, vol: 0.0055, sub: "Past month", f: F_FULL, xs: F_DM },
  "3M": { n: 90, step: 86400000, chg: 9.4, vol: 0.011, sub: "Past 3 months", f: F_DM, xs: F_DM },
  "1Y": { n: 104, step: 302400000, chg: 31.0, vol: 0.028, sub: "Past year", f: F_Y, xs: F_MY },
};
const RANGE_KEYS = Object.keys(RANGES) as RangeKey[];

function btcData(k: RangeKey) {
  const R = RANGES[k],
    start = BTC / (1 + R.chg / 100),
    seed = 70 + R.n,
    data = walk(seed, R.n, start, BTC, R.vol),
    rr = rng(seed + 5),
    vol: number[] = [];
  for (let i = 0; i < R.n; i++) vol.push(0.35 + rr() * 0.65 + (rr() < 0.08 ? 0.9 : 0));
  const st = stamps(R.n, R.step);
  return { data, vol, x: st.map((d) => R.f.format(d)), xs: st.map((d) => R.xs.format(d)) };
}

const BTC_KV: [string, string][] = [
  ["Market cap", "$1.96T"],
  ["24h volume", "$41.8B"],
  ["Bitcoin dominance", "58.3%"],
  ["52-week high", "$112,400"],
  ["52-week low", "$76,900"],
  ["Spot fund flows, 7 days", "+$1.2B"],
];

type CryptoRow = [string, string, string, number, number, string, number];
const CR: CryptoRow[] = [
  ["BTC", "Bitcoin", "$98,440", 2.31, 4.8, "$1.96T", 201],
  ["ETH", "Ether", "$3,612", 1.62, -0.9, "$436B", 202],
  ["SOL", "Solana", "$171.85", 3.1, 8.2, "$93B", 203],
  ["XRP", "XRP", "$2.41", -0.74, 1.1, "$144B", 204],
  ["BNB", "BNB", "$962.10", 0.38, 2.0, "$133B", 205],
  ["DOGE", "Dogecoin", "$0.172", -1.9, -3.4, "$26B", 206],
];

const CARDS = ["spx", "ndx", "xau", "brent", "eur", "try"];

const YTD: BarRow[] = [
  { name: "Gold", v: 14.2 },
  { name: "Bitcoin", v: 12.5 },
  { name: "Nasdaq 100", v: 11.8 },
  { name: "S&P 500", v: 9.6 },
  { name: "Copper", v: 8.7 },
  { name: "Dollar index", v: -3.1 },
  { name: "Brent crude", v: -9.8 },
];

const SEC: [string, number][] = [
  ["Technology", 1.2],
  ["Communication", 0.8],
  ["Consumer disc.", 0.5],
  ["Financials", 0.3],
  ["Industrials", 0.1],
  ["Health care", -0.2],
  ["Energy", -1.1],
  ["Utilities", -0.6],
];
const HEAT_CLS = ["vx-h1", "", "", "vx-h4", "", "", "", ""];

/* ------------------------------------------------------------------ */
/* CANLI VERİ: sunucu (page.tsx) piyasa verilerini getirir, sayfa      */
/* çizilmeden önce yukarıdaki sabit değerlerin yerine yazılır.          */
/* ------------------------------------------------------------------ */
const fmtBig = (n: number) =>
  n >= 1e12 ? `$${(n / 1e12).toFixed(2)}T` : n >= 1e9 ? `$${(n / 1e9).toFixed(1)}B` : n >= 1e6 ? `$${(n / 1e6).toFixed(1)}M` : `$${fmtNum(n, 0)}`;
const fmtPrice = (n: number) => `$${n >= 100 ? fmtNum(n, n >= 1000 ? 0 : 2) : n >= 1 ? n.toFixed(2) : n.toFixed(3)}`;
let ecoApplied = 0;

function applyEcoLive(eco: EcoLive | undefined) {
  if (!eco || ecoApplied === eco.now) return;
  ecoApplied = eco.now;
  NOW = eco.now;
  for (const a of MK) {
    const q = eco.quotes[a.id];
    if (!q) continue;
    a.v = q.v;
    a.start = q.start;
    if (a.bp != null) a.bp = Math.round((q.v - q.prev) * 100);
    else a.d = Math.round(((q.v - q.prev) / q.prev) * 10000) / 100;
  }
  if (eco.btc) {
    BTC = Math.round(eco.btc.price);
    for (const k of RANGE_KEYS) if (eco.btc.chg[k] != null) RANGES[k].chg = Math.round(eco.btc.chg[k] * 10) / 10;
    BTC_KV.splice(
      0,
      BTC_KV.length,
      ["Market cap", fmtBig(eco.btc.cap)],
      ["24h volume", fmtBig(eco.btc.vol)],
      ...(eco.btc.dominance != null ? [["Bitcoin dominance", `${eco.btc.dominance.toFixed(1)}%`] as [string, string]] : []),
      ["52-week high", fmtPrice(eco.btc.high52)],
      ["52-week low", fmtPrice(eco.btc.low52)]
    );
  }
  if (eco.crypto.length) {
    CR.splice(
      0,
      CR.length,
      ...eco.crypto.map((c, i) => [c.sym, c.name, fmtPrice(c.price), Math.round(c.d24 * 100) / 100, Math.round(c.d7 * 10) / 10, fmtBig(c.cap), 201 + i] as CryptoRow)
    );
  }
  // Yılbaşından bu yana getiri
  const ytdMap: Record<string, string> = { xau: "Gold", btc: "Bitcoin", ndx: "Nasdaq 100", spx: "S&P 500", copper: "Copper", dxy: "Dollar index", brent: "Brent crude" };
  for (const [id, name] of Object.entries(ytdMap)) {
    const q = eco.quotes[id];
    const row = YTD.find((r) => r.name === name);
    if (q?.ytd != null && row) row.v = Math.round(q.ytd * 10) / 10;
  }
  YTD.sort((a, b) => b.v - a.v);
}

/* Kayan ekonomi bandi: sayfadaki tum veriler (piyasalar, kripto, doviz, emtia, faiz, enflasyon, sektorler, YTD) */
type Tick = { tag: string; name: string; val: string; chg?: string; up?: boolean };
const pctTxt = (v: number, d = 2) => (v >= 0 ? "▲ " : "▼ ") + Math.abs(v).toFixed(d) + "%";
const MK_TAG: Record<string, string> = { btc: "Crypto", spx: "Equities", ndx: "Equities", bist: "Equities", ftse: "Equities", dax: "Equities", cac: "Equities", nikkei: "Equities", xau: "Commodities", brent: "Commodities", eur: "Currencies", try: "Currencies", gbp: "Currencies", jpy: "Currencies", dxy: "Currencies", us10: "Rates" };
function buildTicker(strip: Asset[], banks: [string, string, number, number, string][], ytd: BarRow[], sectors: boolean): Tick[] {
  return [
    ...strip.map((a) => ({ tag: tx(MK_TAG[a.id] || "Markets"), name: a.name, val: valText(a), chg: chgText(a), up: dir(a) })),
    ...CR.filter((r) => r[0] !== "BTC").map((r) => ({ tag: tx("Crypto"), name: r[1], val: r[2], chg: pctTxt(r[3]), up: r[3] >= 0 })),
    ...banks.map((r) => ({ tag: tx("Policy rate"), name: r[1], val: r[2].toFixed(2) + "%" })),
    ...banks.map((r) => ({ tag: tx("Inflation"), name: r[0], val: r[3].toFixed(1) + "%" })),
    ...(sectors ? SEC.map((r) => ({ tag: tx("US sector"), name: r[0], val: "", chg: pctTxt(r[1], 1), up: r[1] >= 0 })) : []),
    ...ytd.map((r) => ({ tag: tx("Year to date"), name: r.name, val: "", chg: pctTxt(r.v, 1), up: r.v >= 0 })),
  ];
}

function EcoTicker({ items }: { items: Tick[] }) {
  return (
    <div className="vx-ticker" role="region" aria-label="Economy ticker">
      <div className="vx-ticker-track">
        {[0, 1].map((k) => (
          <ul className="vx-ticker-list" key={k} aria-hidden={k === 1 ? true : undefined}>
            {items.map((t, i) => (
              <li className="vx-tk" key={i}>
                <i className="vx-tk-tag">{t.tag}</i>
                <b className="vx-tk-name">{t.name}</b>
                {t.val ? <span className="vx-num vx-tk-val">{t.val}</span> : null}
                {t.chg ? <span className={"vx-num vx-tk-chg " + (t.up ? "vx-up" : "vx-down")}>{t.chg}</span> : null}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/* Tema blokları: lead = [gorsel, sis, seed, kategori, baslik, aciklama, sure] · items = [gorsel, sis, seed, baslik, sure] */
type Theme = { key: string; title: string; lead: [string, string, number, string, string, string, string]; items: [string, string, number, string, string][] };
const THEMES: Theme[] = [
  {
    key: "central-banks",
    title: "Central banks",
    lead: ["press", "TL", 61, "Central banks", "Why the next rate cut is harder than the last", "Sticky services prices and a cooling jobs market leave policymakers with few easy choices.", "6 min read"],
    items: [
      ["bankfront", "BL", 62, "The ECB makes its quiet case for patience", "4 min read"],
      ["columns", "LT", 63, "What a weaker yen means for the Bank of Japan", "5 min read"],
      ["podium", "L", 64, "Turkey's central bank weighs the pace of easing", "5 min read"],
    ],
  },
  {
    key: "trade",
    title: "Trade",
    lead: ["ship", "LT", 65, "Trade", "Shipping lanes reroute as tariffs redraw the trade map", "Exporters chase new markets while importers rethink where they buy.", "7 min read"],
    items: [
      ["summit", "XL", 66, "Can the trade truce survive another deadline?", "5 min read"],
      ["podium", "BL", 67, "Who really pays for tariffs at the checkout", "6 min read"],
      ["ship", "TL", 68, "Ports race to automate as volumes recover", "4 min read"],
    ],
  },
  {
    key: "banking",
    title: "Banking & finance",
    lead: ["bankfront", "BL", 69, "Banking", "Big lenders brace for a tougher capital regime", "Higher buffers could squeeze lending just as growth slows.", "6 min read"],
    items: [
      ["floor", "L", 70, "Private credit's boom draws closer scrutiny", "5 min read"],
      ["bull", "LT", 71, "Why bank stocks are lagging the wider rally", "4 min read"],
      ["coin", "LB", 72, "Stablecoins edge into the payments mainstream", "5 min read"],
    ],
  },
  {
    key: "ai-economy",
    title: "The AI economy",
    lead: ["chip", "LT", 73, "Technology", "AI spending is propping up growth. Can it last?", "Data-centre investment now rivals housing as a driver of output.", "7 min read"],
    items: [
      ["screens", "L", 74, "Will AI finally lift productivity figures?", "6 min read"],
      ["bull", "BL", 75, "The handful of firms carrying the stock market", "5 min read"],
      ["chip", "TL", 76, "Chip export curbs test supply chains again", "4 min read"],
    ],
  },
];

/* Bölgeye özel ayarlar. Listede olmayan ülkeler GLOBAL sürümü görür. */
const REGION_ECO: Record<RegionKey, EcoRegion> = {
  TR: {
    local: ["bist", "try"],
    bank: "CBRT",
    ytd: { name: "BIST 100", v: 17.4 },
    theme: {
      key: "turkey",
      title: "Turkey's economy",
      lead: ["bankfront", "LT", 81, "Turkey", "Turkey's disinflation drive enters a delicate phase", "Rate cuts, wage rises and the lira will decide how fast prices cool.", "6 min read"],
      items: [
        ["floor", "BL", 82, "Why foreign investors are returning to Istanbul's stock market", "5 min read"],
        ["coin", "L", 83, "The lira's managed slide and what it means for savers", "4 min read"],
        ["ship", "TL", 84, "Exporters weigh a strong euro against rising costs", "5 min read"],
      ],
    },
  },
  US: {
    local: ["ndx", "dxy"],
    bank: "Fed",
    sectors: true,
    theme: {
      key: "us",
      title: "America's economy",
      lead: ["capitol", "LB", 85, "United States", "A cooling jobs market tests the soft-landing story", "Hiring has slowed, but layoffs remain low. The Fed is watching closely.", "6 min read"],
      items: [
        ["podium", "BL", 86, "What tariffs are doing to American prices", "5 min read"],
        ["bull", "LT", 87, "Consumers keep spending, for now", "4 min read"],
        ["capitol", "L", 88, "The deficit debate returns to Washington", "5 min read"],
      ],
    },
  },
  GB: {
    local: ["ftse", "gbp"],
    bank: "BoE",
    ytd: { name: "FTSE 100", v: 8.1 },
    theme: {
      key: "uk",
      title: "Britain's economy",
      lead: ["columns", "TL", 89, "Britain", "The Bank of England edges towards another cut", "Inflation is easing, but wage growth keeps policymakers cautious.", "6 min read"],
      items: [
        ["capitol", "BL", 90, "What the budget means for households", "5 min read"],
        ["bankfront", "LT", 91, "The City bets on a listings revival", "4 min read"],
        ["floor", "L", 92, "Why gilt yields keep the Treasury nervous", "5 min read"],
      ],
    },
  },
  EU: {
    local: ["dax", "cac"],
    bank: "ECB",
    ytd: { name: "DAX", v: 13.2 },
    theme: {
      key: "europe",
      title: "Europe's economy",
      lead: ["summit", "XL", 93, "Euro area", "Germany's spending push lifts hopes for European growth", "Defence and infrastructure plans could end years of stagnation.", "6 min read"],
      items: [
        ["bankfront", "BL", 94, "The ECB holds steady as inflation nears target", "4 min read"],
        ["chip", "LT", 95, "Can Europe build its own AI champions?", "5 min read"],
        ["ship", "L", 96, "Exporters brace for a stronger euro", "4 min read"],
      ],
    },
  },
  JP: {
    local: ["nikkei", "jpy"],
    bank: "BoJ",
    ytd: { name: "Nikkei 225", v: 19.5 },
    theme: {
      key: "japan",
      title: "Japan's economy",
      lead: ["columns", "LT", 97, "Japan", "The Bank of Japan weighs its next step away from easy money", "Wage gains and a weak yen strengthen the case for higher rates.", "6 min read"],
      items: [
        ["floor", "BL", 98, "Why Tokyo stocks keep hitting records", "5 min read"],
        ["coin", "L", 99, "What a weaker yen means for households", "4 min read"],
        ["chip", "TL", 100, "Japan bets big on chipmaking again", "5 min read"],
      ],
    },
  },
  GLOBAL: {
    local: ["ndx", "dxy"],
    bank: "Fed",
    sectors: true,
  },
};

/* Shorts videoları (dikey YouTube Shorts) */
const ECO_SHORTS = [
  { id: 1, date: "2026-11-19T08:45", title: "EU and Canada 'stronger together' - Carney speaks to EU Parliament", img: "https://i.ytimg.com/vi/WLdJh67rJIU/hqdefault.jpg", bg: "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85", embedUrl: "https://www.youtube.com/shorts/WLdJh67rJIU" },
  { id: 2, date: "2026-11-19T07:20", title: "'Send them back' chants in EU Parliament after anti-migrant bill passes", img: "https://i.ytimg.com/vi/CP1SAz_OtpE/hqdefault.jpg", bg: "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65", embedUrl: "https://www.youtube.com/shorts/CP1SAz_OtpE" },
  { id: 3, date: "2026-11-18T19:10", title: "European Parliament's Rima Hassan: I'm a target of 'political harassment'", img: "https://i.ytimg.com/vi/vFjWqlqLsiI/hqdefault.jpg", bg: "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60", embedUrl: "https://www.youtube.com/shorts/vFjWqlqLsiI" },
  { id: 4, date: "2026-11-18T15:35", title: "YouTuber Elected to EU Parliament: The Future of Politics?", img: "https://i.ytimg.com/vi/YBN9CHrkkWE/hqdefault.jpg", bg: "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60", embedUrl: "https://www.youtube.com/shorts/YBN9CHrkkWE" },
  { id: 5, date: "2026-11-18T11:00", title: "Is it true? The European Parliament on disinformation", img: "https://i.ytimg.com/vi/FhVvlVC6kjU/hqdefault.jpg", bg: "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60", embedUrl: "https://www.youtube.com/shorts/FhVvlVC6kjU" },
  { id: 6, date: "2026-11-17T22:15", title: "Euronews Albania: Lajmet kryesore", img: "https://i.ytimg.com/vi/zlel6omRx5M/hqdefault.jpg", bg: "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60", embedUrl: "https://www.youtube.com/shorts/zlel6omRx5M" },
];

const MONTHS = ["Dec 25", "Jan 26", "Feb 26", "Mar 26", "Apr 26", "May 26", "Jun 26", "Jul 26", "Aug 26", "Sep 26", "Oct 26", "Nov 26"];
const TEN = ["1M", "3M", "6M", "1Y", "2Y", "3Y", "5Y", "7Y", "10Y", "20Y", "30Y"];

// Footer: Explore listesi (3 sütuna bölünerek gösterilir)
const exploreLinks = [
  { label: "World", href: "#" },
  { label: "Politics", href: "#" },
  { label: "Tech", href: "#" },
  { label: "Sports", href: "#" },
  { label: "Lifestyle", href: "#" },
  { label: "Art-Culture", href: "#" },
  { label: "Biographies", href: "#" },
  { label: "Economy", href: "#" },
  { label: "Games", href: "#" },
  { label: "Tv-series", href: "#" },
  { label: "Tv-shows", href: "/tvshows" },
  { label: "Poetry", href: "#" },
  { label: "Gastronomy", href: "#" },
  { label: "Travel", href: "#" },
  { label: "AI", href: "#" },
  { label: "Human-Stories", href: "#" },
  { label: "Movies", href: "#" },
  { label: "Poems", href: "#" },
  { label: "Poets", href: "#" },
  { label: "The Feed", href: "#" }
];

const NAV = ["Markets", "World", "Business", "Economy", "Technology", "Politics", "Opinion", "Culture"];

const pctCell = (v: number) => (
  <td className={v >= 0 ? "vx-up" : "vx-down"}>
    {v >= 0 ? "▲ " : "▼ "}
    {Math.abs(v).toFixed(2)}%
  </td>
);

const H_BTC = () => (typeof window !== "undefined" && window.innerWidth < 640 ? 190 : typeof window !== "undefined" && window.innerWidth < 1000 ? 230 : 230);

/* ------------------------------------------------------------------ */
/* SAYFA                                                                */
/* ------------------------------------------------------------------ */
// Robotun haberini sayfadaki kutu biçimine çevir: [görsel, sis, seed, kategori, başlık, ...]
/* ---------- Dil: piyasa etiketleri sayfanın diline çevrilir (phrases.ts) ---------- */
let LANG = "en";
const tx = (t: string) => (LANG === "en" ? t : translatePhrase(t, LANG));
const ORIG = {
  mk: MK.map((m) => [m.name, m.sub]),
  label: { ...LABEL },
  banks: Object.fromEntries(Object.entries(BANKS).map(([k, v]) => [k, v[0]])),
  ytd: YTD.map((r) => r.name),
  sec: SEC.map((r) => r[0]),
  kv: BTC_KV.map((r) => r[0]),
  cr: CR.map((r) => r[1]),
};
let langApplied = "";
function applyLang(lang: string) {
  if (langApplied === lang) return;
  langApplied = lang;
  LANG = lang;
  MK.forEach((m, i) => { m.name = tx(ORIG.mk[i][0]); m.sub = tx(ORIG.mk[i][1]); });
  for (const k of Object.keys(LABEL)) LABEL[k] = tx(ORIG.label[k]);
  for (const k of Object.keys(BANKS)) BANKS[k][0] = tx(ORIG.banks[k]);
  YTD.forEach((r, i) => { r.name = tx(ORIG.ytd[i]); });
  SEC.forEach((r, i) => { r[0] = tx(ORIG.sec[i]); });
  BTC_KV.forEach((r, i) => { r[0] = tx(ORIG.kv[i]); });
  CR.forEach((r, i) => { r[1] = tx(ORIG.cr[i]); });
}
const readTime = (st: LiveStory) => `${Math.max(2, Math.round(((st.body || st.summary || "").split(/\s+/).length || 300) / 200) + 2)} ${tx("min read")}`;
const pubDate = (st: LiveStory) => new Intl.DateTimeFormat(LANG === "en" ? "en-GB" : LANG, { day: "numeric", month: "short", year: "numeric" }).format(new Date(st.publishedAt));

function liveTuple(st: LiveStory) {
  LIVE_SLUGS.set(st.title, st.slug);
  return { img: st.image || LIVE_FALLBACK_IMG, tag: storyTag(st), title: st.title, dek: firstSentence(st.summary), read: readTime(st), date: pubDate(st) };
}

export default function EconomyClient({ country, live = [], eco, shorts = [] }: { country: string; live?: LiveStory[]; eco?: EcoLive; shorts?: LiveShort[] }) {
  const lang = useLocale();
  applyLang(lang);
  // İngilizce dışındaki dillerde örnek (İngilizce) haber kutuları gösterilmez; yalnızca canlı haberler
  const keepSamples = lang === "en";
  // Piyasa verileri: sabit örnek değerlerin yerine canlı veriler
  applyEcoLive(eco);
  // Sırayla: manşet slider, yan sütun, haber listesi, konu blokları; haber biterse örnek içerik kalır
  let li = 0;
  const nextLive = () => (li < live.length ? liveTuple(live[li++]) : null);
  const LIVE = Symbol.for("vx-live");
  const mark = <X extends object>(x: X) => Object.assign(x, { [LIVE]: true });
  const isLive = (x: object) => (x as Record<symbol, boolean>)[LIVE] === true;
  const heroAll: Hero[] = HERO.map((h) => { const n = nextLive(); return n ? mark([n.img, h[1], h[2], n.tag, n.title, n.dek, n.read, n.date] as Hero) : h; });
  const heroLive = heroAll.filter(isLive);
  const heroL: Hero[] = keepSamples || !heroLive.length ? heroAll : heroLive;
  // Manşetin altındaki iki geniş kutu
  const stripL = [0, 1].map((i) => { const n = nextLive(); return n ? n : keepSamples ? [
    { img: "", tag: "Banking & finance", title: "Lenders weigh thinner margins as credit conditions tighten", art: ["bankfront", "BL", 120] as const },
    { img: "", tag: "Technology", title: "Chipmakers ride the AI boom as export curbs loom", art: ["chip", "LT", 121] as const },
  ][i] : null; }).filter(Boolean) as { img: string; tag: string; title: string; art?: readonly [string, string, number] }[];
  const railAll: Story[] = RAIL.map((x) => { const n = nextLive(); return n ? mark([n.img, x[1], x[2], n.tag, n.title, n.read] as Story) : x; });
  const railL: Story[] = keepSamples ? railAll : railAll.filter(isLive);
  const stAll: Story[] = ST.map((x) => { const n = nextLive(); return n ? mark([n.img, x[1], x[2], n.tag, n.title, n.read] as Story) : x; });
  const stL: Story[] = keepSamples ? stAll : stAll.filter(isLive);
  const fillTheme = (t: Theme): Theme | null => {
    const n = nextLive();
    const items = t.items.map((it) => { const m = nextLive(); return m ? mark([m.img, it[1], it[2], m.title, m.read] as Theme["items"][number]) : it; });
    if (!keepSamples && !n) return null;
    return {
      ...t,
      title: tx(t.title),
      lead: n ? [n.img, t.lead[1], t.lead[2], n.tag, n.title, n.dek, n.read] : t.lead,
      items: keepSamples ? items : items.filter(isLive),
    };
  };
  // Ziyaretçinin bölgesine göre veriler
  // Türkiye'ye özel bloklar yalnızca Türkçe sayfada
  const region0 = regionFor(country);
  const region = region0 === 'TR' && lang !== 'tr' ? 'GLOBAL' : region0;
  const R = REGION_ECO[region];
  const stripAssets = [...GLOBAL_STRIP, ...R.local].map(assetById);
  const tabIds = [...GLOBAL_TABS, ...R.local];
  const bankRows = [R.bank, ...BASE_BANKS.filter((b) => b !== R.bank)].slice(0, 5).map((b) => BANKS[b]);
  const ytdRows = (R.ytd ? [...YTD, R.ytd] : YTD).slice().sort((x, y) => y.v - x.v);
  const regionTheme = R.theme ? fillTheme(R.theme) : null;
  const themesL = THEMES.map(fillTheme).filter(Boolean) as Theme[];
  const themes = regionTheme ? [regionTheme, ...themesL.slice(0, 3)] : themesL;
  const ticker = buildTicker(stripAssets, bankRows, ytdRows, !!R.sectors);
  // Ekonomi Shorts'ları (yalnızca finans / kripto videoları, en fazla 50)
  const ecoShorts = useMemo(
    () =>
      shorts.length
        ? shorts.map((v, i) => ({ id: i + 1, date: v.date, title: v.title, img: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`, bg: ECO_SHORTS[i % ECO_SHORTS.length].bg, embedUrl: `https://www.youtube.com/shorts/${v.id}` }))
        : ECO_SHORTS,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [shorts]
  );

  const [glance, setGlance] = useState("spx");
  const [activeShort, setActiveShort] = useState<number | null>(null);
  const shortsRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const heroPause = useRef(false);
  const [dark, setDark] = useState(false);
  Object.assign(C, dark ? THEME_DARK : THEME_LIGHT);
  useEffect(() => {
    try {
      if (window.localStorage.getItem("vx-theme") === "dark") setDark(true);
    } catch (e) {}
  }, []);
  const setDarkMode = (n: boolean) => {
    setDark(n);
    setSlide(0);
    try {
      window.localStorage.setItem("vx-theme", n ? "dark" : "light");
    } catch (e) {}
  };
  const onHeroScroll = () => {
    const el = heroRef.current;
    if (el && el.clientWidth) setSlide(Math.round(el.scrollLeft / el.clientWidth));
  };
  const goHero = (i: number) => {
    const el = heroRef.current;
    if (!el) return;
    const n = (i + heroL.length) % heroL.length;
    el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  };
  useEffect(() => {
    if (typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      const el = heroRef.current;
      if (heroPause.current || !el || !el.clientWidth) return;
      const cur = Math.round(el.scrollLeft / el.clientWidth);
      const last = cur >= heroL.length - 1;
      el.scrollTo({ left: last ? 0 : (cur + 1) * el.clientWidth, behavior: last ? "auto" : "smooth" });
    }, 5000);
    return () => window.clearInterval(id);
  }, []);
  const scrollShorts = (dx: number) => shortsRef.current?.scrollBy({ left: dx, behavior: "smooth" });
  const ga = assetById(tabIds.includes(glance) ? glance : tabIds[0]);

  return (
    <SiteShell darkMode={dark} setDarkMode={setDarkMode} footerName="Economy Group">
    <div className={"vx" + (dark ? " vx-dark" : "")} id="vx-top">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* Büyük logonun taştığı alan (diğer kategori sayfalarıyla aynı) */}
      <div className="h-[50px] sm:h-20" />

      <main key={dark ? "dark" : "light"}>
        {/* ---------- HERO (slider) ---------- */}
        <section className="vx-wrap vx-hero-grid" aria-label="Top stories">
          <div className="vx-hero-left">
          <div className="vx-hs" role="region" aria-roledescription="carousel" aria-label="Top stories slider" onMouseEnter={() => { heroPause.current = true; }} onMouseLeave={() => { heroPause.current = false; }} onFocus={() => { heroPause.current = true; }} onBlur={() => { heroPause.current = false; }}>
            <div className="vx-hs-track" ref={heroRef} onScroll={onHeroScroll}>
              {heroL.map((s, i) => (
                <article className="vx-hs-card" key={s[4]} role="group" aria-roledescription="slide" aria-label={i + 1 + " of " + heroL.length}>
                  <Link className="vx-hs-link" href={articleHref(s[4])}>
                    <div className="vx-hs-img">
                      <Art kind={s[0]} paint={s[1]} seed={s[2]} w={909} h={494} label={s[4]} />
                      <div className="vx-hs-shade" />
                      <div className="vx-hs-copy">
                        <p className="vx-hs-eyebrow">{s[3]}</p>
                        <h2>{s[4]}</h2>
                        <p className="vx-hs-dek">{s[5]}</p>
                        <div className="vx-hs-meta">
                          <span className="vx-read">
                            <span className="vx-play">
                              <PlayIcon />
                            </span>
                            {s[6]}
                          </span>
                          <span className="vx-rec">Published on {s[7]}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
            <div className="vx-hs-ui">
              <button className="vx-arrow vx-prev" type="button" aria-label="Previous story" onClick={() => goHero(slide - 1)}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <path d="M9 2 4 7l5 5" />
                </svg>
              </button>
              <button className="vx-arrow vx-next" type="button" aria-label="Next story" onClick={() => goHero(slide + 1)}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <path d="m5 2 5 5-5 5" />
                </svg>
              </button>
              <div className="vx-hs-dots">
              {heroL.map((s, i) => (
                <button key={s[4]} type="button" aria-label={"Go to story " + (i + 1)} aria-current={i === slide} onClick={() => goHero(i)} />
              ))}
            </div>
            </div>
          </div>
          {stripL.length > 0 && (
          <div className="vx-hs-strip">
            {stripL.map((x) => (
              <div className="vx-hs-strip-item" key={x.title}>
                {x.art ? (
                  <Art kind={x.art[0]} paint={x.art[1]} seed={x.art[2]} w={454} h={170} label={x.tag} />
                ) : (
                  <img src={x.img} alt="" referrerPolicy="no-referrer" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                )}
                <Link className="vx-hs-strip-link" href={articleHref(x.title)}>
                  <div className="vx-hs-strip-copy">
                    <p className="vx-eyebrow">{x.art ? tx(x.tag) : x.tag}</p>
                    <h3>{x.title}</h3>
                  </div>
                </Link>
              </div>
            ))}
          </div>
          )}
          </div>
          <aside className="vx-rail" aria-label="More top stories">
            {railL.map((s) => (
              <Link className="vx-rail-item" key={s[4]} href={articleHref(s[4])}>
                <div>
                  <p className="vx-eyebrow">{s[3]}</p>
                  <h3>{s[4]}</h3>
                  <span className="vx-read">
                    <Clock />
                    {s[5]}
                  </span>
                </div>
                <Thumb kind={s[0]} paint={s[1]} seed={s[2]} label={s[4]} />
              </Link>
            ))}
          </aside>
        </section>

        
        {/* ---------- MARKETS STRIP ---------- */}
        <section className="vx-wrap vx-strip-wrap" id="vx-markets">
          <div className="vx-strip-head">
            <span className="vx-eyebrow"><T k={"Markets"} /></span>
            <span className="vx-note">{tx(eco ? "Live data" : "Illustrative data")} · {new Intl.DateTimeFormat(lang === "en" ? "en-GB" : lang, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Istanbul" }).format(new Date(NOW))} (UTC+3)</span>
            <Link className="vx-more" href="/markets">
              <T k={"View all markets"} /> →
            </Link>
          </div>
          <div className="vx-strip">
            {stripAssets.map((a) => (
              <div className="vx-tile" key={a.id}>
                <div className="vx-t-name">
                  {a.name}
                  <i>{a.sub}</i>
                </div>
                <div className="vx-t-val">{valText(a)}</div>
                <div className={"vx-t-chg " + (dir(a) ? "vx-up" : "vx-down")}>{chgText(a)}</div>
                <Mount className="vx-t-spark" draw={(h) => spark(h, s30(a), dir(a) ? C.up : C.down)} />
              </div>
            ))}
          </div>
        </section>

        {/* ---------- LATEST ---------- */}
        <section className="vx-wrap vx-sec" id="vx-latest">
          <div className="vx-sec-head">
            <div>
              <p className="vx-eyebrow vx-red"><T k={"Latest"} /></p>
              <h2 className="vx-sec-title"><T k={"More from Economy"} /></h2>
            </div>
            <Link className="vx-more" href={searchHref("economy")}>
              <T k={"All stories"} /> →
            </Link>
          </div>
          <div className="vx-stories">
            {stL.map((s) => (
              <article className="vx-story" key={s[4]}>
                <Link href={articleHref(s[4])}>
                  <Thumb kind={s[0]} paint={s[1]} seed={s[2]} label={s[4]} />
                  <p className="vx-eyebrow">{s[3]}</p>
                  <h3>{s[4]}</h3>
                  <span className="vx-read">
                    <Clock />
                    {s[5]}
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </section>


        {/* ---------- PİYASA ÖZETİ + FAİZ / ENFLASYON ---------- */}
        <section className="vx-wrap vx-sec" id="vx-glance">
          <div className="vx-sec-head">
            <div>
              <p className="vx-eyebrow vx-red"><T k={"Markets"} /></p>
              <h2 className="vx-sec-title"><T k={"Markets at a glance"} /></h2>
            </div>
            <p className="vx-note"><T k={"30-day charts · hover for values"} /></p>
          </div>
          <div className="vx-grid12">
            <div className="vx-c7 vx-panel">
              <div className="vx-chart-top">
                <div>
                  <p className="vx-panel-title" style={{ marginBottom: 8 }}>{ga.name} · {ga.sub}</p>
                  <div className="vx-glance-val">
                    <b>{valText(ga)}</b>
                    <span className={"vx-chg " + (dir(ga) ? "vx-up" : "vx-down")}>{chgText(ga)}</span>
                  </div>
                </div>
                <div className="vx-tabs vx-glance-tabs" role="tablist" aria-label="Choose market">
                  {tabIds.map((id) => (
                    <button key={id} type="button" role="tab" aria-selected={id === ga.id} onClick={() => setGlance(id)}>
                      {LABEL[id] || assetById(id).name}
                    </button>
                  ))}
                </div>
              </div>
              <Mount
                className="vx-chart"
                sig={ga.id}
                draw={(host) =>
                  lineChart(host, {
                    h: 170,
                    label: ga.name + " 30-day chart",
                    x: stamps(30, 86400000).map((d) => F_DM.format(d)),
                    series: [{ name: ga.name, color: dir(ga) ? C.up : C.down, data: s30(ga), area: true, w: 2 }],
                    pre: ga.pre,
                    suf: ga.suf,
                    dec: ga.dec,
                    ydec: ga.dec > 2 ? 3 : ga.dec > 0 && ga.v < 100 ? 1 : 0,
                    ticks: 4,
                    endDot: true,
                    xn: 5,
                  })
                }
              />
            </div>
            <div className="vx-c5 vx-panel vx-rates">
              <h3 className="vx-panel-title"><T k={"Rates & inflation"} /></h3>
              <div className="vx-tbl-wrap">
                <table>
                  <thead>
                    <tr>
                      <th><T k={"Economy"} /></th>
                      <th><T k={"Policy rate"} /></th>
                      <th><T k={"Inflation"} /></th>
                      <th><T k={"Next meeting"} /></th>
                    </tr>
                  </thead>
                  <tbody>
                    {bankRows.map((r) => (
                      <tr key={r[1]}>
                        <td>
                          <b>{r[0]}</b>
                          <span>{r[1]}</span>
                        </td>
                        <td>{r[2].toFixed(2)}%</td>
                        <td>{r[3].toFixed(1)}%</td>
                        <td className="vx-meet">{r[4]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="vx-note vx-rates-note"><T k={"Policy rate and consumer prices, % change on a year earlier"} /></p>
            </div>
          </div>
        </section>

        {/* ---------- TEMA BLOKLARI ---------- */}
        <section className="vx-wrap vx-sec" id="vx-themes">
          <div className="vx-themes">
            {themes.map((t) => (
              <div key={t.key}>
                <div className="vx-theme-head">
                  <h3>{t.title}</h3>
                  <Link className="vx-more" href={searchHref(t.title)}>
                    <T k={"More"} /> →
                  </Link>
                </div>
                <div className="vx-theme-body">
                  <Link className="vx-theme-lead" href={articleHref(t.lead[4])}>
                    <Thumb kind={t.lead[0]} paint={t.lead[1]} seed={t.lead[2]} label={t.lead[4]} w={640} h={400} cut={false} />
                    <p className="vx-eyebrow vx-red">{t.lead[3]}</p>
                    <h4>{t.lead[4]}</h4>
                    <p className="vx-dek">{t.lead[5]}</p>
                    <span className="vx-read">
                      <Clock />
                      {t.lead[6]}
                    </span>
                  </Link>
                  <div className="vx-theme-list">
                    {t.items.map((it) => (
                      <Link className="vx-theme-item" key={it[3]} href={articleHref(it[3])}>
                        <Thumb kind={it[0]} paint={it[1]} seed={it[2]} label={it[3]} w={200} h={200} cut={false} />
                        <div>
                          <h5>{it[3]}</h5>
                          <span className="vx-read">
                            <Clock />
                            {it[4]}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- KRİPTO + YIL BAŞINDAN BERİ ---------- */}
        <section className="vx-wrap vx-sec" id="vx-crypto">
          <div className="vx-sec-head">
            <div>
              <p className="vx-eyebrow vx-red"><T k={"Crypto & performance"} /></p>
              <h2 className="vx-sec-title"><T k={"Crypto and the year so far"} /></h2>
            </div>
          </div>
          <div className="vx-grid12">
            <div className="vx-c7 vx-panel vx-crypto">
              <h3 className="vx-panel-title"><T k={"Top crypto assets by market value"} /></h3>
              <div className="vx-tbl-wrap">
                <table>
                  <thead>
                    <tr>
                      <th><T k={"Asset"} /></th>
                      <th><T k={"Price"} /></th>
                      <th>24h</th>
                      <th>7d</th>
                      <th><T k={"Last 7 days"} /></th>
                    </tr>
                  </thead>
                  <tbody>
                    {CR.slice(0, 5).map((r) => (
                      <tr key={r[0]}>
                        <td>
                          <div className="vx-coin">
                            <span className="vx-dot">{r[0].charAt(0)}</span>
                            <div>
                              <b>{r[1]}</b>
                              <br />
                              <span>{r[0]}</span>
                            </div>
                          </div>
                        </td>
                        <td>{r[2]}</td>
                        {pctCell(r[3])}
                        {pctCell(r[4])}
                        <td>
                          <Mount className="vx-row-spark" draw={(h) => spark(h, walk(r[6], 28, 100, 100 * (1 + r[4] / 100), 0.012), r[4] >= 0 ? C.up : C.down)} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="vx-c5 vx-panel">
              <h3 className="vx-panel-title"><T k={"Year to date, by asset"} /></h3>
              <Mount
                className="vx-chart"
                draw={(host) =>
                  bars(host, ytdRows, {
                    rh: 26,
                    fmt: (v) => (v >= 0 ? "+" : "−") + Math.abs(v).toFixed(1) + "%",
                    label: "Year-to-date performance by asset",
                  })
                }
              />
            </div>
          </div>
        </section>

        {/* ---------- SHORTS VIDEO ---------- */}
        <section className="vx-wrap vx-sec" id="vx-shorts">
          <div className="vx-sec-head">
            <div>
              <p className="vx-eyebrow vx-red"><T k={"Watch"} /></p>
              <h2 className="vx-sec-title">
                <Link href={siteLinks.shorts} className="hover:text-red-600 transition-colors">Shorts</Link>
              </h2>
            </div>
            <Link className="vx-more" href={siteLinks.shorts}>
              <T k={"All videos"} /> →
            </Link>
          </div>
          <div className="relative">
            <button
              type="button"
              aria-label="Scroll left"
              onClick={() => scrollShorts(-400)}
              className="absolute -left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 hover:bg-white text-black rounded-full shadow-md flex items-center justify-center border border-gray-200 transition-all cursor-pointer"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div ref={shortsRef} className="flex gap-3 sm:gap-4 overflow-x-auto scroll-smooth pb-2" style={{ scrollbarWidth: "none" }}>
              {ecoShorts.map((v, i) => (
                <div
                  key={v.id}
                  role="button"
                  tabIndex={0}
                  aria-label={"Play: " + v.title}
                  onClick={() => setActiveShort(i)}
                  onKeyDown={(e) => { if (e.key === "Enter") setActiveShort(i); }}
                  className="flex-none w-[150px] sm:w-[220px] cursor-pointer group/card"
                >
                  <div className={`h-[240px] sm:h-[350px] relative rounded-lg overflow-hidden shadow-sm ${v.bg}`}>
                  <img src={v.img} alt={v.title} className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500 opacity-60 mix-blend-overlay" />
                  <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 space-y-2 text-white">
                    <div className="w-6 h-6 bg-white/30 rounded-full flex items-center justify-center">
                      <svg className="w-3.5 h-3.5 fill-current text-white ml-0.5" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  </div>
                  <p className={`mt-2 text-xs sm:text-sm font-semibold leading-snug line-clamp-2 text-gray-900`}>
                    {v.title}
                  </p>
                </div>
              ))}
            </div>
            <button
              type="button"
              aria-label="Scroll right"
              onClick={() => scrollShorts(400)}
              className="absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 hover:bg-white text-black rounded-full shadow-md flex items-center justify-center border border-gray-200 transition-all cursor-pointer"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </section>
      </main>

      <EcoTicker items={ticker} />
    </div>

      {/* YOUTUBE SHORTS OYNATICI (ana sayfadakiyle aynı) */}
      {activeShort !== null && (
        <ShortsModal videos={ecoShorts} startIndex={activeShort} onClose={() => setActiveShort(null)} />
      )}
    </SiteShell>
  );
}
