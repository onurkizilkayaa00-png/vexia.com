"use client";
/* eslint-disable @next/next/no-img-element, @typescript-eslint/no-unused-vars */
import { useEffect, useId, useRef, useState } from "react";

const CSS = String.raw`
/* All selectors are prefixed with "sp-" so they never clash with your global styles */
.sp{--bg:#f6f7f9;--card:#fff;--ink:#0b0d12;--muted:#6b7280;--line:#e8eaee;--red:#e5182a;--dark:#08090c;--radius:14px;--wrap:1360px;
  font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;background:#fff;color:var(--ink);padding-bottom:0;min-height:100vh;-webkit-font-smoothing:antialiased}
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
.sp-logo-img{height:26px;width:auto;max-width:none}
.sp-slash{width:2px;height:22px;background:#000;transform:rotate(22deg);display:block;border-radius:1px}
.sp-navw{flex:1;min-width:0;display:flex;align-items:center;gap:8px;margin:0 56px}
.sp-nav{flex:1;min-width:0;display:flex;align-items:center;gap:4px;overflow-x:auto;scrollbar-width:none}
.sp-nav::-webkit-scrollbar{display:none}
.sp .sp-nav a{flex:none;display:inline-flex;align-items:center;gap:6px;padding:7px 10px;border-radius:999px;font-size:11.5px;font-weight:600;color:#4b5563;white-space:nowrap;transition:.2s}
.sp .sp-nav a:hover{color:#000;background:#f3f4f6}
.sp .sp-narr{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#f3f4f6;transition:.2s}
.sp .sp-narr:hover{background:#e5e7eb}
.sp-narr svg{width:14px;height:14px;stroke:#111;fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.sp-tools{display:flex;gap:18px;align-items:center}
.sp-tools svg{width:17px;height:17px;stroke:#111;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}

/* ---------- hero ---------- */
.sp-hero{position:relative;height:400px;background:var(--dark);color:#fff;overflow:hidden}
.sp-slide{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .8s ease,visibility .8s}
.sp-slide.on{opacity:1;visibility:visible}
.sp-in{position:relative;z-index:2;height:100%;display:flex;align-items:flex-end;justify-content:space-between;padding-bottom:52px}
.sp-hlink{display:block}
.sp-tag{display:inline-flex;align-items:center;gap:8px;font-size:11px;font-weight:700;letter-spacing:.05em;margin-bottom:14px;text-transform:uppercase}
.sp-tag::before{content:"";width:10px;height:13px;background:var(--red);transform:skewX(-20deg);display:block}
.sp-hero h1{font-size:40px;line-height:1.08;font-weight:700;max-width:520px;letter-spacing:-.02em}
.sp-hero .d{font-size:13px;color:#ffffffd0;max-width:330px;margin:14px 0 0;line-height:1.55}
.sp-btn{display:inline-flex;align-items:center;gap:14px;background:#fff;color:#000!important;font-weight:600;font-size:12px;padding:10px 18px;border-radius:8px}
.sp-score{width:310px;margin-right:6px}
.sp-score .t{font-size:13px;font-weight:600;margin-bottom:14px}
.sp-score .row{display:flex;align-items:center;gap:16px}
.sp-score .n{font-size:38px;font-weight:700;display:flex;align-items:center;gap:12px}
.sp-score .n small{font-size:11px;font-weight:500;color:#ffffffaa}
.sp-score .m{font-size:11px;color:#ffffffbb;margin-top:12px;padding-left:76px;line-height:1.7}
/* ---- hero photo: sharp centre + mirrored, softened sides ---- */
.sp-hp{position:absolute;inset:0;overflow:hidden;background:#000;--fw:min(100%,1150px)}
.sp-hstage{position:absolute;top:0;bottom:0;left:50%;width:var(--fw);transform:translateX(-50%)}
.sp-hmain,.sp-hmir{position:absolute;top:0;height:100%;width:100%}
.sp-hmain img,.sp-hmir img{display:block;width:100%;height:100%;object-fit:cover;object-position:center top}
.sp-hmir{z-index:0}.sp-hmain{position:absolute;z-index:1}
.sp-hmir.l{right:calc(100% - 10px);transform:scaleX(-1)}
.sp-hmir.r{left:calc(100% - 10px);transform:scaleX(-1)}
.sp-hmir img{filter:blur(3px) saturate(1.05)}
.sp-hshade{position:absolute;inset:0;z-index:1;pointer-events:none;background:
 linear-gradient(0deg,rgba(0,0,0,.55) 0%,rgba(0,0,0,0) 30%),
 linear-gradient(90deg,rgba(0,0,0,.7) 0%,rgba(0,0,0,0) 52%),
 linear-gradient(270deg,rgba(0,0,0,.7) 0%,rgba(0,0,0,0) 52%),
 linear-gradient(90deg,rgba(0,0,0,.97) 0%,rgba(0,0,0,.82) calc(50% - var(--fw)/2),rgba(0,0,0,0) calc(50% - var(--fw)/2 + 300px),rgba(0,0,0,0) calc(50% + var(--fw)/2 - 300px),rgba(0,0,0,.82) calc(50% + var(--fw)/2),rgba(0,0,0,.97) 100%)}
.sp-hlogo{display:flex;flex-direction:column;align-items:center;gap:12px;margin-right:56px;align-self:center;margin-bottom:-52px;filter:drop-shadow(0 6px 24px rgba(0,0,0,.6))}
.sp-hlogo span{font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase}
.sp .sp-harr{position:absolute;z-index:6;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:0;display:grid;place-items:center;background:none;border:0;color:#fff;transition:.2s;filter:drop-shadow(0 2px 6px rgba(0,0,0,.7))}
.sp .sp-harr:hover{background:none;color:#fff;transform:translateY(-50%) scale(1.18)}
.sp .sp-harr.l{left:18px}.sp .sp-harr.r{right:18px}
.sp .sp-harr svg{width:30px;height:30px;stroke:currentColor;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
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
.sp-sec{margin:64px 0 18px;font-size:22px;font-weight:700;letter-spacing:-.01em;display:flex;align-items:center;justify-content:space-between}
.sp-sec a{font-size:11px;font-weight:600;color:var(--muted)}

/* ---------- top stories ---------- */
.sp-divider{height:1px;background:var(--line);margin-top:44px}
.sp-ts{display:grid;grid-template-columns:minmax(0,1.9fr) minmax(0,.8fr) minmax(0,.95fr);gap:24px;align-items:stretch;margin-top:28px}
.sp-feat{position:relative;height:370px;border-radius:0;overflow:hidden;color:#fff}
.sp-fs{position:absolute;inset:0;opacity:0;transition:opacity .6s}
.sp-fs.on{opacity:1}
.sp-fs::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#000e 0%,#0006 45%,#0000 75%)}
.sp-feat .cap{position:absolute;z-index:2;left:26px;right:80px;bottom:44px}
.sp-feat h3{font-size:30px;line-height:1.1;margin:10px 0;font-weight:700}
.sp-feat .cap p{font-size:12px;color:#ffffffcc;max-width:380px;line-height:1.5}
.sp-feat .meta{position:absolute;z-index:2;left:26px;bottom:20px;font-size:11px;color:#ffffffcc;display:flex;gap:18px}
.sp-feat .ctr{position:absolute;z-index:3;right:22px;bottom:20px;font-size:11px}
.sp .sp-arr{position:absolute;z-index:3;top:50%;transform:translateY(-50%);width:38px;height:38px;border-radius:0;border:0;display:grid;place-items:center;background:none;transition:.2s;filter:drop-shadow(0 2px 6px rgba(0,0,0,.7))}
.sp .sp-arr.l{left:22px}.sp .sp-arr.r{right:22px}
.sp .sp-arr:hover{transform:translateY(-50%) scale(1.18)}
.sp .sp-arr svg{width:28px;height:28px;stroke:#fff;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.sp-list{display:flex;flex-direction:column;gap:14px;height:370px}
.sp-li{flex:1;min-height:0;display:flex;gap:16px;background:none;border:0;padding:0;border-radius:0;align-items:stretch}
.sp-li .tx{display:flex;flex-direction:column;justify-content:center;min-width:0}
.sp-li .th{position:relative;width:122px;height:100%;flex:none;overflow:hidden;border-radius:0}
.sp-li small{font-size:9px;font-weight:700;color:var(--red);letter-spacing:.05em;text-transform:uppercase}
.sp-li h4{font-size:15px;line-height:1.25;font-weight:600;margin:3px 0 0;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.sp-li span{font-size:11px;color:var(--muted)}

/* standings */
.sp-st{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:16px 16px 12px;box-shadow:0 6px 24px #0000000a;display:flex;flex-direction:column;height:370px}
.sp-st .top{position:relative}
.sp-dd{font-weight:700;font-size:14px;display:inline-flex;align-items:center;gap:8px;cursor:pointer}
.sp-dd svg{width:12px;height:12px;stroke:#000;fill:none;stroke-width:2.5}
.sp-menu{position:absolute;top:30px;left:0;background:#fff;border:1px solid var(--line);border-radius:10px;box-shadow:0 14px 32px #0002;padding:6px;z-index:10;min-width:190px}
.sp-menu button{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:8px 10px;font-size:12px;font-weight:500;border-radius:7px}
.sp-menu button:hover{background:var(--bg)}
.sp-tabwrap{display:flex;align-items:stretch;gap:6px;margin:2px 0 6px}
.sp .sp-tarr{flex:none;width:18px;display:grid;place-items:center;border-bottom:1px solid var(--line);color:#111;transition:.2s}
.sp .sp-tarr:hover{color:var(--red)}
.sp .sp-tarr:disabled{opacity:.2;cursor:default;color:#111}
.sp .sp-tarr svg{width:14px;height:14px;stroke:currentColor;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;margin-bottom:6px}
.sp-tabs{flex:1;min-width:0;display:flex;gap:16px;margin:0;border-bottom:1px solid var(--line);font-size:11px;color:var(--muted);font-weight:500;overflow-x:auto;scrollbar-width:none}
.sp-tabs button{display:inline-flex;align-items:center;gap:6px;padding-bottom:8px;border-bottom:2px solid transparent;margin-bottom:-1px;white-space:nowrap}
.sp-tabs button.on{color:var(--red);border-color:var(--red);font-weight:700}
.sp-tbl{flex:1;min-height:0;display:flex}
.sp-st table{width:100%;height:100%;font-size:12px;display:flex;flex-direction:column;border-collapse:collapse}
.sp-st thead{display:block}
.sp-st tbody{display:flex;flex-direction:column;flex:1;min-height:0}
.sp-st tr{display:grid;grid-template-columns:20px minmax(0,1fr) 22px 22px 22px 22px 34px 32px;align-items:center}
.sp-st tbody tr{flex:1;border-top:1px solid #f1f2f4}
.sp-st th{font-weight:500;color:var(--muted);text-align:center;padding:8px 0;font-size:11px}
.sp-st td{padding:0;text-align:center}
.sp-st td,.sp-st th{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sp-st th:nth-child(2),.sp-st td:nth-child(2){text-align:left}
.sp-st .club{display:flex;align-items:center;gap:8px;font-weight:600}
.sp-st .pts{font-weight:800}
.sp .sp-full{display:block;margin:8px 0 0;text-align:center;font-size:12px;font-weight:700;color:#111}
.sp .sp-full:hover{color:var(--red)}

/* ---------- shorts ---------- */
.sp-shwrap{position:relative}
.sp-shorts{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:6px 0 10px;-webkit-overflow-scrolling:touch}
.sp-shorts::-webkit-scrollbar{display:none}
.sp .sp-sarr{position:absolute;top:50%;transform:translateY(-50%);z-index:5;width:28px;height:46px;border-radius:0;background:none;color:#000;border:0;box-shadow:none;display:grid;place-items:center;transition:.2s}
.sp .sp-sarr:hover{background:none;color:var(--red)}
.sp .sp-sarr.l{left:-28px}.sp .sp-sarr.r{right:-28px}
.sp .sp-sarr svg{width:26px;height:26px;stroke:currentColor;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.sp-sh{position:relative;flex:0 0 calc((100% - 60px)/4);scroll-snap-align:start;aspect-ratio:9/14;border-radius:var(--radius);overflow:hidden;color:#fff;display:block;transition:.3s}
.sp .sp-sh{color:#fff}
.sp-sh:hover{transform:translateY(-4px)}
.sp-sh::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#000f 0%,#000a 30%,#0000 62%)}
.sp-sh .play{position:absolute;z-index:2;top:16px;right:16px;width:36px;height:36px;border-radius:50%;background:#0007;backdrop-filter:blur(6px);display:grid;place-items:center;border:1px solid #fff5}
.sp-sh .play svg{width:12px;height:12px;fill:#fff}
.sp-sh .dur{position:absolute;z-index:2;top:22px;left:16px;font-size:10px;font-weight:700;background:var(--red);padding:3px 8px;border-radius:5px}
.sp-sh .cap{position:absolute;z-index:2;left:20px;right:20px;bottom:20px}
.sp-sh small{font-size:12px;font-weight:700;letter-spacing:.08em;color:#ffffffdd}
.sp-sh h4{font-size:22px;line-height:1.2;font-weight:700;margin:8px 0}
.sp-sh p{font-size:14px;color:#ffffffdd;line-height:1.45}

/* ---------- middle ---------- */
.sp-mid{display:grid;grid-template-columns:minmax(0,2.2fr) minmax(0,1fr);gap:20px;margin-top:44px;align-items:stretch}
.sp-left{display:flex;flex-direction:column}
.sp-f1{position:relative;border-radius:var(--radius);overflow:hidden;color:#fff;min-height:170px;display:flex;align-items:center;padding:0 30px;background:#0b0d12}
.sp-f1::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#000 0%,#000c 40%,#0000 85%)}
.sp-f1 .tx{position:relative;z-index:2}
.sp-f1 h3{font-size:28px;margin:8px 0 6px;font-weight:700}
.sp-f1 p{font-size:14px;color:#ffffffcc;margin-bottom:14px}
.sp-f1 .sp-btn{padding:8px 14px;font-size:11px}
.sp-cd{position:absolute;z-index:2;right:30px;top:50%;transform:translateY(-50%);display:flex;gap:10px;text-align:center}
.sp-cd div{background:#ffffff18;backdrop-filter:blur(8px);border:1px solid #ffffff30;border-radius:10px;padding:10px 12px;min-width:58px}
.sp-cd b{font-size:22px;display:block}
.sp-cd span{font-size:9px;color:#ffffffaa;text-transform:uppercase;letter-spacing:.06em}
.sp-world{display:grid;grid-template-columns:repeat(4,1fr);gap:22px 16px;flex:1;align-content:start}
.sp-wc{background:none;border:0;border-radius:0;overflow:visible;display:flex;flex-direction:column;gap:10px;transition:.25s}
.sp-wc:hover{transform:translateY(-3px)}
.sp-wc .im{position:relative;aspect-ratio:16/10;border-radius:10px;overflow:hidden;flex:none}
.sp-wc .tx{padding:0}
.sp-wc h5{font-size:15px;line-height:1.3;margin:0;font-weight:700}

/* today's matches */
.sp-match{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:18px 18px 6px;display:flex;flex-direction:column}
.sp-match .mh{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:14px}
.sp-match h4{font-size:17px;font-weight:700}
.sp-match .mh a{font-size:11px;font-weight:600;color:var(--muted)}
.sp-cats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-bottom:4px}
.sp-cats button{display:flex;align-items:center;justify-content:center;gap:5px;padding:9px 2px;border-radius:8px;border:1px solid var(--line);font-size:11px;font-weight:600;color:#4b5563;white-space:nowrap;min-width:0}
.sp-cats button.on{background:#0b0d12;color:#fff;border-color:#0b0d12}
.sp-cats .ic{font-size:13px;line-height:1}
.sp-mrows{display:flex;flex-direction:column;flex:1}
.sp-mr{flex:1;min-height:52px;display:grid;grid-template-columns:44px minmax(0,1fr) 84px;gap:8px;align-items:center;border-top:1px solid #eef0f2;padding:6px 0}
.sp-mr:first-child{border-top:0}
.sp-mr .tm{display:flex;flex-direction:column;align-items:center;gap:4px}
.sp-mr .tm b{font-size:12px;font-weight:700}
.sp-mr .tt{display:flex;flex-direction:column;gap:6px;min-width:0;width:150px;max-width:100%;margin:0 auto}
.sp-mr .tt div{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:600;min-width:0}
.sp-mr .tt span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sp-mr .tv{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font-size:10px;font-weight:600;color:#6b7280;text-align:center;line-height:1.2}
.sp-mr .tv svg{width:12px;height:12px;stroke:#9ca3af;fill:none;stroke-width:2;flex:none}

/* ---------- footer ---------- */
.sp-foot{margin-top:64px;background:#08090c;color:#9ca3af;padding-top:56px;font-size:13px}
.sp-ft{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr 1.5fr;gap:40px;padding-bottom:44px}
.sp-flogo{height:28px;width:auto;max-width:none;filter:brightness(0) invert(1)}
.sp-fabout p{margin:16px 0 20px;line-height:1.7;max-width:300px}
.sp-soc{display:flex;gap:10px}
.sp-soc a{width:36px;height:36px;border-radius:50%;border:1px solid #ffffff26;display:grid;place-items:center;transition:.2s}
.sp .sp-soc a:hover{background:#e5182a;border-color:#e5182a}
.sp-soc svg{width:16px;height:16px;stroke:#fff;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.sp-foot h5{display:flex;align-items:center;gap:9px;color:#fff;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;margin-bottom:18px}
.sp-foot h5::before{content:"";width:8px;height:12px;background:var(--red);transform:skewX(-20deg);display:block}
.sp-foot ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:11px}
.sp .sp-foot li a{transition:.2s}
.sp .sp-foot li a:hover{color:#fff;padding-left:4px}
.sp-fnl p{line-height:1.6;margin:0 0 14px}
.sp-fnl form{display:flex;gap:8px}
.sp-foot input{flex:1;min-width:0;height:40px;padding:0 14px;border-radius:10px;border:1px solid #ffffff26;background:#ffffff0f;color:#fff;font:inherit;font-size:13px;outline:none}
.sp-foot input::placeholder{color:#6b7280}
.sp-foot input:focus{border-color:#ffffff66}
.sp .sp-foot form button{height:40px;padding:0 16px;border-radius:10px;background:var(--red);color:#fff;font-size:12.5px;font-weight:700;transition:.2s}
.sp .sp-foot form button:hover{background:#c8101f}
.sp-fbar{border-top:1px solid #ffffff1a;padding:20px 0 76px;display:flex;justify-content:space-between;gap:12px;font-size:12px;color:#6b7280}

/* ---------- live ticker ---------- */
.sp-live{position:fixed;left:0;right:0;bottom:0;z-index:50;height:56px;background:#262e40;color:#fff;display:flex;align-items:center;border-top:1px solid #ffffff26}
.sp-live .lb{flex:none;height:100%;display:flex;align-items:center;gap:10px;padding:0 24px;font-size:11px;font-weight:800;letter-spacing:.08em;background:#262e40;position:relative;z-index:2;box-shadow:12px 0 16px #262e40}
.sp-live .lb::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--red);animation:spblink 1.2s infinite}
@keyframes spblink{50%{opacity:.25}}
.sp-mq{flex:1;overflow:hidden}
.sp-track{display:flex;gap:14px;width:max-content;animation:sprun 55s linear infinite}
.sp-mq:hover .sp-track{animation-play-state:paused}
@keyframes sprun{to{transform:translateX(-50%)}}
.sp-lm{display:flex;align-items:center;gap:10px;padding:7px 16px;border:1px solid #ffffff3a;border-radius:10px;font-size:11px;font-weight:600;white-space:nowrap}
.sp-lm b{font-size:13px;margin:0 2px}
.sp-lm s{text-decoration:none;color:#ff4d5d;font-size:10px}

/* ---------- today's matches ---------- */
.sp-tmwrap{margin-top:22px}
.sp-tmbox{background:#fff;border:1px solid var(--line);border-radius:18px;box-shadow:0 8px 28px #0000000f}
.sp-tmh{position:relative;display:flex;align-items:center;gap:18px;padding:12px 20px 2px}
.sp-tmt{display:flex;align-items:center;gap:10px;flex:none;font-size:15px;font-weight:800;text-transform:uppercase;letter-spacing:.01em;white-space:nowrap}
.sp-tmt svg{width:24px;height:24px;stroke:var(--red);fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.sp-pills{flex:1;min-width:0;display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;padding:2px 0}
.sp-pills::-webkit-scrollbar{display:none}
.sp .sp-pills button,.sp .sp-tmh>button{flex:none;display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:999px;background:#f3f4f6;font-size:12.5px;font-weight:600;color:#111;white-space:nowrap;transition:.2s}
.sp .sp-pills button:hover,.sp .sp-tmh>button:hover{background:#e5e7eb}
.sp .sp-pills button.on,.sp .sp-tmh>button.on{background:#0b0d12;color:#fff}
.sp-pills svg,.sp-tmh>button svg{width:12px;height:12px;stroke:currentColor;fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.sp-tmmenu{position:absolute;z-index:30;right:20px;top:calc(100% - 2px);min-width:230px;background:#fff;border:1px solid var(--line);border-radius:12px;box-shadow:0 14px 32px #0002;padding:6px;display:flex;flex-direction:column}
.sp .sp-tmmenu button{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:9px 10px;font-size:12.5px;font-weight:600;border-radius:8px}
.sp .sp-tmmenu button:hover{background:var(--bg)}
.sp .sp-tmmenu button.on{background:#0b0d12;color:#fff}
.sp-tmrow{display:flex;align-items:center;padding:2px 0 10px}
.sp-tmpad{flex:none;width:52px;display:grid;place-items:center}
.sp .sp-tmarr{width:34px;height:34px;border-radius:50%;background:#f1f2f4;display:grid;place-items:center;transition:.2s}
.sp .sp-tmarr:hover{background:#e5e7eb}
.sp-tmarr svg{width:16px;height:16px;stroke:#111;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.sp-tmtrack{flex:1;min-width:0;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.sp-tmtrack::-webkit-scrollbar{display:none}
.sp-tmcard{flex:0 0 33.3333%;scroll-snap-align:start;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:12px;padding:8px 20px;border-left:1px solid var(--line);transition:.2s}
.sp-tmcard:first-child{border-left:0}
.sp-tmcard:hover{background:#fafbfc}
.sp-tmcard .side{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;font-size:12px;font-weight:600;line-height:1.2;min-width:0}
.sp-tmcard .time{display:flex;flex-direction:column;align-items:center;gap:2px}
.sp-tmcard .time small{font-size:10px;color:var(--muted);font-weight:600;max-width:96px;text-align:center;line-height:1.2}
.sp-tmcard .time b{font-size:15px;font-weight:700}

/* ---------- sports blocks ---------- */
.sp-blks{margin-top:14px}
.sp-blk{margin-top:30px;border:1px solid var(--line);border-radius:20px;padding:26px 26px 28px;background:#fff}
.sp-bh{display:flex;align-items:center;justify-content:space-between;gap:16px}
.sp-blk h2{display:flex;align-items:center;gap:12px;font-size:28px;line-height:1;font-weight:800;letter-spacing:.01em;text-transform:uppercase}
.sp-blk h2::before{content:"";width:11px;height:24px;background:var(--red);transform:skewX(-20deg);display:block;flex:none}
.sp-bh>a{font-size:12px;font-weight:600;color:var(--muted);white-space:nowrap}
.sp-bh>a:hover{color:var(--red)}
.sp-chips{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:16px 0 20px}
.sp-chips::-webkit-scrollbar{display:none}
.sp-chips a{flex:none;padding:6px 13px;border:1px solid var(--line);border-radius:999px;font-size:11px;font-weight:600;color:#4b5563;background:#fff;transition:.2s}
.sp-chips a:hover{border-color:#111;color:#111}
.sp-bg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:22px;align-items:stretch}
.sp-mg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 16px;align-content:start}
.sp-mt{display:flex;flex-direction:column;gap:8px;transition:.25s}
.sp-mt:hover{transform:translateY(-3px)}
.sp-mt .im{position:relative;aspect-ratio:16/10;border-radius:12px;overflow:hidden;flex:none}
.sp-mt small,.sp-bigt .sp-lbl{font-size:10px;font-weight:700;color:var(--red);letter-spacing:.05em;text-transform:uppercase}
.sp-mt h4{font-size:15px;line-height:1.28;font-weight:700}
.sp-mt span{font-size:11px;color:var(--muted)}
.sp-bigt{display:flex;flex-direction:column;gap:12px;transition:.25s}
.sp-bigt:hover{transform:translateY(-3px)}
.sp-bigt .im{position:relative;flex:1;min-height:260px;border-radius:14px;overflow:hidden}
.sp-bigt .tx{display:flex;flex-direction:column;gap:6px}
.sp-bigt h3{font-size:26px;line-height:1.15;font-weight:700;letter-spacing:-.01em}
.sp-bigt .tx span{font-size:11px;color:var(--muted)}

/* ---------- responsive ---------- */
@media(max-width:1100px){
  .sp-ts{grid-template-columns:1fr 1fr}.sp-feat{grid-column:1/-1}.sp-list,.sp-st{height:auto}.sp-li{min-height:84px}.sp-st tbody tr{min-height:40px}
  .sp-sh{flex-basis:calc((100% - 20px)/2)}.sp-mid{grid-template-columns:1fr}.sp-world{grid-template-columns:repeat(2,1fr)}
  .sp-score{display:none}.sp-hlogo{display:none}
}
@media(max-width:640px){
  .sp-sh{flex-basis:72%}
  .sp-hero h1{font-size:28px}.sp .sp-harr{width:36px;height:36px}.sp .sp-harr.l{left:8px}.sp .sp-harr.r{right:8px}.sp-ts{grid-template-columns:1fr}
    .sp-cd{display:none}.sp-wrap{padding:0 16px}.sp .sp-sarr{display:none}
}

@media(max-width:768px){
  .sp{overflow-x:clip}
  .sp .sp-wrap{padding-left:16px;padding-right:16px}
  .sp-ts>*,.sp-mid>*,.sp-left,.sp-match,.sp-st{min-width:0}

  /* header */
  .sp .sp-bar{height:auto}
  .sp .sp-logo-img{height:22px}
  .sp .sp-tools{gap:14px}

  /* HERO: ince, yatay; sagdan sola kaydirilabilir */
  .sp .sp-hero{height:260px;touch-action:pan-y}
  .sp .sp-hp{--fw:100%}
  .sp .sp-hstage{width:100%;left:0;transform:none}
  .sp .sp-hmir{display:none}
  .sp .sp-hmain img{object-position:center 25%}
  .sp .sp-hshade{background:linear-gradient(0deg,rgba(0,0,0,.92) 0%,rgba(0,0,0,.55) 42%,rgba(0,0,0,.05) 75%),linear-gradient(180deg,rgba(0,0,0,.3) 0%,rgba(0,0,0,0) 25%)}
  .sp .sp-in{align-items:flex-end;justify-content:flex-start;padding:0 16px 36px}
  .sp .sp-in>div:first-child{width:100%;max-width:100%}
  .sp .sp-hero h1{font-size:22px;line-height:1.15;max-width:100%}
  .sp .sp-hero .d{max-width:100%;font-size:12px;margin:6px 0 0;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}
  .sp .sp-hero .sp-btn{padding:8px 14px;font-size:11px;gap:10px}
  .sp .sp-tag{margin-bottom:8px;font-size:10.5px}
  .sp .sp-hlogo{display:flex;position:absolute;top:12px;right:16px;margin:0;z-index:3}
  .sp .sp-hlogo img,.sp .sp-hlogo .sp-badge{width:38px!important;height:38px!important}
  .sp .sp-dots{left:16px;bottom:16px}
  .sp .sp-dots button{width:16px}
  /* oklar: alttaki manset gibi dikey ortada, iki yanda */
  .sp .sp-harr{top:50%;bottom:auto;transform:translateY(-50%);width:32px;height:32px}
  .sp .sp-harr:hover{transform:translateY(-50%)}
  .sp .sp-harr.l{left:4px;right:auto}
  .sp .sp-harr.r{right:4px;left:auto}
  .sp .sp-harr svg{width:24px;height:24px}

  /* leagues */
  .sp .sp-leagues .row{gap:10px}
  .sp .sp-lg{flex:0 0 84px;padding:11px 4px}

  /* section titles */
  .sp .sp-sec{margin:34px 0 14px;font-size:20px}
  .sp .sp-divider{margin-top:30px}

  /* TOP STORIES: alttaki buyuk slider mobilde kalkti (haberler ustteki slidera tasindi) */
  .sp .sp-ts{grid-template-columns:minmax(0,1fr);gap:20px;margin-top:22px}
  .sp .sp-ts .sp-feat{display:none}
  .sp .sp-list{height:auto;gap:14px}
  .sp .sp-li{flex:none;height:88px;min-height:0;gap:12px}
  .sp .sp-li .th{width:116px;border-radius:8px}
  .sp .sp-li h4{font-size:14.5px}

  /* standings */
  .sp .sp-st{height:auto;padding:14px 12px 12px}
  .sp .sp-tbl{display:block;flex:none}
  .sp .sp-st table{height:auto;display:table;width:100%}
  .sp .sp-st thead,.sp .sp-st tbody{display:block}
  .sp .sp-st tbody{flex:none}
  .sp .sp-st tr{grid-template-columns:18px minmax(0,1fr) 20px 20px 20px 20px 30px 28px}
  .sp .sp-st tbody tr{flex:none;min-height:40px}
  .sp .sp-st th,.sp .sp-st td{font-size:11px}
  .sp .sp-st .club{gap:6px;font-size:11.5px;min-width:0}
  .sp .sp-st .club span,.sp .sp-st .club{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

  /* SHORTS */
  .sp .sp-shorts{gap:12px;margin-right:-16px;padding-right:16px}
  .sp .sp-sh{flex:0 0 66%;border-radius:12px}
  .sp .sp-sh .cap{left:14px;right:14px;bottom:14px}
  .sp .sp-sh small{font-size:10.5px}
  .sp .sp-sh h4{font-size:17px;margin:6px 0}
  .sp .sp-sh p{font-size:12px}
  .sp .sp-sh .play{top:12px;right:12px;width:32px;height:32px}
  .sp .sp-sh .dur{top:17px;left:12px}
  .sp .sp-sarr{display:none}

  /* MIDDLE */
  .sp .sp-mid{grid-template-columns:minmax(0,1fr);gap:28px;margin-top:30px}
  .sp .sp-f1{flex-direction:column;align-items:flex-start;justify-content:center;gap:16px;padding:22px 18px;min-height:0}
  .sp .sp-f1::after{background:linear-gradient(0deg,#000d 0%,#0009 55%,#0004 100%)}
  .sp .sp-f1 h3{font-size:22px}
  .sp .sp-f1 p{font-size:13px;margin-bottom:12px}
  .sp .sp-cd{display:flex;position:static;transform:none;gap:8px}
  .sp .sp-cd div{padding:8px 10px;min-width:52px}
  .sp .sp-cd b{font-size:18px}
  .sp .sp-world{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 12px}
  .sp .sp-wc h5{font-size:13.5px}

  /* today's matches */
  .sp .sp-match{padding:16px 14px 4px}
  .sp .sp-cats{grid-template-columns:repeat(2,minmax(0,1fr))}
  .sp .sp-cats button{padding:10px 4px;font-size:12px}
  .sp .sp-mr{grid-template-columns:42px minmax(0,1fr) 72px;gap:8px}
  .sp .sp-mr .tt{width:100%;margin:0}
  .sp .sp-mr .tv{font-size:9.5px}

  /* live ticker */
  .sp .sp-live{height:46px}
  .sp .sp-live .lb{padding:0 12px;font-size:9.5px;gap:7px}
  .sp .sp-lm{padding:5px 12px;font-size:10px;gap:8px}
  .sp .sp-lm b{font-size:12px}
}

@media(max-width:1100px){
  .sp .sp-bar{flex-wrap:wrap}
  .sp .sp-logo-t,.sp .sp-tools{height:54px}
  .sp .sp-navw{order:3;flex:0 0 100%;margin:0;padding:0 0 10px}
  .sp .sp-tmcard{flex-basis:50%}
}

@media(max-width:768px){
  .sp .sp-narr{display:none}
  .sp .sp-tmwrap{margin-top:16px}
  .sp .sp-tmh{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:10px 8px;padding:12px 14px 2px}
  .sp .sp-tmt{font-size:14px;grid-column:1/-1}
  .sp .sp-tmh>button{padding:8px 14px;font-size:12px}
  .sp .sp-pills button{padding:8px 14px;font-size:12px}
  .sp .sp-tmmenu{left:14px;right:14px;min-width:0}
  .sp .sp-tmpad{display:none}
  .sp .sp-tmrow{padding:4px 0 12px}
  .sp .sp-tmcard{flex-basis:84%;padding:12px 14px;gap:8px}
  .sp .sp-blk{padding:18px 14px 20px;margin-top:22px;border-radius:16px}
  .sp .sp-blk h2{font-size:21px;gap:10px}
  .sp .sp-blk h2::before{height:20px;width:9px}
  .sp .sp-chips{margin:12px 0 14px}
  .sp .sp-bg{grid-template-columns:minmax(0,1fr);gap:16px}
  .sp .sp-bg .sp-bigt{order:-1}
  .sp .sp-bigt .im{flex:none;min-height:0;aspect-ratio:16/10}
  .sp .sp-bigt h3{font-size:19px}
  .sp .sp-mg{gap:16px 12px}
  .sp .sp-mt h4{font-size:13px}
}

@media(max-width:1100px){
  .sp .sp-ft{grid-template-columns:repeat(2,minmax(0,1fr));gap:32px}
  .sp .sp-fabout,.sp .sp-fnl{grid-column:1/-1}
  .sp .sp-fabout p{max-width:480px}
}
@media(max-width:640px){
  .sp .sp-foot{margin-top:40px;padding-top:40px}
  .sp .sp-fbar{flex-direction:column;padding-bottom:70px}
}

`;

