<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>SPORTS – Spor Haberleri ve Canlı Sonuçlar</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
/* =========================================================
   GÖRSELLER: Tüm görseller aşağıdaki gibi inline "--img"
   değişkeniyle verilir. Kendi dosya yolunuzla değiştirin.
   Görsel yoksa koyu gradyan arka plan görünür.
   ========================================================= */
:root{
  --bg:#f6f7f9; --card:#fff; --ink:#0b0d12; --muted:#6b7280; --line:#e8eaee;
  --red:#e5182a; --dark:#08090c; --radius:14px; --wrap:1360px;
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:'Inter',system-ui,sans-serif;background:var(--bg);color:var(--ink);padding-bottom:64px;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}
img{max-width:100%;display:block}
.wrap{max-width:var(--wrap);margin:0 auto;padding:0 28px}
.ph{background:var(--img) center/cover no-repeat, linear-gradient(135deg,#222a38,#0b0d12)}

/* ---------- HEADER ---------- */
.header{position:absolute;top:0;left:0;right:0;z-index:30;color:#fff;background:linear-gradient(#000a,#0000)}
.header .bar{display:flex;align-items:center;justify-content:space-between;height:62px}
.logo{display:flex;align-items:center;gap:10px;font-weight:800;letter-spacing:.22em;font-size:14px}
.logo i{width:28px;height:18px;background:#fff;transform:skewX(-22deg);display:block;border-radius:2px}
.nav{display:flex;gap:34px;font-size:12px;font-weight:500;color:#ffffffcc}
.nav a:hover,.nav a.on{color:#fff}
.tools{display:flex;gap:18px;align-items:center}
.tools svg{width:17px;height:17px;stroke:#fff;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}

/* ---------- HERO ---------- */
.hero{position:relative;height:540px;background:var(--dark);color:#fff;overflow:hidden}
.slide{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .8s ease,visibility .8s}
.slide.on{opacity:1;visibility:visible}
.slide .ph{position:absolute;inset:0;background-position:70% 20%}
.slide::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#000d 0%,#000a 30%,#0000 62%),linear-gradient(0deg,#000a,#0000 35%)}
.slide .in{position:relative;z-index:2;height:100%;display:flex;align-items:center;justify-content:space-between}
.tag{display:inline-flex;align-items:center;gap:8px;font-size:11px;font-weight:700;letter-spacing:.04em;margin-bottom:18px}
.tag::before{content:"";width:12px;height:14px;background:var(--red);transform:skewX(-20deg);display:block}
.hero h1{font-size:44px;line-height:1.08;font-weight:700;max-width:520px;letter-spacing:-.02em}
.hero p.d{font-size:13px;color:#ffffffd0;max-width:330px;margin:16px 0 26px;line-height:1.55}
.btn{display:inline-flex;align-items:center;gap:14px;background:#fff;color:#000;font-weight:600;font-size:12px;padding:11px 18px;border-radius:8px}
.score{width:300px;margin-right:6px;align-self:flex-start;margin-top:150px}
.score .tag{margin-bottom:22px}
.score .t{font-size:13px;font-weight:600;margin-bottom:14px}
.score .row{display:flex;align-items:center;gap:18px}
.crest{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:14px;background:#fff;color:#111;border:3px solid #ffffff55}
.crest.red{background:#d11a2a;color:#fff}
.score .n{font-size:38px;font-weight:700;display:flex;align-items:center;gap:14px}
.score .n small{font-size:11px;font-weight:500;color:#ffffffaa}
.score .m{font-size:11px;color:#ffffffbb;margin-top:12px;padding-left:96px}
.dots{position:absolute;z-index:5;left:max(28px,calc((100% - var(--wrap))/2 + 28px));bottom:26px;display:flex;gap:8px}
.dots button{width:34px;height:3px;background:#ffffff55;border-radius:3px;overflow:hidden;position:relative}
.dots button.on::after{content:"";position:absolute;inset:0;background:#fff;animation:fill 6s linear forwards}
@keyframes fill{from{transform:translateX(-100%)}to{transform:none}}

/* ---------- LEAGUES ---------- */
.leagues{background:#fff;border-bottom:1px solid var(--line)}
.leagues .row{display:flex;gap:12px;padding:16px 0;overflow-x:auto;scrollbar-width:none}
.lg{flex:1 0 96px;display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px 6px;border:1px solid var(--line);border-radius:12px;font-size:10px;font-weight:600;text-align:center;background:#fff;transition:.2s}
.lg:hover{box-shadow:0 8px 22px #0001;transform:translateY(-2px)}
.lg b{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:12px;font-weight:800}

/* ---------- SECTION TITLES ---------- */
.sec{margin:44px 0 18px;font-size:22px;font-weight:700;letter-spacing:-.01em;display:flex;align-items:center;justify-content:space-between}
.sec a{font-size:11px;font-weight:600;color:var(--muted)}

/* ---------- TOP STORIES ---------- */
.ts{display:grid;grid-template-columns:minmax(0,1.9fr) minmax(0,.8fr) minmax(0,.95fr);gap:20px;align-items:start}
.feat{position:relative;height:370px;border-radius:var(--radius);overflow:hidden;color:#fff}
.feat .fs{position:absolute;inset:0;opacity:0;transition:opacity .6s}
.feat .fs.on{opacity:1}
.feat .fs .ph{position:absolute;inset:0}
.feat .fs::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#000e 0%,#0006 45%,#0000 75%)}
.feat .cap{position:absolute;z-index:2;left:26px;right:80px;bottom:60px}
.feat h3{font-size:30px;line-height:1.1;margin:12px 0 10px;font-weight:700}
.feat p{font-size:12px;color:#ffffffcc;max-width:360px;line-height:1.5}
.feat .meta{position:absolute;z-index:2;left:26px;bottom:20px;font-size:11px;color:#ffffffcc;display:flex;gap:18px}
.feat .ctr{position:absolute;z-index:2;right:22px;bottom:20px;font-size:11px;color:#fff;display:flex;align-items:center;gap:10px}
.arr{position:absolute;z-index:3;right:22px;top:50%;width:32px;height:32px;border-radius:50%;border:1px solid #fff9;display:grid;place-items:center;background:#0006;backdrop-filter:blur(6px)}
.arr svg,.round svg{width:14px;height:14px;stroke:#fff;fill:none;stroke-width:2}
.list{display:flex;flex-direction:column;gap:10px}
.li{display:flex;gap:12px;background:#fff;border-radius:12px;padding:7px;border:1px solid var(--line);align-items:center}
.li .ph{width:82px;height:62px;border-radius:9px;flex:none}
.li small{font-size:9px;font-weight:700;color:var(--muted);letter-spacing:.04em}
.li small.r{color:var(--red)}
.li h4{font-size:12.5px;line-height:1.25;font-weight:600;margin:3px 0}
.li span{font-size:10px;color:var(--muted);display:flex;align-items:center;gap:4px}

/* standings */
.st{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:16px 16px 14px;box-shadow:0 6px 24px #0000000a}
.st .top{display:flex;align-items:center;justify-content:space-between;position:relative}
.dd{font-weight:700;font-size:14px;display:flex;align-items:center;gap:8px}
.dd svg{width:12px;height:12px;stroke:#000;fill:none;stroke-width:2.5}
.menu{position:absolute;top:30px;left:0;background:#fff;border:1px solid var(--line);border-radius:10px;box-shadow:0 14px 32px #0002;padding:6px;z-index:10;display:none;min-width:170px}
.menu.open{display:block}
.menu button{display:block;width:100%;text-align:left;padding:8px 10px;font-size:12px;font-weight:500;border-radius:7px}
.menu button:hover{background:var(--bg)}
.tabs{display:flex;gap:16px;margin:14px 0 6px;border-bottom:1px solid var(--line);font-size:11px;color:var(--muted);font-weight:500}
.tabs button{padding-bottom:8px;border-bottom:2px solid transparent;margin-bottom:-1px}
.tabs button.on{color:var(--red);border-color:var(--red);font-weight:700}
table{width:100%;border-collapse:collapse;font-size:11px}
th{font-weight:500;color:var(--muted);text-align:center;padding:8px 2px}
td{padding:9px 2px;text-align:center;border-top:1px solid #f1f2f4}
th:nth-child(2),td:nth-child(2){text-align:left}
td.c{display:flex;align-items:center;gap:8px;font-weight:600;text-align:left}
td.c i{width:18px;height:18px;border-radius:50%;display:inline-grid;place-items:center;font-size:7px;font-style:normal;color:#fff;font-weight:800}
td.p{font-weight:800}
.full{display:block;margin:12px auto 0;width:max-content;border:1px solid var(--line);padding:8px 18px;border-radius:20px;font-size:11px;font-weight:600}

/* ---------- SHORTS ---------- */
.shorts{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.sh{position:relative;aspect-ratio:9/14;border-radius:var(--radius);overflow:hidden;color:#fff;display:block;transition:.3s}
.sh:hover{transform:translateY(-4px);box-shadow:0 18px 40px #0004}
.sh .ph{position:absolute;inset:0;transition:transform .5s}
.sh:hover .ph{transform:scale(1.05)}
.sh::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#000f 0%,#000a 28%,#0000 62%)}
.sh .play{position:absolute;z-index:2;top:16px;right:16px;width:34px;height:34px;border-radius:50%;background:#0007;backdrop-filter:blur(6px);display:grid;place-items:center;border:1px solid #fff5}
.sh .play svg{width:12px;height:12px;fill:#fff}
.sh .dur{position:absolute;z-index:2;top:22px;left:16px;font-size:10px;font-weight:700;background:var(--red);padding:3px 8px;border-radius:5px}
.sh .cap{position:absolute;z-index:2;left:18px;right:18px;bottom:18px}
.sh small{font-size:10px;font-weight:700;letter-spacing:.06em;color:#ffffffbb}
.sh h4{font-size:18px;line-height:1.2;font-weight:700;margin:6px 0 6px}
.sh p{font-size:11px;color:#ffffffbb;line-height:1.45}

/* ---------- ORTA BÖLÜM (benim tasarımım) ---------- */
.mid{display:grid;grid-template-columns:minmax(0,2.2fr) minmax(0,1fr);gap:20px;margin-top:44px}
.f1{position:relative;border-radius:var(--radius);overflow:hidden;color:#fff;min-height:150px;display:flex;align-items:center;padding:0 30px;background:#0b0d12}
.f1 .ph{position:absolute;inset:0;background-position:80% 50%}
.f1::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#000 0%,#000c 40%,#0000 80%)}
.f1 .tx{position:relative;z-index:2}
.f1 h3{font-size:26px;margin:10px 0 6px;font-weight:700}
.f1 p{font-size:12px;color:#ffffffbb;margin-bottom:14px}
.f1 .btn{padding:8px 14px;font-size:11px}
.cd{position:absolute;z-index:2;right:30px;top:50%;transform:translateY(-50%);display:flex;gap:10px;text-align:center}
.cd div{background:#ffffff18;backdrop-filter:blur(8px);border:1px solid #ffffff30;border-radius:10px;padding:10px 12px;min-width:56px}
.cd b{font-size:22px;display:block}
.cd span{font-size:9px;color:#ffffffaa;text-transform:uppercase;letter-spacing:.06em}
.match{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:16px}
.match h4{font-size:13px;margin-bottom:10px}
.mr{display:flex;align-items:center;justify-content:space-between;padding:9px 0;border-top:1px solid #f1f2f4;font-size:12px;font-weight:600}
.mr em{font-style:normal;color:var(--muted);font-weight:500;font-size:10px;width:42px}
.mr b{flex:1;text-align:center}
.world{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.wc{background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden;transition:.25s}
.wc:hover{box-shadow:0 12px 28px #0001;transform:translateY(-3px)}
.wc .ph{height:130px}
.wc div{padding:12px 14px 14px}
.wc small{font-size:9px;font-weight:700;color:var(--red);letter-spacing:.05em}
.wc h5{font-size:13px;line-height:1.3;margin:5px 0 6px;font-weight:700}
.wc span{font-size:10px;color:var(--muted)}
.news{margin-top:44px;background:var(--dark);color:#fff;border-radius:var(--radius);padding:30px 34px;display:flex;align-items:center;justify-content:space-between;gap:30px;background-image:linear-gradient(120deg,#e5182a30,#0000 50%)}
.news h3{font-size:22px}
.news p{font-size:12px;color:#ffffffaa;margin-top:6px}
.news form{display:flex;gap:10px}
.news input{background:#ffffff14;border:1px solid #ffffff2a;color:#fff;padding:12px 16px;border-radius:9px;width:280px;font:inherit;font-size:12px;outline:0}
.news button{background:var(--red);color:#fff;font-weight:600;font-size:12px;padding:0 22px;border-radius:9px}
footer{margin-top:50px;padding:26px 0 30px;border-top:1px solid var(--line);font-size:11px;color:var(--muted)}
footer .wrap{display:flex;justify-content:space-between}

/* ---------- CANLI SONUÇ ŞERİDİ ---------- */
.live{position:fixed;left:0;right:0;bottom:0;z-index:50;height:56px;background:#0a0b0f;color:#fff;display:flex;align-items:center;border-top:1px solid #ffffff1a}
.live .lb{flex:none;height:100%;display:flex;align-items:center;gap:10px;padding:0 24px;font-size:11px;font-weight:800;letter-spacing:.08em;background:#0a0b0f;position:relative;z-index:2;box-shadow:12px 0 16px #0a0b0f}
.live .lb::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--red);animation:blink 1.2s infinite}
@keyframes blink{50%{opacity:.25}}
.mq{flex:1;overflow:hidden}
.track{display:flex;gap:14px;width:max-content;animation:run 45s linear infinite}
.mq:hover .track{animation-play-state:paused}
@keyframes run{to{transform:translateX(-50%)}}
.lm{display:flex;align-items:center;gap:12px;padding:8px 16px;border:1px solid #ffffff22;border-radius:10px;font-size:11px;font-weight:600;white-space:nowrap}
.lm i{width:20px;height:20px;border-radius:50%;display:inline-grid;place-items:center;font-size:7px;font-style:normal;font-weight:800;color:#fff}
.lm b{font-size:13px}
.lm s{text-decoration:none;color:#ff4d5d;font-size:10px}

/* ---------- RESPONSIVE ---------- */
@media(max-width:1100px){
  .ts{grid-template-columns:1fr 1fr}.feat{grid-column:1/-1}
  .shorts{grid-template-columns:repeat(2,1fr)}.mid{grid-template-columns:1fr}.world{grid-template-columns:repeat(2,1fr)}
  .score{display:none}.nav{display:none}
}
@media(max-width:640px){
  .hero{height:480px}.hero h1{font-size:30px}.ts{grid-template-columns:1fr}
  .news{flex-direction:column;align-items:flex-start}.news input{width:100%}.news form{width:100%}
  .cd{display:none}.wrap{padding:0 16px}
}
</style>
</head>
<body>

<!-- HEADER -->
<header class="header">
  <div class="wrap bar">
    <a class="logo" href="#"><i></i>SPORTS</a>
    <nav class="nav">
      <a href="#" class="on">Futbol</a><a href="#">Basketbol</a><a href="#">Tenis</a>
      <a href="#">Formula 1</a><a href="#">Diğer Sporlar</a><a href="#">Canlı Sonuçlar</a>
    </nav>
    <div class="tools">
      <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
      <svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg>
    </div>
  </div>
</header>

<!-- HERO SLIDER (5 slayt) -->
<section class="hero" id="hero">
  <div class="slide on">
    <div class="ph" style="--img:url('images/hero-1.jpg')"></div>
    <div class="wrap in">
      <div>
        <div class="tag">LA LIGA</div>
        <h1>Real Madrid,<br>Liderliğini Sürdürüyor</h1>
        <p class="d">La Liga'da heyecan devam ederken Real Madrid, son maçta aldığı galibiyetle zirvedeki yerini korudu.</p>
        <a class="btn" href="#">Haberi Oku <span>→</span></a>
      </div>
      <div class="score">
        <div class="tag">LA LIGA</div>
        <div class="t">Real Madrid</div>
        <div class="row">
          <div class="crest">RM</div>
          <div class="n">2 <small>vs</small> 0</div>
          <div class="crest red">GI</div>
        </div>
        <div class="m">Maç Sonucu<br><br>90'</div>
      </div>
    </div>
  </div>
  <div class="slide">
    <div class="ph" style="--img:url('images/hero-2.jpg')"></div>
    <div class="wrap in"><div>
      <div class="tag">FORMULA 1</div>
      <h1>Verstappen, İspanya'da Zirveye Çıktı</h1>
      <p class="d">Yarışın son turlarında gelen strateji hamlesi kazananı belirledi.</p>
      <a class="btn" href="#">Haberi Oku <span>→</span></a>
    </div></div>
  </div>
  <div class="slide">
    <div class="ph" style="--img:url('images/hero-3.jpg')"></div>
    <div class="wrap in"><div>
      <div class="tag">NBA</div>
      <h1>Playoff Yarışı Doğuda Kızışıyor</h1>
      <p class="d">Konferans sıralamasında son hafta kritik karşılaşmalara sahne olacak.</p>
      <a class="btn" href="#">Haberi Oku <span>→</span></a>
    </div></div>
  </div>
  <div class="slide">
    <div class="ph" style="--img:url('images/hero-4.jpg')"></div>
    <div class="wrap in"><div>
      <div class="tag">TENİS</div>
      <h1>Alcaraz Finalde Rakibini Eledi</h1>
      <p class="d">Kortun hâkimi genç yıldız, üç sette büyük bir performans sergiledi.</p>
      <a class="btn" href="#">Haberi Oku <span>→</span></a>
    </div></div>
  </div>
  <div class="slide">
    <div class="ph" style="--img:url('images/hero-5.jpg')"></div>
    <div class="wrap in"><div>
      <div class="tag">SÜPER LİG</div>
      <h1>Derbi Öncesi Son Gelişmeler</h1>
      <p class="d">Sakat ve cezalı oyuncular, muhtemel 11'ler ve maç öncesi tüm detaylar.</p>
      <a class="btn" href="#">Haberi Oku <span>→</span></a>
    </div></div>
  </div>
  <div class="dots" id="dots"></div>
</section>

<!-- LİG LOGOLARI -->
<section class="leagues">
  <div class="wrap row">
    <!-- Gerçek logo için <b> yerine <img src="logo.png"> kullanın -->
    <a class="lg" href="#"><b style="background:#3d195b">PL</b>Premier League</a>
    <a class="lg" href="#"><b style="background:#e5182a">LL</b>LaLiga</a>
    <a class="lg" href="#"><b style="background:#0a6cff">SA</b>Serie A</a>
    <a class="lg" href="#"><b style="background:#d20515">BL</b>Bundesliga</a>
    <a class="lg" href="#"><b style="background:#0b1d4d">L1</b>Ligue 1</a>
    <a class="lg" href="#"><b style="background:#0a2a6b">UCL</b>UEFA Champions League</a>
    <a class="lg" href="#"><b style="background:#c8102e">NBA</b>NBA</a>
    <a class="lg" href="#"><b style="background:#f26b21">EL</b>EuroLeague</a>
    <a class="lg" href="#"><b style="background:#e10600">F1</b>Formula 1</a>
    <a class="lg" href="#"><b style="background:#0b2a6b">ATP</b>ATP Tour</a>
    <a class="lg" href="#"><b style="background:#8a2be2">WTA</b>WTA</a>
    <a class="lg" href="#"><b style="background:#111">GP</b>MotoGP</a>
  </div>
</section>

<!-- TOP STORIES -->
<main class="wrap">
  <h2 class="sec">Top Stories</h2>
  <div class="ts">
    <!-- Manşet -->
    <div class="feat" id="feat">
      <div class="fs on"><div class="ph" style="--img:url('images/story-1.jpg')"></div>
        <div class="cap"><div class="tag">LaLiga</div><h3>Madrid'in Yükselişi Sürüyor</h3><p>Real Madrid, şampiyonluk yarışında bir kritik galibiyet daha alarak liderliğini sağlamlaştırdı.</p></div>
        <div class="meta"><span>🕑 12 dk önce</span><span>💬 24 yorum</span></div></div>
      <div class="fs"><div class="ph" style="--img:url('images/story-2.jpg')"></div>
        <div class="cap"><div class="tag">Premier League</div><h3>Zirve Mücadelesi Kızışıyor</h3><p>İlk üç takım arasındaki fark bir maça indi.</p></div>
        <div class="meta"><span>🕑 1 saat önce</span><span>💬 18 yorum</span></div></div>
      <div class="fs"><div class="ph" style="--img:url('images/story-3.jpg')"></div>
        <div class="cap"><div class="tag">NBA</div><h3>Gecenin Oyuncusu Belli Oldu</h3><p>Üçlük yağmuruyla gelen galibiyet, maçın en çok konuşulan anıydı.</p></div>
        <div class="meta"><span>🕑 2 saat önce</span><span>💬 31 yorum</span></div></div>
      <div class="fs"><div class="ph" style="--img:url('images/story-4.jpg')"></div>
        <div class="cap"><div class="tag">Formula 1</div><h3>Sıralama Turlarında Sürpriz</h3><p>Pole pozisyonu son saniyelerde el değiştirdi.</p></div>
        <div class="meta"><span>🕑 3 saat önce</span><span>💬 9 yorum</span></div></div>
      <div class="fs"><div class="ph" style="--img:url('images/story-5.jpg')"></div>
        <div class="cap"><div class="tag">Tenis</div><h3>Yeni Sezonun İlk Finali</h3><p>Genç yetenekler büyük sahnede ilk kez karşı karşıya geliyor.</p></div>
        <div class="meta"><span>🕑 4 saat önce</span><span>💬 12 yorum</span></div></div>
      <button class="arr" id="featNext" aria-label="Sonraki"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>
      <div class="ctr" id="ctr">1 / 5</div>
    </div>

    <!-- Haber listesi -->
    <div class="list">
      <a class="li" href="#"><div class="ph" style="--img:url('images/n-1.jpg')"></div><div><small class="r">NBA</small><h4>Playoff Yarışı Doğuda Kızışıyor</h4><span>🕑 3 saat önce</span></div></a>
      <a class="li" href="#"><div class="ph" style="--img:url('images/n-2.jpg')"></div><div><small class="r">F1</small><h4>Verstappen İspanya'da Kazandı</h4><span>🕑 5 saat önce</span></div></a>
      <a class="li" href="#"><div class="ph" style="--img:url('images/n-3.jpg')"></div><div><small class="r">TENİS</small><h4>Alcaraz Finale Yükseldi</h4><span>🕑 7 saat önce</span></div></a>
      <a class="li" href="#"><div class="ph" style="--img:url('images/n-4.jpg')"></div><div><small class="r">BASKETBOL</small><h4>Anadolu Efes Kritik Maçı Aldı</h4><span>🕑 9 saat önce</span></div></a>
    </div>

    <!-- Puan durumu -->
    <aside class="st">
      <div class="top">
        <div class="dd" id="ddBtn"><span id="ddName">Premier League</span>
          <svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></div>
        <div class="menu" id="menu"></div>
      </div>
      <div class="tabs" id="tabs"></div>
      <table>
        <thead><tr><th>#</th><th>Kulüp</th><th>O</th><th>G</th><th>B</th><th>M</th><th>AV</th><th>P</th></tr></thead>
        <tbody id="tbody"></tbody>
      </table>
      <a class="full" href="#">Tüm Tabloyu Gör →</a>
    </aside>
  </div>

  <!-- SHORTS -->
  <h2 class="sec">Shorts <a href="#">Tümünü Gör →</a></h2>
  <div class="shorts">
    <a class="sh" href="#"><div class="ph" style="--img:url('images/short-1.jpg')"></div><span class="dur">0:45</span>
      <span class="play"><svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"/></svg></span>
      <div class="cap"><small>EFSANELER</small><h4>Efsane Sporcuların Unutulmaz Anları</h4><p>Tarihe geçen o büyük anları yeniden keşfedin.</p></div></a>
    <a class="sh" href="#"><div class="ph" style="--img:url('images/short-2.jpg')"></div><span class="dur">0:32</span>
      <span class="play"><svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"/></svg></span>
      <div class="cap"><small>FUTBOL</small><h4>Haftanın En Güzel 5 Golü</h4><p>Köşeye giden füzeler ve uzaktan harikalar.</p></div></a>
    <a class="sh" href="#"><div class="ph" style="--img:url('images/short-3.jpg')"></div><span class="dur">0:28</span>
      <span class="play"><svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"/></svg></span>
      <div class="cap"><small>BASKETBOL</small><h4>Smaçların Gecesi: En İyi Anlar</h4><p>Potayı sallayan ve salonu ayağa kaldıran hamleler.</p></div></a>
    <a class="sh" href="#"><div class="ph" style="--img:url('images/short-4.jpg')"></div><span class="dur">0:51</span>
      <span class="play"><svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"/></svg></span>
      <div class="cap"><small>FORMULA 1</small><h4>Pistte Nefes Kesen Sollamalar</h4><p>Son turda gelen müthiş geçişi izleyin.</p></div></a>
  </div>

  <!-- ORTA BÖLÜM -->
  <div class="mid">
    <div>
      <div class="f1">
        <div class="ph" style="--img:url('images/f1-banner.jpg')"></div>
        <div class="tx">
          <div class="tag">FORMULA 1</div>
          <h3>F1'de Heyecan Dorukta</h3>
          <p>Sezonun 6. yarışı, Monako'da nefesleri kesecek.</p>
          <a class="btn" href="#">Detayları Gör <span>→</span></a>
        </div>
        <div class="cd" id="cd">
          <div><b id="cdD">00</b><span>Gün</span></div><div><b id="cdH">00</b><span>Saat</span></div>
          <div><b id="cdM">00</b><span>Dk</span></div><div><b id="cdS">00</b><span>Sn</span></div>
        </div>
      </div>

      <h2 class="sec" style="margin-top:34px;font-size:18px">Dünyadan Spor <a href="#">Tümünü Gör →</a></h2>
      <div class="world">
        <a class="wc" href="#"><div class="ph" style="--img:url('images/w-1.jpg');height:130px;padding:0"></div><div><small>NBA</small><h5>LeBron James'ten Tarihi Performans</h5><span>4 saat önce</span></div></a>
        <a class="wc" href="#"><div class="ph" style="--img:url('images/w-2.jpg');height:130px;padding:0"></div><div><small>TENİS</small><h5>Swiatek, Roma'da Yarı Finalde</h5><span>5 saat önce</span></div></a>
        <a class="wc" href="#"><div class="ph" style="--img:url('images/w-3.jpg');height:130px;padding:0"></div><div><small>FORMULA 1</small><h5>Hamilton'dan Duygusal Açıklama</h5><span>7 saat önce</span></div></a>
        <a class="wc" href="#"><div class="ph" style="--img:url('images/w-4.jpg');height:130px;padding:0"></div><div><small>FUTBOL</small><h5>Arda Güler, Real Madrid'de Formayı Unutmadı</h5><span>8 saat önce</span></div></a>
      </div>
    </div>

    <aside class="match">
      <h4>Günün Maçları</h4>
      <div class="mr"><em>20:00</em><b>Galatasaray – Fenerbahçe</b></div>
      <div class="mr"><em>21:45</em><b>Inter – Milan</b></div>
      <div class="mr"><em>22:00</em><b>Man. City – Arsenal</b></div>
      <div class="mr"><em>22:00</em><b>Barcelona – Atlético</b></div>
      <div class="mr"><em>23:00</em><b>Bayern – Dortmund</b></div>
      <div class="mr"><em>02:30</em><b>Lakers – Celtics</b></div>
    </aside>
  </div>

  <!-- BÜLTEN -->
  <section class="news">
    <div><h3>Hiçbir Maçı Kaçırma</h3><p>Günün önemli haberleri ve skorlar her sabah e-postanda.</p></div>
    <form onsubmit="event.preventDefault();this.querySelector('input').value='';alert('Teşekkürler!')">
      <input type="email" placeholder="E-posta adresin" required><button>Abone Ol</button>
    </form>
  </section>
</main>

<footer><div class="wrap"><span>© 2026 SPORTS. Tüm hakları saklıdır.</span><span>Hakkımızda · İletişim · Gizlilik</span></div></footer>

<!-- KAYAN CANLI SONUÇLAR -->
<div class="live">
  <div class="lb">LIVE SCORES</div>
  <div class="mq"><div class="track" id="track"></div></div>
</div>

<script>
/* ===== HERO SLIDER ===== */
(function(){
  const slides=[...document.querySelectorAll('#hero .slide')],dots=document.getElementById('dots');
  let i=0,t;
  slides.forEach((_,k)=>{const b=document.createElement('button');b.onclick=()=>go(k);dots.appendChild(b)});
  function go(n){
    i=n;slides.forEach((s,k)=>s.classList.toggle('on',k===n));
    [...dots.children].forEach((d,k)=>{d.classList.remove('on');if(k===n){void d.offsetWidth;d.classList.add('on')}});
    clearTimeout(t);t=setTimeout(()=>go((i+1)%slides.length),6000);
  }
  go(0);
})();

/* ===== MANŞET (1/5) ===== */
(function(){
  const s=[...document.querySelectorAll('#feat .fs')],c=document.getElementById('ctr');let i=0;
  const go=n=>{i=(n+s.length)%s.length;s.forEach((x,k)=>x.classList.toggle('on',k===i));c.textContent=(i+1)+' / '+s.length};
  document.getElementById('featNext').onclick=()=>go(i+1);
  setInterval(()=>go(i+1),7000);
})();

/* ===== PUAN DURUMU =====
   Örnek veridir. Gerçek veri için kendi API'nize bağlayın. */
const LEAGUES={
 'Premier League':[['Arsenal','AR','#e5182a',32,25,5,2,'+52',80],['Man City','MC','#6cabdd',32,24,4,4,'+45',76],['Liverpool','LI','#c8102e',32,22,6,4,'+38',72],['Aston Villa','AV','#7a003c',32,20,6,6,'+22',66],['Tottenham','TO','#132257',32,18,7,7,'+19',61]],
 'LaLiga':[['Real Madrid','RM','#555',32,26,5,1,'+52',83],['Barcelona','BA','#a50044',32,24,4,4,'+45',76],['Girona','GI','#d11a2a',33,21,6,6,'+24',69],['Atlético Madrid','AT','#c8102e',32,20,4,8,'+20',64],['Athletic Bilbao','AB','#c8102e',32,17,8,7,'+18',59]],
 'Serie A':[['Inter','IN','#0a2a6b',32,26,4,2,'+55',82],['Milan','MI','#c8102e',32,21,5,6,'+28',68],['Juventus','JU','#222',32,19,9,4,'+24',66],['Atalanta','AT','#1c5fa8',32,18,5,9,'+22',59],['Roma','RO','#8b1a1a',32,17,7,8,'+15',58]],
 'Bundesliga':[['Leverkusen','LE','#e32219',30,26,4,0,'+62',82],['Bayern','BA','#dc052d',30,22,4,4,'+48',70],['Stuttgart','ST','#c8102e',30,21,4,5,'+31',67],['Dortmund','DO','#fde100',30,17,7,6,'+20',58],['Leipzig','RB','#cc1e4a',30,17,6,7,'+25',57]],
 'Ligue 1':[['PSG','PS','#004170',30,21,7,2,'+44',70],['Monaco','MO','#e32219',30,17,6,7,'+18',57],['Brest','BR','#d11a2a',30,16,8,6,'+14',56],['Lille','LI','#c8102e',30,15,9,6,'+12',54],['Nice','NI','#222',30,14,9,7,'+8',51]],
 'Süper Lig':[['Galatasaray','GS','#e5182a',30,22,5,3,'+40',71],['Fenerbahçe','FB','#0a2a6b',30,21,6,3,'+42',69],['Trabzonspor','TS','#7a003c',30,16,6,8,'+12',54],['Beşiktaş','BJ','#222',30,15,7,8,'+9',52],['Başakşehir','İB','#f26b21',30,14,8,8,'+7',50]]
};
(function(){
  const tabsEl=document.getElementById('tabs'),tb=document.getElementById('tbody'),
        menu=document.getElementById('menu'),name=document.getElementById('ddName'),
        names=Object.keys(LEAGUES),tabNames=['Premier League','LaLiga','Serie A','Bundesliga'];
  function show(n){
    name.textContent=n;
    tb.innerHTML=LEAGUES[n].map((r,k)=>`<tr><td>${k+1}</td><td class="c"><i style="background:${r[2]}">${r[1]}</i>${r[0]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]}</td><td>${r[6]}</td><td>${r[7]}</td><td class="p">${r[8]}</td></tr>`).join('');
    [...tabsEl.children].forEach(b=>b.classList.toggle('on',b.dataset.n===n));
    menu.classList.remove('open');
  }
  tabNames.forEach(n=>{const b=document.createElement('button');b.textContent=n;b.dataset.n=n;b.onclick=()=>show(n);tabsEl.appendChild(b)});
  names.forEach(n=>{const b=document.createElement('button');b.textContent=n;b.onclick=()=>show(n);menu.appendChild(b)});
  document.getElementById('ddBtn').onclick=e=>{e.stopPropagation();menu.classList.toggle('open')};
  document.addEventListener('click',()=>menu.classList.remove('open'));
  show('Premier League');
})();

/* ===== F1 GERİ SAYIM (tarihi değiştirin) ===== */
(function(){
  const target=new Date('2026-11-22T15:00:00+03:00');
  const p=n=>String(n).padStart(2,'0');
  function tick(){
    let d=Math.max(0,target-new Date());
    const D=Math.floor(d/864e5);d%=864e5;const H=Math.floor(d/36e5);d%=36e5;const M=Math.floor(d/6e4);const S=Math.floor(d%6e4/1e3);
    cdD.textContent=p(D);cdH.textContent=p(H);cdM.textContent=p(M);cdS.textContent=p(S);
  }
  tick();setInterval(tick,1000);
})();

/* ===== KAYAN CANLI SONUÇLAR (örnek veri) ===== */
(function(){
  const M=[['Real Madrid','RM','#555','2 - 0','Barcelona','BA','#a50044',"78'"],
  ['Galatasaray','GS','#e5182a','1 - 0','Fenerbahçe','FB','#0a2a6b',"62'"],
  ['Inter','IN','#0a2a6b','3 - 2','Milan','MI','#c8102e',"81'"],
  ['Man. City','MC','#6cabdd','1 - 1','Arsenal','AR','#e5182a',"64'"],
  ['Bayern','BA','#dc052d','2 - 1','Dortmund','DO','#b59f00',"55'"],
  ['PSG','PS','#004170','3 - 0','Monaco','MO','#e32219',"70'"],
  ['Lakers','LA','#552583','98 - 94','Celtics','CE','#007a33','Q4']];
  const h=M.map(m=>`<div class="lm"><i style="background:${m[2]}">${m[1]}</i>${m[0]}<b>${m[3]}</b>${m[4]}<i style="background:${m[6]}">${m[5]}</i><s>${m[7]}</s></div>`).join('');
  document.getElementById('track').innerHTML=h+h;
})();
</script>
</body>
</html>
