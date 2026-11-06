"use client";
/* eslint-disable @next/next/no-img-element, @typescript-eslint/no-unused-vars */
import { useEffect, useRef, useState, type FormEvent } from "react";

/* ============================================================
   THE VEXIA — ECONOMY PAGE  (tek dosya, page.tsx)
   Tum class isimleri "vx-" ile baslar, global stillerinizle cakismaz.
   ============================================================ */

const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;500;600;700&family=Instrument+Sans:wght@400;500;600&family=Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600&display=swap");
/* The Vexia - Economy. Tum class isimleri "vx-" ile baslar */
.vx{
  --ink:#0a0a0b; --panel:#121214; --panel-2:#19191c; --line:#26262a; --line-2:#3b3b41;
  --fg:#f3f1ee; --fg-dim:#a6a4aa; --fg-mute:#74737a;
  --red:#f7071f; --red-deep:#b30015;
  --up:#3ddc97; --down:#ff5566; --amber:#f2b84b; --blue:#62aaff;
  --serif:'Newsreader',Georgia,'Times New Roman',serif;
  --sans:'Instrument Sans',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;
  --tech:'Chakra Petch','Arial Narrow',system-ui,sans-serif;
  color-scheme:dark;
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
.vx-site-head{position:sticky;top:env(safe-area-inset-top,0px);z-index:50;background:rgba(10,10,11,.94);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.vx-head-in{display:flex;align-items:center;gap:32px;min-height:68px;flex-wrap:wrap}
.vx-brand{display:flex;align-items:center;gap:12px;flex:none;padding:10px 0}
.vx-brand .vx-mark{height:34px;width:auto}
.vx-brand .vx-word{height:13px;width:auto}
.vx-main-nav{display:flex;gap:26px;flex:1;min-width:0;overflow-x:auto;scrollbar-width:none}
.vx-main-nav::-webkit-scrollbar{display:none}
.vx-main-nav a{font:500 13px/1 var(--tech);letter-spacing:.1em;text-transform:uppercase;color:var(--fg-dim);padding:26px 0 24px;border-bottom:2px solid transparent;white-space:nowrap}
.vx-main-nav a:hover{color:var(--fg)}
.vx-main-nav a[aria-current="page"]{color:var(--fg);border-bottom-color:var(--red)}
.vx-head-actions{display:flex;align-items:center;gap:18px;margin-left:auto}
.vx-icon-btn{width:36px;height:36px;display:grid;place-items:center;color:var(--fg-dim)}
.vx-icon-btn:hover{color:var(--fg)}
.vx-pill{background:var(--fg);color:var(--ink);font:600 13px/1 var(--tech);letter-spacing:.04em;padding:10px 18px;border-radius:999px}
.vx-pill:hover{background:#fff}
.vx-login{font:500 13px/1 var(--tech);letter-spacing:.04em;color:var(--fg-dim)}
@media(max-width:1060px){
  .vx-head-in{gap:0 18px}
  .vx-main-nav{order:3;flex:1 0 100%;gap:22px;border-top:1px solid var(--line)}
  .vx-main-nav a{padding:14px 0 12px}
}
@media(max-width:520px){.vx-login{display:none}.vx-brand .vx-word{height:11px}.vx-brand .vx-mark{height:28px}}
.vx-section-head{display:flex;justify-content:space-between;align-items:flex-end;gap:20px 40px;flex-wrap:wrap;padding-block:34px 18px}
.vx-sect-title{font:500 clamp(3rem,7vw,5.6rem)/.92 var(--serif);letter-spacing:-.03em;margin-top:12px}
.vx-subnav{margin-top:24px;display:flex;gap:26px;overflow-x:auto;scrollbar-width:none;border-top:1px solid var(--line);border-bottom:1px solid var(--line);margin-bottom:22px}
.vx-subnav::-webkit-scrollbar{display:none}
.vx-subnav a{font:500 12px/1 var(--tech);letter-spacing:.12em;text-transform:uppercase;color:var(--fg-dim);padding:15px 0;white-space:nowrap}
.vx-subnav a:hover{color:var(--red)}
.vx-hero-grid{display:grid;grid-template-columns:minmax(0,909px) minmax(0,1fr);gap:0 30px;align-items:stretch}
.vx-dek{font-size:clamp(15px,1.5vw,18px);line-height:1.5;color:#d8d6d2;max-width:52ch}
.vx-play{display:inline-flex;color:var(--fg)}
.vx-play svg{display:block}
.vx-hero-left{min-width:0;display:flex;flex-direction:column;gap:20px}
.vx-hs{position:relative;min-width:0}
.vx-hs-track{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain}
.vx-hs-track::-webkit-scrollbar{display:none}
.vx-hs-card{flex:0 0 100%;scroll-snap-align:start;min-width:0;background:#171717;display:flex}
.vx-hs-link{display:flex;flex-direction:column;width:100%}
.vx-hs-img{position:relative;width:100%;aspect-ratio:909/494;background:#000;overflow:hidden;flex:none}
.vx-hs-img canvas{position:absolute;inset:0}
.vx-hs-shade{position:absolute;inset:0;background:linear-gradient(0deg,rgba(10,10,11,.9) 0%,rgba(10,10,11,.5) 36%,rgba(10,10,11,0) 66%)}
.vx-hs-copy{position:absolute;left:0;right:0;bottom:0;padding:0 30px 26px;display:flex;flex-direction:column;gap:99px;z-index:2}
.vx-hs-eyebrow{font:600 11px/1.2 var(--tech);letter-spacing:.14em;text-transform:uppercase;color:var(--fg)}
.vx-hs-card h2{font:500 clamp(1.7rem,3.3vw,3rem)/1.05 var(--serif);letter-spacing:-.02em;text-wrap:balance;max-width:20ch}
.vx-hs-dek{font-size:15px;line-height:1.45;color:#e6e4e0;max-width:56ch}
.vx-hs-meta{display:flex;align-items:center;gap:16px;margin-top:4px}
.vx-hs-card .vx-rec{font:500 11px/1.3 var(--tech);letter-spacing:.04em;color:#d8d6d2}
.vx-hs-card .vx-read{color:var(--fg)}
.vx-hs-card:hover h2{text-decoration:underline;text-decoration-color:var(--red);text-underline-offset:5px;text-decoration-thickness:2px}
.vx-hs-strip{position:relative;width:100%;aspect-ratio:909/170;background:#000;overflow:hidden;flex:none}
.vx-hs-strip canvas{position:absolute;inset:0}
.vx-hs-dots{position:absolute;right:22px;bottom:18px;display:flex;gap:5px;pointer-events:auto}
.vx-hs-ui{position:absolute;left:0;right:0;top:0;aspect-ratio:909/494;pointer-events:none;z-index:3}
.vx-hs-ui .vx-arrow{top:50%;bottom:auto;margin-top:-17px;pointer-events:auto}
.vx-hs-dots button{width:18px;height:15px;padding:6px 0;background:var(--line-2);background-clip:content-box}
.vx-hs-dots button[aria-current="true"]{background:var(--red);background-clip:content-box}
.vx-rail{display:flex;flex-direction:column}
.vx-rail-item{flex:1;display:grid;grid-template-columns:minmax(0,1fr) 150px;gap:6px 18px;align-items:center;padding:16px 0;border-bottom:1px solid var(--line)}
.vx-rail-item:first-child{padding-top:0}
.vx-rail-item:last-child{border-bottom:0;padding-bottom:0}
.vx-rail-item h3{font:500 clamp(19px,1.7vw,23px)/1.15 var(--serif);letter-spacing:-.01em;margin:8px 0 12px;text-wrap:balance}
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
  .vx-rail-item{grid-template-columns:minmax(0,1fr) 110px}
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
.vx-sec{padding-top:64px}
.vx-sec-head{display:flex;justify-content:space-between;align-items:flex-end;gap:12px 24px;flex-wrap:wrap;border-top:1px solid var(--line-2);padding-top:20px;margin-bottom:24px}
.vx-sec-title{font:500 clamp(2rem,3.6vw,3rem)/1 var(--serif);letter-spacing:-.02em;margin-top:10px}
.vx-sec-sub{max-width:56ch;color:var(--fg-dim);margin-top:10px}
.vx-grid12{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:20px}
.vx-c8{grid-column:span 8}.vx-c4{grid-column:span 4}.vx-c7{grid-column:span 7}.vx-c5{grid-column:span 5}.vx-c3{grid-column:span 3}
.vx-gap-top{margin-top:20px}
@media(max-width:1000px){.vx-c8,.vx-c4,.vx-c7,.vx-c5,.vx-c3{grid-column:1/-1}}
.vx-panel{background:var(--panel);border:1px solid var(--line);padding:22px;min-width:0}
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
.vx-tip{position:absolute;z-index:5;pointer-events:none;background:#000;border:1px solid var(--line-2);padding:8px 10px;font:500 12px/1.4 var(--tech);min-width:96px}
.vx-tip-x{display:block;color:var(--fg-dim);margin-bottom:3px;white-space:nowrap}
.vx-tip-row{display:flex;align-items:center;gap:7px;white-space:nowrap}
.vx-tip-row i{width:8px;height:8px;border-radius:50%;display:inline-block}
.vx-tip-row b{font-weight:600;margin-left:auto;padding-left:10px}
.vx-chart-top{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap;margin-bottom:14px}
.vx-px{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap}
.vx-btc-px{font:600 clamp(2rem,4vw,3rem)/1 var(--tech);font-variant-numeric:tabular-nums}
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
.vx-gauge-read{text-align:center;font:500 13px var(--tech);letter-spacing:.06em;color:var(--fg-dim);margin-top:-6px}
.vx-gauge-read b{display:block;font:600 34px/1.1 var(--tech);color:var(--fg)}
.vx-tbl-wrap{overflow-x:auto}
:where(.vx) table{width:100%;border-collapse:collapse;min-width:620px}
:where(.vx) th{font:600 11px/1 var(--tech);letter-spacing:.12em;text-transform:uppercase;color:var(--fg-mute);text-align:right;padding:0 10px 12px;border-bottom:1px solid var(--line-2);white-space:nowrap}
:where(.vx) :is(th,td):first-child{text-align:left;padding-left:0}
:where(.vx) td{padding:17px 10px;border-bottom:1px solid var(--line);text-align:right;font:500 14px var(--tech);font-variant-numeric:tabular-nums;white-space:nowrap}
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
.vx-heat{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:92px;gap:3px}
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
.vx-arrow:hover{background:#fff}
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
:where(.vx) footer{margin-top:72px;border-top:1px solid var(--line-2);padding-block:44px 56px}
.vx-foot{display:grid;grid-template-columns:minmax(0,1.6fr) repeat(3,minmax(0,1fr));gap:32px}
.vx-foot .vx-brand{padding:0 0 18px}
.vx-foot p.vx-fine{font-size:12.5px;color:var(--fg-mute);max-width:46ch}
.vx-foot h4{margin:0 0 14px;font:600 11px/1 var(--tech);letter-spacing:.14em;text-transform:uppercase;color:var(--fg-dim)}
.vx-foot ul{list-style:none;margin:0;padding:0;display:grid;gap:10px;font-size:14px;color:var(--fg-dim)}
.vx-foot ul a:hover{color:var(--fg)}
@media(max-width:800px){.vx-foot{grid-template-columns:repeat(2,minmax(0,1fr))}.vx-foot>div:first-child{grid-column:1/-1}}
.vx{background:var(--ink);color:var(--fg);font-family:var(--sans);font-size:15px;line-height:1.5;-webkit-font-smoothing:antialiased;overflow-x:clip;min-height:100vh}
.vx::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);background:var(--ink);z-index:60}
`;

export default function EconomyPage() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterMsg, setNewsletterMsg] = useState("");

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterMsg("Bültene kaydınız başarıyla oluşturuldu.");
      setNewsletterEmail("");
    }
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="vx">
        <header className="vx-site-head">
          <div className="vx-wrap vx-head-in">
            <a href="#" className="vx-brand">
              <span style={{ fontWeight: 700, fontSize: 20, letterSpacing: "0.1em" }}>THE VEXIA</span>
            </a>
            <nav className="vx-main-nav">
              <a href="#">GÜNDEM</a>
              <a href="#" aria-current="page">EKONOMİ</a>
              <a href="#">TEKNOLOJİ</a>
              <a href="#">PİYASALAR</a>
              <a href="#">POLİTİKA</a>
            </nav>
            <div className="vx-head-actions">
              <button className="vx-pill">ABONE OL</button>
            </div>
          </div>
        </header>

        <main className="vx-wrap">
          <section className="vx-section-head">
            <div>
              <span className="vx-eyebrow vx-red">KAPSANAN ALANLAR</span>
              <h1 className="vx-sect-title">Ekonomi & Finans</h1>
            </div>
            <p className="vx-dek">
              Küresel piyasalar, makroekonomi, kripto varlıklar ve veri odaklı finans analitiği.
            </p>
          </section>

          <nav className="vx-subnav">
            <a href="#">TÜMÜ</a>
            <a href="#">PİYASALAR</a>
            <a href="#">KRİPTO</a>
            <a href="#">MAKRO EKONOMİ</a>
            <a href="#">ŞİRKETLER</a>
          </nav>

          {/* Hero Section */}
          <div className="vx-hero-grid">
            <div className="vx-hero-left">
              <div className="vx-hs">
                <div className="vx-hs-track">
                  <article className="vx-hs-card">
                    <a href="#" className="vx-hs-link">
                      <div className="vx-hs-img" style={{ background: "#19191c" }}>
                        <div className="vx-hs-shade" />
                        <div className="vx-hs-copy">
                          <span className="vx-hs-eyebrow">ÖNE ÇIKAN • FED & MAKRO</span>
                          <h2>Küresel Piyasalarda Merkez Bankaları Dengesi Değişiyor</h2>
                          <p className="vx-hs-dek">
                            Enflasyon verileri ve faiz kararlarının ardından yatırımcıların güvenli liman arayışları hız kazandı.
                          </p>
                          <div className="vx-hs-meta">
                            <span className="vx-read">5 DK OKUMA</span>
                          </div>
                        </div>
                      </div>
                    </a>
                  </article>
                </div>
              </div>
            </div>

            <div className="vx-rail">
              <article className="vx-rail-item">
                <div>
                  <span className="vx-eyebrow">BORSALAR</span>
                  <h3>Wall Street Rekor Seviyeleri Test Ediyor</h3>
                  <span className="vx-read">3 DK OKUMA</span>
                </div>
              </article>
              <article className="vx-rail-item">
                <div>
                  <span className="vx-eyebrow">ENERJİ</span>
                  <h3>Petrol Fiyatlarında Arz Endişesi Yükselişte</h3>
                  <span className="vx-read">4 DK OKUMA</span>
                </div>
              </article>
              <article className="vx-rail-item">
                <div>
                  <span className="vx-eyebrow">TEKNOLOJİ</span>
                  <h3>Yapay Zeka Yatırımları Dev Şirketlerin Gelirlerini Artırdı</h3>
                  <span className="vx-read">6 DK OKUMA</span>
                </div>
              </article>
            </div>
          </div>

          {/* Piyasalar Özet Şeridi */}
          <div className="vx-strip-wrap">
            <div className="vx-strip-head">
              <span className="vx-eyebrow">CANLI PİYASA GÖSTERGELERİ</span>
              <a href="#" className="vx-more">TÜM ENDEKSLER →</a>
            </div>
            <div className="vx-strip">
              <div className="vx-tile">
                <div className="vx-t-name">BIST 100 <i>XU100</i></div>
                <div className="vx-t-val">9.842,50</div>
                <div className="vx-t-chg vx-up">+1.42%</div>
              </div>
              <div className="vx-tile">
                <div className="vx-t-name">S&P 500 <i>SPX</i></div>
                <div className="vx-t-val">5.815,20</div>
                <div className="vx-t-chg vx-up">+0.68%</div>
              </div>
              <div className="vx-tile">
                <div className="vx-t-name">BITCOIN <i>BTC/USD</i></div>
                <div className="vx-t-val">$68.420</div>
                <div className="vx-t-chg vx-down">-0.85%</div>
              </div>
              <div className="vx-tile">
                <div className="vx-t-name">ONS ALTIN <i>XAU/USD</i></div>
                <div className="vx-t-val">$2.735,10</div>
                <div className="vx-t-chg vx-up">+0.34%</div>
              </div>
            </div>
          </div>

          {/* Detay Paneli & Kripto Tablosu */}
          <section className="vx-sec">
            <div className="vx-sec-head">
              <div>
                <span className="vx-eyebrow">ANALİZ & VERİ</span>
                <h2 className="vx-sec-title">Piyasa Analitiği</h2>
              </div>
            </div>

            <div className="vx-grid12">
              <div className="vx-c8 vx-panel">
                <div className="vx-chart-top">
                  <div>
                    <span className="vx-eyebrow">BITCOIN / USD CANLI İZLEME</span>
                    <div className="vx-px">
                      <span className="vx-btc-px">$68.420</span>
                      <span className="vx-chg vx-down">-0.85% (Son 24s)</span>
                    </div>
                  </div>
                </div>
                <div style={{ padding: "40px 0", textAlign: "center", color: "var(--fg-dim)" }}>
                  [ Canlı Grafik Alanı ]
                </div>
              </div>

              <div className="vx-c4 vx-panel">
                <h3 className="vx-panel-title">ÖNE ÇIKAN DÖVİZ / EMTİA</h3>
                <dl className="vx-kv">
                  <div>
                    <dt>USD / TRY</dt>
                    <dd className="vx-num">34,250</dd>
                  </div>
                  <div>
                    <dt>EUR / TRY</dt>
                    <dd className="vx-num">37,120</dd>
                  </div>
                  <div>
                    <dt>EUR / USD</dt>
                    <dd className="vx-num">1,0835</dd>
                  </div>
                  <div>
                    <dt>BRENT PETROL</dt>
                    <dd className="vx-num">$74,50</dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>

          {/* Bülten Kayıt */}
          <section className="vx-news">
            <div className="vx-news-shade" />
            <div className="vx-news-in">
              <span className="vx-eyebrow vx-red">GÜNLÜK EKONOMİ BÜLTENİ</span>
              <h2>Piyasaları Her Sabah E-Postanızda Karşılayın</h2>
              <form onSubmit={handleNewsletter}>
                <input
                  type="email"
                  placeholder="E-posta adresiniz..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                />
                <button type="submit">KAYDOL</button>
              </form>
              {newsletterMsg && <div className="vx-news-msg">{newsletterMsg}</div>}
            </div>
          </section>
        </main>

        <footer>
          <div className="vx-wrap vx-foot">
            <div>
              <span style={{ fontWeight: 700, fontSize: 18, letterSpacing: "0.1em" }}>THE VEXIA</span>
              <p className="vx-fine">
                Bağımsız, veri odaklı finans ve ekonomi gazeteciliği platformu.
              </p>
            </div>
            <div>
              <h4>KATEGORİLER</h4>
              <ul>
                <li><a href="#">Gündem</a></li>
                <li><a href="#">Ekonomi</a></li>
                <li><a href="#">Teknoloji</a></li>
                <li><a href="#">Piyasalar</a></li>
              </ul>
            </div>
            <div>
              <h4>KURUMSAL</h4>
              <ul>
                <li><a href="#">Hakkımızda</a></li>
                <li><a href="#">İletişim</a></li>
                <li><a href="#">Kariyer</a></li>
              </ul>
            </div>
            <div>
              <h4>YASAL</h4>
              <ul>
                <li><a href="#">Gizlilik Politikası</a></li>
                <li><a href="#">Kullanım Koşulları</a></li>
                <li><a href="#">Künye</a></li>
              </ul>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