/* =========================================================
   >>> ONUR <<<
   Kodda "ONUR" yazan her yer bir görsel/logo adresi bekliyor.
   Ctrl+F ile "ONUR" aratıp her birinin yerine kendi URL'ni yaz:
     - "https://site.com/gorsel.jpg"   (internetteki adres)
     - "/images/hero-1.jpg"            (projedeki public/images klasörü)
   "ONUR" olarak kalan yerlerde çizilmiş arka plan görünür.
   Fotoğraf bölümleri: SLIDES, FEATURED, NEWS, SHORTS, WORLD ve F1 bandı.

   LOGOLAR hazır: T (takımlar) ve L (ligler) listelerinde.
   u = hazır logo adresi, w = Wikipedia sayfa adı (u açılmazsa logo
   Wikipedia'dan otomatik çekilir). Bir logoyu değiştirmek istersen
   o satırdaki u'nun yerine kendi adresini yaz.
   ========================================================= */

/* Üst bardaki SPORTS logosu (dosya içine gömülü, ayrıca bir yere yüklemen gerekmez).
   Değiştirmek istersen tırnak içindeki adresi kendi logo adresinle değiştir. */
const SITE_LOGO = "data:image/png;base64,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";

const fb = (id: number | string) => `https://crests.football-data.org/${id}.png`;
const nba = (id: number) => `https://cdn.nba.com/logos/nba/${id}/primary/L/logo.svg`;

