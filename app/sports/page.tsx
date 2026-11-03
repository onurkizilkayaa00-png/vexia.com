/* =========================================================
   MOBILE FIX  (sadece 768px ve altı - masaüstünü etkilemez)
   Bu bloğu CSS sabitinin içine, en alttaki
   @media(max-width:640px){ ... } bloğunun HEMEN ALTINA,
   kapanış backtick'inden (`;) ÖNCE yapıştırın.
   ========================================================= */
@media(max-width:768px){
  .sp{overflow-x:clip;padding-bottom:76px}
  .sp .sp-wrap{padding-left:16px;padding-right:16px}
  .sp-ts>*,.sp-mid>*,.sp-left,.sp-match,.sp-st{min-width:0}

  /* header */
  .sp .sp-bar{height:54px}
  .sp .sp-logo-img{height:22px}
  .sp .sp-tools{gap:14px}

  /* HERO: tam genişlik görsel, yazı altta, logo sağ üstte */
  .sp .sp-hero{height:440px}
  .sp .sp-hp{--fw:100%}
  .sp .sp-hstage{width:100%;left:0;transform:none}
  .sp .sp-hmir{display:none}
  .sp .sp-hmain img{object-position:center 20%}
  .sp .sp-hshade{background:linear-gradient(0deg,rgba(0,0,0,.94) 0%,rgba(0,0,0,.6) 38%,rgba(0,0,0,.08) 72%),linear-gradient(180deg,rgba(0,0,0,.35) 0%,rgba(0,0,0,0) 25%)}
  .sp .sp-in{align-items:flex-end;justify-content:flex-start;padding:0 16px 54px}
  .sp .sp-in>div:first-child{width:100%;max-width:100%}
  .sp .sp-hero h1{font-size:26px;line-height:1.15;max-width:100%}
  .sp .sp-hero .d{max-width:100%;font-size:12.5px;margin:10px 0 16px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .sp .sp-tag{margin-bottom:10px;font-size:10.5px}
  .sp .sp-hlogo{display:flex;position:absolute;top:14px;right:16px;margin:0;z-index:3}
  .sp .sp-hlogo img,.sp .sp-hlogo .sp-badge{width:44px!important;height:44px!important}
  .sp .sp-dots{left:16px;bottom:22px}
  .sp .sp-dots button{width:26px}
  .sp .sp-harr{top:auto;bottom:10px;transform:none;width:34px;height:34px}
  .sp .sp-harr:hover{transform:none}
  .sp .sp-harr.l{left:auto;right:50px}
  .sp .sp-harr.r{left:auto;right:12px}
  .sp .sp-harr svg{width:22px;height:22px}

  /* leagues */
  .sp .sp-leagues .row{gap:10px}
  .sp .sp-lg{flex:0 0 84px;padding:11px 4px}

  /* section titles */
  .sp .sp-sec{margin:34px 0 14px;font-size:20px}
  .sp .sp-divider{margin-top:30px}

  /* TOP STORIES */
  .sp .sp-ts{grid-template-columns:minmax(0,1fr);gap:20px}
  .sp .sp-feat{height:280px;grid-column:auto;border-radius:12px}
  .sp .sp-feat .cap{left:16px;right:16px;bottom:38px}
  .sp .sp-feat h3{font-size:21px;margin:8px 0 6px}
  .sp .sp-feat .cap p{font-size:12px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .sp .sp-feat .meta{left:16px;bottom:14px;gap:12px;font-size:10.5px}
  .sp .sp-feat .ctr{right:16px;bottom:14px;font-size:10.5px}
  .sp .sp-arr{top:42%;width:30px;height:30px}
  .sp .sp-arr.l{left:8px}
  .sp .sp-arr.r{right:8px}
  .sp .sp-arr svg{width:24px;height:24px}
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

  /* footer */
  .sp .sp-foot{margin-top:36px}
  .sp .sp-foot .sp-wrap{flex-direction:column;gap:8px;align-items:flex-start}

  /* live ticker */
  .sp .sp-live{height:46px}
  .sp .sp-live .lb{padding:0 12px;font-size:9.5px;gap:7px}
  .sp .sp-lm{padding:5px 12px;font-size:10px;gap:8px}
  .sp .sp-lm b{font-size:12px}
}