type Team = { n: string; s: string; c: string; u?: string; w?: string; flag?: string };

const T: Record<string, Team> = {
  // Premier League
  arsenal: { n: "Arsenal", s: "ARS", c: "#e5182a", u: fb(57), w: "Arsenal_F.C." },
  mancity: { n: "Man City", s: "MCI", c: "#6cabdd", u: fb(65), w: "Manchester_City_F.C." },
  liverpool: { n: "Liverpool", s: "LIV", c: "#c8102e", u: fb(64), w: "Liverpool_F.C." },
  villa: { n: "Aston Villa", s: "AVL", c: "#7a003c", u: fb(58), w: "Aston_Villa_F.C." },
  spurs: { n: "Tottenham", s: "TOT", c: "#132257", u: fb(73), w: "Tottenham_Hotspur_F.C." },
  // LaLiga
  realmadrid: { n: "Real Madrid", s: "RMA", c: "#555a66", u: fb(86), w: "Real_Madrid_CF" },
  barcelona: { n: "Barcelona", s: "BAR", c: "#a50044", u: fb(81), w: "FC_Barcelona" },
  girona: { n: "Girona", s: "GIR", c: "#d11a2a", u: fb(298), w: "Girona_FC" },
  atletico: { n: "Atlético Madrid", s: "ATM", c: "#c8102e", u: fb(78), w: "Atlético_Madrid" },
  athletic: { n: "Athletic Club", s: "ATH", c: "#c8102e", u: fb(77), w: "Athletic_Bilbao" },
  // Serie A
  inter: { n: "Inter", s: "INT", c: "#0a2a6b", u: fb(108), w: "Inter_Milan" },
  milan: { n: "Milan", s: "MIL", c: "#c8102e", u: fb(98), w: "AC_Milan" },
  juventus: { n: "Juventus", s: "JUV", c: "#222222", u: fb(109), w: "Juventus_FC" },
  napoli: { n: "Napoli", s: "NAP", c: "#1c7ed6", u: fb(113), w: "S.S.C._Napoli" },
  atalanta: { n: "Atalanta", s: "ATA", c: "#1c5fa8", u: fb(102), w: "Atalanta_B.C." },
  // Bundesliga
  leverkusen: { n: "Leverkusen", s: "B04", c: "#e32219", u: fb(3), w: "Bayer_04_Leverkusen" },
  bayern: { n: "Bayern", s: "FCB", c: "#dc052d", u: fb(5), w: "FC_Bayern_Munich" },
  stuttgart: { n: "Stuttgart", s: "VFB", c: "#c8102e", u: fb(10), w: "VfB_Stuttgart" },
  dortmund: { n: "Dortmund", s: "BVB", c: "#b59f00", u: fb(4), w: "Borussia_Dortmund" },
  leipzig: { n: "Leipzig", s: "RBL", c: "#cc1e4a", u: fb(721), w: "RB_Leipzig" },
  // Ligue 1
  psg: { n: "PSG", s: "PSG", c: "#004170", u: fb(524), w: "Paris_Saint-Germain_F.C." },
  monaco: { n: "Monaco", s: "ASM", c: "#e32219", u: fb(548), w: "AS_Monaco_FC" },
  marseille: { n: "Marseille", s: "OM", c: "#2faee0", u: fb(516), w: "Olympique_de_Marseille" },
  lille: { n: "Lille", s: "LOSC", c: "#c8102e", u: fb(521), w: "Lille_OSC" },
  lyon: { n: "Lyon", s: "OL", c: "#1c3f94", u: fb(523), w: "Olympique_Lyonnais" },
  // Super Lig (put PNGs in /public/logos/)
  galatasaray: { n: "Galatasaray", s: "GS", c: "#e5182a", w: "Galatasaray_S.K._(football)" },
  fenerbahce: { n: "Fenerbahçe", s: "FB", c: "#0a2a6b", w: "Fenerbahçe_S.K._(football)" },
  besiktas: { n: "Beşiktaş", s: "BJK", c: "#222222", w: "Beşiktaş_J.K." },
  trabzonspor: { n: "Trabzonspor", s: "TS", c: "#7a003c", w: "Trabzonspor" },
  basaksehir: { n: "Başakşehir", s: "İBFK", c: "#f26b21", w: "İstanbul_Başakşehir_F.K." },
  // NBA
  lakers: { n: "Lakers", s: "LAL", c: "#552583", u: nba(1610612747), w: "Los_Angeles_Lakers" },
  celtics: { n: "Celtics", s: "BOS", c: "#007a33", u: nba(1610612738), w: "Boston_Celtics" },
  warriors: { n: "Warriors", s: "GSW", c: "#1d428a", u: nba(1610612744), w: "Golden_State_Warriors" },
  nuggets: { n: "Nuggets", s: "DEN", c: "#0e2240", u: nba(1610612743), w: "Denver_Nuggets" },
  bucks: { n: "Bucks", s: "MIL", c: "#00471b", u: nba(1610612749), w: "Milwaukee_Bucks" },
  heat: { n: "Heat", s: "MIA", c: "#98002e", u: nba(1610612748), w: "Miami_Heat" },
  knicks: { n: "Knicks", s: "NYK", c: "#006bb6", u: nba(1610612752), w: "New_York_Knicks" },
  suns: { n: "Suns", s: "PHX", c: "#e56020", u: nba(1610612756), w: "Phoenix_Suns" },
  thunder: { n: "Thunder", s: "OKC", c: "#007ac1", u: nba(1610612760), w: "Oklahoma_City_Thunder" },
  mavs: { n: "Mavericks", s: "DAL", c: "#00538c", u: nba(1610612742), w: "Dallas_Mavericks" },
  sixers: { n: "76ers", s: "PHI", c: "#006bb6", u: nba(1610612755), w: "Philadelphia_76ers" },
  cavs: { n: "Cavaliers", s: "CLE", c: "#860038", u: nba(1610612739), w: "Cleveland_Cavaliers" },
  // EuroLeague
  efes: { n: "Anadolu Efes", s: "EFS", c: "#0b2a6b", w: "Anadolu_Efes_S.K." },
  rmbasket: { n: "Real Madrid", s: "RMA", c: "#555a66", u: fb(86), w: "Real_Madrid_Baloncesto" },
  fenerbasket: { n: "Fenerbahçe Beko", s: "FB", c: "#0a2a6b", w: "Fenerbahçe_Basketball" },
  olympiacos: { n: "Olympiacos", s: "OLY", c: "#d4002a", w: "Olympiacos_B.C." },
  barcabasket: { n: "Barcelona", s: "BAR", c: "#a50044", u: fb(81), w: "FC_Barcelona_Bàsquet" },
  panathinaikos: { n: "Panathinaikos", s: "PAO", c: "#0a7a3a", w: "Panathinaikos_B.C." },
  monacobasket: { n: "Monaco", s: "ASM", c: "#e32219", u: fb(548), w: "AS_Monaco_Basket" },
  partizan: { n: "Partizan", s: "PAR", c: "#222222", w: "KK_Partizan" },
  zalgiris: { n: "Žalgiris", s: "ZAL", c: "#0a7a3a", w: "BC_Žalgiris" },
  baskonia: { n: "Baskonia", s: "BKN", c: "#0a2a6b", w: "Saski_Baskonia" },
  // More Premier League / LaLiga / Serie A / Bundesliga
  chelsea: { n: "Chelsea", s: "CHE", c: "#034694", u: fb(61), w: "Chelsea_F.C." },
  manutd: { n: "Man United", s: "MUN", c: "#da291c", u: fb(66), w: "Manchester_United_F.C." },
  newcastle: { n: "Newcastle", s: "NEW", c: "#222222", u: fb(67), w: "Newcastle_United_F.C." },
  sevilla: { n: "Sevilla", s: "SEV", c: "#c8102e", u: fb(559), w: "Sevilla_FC" },
  villarreal: { n: "Villarreal", s: "VIL", c: "#f2c600", u: fb(94), w: "Villarreal_CF" },
  roma: { n: "Roma", s: "ROM", c: "#8e1f2f", u: fb(100), w: "AS_Roma" },
  lazio: { n: "Lazio", s: "LAZ", c: "#87c4ec", u: fb(110), w: "S.S._Lazio" },
  frankfurt: { n: "Frankfurt", s: "SGE", c: "#222222", u: fb(19), w: "Eintracht_Frankfurt" },
  // NFL (logos are pulled from Wikipedia automatically)
  chiefs: { n: "Chiefs", s: "KC", c: "#e31837", w: "Kansas_City_Chiefs" },
  bills: { n: "Bills", s: "BUF", c: "#00338d", w: "Buffalo_Bills" },
  eagles: { n: "Eagles", s: "PHI", c: "#004c54", w: "Philadelphia_Eagles" },
  cowboys: { n: "Cowboys", s: "DAL", c: "#003594", w: "Dallas_Cowboys" },
  ravens: { n: "Ravens", s: "BAL", c: "#241773", w: "Baltimore_Ravens" },
  niners: { n: "49ers", s: "SF", c: "#aa0000", w: "San_Francisco_49ers" },
  packers: { n: "Packers", s: "GB", c: "#203731", w: "Green_Bay_Packers" },
  lions: { n: "Lions", s: "DET", c: "#0076b6", w: "Detroit_Lions" },
  // MLB
  dodgers: { n: "Dodgers", s: "LAD", c: "#005a9c", w: "Los_Angeles_Dodgers" },
  yankees: { n: "Yankees", s: "NYY", c: "#0c2340", w: "New_York_Yankees" },
  braves: { n: "Braves", s: "ATL", c: "#ce1141", w: "Atlanta_Braves" },
  astros: { n: "Astros", s: "HOU", c: "#eb6e1f", w: "Houston_Astros" },
  mets: { n: "Mets", s: "NYM", c: "#002d72", w: "New_York_Mets" },
  redsox: { n: "Red Sox", s: "BOS", c: "#bd3039", w: "Boston_Red_Sox" },
  // NHL
  rangers: { n: "Rangers", s: "NYR", c: "#0038a8", w: "New_York_Rangers" },
  bruins: { n: "Bruins", s: "BOS", c: "#fcb514", w: "Boston_Bruins" },
  oilers: { n: "Oilers", s: "EDM", c: "#041e42", w: "Edmonton_Oilers" },
  panthers: { n: "Panthers", s: "FLA", c: "#c8102e", w: "Florida_Panthers" },
  avalanche: { n: "Avalanche", s: "COL", c: "#6f263d", w: "Colorado_Avalanche" },
  leafs: { n: "Maple Leafs", s: "TOR", c: "#00205b", w: "Toronto_Maple_Leafs" },
  // WNBA
  liberty: { n: "Liberty", s: "NYL", c: "#6ecebb", w: "New_York_Liberty" },
  aces: { n: "Aces", s: "LVA", c: "#a7a8aa", w: "Las_Vegas_Aces" },
  lynx: { n: "Lynx", s: "MIN", c: "#266092", w: "Minnesota_Lynx" },
  fever: { n: "Fever", s: "IND", c: "#e03a3e", w: "Indiana_Fever" },
  storm: { n: "Storm", s: "SEA", c: "#2c5235", w: "Seattle_Storm" },
  sky: { n: "Sky", s: "CHI", c: "#5b9bd5", w: "Chicago_Sky" },
  // MLS
  intermiami: { n: "Inter Miami", s: "MIA", c: "#f7b5cd", w: "Inter_Miami_CF" },
  lafc: { n: "LAFC", s: "LAF", c: "#111111", w: "Los_Angeles_FC" },
  seattle: { n: "Seattle Sounders", s: "SEA", c: "#5d9732", w: "Seattle_Sounders_FC" },
  galaxy: { n: "LA Galaxy", s: "LAG", c: "#00245d", w: "LA_Galaxy" },
  atlutd: { n: "Atlanta United", s: "ATL", c: "#80000a", w: "Atlanta_United_FC" },
  // F1 / MotoGP / tennis flags
  verstappen: { n: "M. Verstappen", s: "MV", c: "#222", flag: "🇳🇱" },
  norris: { n: "L. Norris", s: "LN", c: "#222", flag: "🇬🇧" },
  piastri: { n: "O. Piastri", s: "OP", c: "#222", flag: "🇦🇺" },
  leclerc: { n: "C. Leclerc", s: "CL", c: "#222", flag: "🇲🇨" },
  hamilton: { n: "L. Hamilton", s: "LH", c: "#222", flag: "🇬🇧" },
  marquez: { n: "M. Márquez", s: "MM", c: "#222", flag: "🇪🇸" },
  bagnaia: { n: "F. Bagnaia", s: "FB", c: "#222", flag: "🇮🇹" },
  martin: { n: "J. Martín", s: "JM", c: "#222", flag: "🇪🇸" },
  acosta: { n: "P. Acosta", s: "PA", c: "#222", flag: "🇪🇸" },
  bastianini: { n: "E. Bastianini", s: "EB", c: "#222", flag: "🇮🇹" },
  pegula: { n: "J. Pegula", s: "JP", c: "#3c3b6e", flag: "🇺🇸" },
  // Tennis (flags instead of logos)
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
  ruud: { n: "C. Ruud", s: "CR", c: "#ba0c2f", flag: "🇳🇴" },
  tsitsipas: { n: "S. Tsitsipas", s: "ST", c: "#0d5eaf", flag: "🇬🇷" },
};

type League = { n: string; s: string; c: string; u?: string; w?: string; flag?: string };
const L: Record<string, League> = {
  pl: { n: "Premier League", s: "PL", c: "#3d195b", u: fb("PL"), w: "Premier_League" },
  la: { n: "LaLiga", s: "LL", c: "#e5182a", u: fb("PD"), w: "La_Liga" },
  sa: { n: "Serie A", s: "SA", c: "#0a6cff", u: fb("SA"), w: "Serie_A" },
  bl: { n: "Bundesliga", s: "BL", c: "#d20515", u: fb("BL1"), w: "Bundesliga" },
  l1: { n: "Ligue 1", s: "L1", c: "#0b1d4d", u: fb("FL1"), w: "Ligue_1" },
  ucl: { n: "Champions League", s: "UCL", c: "#0a2a6b", u: fb("CL"), w: "UEFA_Champions_League" },
  sl: { n: "Super Lig", s: "SL", c: "#e5182a", w: "Süper_Lig" },
  nba: { n: "NBA", s: "NBA", c: "#c8102e", u: "https://cdn.nba.com/logos/leagues/logo-nba.svg", w: "National_Basketball_Association" },
  el: { n: "EuroLeague", s: "EL", c: "#f26b21", w: "EuroLeague" },
  f1: { n: "Formula 1", s: "F1", c: "#e10600", w: "Formula_One" },
  atp: { n: "ATP Tour", s: "ATP", c: "#0b2a6b", w: "ATP_Tour" },
  wta: { n: "WTA", s: "WTA", c: "#8a2be2", w: "Women's_Tennis_Association" },
  motogp: { n: "MotoGP", s: "GP", c: "#111111", w: "Grand_Prix_motorcycle_racing" },
  nfl: { n: "NFL", s: "NFL", c: "#013369", w: "National_Football_League" },
  mlb: { n: "MLB", s: "MLB", c: "#041e42", w: "Major_League_Baseball" },
  nhl: { n: "NHL", s: "NHL", c: "#111111", w: "National_Hockey_League" },
  wnba: { n: "WNBA", s: "WNBA", c: "#e4572e", w: "Women's_National_Basketball_Association" },
  ufc: { n: "UFC", s: "UFC", c: "#d20a0a", w: "Ultimate_Fighting_Championship" },
  mls: { n: "MLS", s: "MLS", c: "#0a2a6b", w: "Major_League_Soccer" },
  nascar: { n: "NASCAR", s: "NAS", c: "#d4a800", w: "NASCAR" },
  pga: { n: "PGA Tour", s: "PGA", c: "#0a2a6b", w: "PGA_Tour" },
  football: { n: "Football", s: "FB", c: "#0f5a3f", flag: "⚽" },
  cricket: { n: "Cricket", s: "CRI", c: "#0a7a3a", flag: "🏏" },
  volleyball: { n: "Volleyball", s: "VOL", c: "#f26b21", flag: "🏐" },
  rugby: { n: "Rugby", s: "RUG", c: "#7a003c", flag: "🏉" },
  boxing: { n: "Boxing", s: "BOX", c: "#c8102e", flag: "🥊" },
  athletics: { n: "Athletics", s: "ATH", c: "#0b2a6b", flag: "🏃" },
  badminton: { n: "Badminton", s: "BAD", c: "#0a7a3a", flag: "🏸" },
  tabletennis: { n: "Table Tennis", s: "TT", c: "#c8102e", flag: "🏓" },
  swimming: { n: "Swimming", s: "SWI", c: "#1c7ed6", flag: "🏊" },
};

const wikiCache: Record<string, Promise<string | null>> = {};
function wikiLogo(title: string): Promise<string | null> {
  if (!wikiCache[title]) {
    wikiCache[title] = fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => (j && j.thumbnail && j.thumbnail.source ? (j.thumbnail.source as string) : null))
      .catch(() => null);
  }
  return wikiCache[title];
}

function Logo({ item, size = 20 }: { item: Team | League; size?: number }) {
  const direct = item.u && item.u !== "ONUR" ? item.u : undefined;
  const [src, setSrc] = useState<string | undefined>(direct);
  const [triedWiki, setTriedWiki] = useState(false);
  const [bad, setBad] = useState(false);
  const flag = (item as Team).flag;

  useEffect(() => {
    if (direct || !item.w || flag) return;
    let off = false;
    setTriedWiki(true);
    wikiLogo(item.w).then((u) => {
      if (off) return;
      if (u) setSrc(u);
      else setBad(true);
    });
    return () => {
      off = true;
    };
  }, [direct, item.w, flag]);

  const fail = () => {
    if (!triedWiki && item.w) {
      setTriedWiki(true);
      wikiLogo(item.w).then((u) => (u ? setSrc(u) : setBad(true)));
    } else setBad(true);
  };

  if (flag)
    return (
      <span className="sp-badge" style={{ width: size, height: size, fontSize: size * 0.8, background: "#f1f2f4" }}>
        {flag}
      </span>
    );
  if (!src || bad)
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
      src={src}
      alt={item.n}
      width={size}
      height={size}
      style={{ width: size, height: size }}
      onError={fail}
      loading="lazy"
    />
  );
}

/* =========================================================
   PHOTOS
   Every slot has a built-in illustrated background, so nothing
   is ever empty. To use a real photo, pass `src="ONUR"`
   (files in /public/images/). It is drawn on top of the artwork.
   ========================================================= */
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
        {/* light beams */}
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
  const [ok, setOk] = useState(Boolean(src) && src !== "ONUR");
  return (
    <div className="sp-photo">
      <Art kind={kind} seed={seed} />
      {src && ok && <img className="sp-img" src={src} alt="" onError={() => setOk(false)} loading="lazy" />}
    </div>
  );
}

function HeroPhoto({ src, kind, seed = 0 }: { src?: string; kind: Kind; seed?: number }) {
  const [ok, setOk] = useState(Boolean(src) && src !== "ONUR");
  const has = Boolean(src) && ok;
  return (
    <div className="sp-hp">
      {has ? (
        <div className="sp-hstage">
          <div className="sp-hmir l"><img src={src} alt="" aria-hidden="true" /></div>
          <div className="sp-hmain"><img src={src} alt="" onError={() => setOk(false)} /></div>
          <div className="sp-hmir r"><img src={src} alt="" aria-hidden="true" /></div>
        </div>
      ) : (
        <div className="sp-photo"><Art kind={kind} seed={seed} /></div>
      )}
      <div className="sp-hshade" />
    </div>
  );
}

/* =========================================================
   DATA (sample data – replace with your API)
   ========================================================= */
/* >>> ONUR: Manşetin sağındaki logo otomatik olarak ligin logosu gelir. İstersen logo: "ONUR" yazan yere kendi logo adresini yaz, o zaman o görünür. <<< */
const SLIDES = [
  { logo: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto/q_auto/laligaaaa.png", league: "LaLiga", lg: "la", title: ["Real Madrid Extend", "Their Lead at the Top"], desc: "Real Madrid kept their grip on the LaLiga title race with another convincing win in the latest round.", kind: "football" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto/q_auto/Screenshot_10.png" },
  { logo: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto/q_auto/laligaaaa.png", league: "Laliga", lg: "f1", title: ["Lamin Yamal ", "Barcelona a breather"], desc: "A late strategy call decided the race in the final laps.", kind: "f1" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto,q_auto/yamal" },
  { logo: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto/q_auto/NBA-Logo_2.png", league: "NBA", lg: "nba", title: ["Playoff Race Heats", "Up in the East"], desc: "The final stretch of the season brings several must-win games.", kind: "basketball" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto/q_auto/Screenshot_6.png" },
  { logo: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto/q_auto/tennnn.png", league: "Tennis", lg: "atp", title: ["Federer", "Into the Final"], desc: "The young star delivered a commanding performance in straight sets.", kind: "tennis" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto,q_auto/Screenshot_3" },
  { logo: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto/q_auto/png-transparent-premier-league-logo-thumbnail_1", league: "Premier Leauge", lg: "sl", title: ["Derby Day:", "Everything You Need to Know"], desc: "Injuries, suspensions, probable line-ups and the key battles to watch.", kind: "arena" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto/q_auto/Screenshot_5.png" },
];

const LEAGUE_ROW = ["pl", "la", "sa", "bl", "l1", "ucl", "nba", "el", "f1", "atp", "wta", "motogp"];

/* ---------- TOP MENU ----------
   [logo anahtarı, menüde görünen isim] — hepsi tek satırda, ok ile kaydırılır */
const MENU: [string, string][] = [
  ["pl", "Premier League"],
  ["la", "LaLiga"],
  ["sa", "Serie A"],
  ["bl", "Bundesliga"],
  ["l1", "Ligue 1"],
  ["ucl", "Champions League"],
  ["nba", "NBA"],
  ["atp", "Tennis"],
];
/* Menünün devamı (kaydırınca görünen diğer branş ve ligler) */
const MORE_MENU = ["sl", "mlb", "nhl", "cricket", "volleyball", "wnba", "ufc", "rugby", "pga", "boxing", "athletics", "badminton", "tabletennis", "nascar", "mls", "swimming", "motogp"];
const NAV_ITEMS: [string, string][] = [...MENU, ...MORE_MENU.map((k): [string, string] => [k, L[k].n])];

/* Footer linkleri */
const FOOT_SPORTS = ["Football", "Basketball", "Tennis", "Formula 1", "American Football", "Baseball", "Boxing & UFC"];
const FOOT_LEAGUES = ["Premier League", "LaLiga", "Serie A", "Bundesliga", "Ligue 1", "Champions League", "NBA", "EuroLeague"];
const FOOT_CO = ["About Us", "Contact", "Careers", "Advertise", "Privacy Policy", "Terms of Use"];

const FEATURED = [
  { tag: "LaLiga", title: "Madrid's Momentum Continues With Another Vital Win at the Top", desc: "Real Madrid remain on top of LaLiga as they secure another vital win in the race for the title.", time: "12 min ago", c: "24 comments", kind: "football" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto,q_auto/Screenshot_4", seed: 0 },
  { tag: "Premier League", title: "The Title Race Is Tightening: Just One Game Separates the Top Three", desc: "The gap between the top three is down to a single game.", time: "1 hour ago", c: "18 comments", kind: "football" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto,q_auto/636c05cf-guttjvwpc57ctkiezwc0n", seed: 1 },
  { tag: "NBA", title: "Player of the Night Revealed After a Record Barrage of Threes", desc: "A barrage of threes powered the win and the highlight of the night.", time: "2 hours ago", c: "31 comments", kind: "basketball" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto,q_auto/images", seed: 0 },
  { tag: "Formula 1", title: "Qualifying Springs a Surprise as Pole Changes Hands at the Death", desc: "Pole position changed hands in the final seconds.", time: "3 hours ago", c: "9 comments", kind: "f1" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto,q_auto/DPPI_00125027_1287", seed: 0 },
  { tag: "Tennis", title: "A Blockbuster Final Awaits as Two Bright Young Stars Collide", desc: "Two of the sport's brightest talents meet on the big stage.", time: "4 hours ago", c: "12 comments", kind: "tennis" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto,q_auto/images_1", seed: 0 },
];

const NEWS = [
  { tag: "NBA", title: "Playoff Race Heats Up in the East as Must-Win Games Pile Up", time: "3 hours ago", kind: "basketball" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto,q_auto/DPPI_00125027_1287", seed: 1 },
  { tag: "F1", title: "Verstappen Wins in Spain After a Bold Late Strategy Call", time: "5 hours ago", kind: "f1" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto,q_auto/Screenshot_4", seed: 1 },
  { tag: "Tennis", title: "Alcaraz Reaches the Final With a Commanding Straight-Sets Win", time: "7 hours ago", kind: "tennis" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto,q_auto/images_1", seed: 1 },
  { tag: "Basketball", title: "Anadolu Efes Clinch a Crucial Win in a Packed Home Arena", time: "9 hours ago", kind: "basketball" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto,q_auto/images", seed: 2 },
];

type Stand = { key: string; label: string; cols: string[]; w: number[]; bold: number; rows: (string | number)[][] };
const FB_COLS = ["P", "W", "D", "L", "GD", "Pts"];
const FB_W = [22, 22, 22, 22, 34, 32];
const STANDINGS: Record<string, Stand> = {
  "Premier League": { key: "pl", label: "Club", cols: FB_COLS, w: FB_W, bold: 5, rows: [["arsenal", 10, 8, 1, 1, "+14", 25], ["mancity", 10, 7, 2, 1, "+16", 23], ["liverpool", 10, 7, 1, 2, "+11", 22], ["villa", 10, 6, 2, 2, "+7", 20], ["spurs", 10, 5, 3, 2, "+6", 18]] },
  LaLiga: { key: "la", label: "Club", cols: FB_COLS, w: FB_W, bold: 5, rows: [["realmadrid", 10, 8, 2, 0, "+17", 26], ["barcelona", 10, 8, 1, 1, "+15", 25], ["girona", 10, 6, 2, 2, "+8", 20], ["atletico", 10, 6, 1, 3, "+7", 19], ["athletic", 10, 5, 3, 2, "+5", 18]] },
  "Serie A": { key: "sa", label: "Club", cols: FB_COLS, w: FB_W, bold: 5, rows: [["inter", 10, 8, 1, 1, "+16", 25], ["napoli", 10, 7, 2, 1, "+9", 23], ["milan", 10, 6, 3, 1, "+8", 21], ["juventus", 10, 6, 2, 2, "+7", 20], ["atalanta", 10, 5, 3, 2, "+6", 18]] },
  Bundesliga: { key: "bl", label: "Club", cols: FB_COLS, w: FB_W, bold: 5, rows: [["bayern", 9, 8, 1, 0, "+22", 25], ["leverkusen", 9, 7, 1, 1, "+14", 22], ["stuttgart", 9, 6, 1, 2, "+9", 19], ["dortmund", 9, 5, 3, 1, "+8", 18], ["leipzig", 9, 5, 2, 2, "+7", 17]] },
  "Ligue 1": { key: "l1", label: "Club", cols: FB_COLS, w: FB_W, bold: 5, rows: [["psg", 10, 8, 1, 1, "+18", 25], ["marseille", 10, 6, 2, 2, "+7", 20], ["monaco", 10, 6, 1, 3, "+6", 19], ["lille", 10, 5, 3, 2, "+4", 18], ["lyon", 10, 5, 2, 3, "+3", 17]] },
  "Champions League": { key: "ucl", label: "Club", cols: FB_COLS, w: FB_W, bold: 5, rows: [["liverpool", 4, 4, 0, 0, "+9", 12], ["barcelona", 4, 3, 1, 0, "+7", 10], ["inter", 4, 3, 0, 1, "+5", 9], ["arsenal", 4, 3, 0, 1, "+4", 9], ["bayern", 4, 2, 1, 1, "+4", 7]] },
  "Super Lig": { key: "sl", label: "Club", cols: FB_COLS, w: FB_W, bold: 5, rows: [["galatasaray", 10, 8, 1, 1, "+15", 25], ["fenerbahce", 10, 7, 2, 1, "+13", 23], ["trabzonspor", 10, 5, 3, 2, "+5", 18], ["besiktas", 10, 5, 2, 3, "+4", 17], ["basaksehir", 10, 4, 4, 2, "+3", 16]] },
  NBA: { key: "nba", label: "Team", cols: ["W", "L", "PCT", "GB"], w: [26, 26, 42, 34], bold: 2, rows: [["celtics", 9, 1, ".900", "-"], ["thunder", 8, 2, ".800", "1.0"], ["cavs", 8, 3, ".727", "1.5"], ["nuggets", 7, 3, ".700", "2.0"], ["knicks", 7, 4, ".636", "2.5"]] },
  WNBA: { key: "wnba", label: "Team", cols: ["W", "L", "PCT", "GB"], w: [26, 26, 42, 34], bold: 2, rows: [["liberty", 32, 8, ".800", "-"], ["lynx", 30, 10, ".750", "2.0"], ["aces", 27, 13, ".675", "5.0"], ["fever", 24, 16, ".600", "8.0"], ["storm", 22, 18, ".550", "10.0"]] },
  EuroLeague: { key: "el", label: "Team", cols: ["P", "W", "L", "+/-"], w: [24, 24, 24, 42], bold: 1, rows: [["efes", 10, 8, 2, "+78"], ["fenerbasket", 10, 7, 3, "+55"], ["olympiacos", 10, 7, 3, "+41"], ["rmbasket", 10, 6, 4, "+37"], ["barcabasket", 10, 6, 4, "+22"]] },
  NFL: { key: "nfl", label: "Team", cols: ["W", "L", "T", "PCT"], w: [24, 24, 24, 44], bold: 3, rows: [["chiefs", 8, 1, 0, ".889"], ["bills", 7, 2, 0, ".778"], ["ravens", 7, 2, 0, ".778"], ["eagles", 6, 3, 0, ".667"], ["niners", 6, 3, 0, ".667"]] },
  MLB: { key: "mlb", label: "Team", cols: ["W", "L", "PCT", "GB"], w: [28, 28, 44, 34], bold: 2, rows: [["dodgers", 102, 60, ".630", "-"], ["yankees", 98, 64, ".605", "4.0"], ["braves", 94, 68, ".580", "8.0"], ["astros", 90, 72, ".556", "12.0"], ["mets", 87, 75, ".537", "15.0"]] },
  NHL: { key: "nhl", label: "Team", cols: ["P", "W", "L", "OTL", "Pts"], w: [24, 24, 24, 30, 32], bold: 4, rows: [["rangers", 20, 14, 4, 2, 30], ["bruins", 20, 13, 5, 2, 28], ["oilers", 19, 12, 5, 2, 26], ["panthers", 20, 12, 7, 1, 25], ["avalanche", 19, 11, 6, 2, 24]] },
  MLS: { key: "mls", label: "Club", cols: FB_COLS, w: FB_W, bold: 5, rows: [["intermiami", 34, 22, 7, 5, "+33", 73], ["lafc", 34, 20, 8, 6, "+24", 68], ["seattle", 34, 18, 9, 7, "+14", 63], ["galaxy", 34, 17, 8, 9, "+9", 59], ["atlutd", 34, 16, 9, 9, "+8", 57]] },
  "Formula 1": { key: "f1", label: "Driver", cols: ["Team", "W", "Pts"], w: [44, 24, 38], bold: 2, rows: [["norris", "MCL", 6, 392], ["verstappen", "RBR", 5, 371], ["piastri", "MCL", 3, 340], ["leclerc", "FER", 2, 298], ["hamilton", "FER", 1, 255]] },
  MotoGP: { key: "motogp", label: "Rider", cols: ["Team", "W", "Pts"], w: [44, 24, 38], bold: 2, rows: [["marquez", "DUC", 10, 520], ["bagnaia", "DUC", 4, 410], ["martin", "APR", 3, 355], ["acosta", "KTM", 2, 320], ["bastianini", "KTM", 1, 290]] },
  "ATP Rankings": { key: "atp", label: "Player", cols: ["Pts"], w: [56], bold: 0, rows: [["alcaraz", 11340], ["sinner", 10980], ["djokovic", 8760], ["zverev", 7155], ["medvedev", 6020]] },
  "WTA Rankings": { key: "wta", label: "Player", cols: ["Pts"], w: [56], bold: 0, rows: [["swiatek", 9820], ["sabalenka", 9540], ["gauff", 7210], ["rybakina", 6180], ["pegula", 5890]] },
};
const TAB_LEAGUES = ["Premier League", "LaLiga", "Serie A", "Bundesliga", "Ligue 1", "Champions League", "Super Lig", "NBA", "WNBA", "EuroLeague", "NFL", "MLB", "NHL", "MLS", "Formula 1", "MotoGP", "ATP Rankings", "WTA Rankings"];

const SHORTS = [
  { cat: "LEGENDS", title: "Legends' Unforgettable Moments That Changed Their Sports Forever", desc: "Relive the moments that made history.", dur: "0:45", kind: "arena" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto,q_auto/images_2", seed: 0 },
  { cat: "FOOTBALL", title: "Top 5 Goals of the Week From Rockets to Long-Range Screamers", desc: "Rockets into the top corner and long-range screamers.", dur: "0:32", kind: "football" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto,q_auto/images_5", seed: 1 },
  { cat: "BASKETBALL", title: "Dunk Night: The Best Rim-Rattling Plays You Can't Miss", desc: "Rim-rattling slams that brought the house down.", dur: "0:28", kind: "basketball" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto,q_auto/images_4", seed: 0 },
  { cat: "FORMULA 1", title: "Daring Overtakes on Track Including a Stunning Last-Lap Move", desc: "Watch the stunning last-lap move.", dur: "0:51", kind: "f1" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto,q_auto/2024-08-25_Motorsport__Formel_1__Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3973_by_Stepro__medium_crop", seed: 1 },
  // >>> ONUR: aşağıdaki 4 kart örnek. Görsel ekle ya da sil. <<<
  { cat: "TENNIS", title: "Epic Rallies From the Final: The Longest Points of the Tournament", desc: "The longest points of the tournament.", dur: "0:39", kind: "tennis" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto,q_auto/2024-08-25_Motorsport__Formel_1__Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3973_by_Stepro__medium_crop", seed: 0 },
  { cat: "FOOTBALL", title: "Best Saves of the Month From Goalkeepers Who Stole the Show", desc: "Goalkeepers who stole the show.", dur: "0:36", kind: "football" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto,q_auto/images_4", seed: 2 },
  { cat: "NBA", title: "Buzzer Beaters You Missed: Last-Second Shots That Won the Game", desc: "Last-second shots that won the game.", dur: "0:30", kind: "basketball" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto,q_auto/images_5", seed: 2 },
  { cat: "MOTOGP", title: "Wheel to Wheel at 300 km/h in the Closest Finish of the Season", desc: "The closest finish of the season.", dur: "0:44", kind: "f1" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto,q_auto/images_2", seed: 1 },
];

const WORLD = [
  { tag: "NBA", title: "LeBron James Delivers a Historic Performance", time: "4 hours ago", kind: "basketball" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto/q_auto/bold.jpg", seed: 2 },
  { tag: "Tennis", title: "Świątek Storms Into the Semi-Finals", time: "5 hours ago", kind: "tennis" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto/q_auto/images_7", seed: 0 },
  { tag: "Formula 1", title: "Hamilton Opens Up in an Emotional Interview", time: "7 hours ago", kind: "f1" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto/q_auto/6900de479844e7d2d0f35e40.webp", seed: 0 },
  { tag: "Football", title: "Young Star Shines in the Big Derby", time: "8 hours ago", kind: "football" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto/q_auto/images_8.jpg", seed: 2 },
  // >>> ONUR: aşağıdaki 4 yeni kart için de görsel adresi yaz ya da başlıkları değiştir. <<<
  { tag: "Football", title: "Transfer Window: The Deals Everyone Is Talking About", time: "9 hours ago", kind: "football" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto/q_auto/osimhen.jpg", seed: 1 },
  { tag: "NBA", title: "Rookie of the Year Race Gets Tighter", time: "10 hours ago", kind: "basketball" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto/q_auto/images_9", seed: 1 },
  { tag: "Tennis", title: "Rising Star Stuns the World Number One", time: "11 hours ago", kind: "tennis" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto/q_auto/Screenshot_7.png", seed: 1 },
  { tag: "MotoGP", title: "Championship Fight Goes Down to the Wire", time: "12 hours ago", kind: "f1" as Kind, src: "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto/q_auto/Screenshot_8.png", seed: 1 },
];

/* ---------- TODAY'S MATCHES ----------
   [saat, ev sahibi (T anahtarı), deplasman (T anahtarı), yayın kanalı]
   TM_VISIBLE: kutuda görünen butonlar · TM_MORE: "More" menüsündekiler */
const TM_VISIBLE = ["ucl", "pl", "la", "sa", "bl", "l1", "sl", "nba", "el", "nfl"];
const TM_MORE = ["wnba", "mls", "mlb", "nhl", "atp", "wta"];
const tmLabel = (k: string) => (k === "ucl" ? "UEFA Champions League" : L[k].n);
const TM: Record<string, [string, string, string, string][]> = {
  ucl: [["21:00", "realmadrid", "juventus", "TOD TV"], ["21:00", "liverpool", "galatasaray", "Paramount+"], ["21:00", "bayern", "arsenal", "Sky Sports"], ["22:00", "barcelona", "inter", "beIN Sports"], ["22:00", "psg", "mancity", "Canal+"], ["22:00", "atletico", "dortmund", "DAZN"]],
  pl: [["17:30", "mancity", "arsenal", "Sky Sports"], ["20:00", "liverpool", "chelsea", "TNT Sports"], ["20:00", "manutd", "villa", "Sky Sports"], ["22:30", "spurs", "newcastle", "beIN Sports"]],
  la: [["19:00", "barcelona", "atletico", "ESPN"], ["21:00", "realmadrid", "girona", "Movistar+"], ["21:00", "athletic", "sevilla", "DAZN"], ["22:30", "villarreal", "atletico", "ESPN"]],
  sa: [["18:00", "napoli", "juventus", "DAZN"], ["20:45", "inter", "milan", "Sky Sport"], ["20:45", "atalanta", "roma", "DAZN"], ["22:45", "lazio", "milan", "Sky Sport"]],
  bl: [["18:30", "bayern", "dortmund", "Sky Bundesliga"], ["18:30", "leverkusen", "leipzig", "DAZN"], ["20:30", "stuttgart", "frankfurt", "Sky Bundesliga"], ["20:30", "dortmund", "leverkusen", "DAZN"]],
  l1: [["20:00", "psg", "monaco", "Canal+"], ["21:00", "marseille", "lyon", "beIN Sports"], ["21:00", "lille", "monaco", "Ligue 1+"], ["22:00", "lyon", "psg", "Canal+"]],
  sl: [["17:00", "basaksehir", "galatasaray", "beIN Sports"], ["19:00", "besiktas", "trabzonspor", "beIN Sports"], ["20:00", "galatasaray", "fenerbahce", "beIN Sports"], ["20:00", "fenerbahce", "besiktas", "TRT Spor"]],
  nba: [["01:00", "celtics", "heat", "ESPN"], ["01:30", "knicks", "sixers", "NBA TV"], ["02:00", "bucks", "cavs", "TNT"], ["03:00", "nuggets", "thunder", "ESPN"], ["04:30", "lakers", "warriors", "ABC"], ["04:30", "suns", "mavs", "TNT"]],
  el: [["19:00", "efes", "rmbasket", "Euroleague TV"], ["20:30", "fenerbasket", "olympiacos", "S Sport Plus"], ["21:00", "barcabasket", "panathinaikos", "Movistar+"], ["21:30", "monacobasket", "partizan", "Euroleague TV"], ["22:00", "zalgiris", "baskonia", "Euroleague TV"]],
  nfl: [["19:00", "chiefs", "bills", "CBS"], ["20:25", "eagles", "cowboys", "FOX"], ["20:25", "ravens", "niners", "NBC"], ["23:20", "packers", "lions", "ESPN"]],
  wnba: [["02:00", "liberty", "aces", "ESPN"], ["03:00", "lynx", "fever", "ION"], ["04:00", "storm", "sky", "NBA TV"], ["04:30", "fever", "liberty", "ABC"]],
  mls: [["01:30", "intermiami", "lafc", "Apple TV"], ["02:30", "seattle", "galaxy", "Apple TV"], ["03:30", "atlutd", "intermiami", "FOX"], ["04:30", "lafc", "seattle", "Apple TV"]],
  mlb: [["01:10", "dodgers", "yankees", "FOX"], ["01:40", "braves", "astros", "TBS"], ["02:10", "mets", "redsox", "ESPN"], ["04:10", "dodgers", "braves", "FS1"]],
  nhl: [["02:00", "rangers", "bruins", "TNT"], ["03:00", "oilers", "panthers", "ESPN"], ["04:00", "avalanche", "leafs", "Sportsnet"], ["04:30", "bruins", "oilers", "ABC"]],
  atp: [["13:00", "alcaraz", "sinner", "Tennis Channel"], ["16:00", "djokovic", "medvedev", "Eurosport"], ["19:00", "zverev", "fritz", "Tennis Channel"], ["20:30", "ruud", "tsitsipas", "Eurosport"]],
  wta: [["14:30", "swiatek", "sabalenka", "Sky Sports"], ["17:30", "gauff", "rybakina", "ESPN"], ["19:30", "swiatek", "gauff", "Eurosport"], ["21:00", "sabalenka", "rybakina", "Tennis Channel"]],
};

/* =========================================================
   SPORTS BLOCKS (sayfanın altındaki branş bölümleri)
   Her branşta 5 haber var: 1. büyük görsel, 2-5. küçük görseller.
   Büyük görsel bir blokta sağda, sonrakinde solda (otomatik dönüşümlü).
   >>> ONUR: imgs içinde "ONUR" yazan yerlere görsel adresi yaz.
   "ONUR" kalırsa çizilmiş arka plan görünür. <<<
   ========================================================= */
const cl = (p: string) => `https://res.cloudinary.com/se9fzrfa/image/upload/f_auto,q_auto/${p}`;
const TIMES = ["2 hours ago", "3 hours ago", "5 hours ago", "7 hours ago", "9 hours ago"];

type Sport = { k: string; name: string; kind: Kind; chips: string[]; imgs: string[]; items: [string, string][] };
/* items: [kırmızı etiket (lig / turnuva), başlık] — ilk haber büyük görseldir */
const SPORTS: Sport[] = [
  {
    k: "football", name: "Football", kind: "football",
    chips: ["Premier League", "LaLiga", "Transfers", "Champions League"],
    imgs: [cl("Screenshot_4"), cl("636c05cf-guttjvwpc57ctkiezwc0n"), cl("images_8.jpg"), cl("osimhen.jpg"), cl("Screenshot_5.png")],
    items: [
      ["LaLiga", "Madrid's Momentum Continues as Another Vital Win Keeps Them Clear in the Race for the Title"],
      ["Premier League", "The Title Race Is Tightening With Only a Single Game Now Separating the Top Three Sides"],
      ["Serie A", "Young Star Shines in the Big Derby and Leaves Fans Talking Long After the Final Whistle"],
      ["Süper Lig", "Transfer Window: The Deals Everyone Is Talking About and the Clubs Still Chasing Targets"],
      ["Champions League", "Derby Day: Injuries, Suspensions, Probable Line-Ups and the Key Battles to Watch"],
    ],
  },
  {
    k: "nba", name: "NBA", kind: "basketball",
    chips: ["Standings", "Trade Rumors", "Draft", "Injury Updates"],
    imgs: [cl("bold.jpg"), cl("Screenshot_6.png"), cl("images"), cl("images_5"), cl("images_9")],
    items: [
      ["NBA", "LeBron James Delivers a Historic Performance as the Lakers Survive a Wild Fourth Quarter"],
      ["NBA", "Playoff Race Heats Up in the East With Several Must-Win Games Left on the Schedule"],
      ["NBA", "Player of the Night Revealed After a Barrage of Threes Powers the Win and the Highlight Reel"],
      ["NBA", "Buzzer Beaters You Might Have Missed From a Night Full of Last-Second Drama"],
      ["NBA", "Rookie of the Year Race Gets Tighter as Two First-Year Stars Keep Trading Big Games"],
    ],
  },
  {
    k: "nfl", name: "NFL", kind: "arena",
    chips: ["Standings", "Draft", "Fantasy", "Injury Report"],
    imgs: ["ONUR", "ONUR", "ONUR", "ONUR", "ONUR"],
    items: [
      ["NFL", "Sunday's Biggest Upsets and Surprises Shake Up the Playoff Picture Across Both Conferences"],
      ["NFL", "Quarterback Duel Headlines the Week as Two Division Leaders Meet in Prime Time"],
      ["NFL", "The Playoff Picture Takes Shape and Several Contenders Still Have Plenty to Prove"],
      ["NFL", "Rookie Receiver Breaks a Franchise Record in a Breakout Afternoon at Home"],
      ["NFL", "Defensive Player of the Year Race Heats Up After Another Dominant Sack-Filled Showing"],
    ],
  },
  {
    k: "cricket", name: "Cricket", kind: "arena",
    chips: ["Fixtures", "Rankings", "Series", "Squads"],
    imgs: ["ONUR", "ONUR", "ONUR", "ONUR", "ONUR"],
    items: [
      ["Test Cricket", "Captain Leads the Side to a Last-Over Thriller in Front of a Packed and Roaring Crowd"],
      ["T20 World Cup", "Opening Pair Puts On a Record Stand and Sets Up a Commanding Total on a Flat Pitch"],
      ["ICC World Cup", "Spin Attack Turns the Series Around as the Hosts Collapse in a Dramatic Final Session"],
      ["IPL", "Rising Pacer Earns a First International Call-Up After a Breakout Domestic Season"],
      ["ICC World Cup", "World Cup Squad Announcements Explained: Who Is In, Who Is Out and Who Is Unlucky"],
    ],
  },
  {
    k: "mlb", name: "MLB", kind: "arena",
    chips: ["Scores", "Standings", "Trades", "Free Agency"],
    imgs: ["ONUR", "ONUR", "ONUR", "ONUR", "ONUR"],
    items: [
      ["MLB", "Walk-Off Homer Sends the Crowd Wild and Completes an Unforgettable Comeback in the Ninth"],
      ["MLB", "Ace Throws a Gem in Game One and Gives His Team a Huge Early Series Advantage"],
      ["MLB", "Rookie Sensation Chases History as the Home Run Race Becomes Must-Watch Baseball"],
      ["MLB", "Trade Deadline Winners and Losers: Which Contenders Made the Smartest Moves This Year"],
      ["MLB", "Bullpen Battles Define the Wild Card Race as Every Single Inning Starts to Matter"],
    ],
  },
  {
    k: "atp", name: "Tennis", kind: "tennis",
    chips: ["ATP", "WTA", "Grand Slams", "Rankings"],
    imgs: [cl("images_1"), cl("images_7"), cl("Screenshot_7.png"), cl("Screenshot_3"), "ONUR"],
    items: [
      ["ATP Tour", "Alcaraz Reaches the Final With a Commanding Straight-Sets Performance Under the Lights"],
      ["WTA Tour", "Świątek Storms Into the Semi-Finals After Dismantling a Dangerous Opponent in Two Sets"],
      ["Grand Slam", "Rising Star Stuns the World Number One in a Result Nobody Saw Coming This Week"],
      ["ATP Finals", "A Blockbuster Final Awaits as Two of the Sport's Brightest Talents Meet on the Big Stage"],
      ["WTA Finals", "Epic Rallies From the Final: The Longest and Most Spectacular Points of the Tournament"],
    ],
  },
  {
    k: "nhl", name: "NHL", kind: "arena",
    chips: ["Standings", "Trades", "Playoffs", "Rumors"],
    imgs: ["ONUR", "ONUR", "ONUR", "ONUR", "ONUR"],
    items: [
      ["NHL", "Overtime Winner Steals Game Seven and Sends the Home Crowd Into Absolute Chaos"],
      ["NHL", "Goalie Stands on His Head in a Shutout and Single-Handedly Keeps His Team Alive"],
      ["NHL", "Power Play Clicks Again as Several Contenders Surge Up the Standings This Week"],
      ["NHL", "Young Defenseman Is Making Real Noise Both at the Blue Line and on the Scoresheet"],
      ["NHL", "Rivalry Night Delivers Playoff-Level Intensity With Big Hits, Fights and a Late Winner"],
    ],
  },
  {
    k: "volleyball", name: "Volleyball", kind: "arena",
    chips: ["Nations League", "Rankings", "Transfers", "Highlights"],
    imgs: ["ONUR", "ONUR", "ONUR", "ONUR", "ONUR"],
    items: [
      ["Nations League", "Five-Set Thriller Decides the Final After an Incredible Comeback From Two Sets Down"],
      ["Sultanlar Ligi", "Captain's Serve Turns the Match as the Hosts Run Off Seven Straight Points"],
      ["Nations League", "Standings Update: Who Is Through to the Finals and Who Must Win Next Week"],
      ["CEV Champions League", "Libero Wins Player of the Week After a Series of Remarkable Defensive Saves"],
      ["World Championship", "Rising Spiker Signs a Landmark Deal and Becomes One of the Most Expensive Transfers"],
    ],
  },
  {
    k: "f1", name: "Formula 1", kind: "f1",
    chips: ["Calendar", "Drivers", "Teams", "Results"],
    imgs: [cl("Screenshot_9.png"), cl("6900de479844e7d2d0f35e40.webp"), cl("DPPI_00125027_1287"), cl("2024-08-25_Motorsport__Formel_1__Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3973_by_Stepro__medium_crop"), cl("Screenshot_8.png")],
    items: [
      ["Formula 1", "The Excitement Peaks in F1 as the Championship Heads Into a Thrilling Final Stretch"],
      ["Formula 1", "Hamilton Opens Up in an Emotional Interview About Life, Pressure and His Next Chapter"],
      ["Formula 1", "Qualifying Springs a Surprise as Pole Position Changes Hands in the Very Final Seconds"],
      ["Formula 1", "Daring Overtakes on Track Including a Stunning Last-Lap Move That Decided the Podium"],
      ["Formula 1", "Championship Fight Goes Down to the Wire With Just a Handful of Points in It"],
    ],
  },
  {
    k: "wnba", name: "WNBA", kind: "basketball",
    chips: ["Standings", "Draft", "Rookies", "Schedule"],
    imgs: ["ONUR", "ONUR", "ONUR", "ONUR", "ONUR"],
    items: [
      ["WNBA", "Rookie Guard Drops a Career-High and Leads Her Team to a Statement Win on the Road"],
      ["WNBA", "Finals Rematch Set for Sunday as Both Sides Look to Settle the Score Once and for All"],
      ["WNBA", "MVP Race Comes Down to Three Superstars and Every Single Game Now Carries Huge Weight"],
      ["WNBA", "Defensive Masterclass Seals the Win and Holds the League's Top Offense Under 70 Points"],
      ["WNBA", "Expansion Team Builds for the Future With a Bold Draft Night and a Surprise Signing"],
    ],
  },
  {
    k: "ufc", name: "UFC", kind: "arena",
    chips: ["Fight Cards", "Rankings", "Results", "Interviews"],
    imgs: ["ONUR", "ONUR", "ONUR", "ONUR", "ONUR"],
    items: [
      ["UFC", "Title Fight Ends in a Stunning Finish Just Seconds Before the End of the Opening Round"],
      ["UFC", "Main Event Weigh-In Drama Leaves the Fight Card in Doubt Less Than a Day Before the Bell"],
      ["UFC", "Rising Contender Earns a Title Shot After Another Dominant Performance in the Octagon"],
      ["UFC", "Knockout of the Night, Replayed: The Left Hook That Shocked the Entire Arena"],
      ["UFC", "Fight Card Preview: What to Expect From a Stacked Night of Heavy-Hitting Matchups"],
    ],
  },
  {
    k: "rugby", name: "Rugby", kind: "football",
    chips: ["Six Nations", "Rankings", "Fixtures", "Transfers"],
    imgs: ["ONUR", "ONUR", "ONUR", "ONUR", "ONUR"],
    items: [
      ["Six Nations", "Last-Minute Try Seals an Epic Comeback and Sends the Stadium Into Pure Celebration"],
      ["Six Nations", "Six Nations Preview: The Key Battles, the Players to Watch and the Title Favorites"],
      ["Rugby Championship", "Fly-Half Rewrites the Record Books With a Perfect Afternoon Off the Kicking Tee"],
      ["Premiership Rugby", "Scrum Dominance Decides the Test as the Pack Wins Three Crucial Penalties Late On"],
      ["Top 14", "Young Winger Bursts Onto the Scene With a Hat-Trick of Tries on His First Start"],
    ],
  },
  {
    k: "pga", name: "Golf", kind: "tennis",
    chips: ["Leaderboard", "Majors", "Rankings", "Schedule"],
    imgs: ["ONUR", "ONUR", "ONUR", "ONUR", "ONUR"],
    items: [
      ["PGA Tour", "Eagle at the Last Forces a Playoff and Sets Up a Dramatic Sunday Finish for the Title"],
      ["Masters", "Leaderboard Shake-Up on Moving Day as the Overnight Leader Stumbles on the Back Nine"],
      ["The Open", "Rookie Chases a First Major Title With a Fearless Round in Brutal Windy Conditions"],
      ["Ryder Cup", "Course Preview: What Makes This Layout So Hard and Where the Tournament Will Be Won"],
      ["PGA Tour", "Putting Masterclass Seals the Win and Takes the Champion Back to Number One"],
    ],
  },
  {
    k: "boxing", name: "Boxing", kind: "arena",
    chips: ["Fight Schedule", "Rankings", "Results", "Interviews"],
    imgs: ["ONUR", "ONUR", "ONUR", "ONUR", "ONUR"],
    items: [
      ["Heavyweight", "Heavyweight Showdown Confirmed for Winter as Both Camps Agree on Terms and a Date"],
      ["WBC", "Undefeated Champion Retains the Belt With a Dominant Performance Over Twelve Rounds"],
      ["WBA", "Fight Week: Press Conference Highlights, Face-Offs and the Words That Raised the Temperature"],
      ["IBF", "Rising Prospect Scores a Spectacular Knockout and Announces Himself as a Future Star"],
      ["WBO", "Rematch Talk Heats Up After a Controversial Split Decision Left Fans Divided"],
    ],
  },
  {
    k: "athletics", name: "Athletics", kind: "arena",
    chips: ["Diamond League", "Records", "Results", "Schedule"],
    imgs: ["ONUR", "ONUR", "ONUR", "ONUR", "ONUR"],
    items: [
      ["Diamond League", "Sprinter Smashes the Season's Best on a Perfect Night for Fast Times in the Stadium"],
      ["Marathon Majors", "Marathon Course Record Falls as the Leaders Run an Astonishing Negative Split"],
      ["Diamond League", "Diamond League Final: Everything You Need to Know Before the Biggest Night of the Year"],
      ["World Athletics", "High Jumper Clears a New National Record and Eyes an Even Bigger Mark Next Month"],
      ["European Athletics", "Relay Team Takes a Dramatic Gold After a Stunning Last-Leg Surge Down the Home Straight"],
    ],
  },
  {
    k: "badminton", name: "Badminton", kind: "tennis",
    chips: ["BWF Tour", "Rankings", "Results", "Draws"],
    imgs: ["ONUR", "ONUR", "ONUR", "ONUR", "ONUR"],
    items: [
      ["BWF World Tour", "Top Seed Survives a Three-Game Battle and Moves Into the Final After Saving Match Points"],
      ["All England Open", "Doubles Pair Dominates in Straight Games and Barely Gives Up a Single Point"],
      ["BWF World Tour", "Rising Star Reaches Her First Final With a Fearless Display Against the World Number Two"],
      ["Thomas Cup", "Smash of the Tournament Goes Viral as Fans Call It the Shot of the Year"],
      ["BWF Finals", "Draw Revealed for the Season Finale: Group Matchups, Dark Horses and Early Favorites"],
    ],
  },
  {
    k: "tabletennis", name: "Table Tennis", kind: "tennis",
    chips: ["WTT", "Rankings", "Results", "Schedule"],
    imgs: ["ONUR", "ONUR", "ONUR", "ONUR", "ONUR"],
    items: [
      ["WTT Champions", "Lightning Rally Steals the Show as Both Players Refuse to Give an Inch at the Table"],
      ["WTT Star Contender", "Top Seeds Advance in Straight Sets and Set Up a Heavyweight Quarter-Final Clash"],
      ["WTT Finals", "Teen Prodigy Upsets a Former Champion and Becomes the Talk of the Tournament"],
      ["ITTF World Cup", "Team Event Final Goes to the Decider After Three Absolutely Breathtaking Matches"],
      ["WTT Champions", "Serve Techniques Are Changing the Game and Players Are Racing to Keep Up"],
    ],
  },
  {
    k: "nascar", name: "NASCAR", kind: "f1",
    chips: ["Standings", "Schedule", "Results", "Drivers"],
    imgs: ["ONUR", "ONUR", "ONUR", "ONUR", "ONUR"],
    items: [
      ["NASCAR Cup Series", "Last-Lap Pass Wins the Playoff Race and Keeps the Championship Hopes Alive"],
      ["NASCAR Cup Series", "Pit Stop Strategy Pays Off as a Two-Tire Gamble Vaults the Leader Into Victory Lane"],
      ["Daytona 500", "Rookie Takes Pole at the Superspeedway in a Qualifying Session Full of Surprises"],
      ["NASCAR Playoffs", "Championship Four Set for the Finale as the Final Spot Is Decided in a Photo Finish"],
      ["NASCAR Cup Series", "A Big Wreck Reshapes the Title Fight and Sends Two Contenders to the Garage Early"],
    ],
  },
  {
    k: "mls", name: "MLS", kind: "football",
    chips: ["Standings", "Playoffs", "Transfers", "Schedule"],
    imgs: ["ONUR", "ONUR", "ONUR", "ONUR", "ONUR"],
    items: [
      ["MLS", "Late Winner Lifts the Home Side and Keeps Their Unbeaten Run Alive in Front of a Sold-Out Crowd"],
      ["MLS Cup", "Playoff Race Heats Up in the West With Four Teams Separated by Just Two Points"],
      ["MLS", "Designated Player Scores a Brace and Delivers a Masterclass in the Final Third"],
      ["Leagues Cup", "Expansion Side Surprises the League and Climbs Into the Top Four Ahead of Schedule"],
      ["MLS Cup", "Cup Final Tickets: What You Need to Know About Dates, Prices and the Big Matchup"],
    ],
  },
  {
    k: "swimming", name: "Swimming", kind: "arena",
    chips: ["Records", "Results", "Schedule", "Athletes"],
    imgs: ["ONUR", "ONUR", "ONUR", "ONUR", "ONUR"],
    items: [
      ["World Aquatics", "World Record Falls in the Pool as the Crowd Rises for an Unforgettable Swim"],
      ["World Aquatics", "Freestyle Final Decided by a Fingertip After an Extraordinary Race Down the Last Lap"],
      ["European Aquatics", "Relay Squad Storms to Gold After a Blistering Anchor Leg and a New Championship Record"],
      ["World Cup Series", "Teen Sensation Breaks a National Mark and Announces Herself as a Future Champion"],
      ["World Aquatics", "Training Secrets Behind a Champion: The Routine, the Recovery and the Mindset"],
    ],
  },
];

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

/* Next race countdown – edit the date/name */
/* >>> ONUR: Formula 1 yatay banner görseli. Aşağıdaki ONUR yerine görsel adresini yaz. <<< */
const F1_BANNER = "https://res.cloudinary.com/se9fzrfa/image/upload/f_auto/q_auto/Screenshot_9.png";

const RACE = { name: "Las Vegas GP", date: "2026-11-22T06:00:00Z" };

/* =========================================================
   PAGE
   ========================================================= */

const FEAT_LG: Record<string, string> = {
  LaLiga: "la",
  "Premier League": "pl",
  NBA: "nba",
  "Formula 1": "f1",
  Tennis: "atp",
};

export default function SportsPage() {
  /* mobil mi? (sadece 768px ve alti) */
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const on = () => setIsMobile(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  /* hero: masaustunde sadece SLIDES, mobilde SLIDES + FEATURED (tek slider) */
  const [slide, setSlide] = useState(0);
  const heroItems: typeof SLIDES = isMobile
    ? [
        ...SLIDES,
        ...FEATURED.map((f) => ({
          logo: "",
          league: f.tag,
          lg: FEAT_LG[f.tag] || "pl",
          title: [f.title, ""],
          desc: f.desc,
          kind: f.kind,
          src: f.src,
        })),
      ]
    : SLIDES;
  const n = heroItems.length;
  const cur = slide % n;
  useEffect(() => {
    const t = setTimeout(() => setSlide((s) => ((s % n) + 1) % n), 6000);
    return () => clearTimeout(t);
  }, [slide, n]);

  /* featured story */
  const [feat, setFeat] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setFeat((s) => (s + 1) % FEATURED.length), 7000);
    return () => clearTimeout(t);
  }, [feat]);

  /* sag-sol kaydirma (sadece dokunmatik ekran) */
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const swipeProps = (onPrev: () => void, onNext: () => void) => ({
    onTouchStart: (e: { touches: ArrayLike<{ clientX: number; clientY: number }> }) => {
      const t = e.touches[0];
      touchStart.current = { x: t.clientX, y: t.clientY };
    },
    onTouchEnd: (e: { changedTouches: ArrayLike<{ clientX: number; clientY: number }> }) => {
      const s = touchStart.current;
      touchStart.current = null;
      if (!s) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - s.x;
      const dy = t.clientY - s.y;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0) onNext();
        else onPrev();
      }
    },
  });
  const swipeHero = swipeProps(
    () => setSlide((cur - 1 + n) % n),
    () => setSlide((cur + 1) % n)
  );
  const swipeFeat = swipeProps(
    () => setFeat((feat - 1 + FEATURED.length) % FEATURED.length),
    () => setFeat((feat + 1) % FEATURED.length)
  );

  /* standings */
  const [lg, setLg] = useState("Premier League");

  /* standings tab scroller */
  const tabsRef = useRef<HTMLDivElement>(null);
  const [tEdge, setTEdge] = useState({ l: false, r: true });
  const syncTabs = () => {
    const el = tabsRef.current;
    if (!el) return;
    setTEdge({ l: el.scrollLeft > 4, r: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
  };
  const slideTabs = (dir: number) => {
    const el = tabsRef.current;
    if (el) el.scrollBy({ left: dir * 150, behavior: "smooth" });
  };
  useEffect(() => {
    syncTabs();
    window.addEventListener("resize", syncTabs);
    return () => window.removeEventListener("resize", syncTabs);
  }, []);

  /* shorts scroller */
  const shortsRef = useRef<HTMLDivElement>(null);
  const [sEdge, setSEdge] = useState({ l: false, r: true });
  const syncShorts = () => {
    const el = shortsRef.current;
    if (!el) return;
    setSEdge({ l: el.scrollLeft > 4, r: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
  };
  const slideShorts = (dir: number) => {
    const el = shortsRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };
  useEffect(() => {
    syncShorts();
    window.addEventListener("resize", syncShorts);
    return () => window.removeEventListener("resize", syncShorts);
  }, []);

  /* top menu scroller */
  const navRef = useRef<HTMLDivElement>(null);
  const [nEdge, setNEdge] = useState({ l: false, r: true });
  const syncNav = () => {
    const el = navRef.current;
    if (!el) return;
    setNEdge({ l: el.scrollLeft > 4, r: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
  };
  const slideNav = (dir: number) => {
    const el = navRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
  };
  useEffect(() => {
    syncNav();
    window.addEventListener("resize", syncNav);
    return () => window.removeEventListener("resize", syncNav);
  }, []);

  /* today's matches */
  const [mk, setMk] = useState("ucl");
  const [tmMore, setTmMore] = useState(false);
  const tmhRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const h = (e: PointerEvent) => {
      const t = e.target as Node;
      if (tmhRef.current && !tmhRef.current.contains(t)) setTmMore(false);
    };
    document.addEventListener("pointerdown", h);
    return () => document.removeEventListener("pointerdown", h);
  }, []);

  const tmRef = useRef<HTMLDivElement>(null);
  const [tmEdge, setTmEdge] = useState({ l: false, r: true });
  const syncTm = () => {
    const el = tmRef.current;
    if (!el) return;
    setTmEdge({ l: el.scrollLeft > 4, r: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
  };
  const slideTm = (dir: number) => {
    const el = tmRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: "smooth" });
  };
  useEffect(() => {
    const el = tmRef.current;
    if (el) el.scrollLeft = 0;
    syncTm();
  }, [mk]);
  useEffect(() => {
    window.addEventListener("resize", syncTm);
    return () => window.removeEventListener("resize", syncTm);
  }, []);
  const tmRows = TM[mk];
  const tmInMore = TM_MORE.includes(mk);

    const st = STANDINGS[lg];
  const gt = `20px minmax(0,1fr) ${st.w.map((x) => x + "px").join(" ")}`;

  return (
    <div className="sp">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {/* HEADER */}
      <header className="sp-header">
        <div className="sp-wrap sp-bar">
          <a className="sp-logo-t" href="#">
            <img className="sp-logo-img" src={SITE_LOGO} alt="SPORTS" />
          </a>
          <nav className="sp-navw">
            <button className="sp-narr" style={{ visibility: nEdge.l ? "visible" : "hidden" }} onClick={() => slideNav(-1)} aria-label="Scroll menu left">
              <svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg>
            </button>
            <div className="sp-nav" ref={navRef} onScroll={syncNav}>
              {NAV_ITEMS.map(([k, label]) => (
                <a key={k} href="#">
                  <Logo item={L[k]} size={18} />
                  {label}
                </a>
              ))}
            </div>
            <button className="sp-narr" style={{ visibility: nEdge.r ? "visible" : "hidden" }} onClick={() => slideNav(1)} aria-label="Scroll menu right">
              <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg>
            </button>
          </nav>
          <div className="sp-tools">
            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
            <svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10" /></svg>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="sp-hero" {...swipeHero}>
        {heroItems.map((s, i) => (
          <div key={i} className={"sp-slide" + (i === cur ? " on" : "")}>
            <HeroPhoto src={s.src} kind={s.kind} seed={i} />
            <div className="sp-wrap sp-in">
              <div>
                <a className="sp-hlink" href="#">
                  <div className="sp-tag">{s.league}</div>
                  <h1>{s.title[0]}<br />{s.title[1]}</h1>
                  <p className="d">{s.desc}</p>
                </a>
              </div>
              <div className="sp-hlogo">
                {s.logo && s.logo !== "ONUR" ? (
                  <img src={s.logo} alt="" style={{ width: 120, height: 120, objectFit: "contain" }} />
                ) : (
                  <Logo item={L[s.lg]} size={120} />
                )}
              </div>
            </div>
          </div>
        ))}
        <button className="sp-harr l" onClick={() => setSlide((cur - 1 + n) % n)} aria-label="Previous slide">
          <svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg>
        </button>
        <button className="sp-harr r" onClick={() => setSlide((cur + 1) % n)} aria-label="Next slide">
          <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg>
        </button>
        <div className="sp-dots">
          {heroItems.map((_, i) => (
            <button key={i} className={i === cur ? "on" : ""} onClick={() => setSlide(i)} aria-label={`Slide ${i + 1}`} />
          ))}
        </div>
      </section>

      {/* TODAY'S MATCHES */}
      <section className="sp-tmwrap">
        <div className="sp-wrap">
          <div className="sp-tmbox">
            <div className="sp-tmh" ref={tmhRef}>
              <div className="sp-tmt">
                <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4M9 14.5h2V18" /></svg>
                Today&apos;s Matches
              </div>
              <div className="sp-pills">
                {TM_VISIBLE.map((k) => (
                  <button key={k} className={k === mk ? "on" : ""} onClick={() => { setMk(k); setTmMore(false); }}>
                    {tmLabel(k)}
                  </button>
                ))}
              </div>
              <button className={tmInMore ? "on" : ""} onClick={() => setTmMore(!tmMore)} aria-expanded={tmMore}>
                {tmInMore ? tmLabel(mk) : "More"}
                {tmInMore ? (
                  <svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" /></svg>
                ) : (
                  <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                )}
              </button>
              {tmMore && (
                <div className="sp-tmmenu">
                  {TM_MORE.map((k) => (
                    <button key={k} className={k === mk ? "on" : ""} onClick={() => { setMk(k); setTmMore(false); }}>
                      <Logo item={L[k]} size={20} />
                      {tmLabel(k)}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="sp-tmrow">
              <div className="sp-tmpad">
                <button className="sp-tmarr" style={{ visibility: tmEdge.l ? "visible" : "hidden" }} onClick={() => slideTm(-1)} aria-label="Previous matches">
                  <svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg>
                </button>
              </div>
              <div className="sp-tmtrack" ref={tmRef} onScroll={syncTm}>
                {tmRows.map((m, i) => (
                  <a key={mk + i} className="sp-tmcard" href="#">
                    <div className="side"><Logo item={T[m[1]]} size={34} /><span>{T[m[1]].n}</span></div>
                    <div className="time"><small>{m[3]}</small><b>{m[0]}</b></div>
                    <div className="side"><Logo item={T[m[2]]} size={34} /><span>{T[m[2]].n}</span></div>
                  </a>
                ))}
              </div>
              <div className="sp-tmpad">
                <button className="sp-tmarr" style={{ visibility: tmEdge.r ? "visible" : "hidden" }} onClick={() => slideTm(1)} aria-label="Next matches">
                  <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="sp-wrap">
        {/* TOP STORIES */}
        <div className="sp-ts">
          <div className="sp-feat" {...swipeFeat}>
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
            <button className="sp-arr l" onClick={() => setFeat((feat - 1 + FEATURED.length) % FEATURED.length)} aria-label="Previous story">
              <svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg>
            </button>
            <button className="sp-arr r" onClick={() => setFeat((feat + 1) % FEATURED.length)} aria-label="Next story">
              <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg>
            </button>
            <div className="ctr">{feat + 1} / {FEATURED.length}</div>
          </div>

          <div className="sp-list">
            {NEWS.map((n, i) => (
              <a key={i} className="sp-li" href="#">
                <div className="th"><Photo src={n.src} kind={n.kind} seed={n.seed} /></div>
                <div className="tx">
                  <small>{n.tag}</small>
                  <h4>{n.title}</h4>
                </div>
              </a>
            ))}
          </div>

          <aside className="sp-st">
            <div className="sp-tabwrap">
              <button className="sp-tarr" onClick={() => slideTabs(-1)} disabled={!tEdge.l} aria-label="Previous leagues">
                <svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg>
              </button>
              <div className="sp-tabs" ref={tabsRef} onScroll={syncTabs}>
                {TAB_LEAGUES.map((n) => (
                  <button key={n} className={n === lg ? "on" : ""} onClick={() => setLg(n)}>
                    <Logo item={L[STANDINGS[n].key]} size={18} />
                    {n}
                  </button>
                ))}
              </div>
              <button className="sp-tarr" onClick={() => slideTabs(1)} disabled={!tEdge.r} aria-label="Next leagues">
                <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg>
              </button>
            </div>
            <div className="sp-tbl"><table>
              <thead>
                <tr style={{ gridTemplateColumns: gt }}>
                  <th>#</th><th>{st.label}</th>
                  {st.cols.map((c) => <th key={c}>{c}</th>)}
                </tr>
              </thead>
              <tbody>
                {st.rows.map((r, i) => {
                  const tm = T[String(r[0])];
                  return (
                    <tr key={String(r[0])} style={{ gridTemplateColumns: gt }}>
                      <td>{i + 1}</td>
                      <td><div className="club"><Logo item={tm} size={20} />{tm.n}</div></td>
                      {r.slice(1).map((v, j) => (
                        <td key={j} className={j === st.bold ? "pts" : ""}>{v}</td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table></div>
            <a className="sp-full" href="#">View Full Table →</a>
          </aside>
        </div>

        <div className="sp-divider" />

        {/* SHORTS */}
        <h2 className="sp-sec">Shorts <a href="#">See all →</a></h2>
        <div className="sp-shwrap">
        {sEdge.l && (
          <button className="sp-sarr l" onClick={() => slideShorts(-1)} aria-label="Previous shorts">
            <svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg>
          </button>
        )}
        <div className="sp-shorts" ref={shortsRef} onScroll={syncShorts}>
          {SHORTS.map((s, i) => (
            <a key={i} className="sp-sh" href="#">
              <Photo src={s.src} kind={s.kind} seed={s.seed} />
              <span className="dur">{s.dur}</span>
              <span className="play"><svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z" /></svg></span>
              <div className="cap"><small>{s.cat}</small><h4>{s.title}</h4><p>{s.desc}</p></div>
            </a>
          ))}
        </div>
        {sEdge.r && (
          <button className="sp-sarr r" onClick={() => slideShorts(1)} aria-label="Next shorts">
            <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg>
          </button>
        )}
        </div>

        {/* SPORTS BLOCKS */}
        <div className="sp-blks">
          {SPORTS.map((sp, bi) => {
            const bigRight = bi % 2 === 1;
            const [bl, bt] = sp.items[0];
            const big = (
              <a key="big" className="sp-bigt" href="#">
                <div className="im"><Photo src={sp.imgs[0]} kind={sp.kind} seed={bi} /></div>
                <div className="tx">
                  <small className="sp-lbl">{bl}</small>
                  <h3>{bt}</h3>
                  <span>🕑 {TIMES[0]}</span>
                </div>
              </a>
            );
            const grid = (
              <div key="grid" className="sp-mg">
                {sp.items.slice(1).map(([lbl, t], i) => (
                  <a key={i} className="sp-mt" href="#">
                    <div className="im"><Photo src={sp.imgs[i + 1]} kind={sp.kind} seed={bi + i + 1} /></div>
                    <small>{lbl}</small>
                    <h4>{t}</h4>
                    <span>{TIMES[i + 1]}</span>
                  </a>
                ))}
              </div>
            );
            return (
              <section key={sp.k} className="sp-blk">
                <div className="sp-bh">
                  <h2>{sp.name}</h2>
                  <a href="#">See all →</a>
                </div>
                <div className="sp-chips">
                  {sp.chips.map((c) => (
                    <a key={c} href="#">{c}</a>
                  ))}
                </div>
                <div className="sp-bg">{bigRight ? [grid, big] : [big, grid]}</div>
              </section>
            );
          })}
        </div>
      </main>

      <footer className="sp-foot">
        <div className="sp-wrap">
          <div className="sp-ft">
            <div className="sp-fabout">
              <img className="sp-flogo" src={SITE_LOGO} alt="SPORTS" />
              <p>Live scores, standings, breaking stories and shorts from the world of sport, all in one place and updated around the clock.</p>
              <div className="sp-soc">
                <a href="#" aria-label="X"><svg viewBox="0 0 24 24"><path d="M4 4l16 16M20 4L4 20" /></svg></a>
                <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg></a>
                <a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24"><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="M10 9.5l5 2.5-5 2.5z" /></svg></a>
                <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M15 4h-2.5A3.5 3.5 0 0 0 9 7.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V8a1 1 0 0 1 1-1H15z" /></svg></a>
              </div>
            </div>
            <div>
              <h5>Sports</h5>
              <ul>{FOOT_SPORTS.map((x) => <li key={x}><a href="#">{x}</a></li>)}</ul>
            </div>
            <div>
              <h5>Leagues</h5>
              <ul>{FOOT_LEAGUES.map((x) => <li key={x}><a href="#">{x}</a></li>)}</ul>
            </div>
            <div>
              <h5>Company</h5>
              <ul>{FOOT_CO.map((x) => <li key={x}><a href="#">{x}</a></li>)}</ul>
            </div>
            <div className="sp-fnl">
              <h5>Newsletter</h5>
              <p>The biggest stories and results, straight to your inbox every morning.</p>
              <form onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Your email address" aria-label="Email address" />
                <button type="submit">Subscribe</button>
              </form>
            </div>
          </div>
          <div className="sp-fbar"><span>© 2026 SPORTS. All rights reserved.</span><span>Privacy · Terms · Cookies</span></div>
        </div>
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
