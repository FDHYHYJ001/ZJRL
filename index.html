<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>追剧日历</title>
<style>
  :root {
    --bg: #090a0e; --panel: #16181f; --card: rgba(34,37,48,.72);
    --border: rgba(255,255,255,.08); --text: #f3f5f9; --sub: #9aa2b1;
    --muted: #6c7382; --accent: #4dd0e1; --pink: #e85d8f;
    --font: "SF Pro Display","PingFang SC","Inter",system-ui,sans-serif;
  }
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:var(--font);background:#090a0e;color:var(--text);min-height:100vh;overflow-x:hidden}

  .topbar{position:sticky;top:0;z-index:200;display:flex;justify-content:center;padding:14px 24px;background:linear-gradient(to bottom,rgba(9,10,14,.94),rgba(9,10,14,.55),transparent);backdrop-filter:blur(14px)}
  .nav-pill{display:flex;align-items:center;gap:6px;padding:5px 8px;border-radius:999px;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.12);backdrop-filter:blur(20px)}
  .nav-btn{padding:7px 18px;border-radius:999px;border:none;background:transparent;color:#b8bfcc;font-size:13.5px;font-weight:600;cursor:pointer;font-family:inherit}
  .nav-btn.active{background:rgba(255,255,255,.18);color:#fff}
  .nav-icon-btn{width:34px;height:34px;border-radius:50%;border:none;background:transparent;color:#cfd5e2;cursor:pointer}

  .container{max-width:1400px;margin:0 auto;padding:0 28px 90px}
  .page{display:none;animation:fadeUp .3s ease}
  .page.active{display:block}
  @keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}

  /* 评分徽章 */
  .ratings-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:12px;color:#d5dae5}
  .rating-item{display:inline-flex;align-items:center;gap:5px;font-weight:600;font-size:12px}
  .badge-imdb{background:#f5c518;color:#000;font-weight:900;font-size:10px;padding:2px 5px;border-radius:3px}
  .badge-tmdb{background:linear-gradient(90deg,#01b4e4,#90cea1);color:#0b0e14;font-weight:900;font-size:9.5px;padding:2px 5px;border-radius:3px}
  .badge-trakt{background:#ed1c24;color:#fff;font-weight:900;font-size:9.5px;padding:2px 5px;border-radius:3px}
  .badge-douban{background:#00b51d;color:#fff;font-weight:800;font-size:10px;width:17px;height:17px;border-radius:4px;display:inline-grid;place-items:center}
  .icon-tomato,.icon-popcorn{width:15px;height:15px;display:inline-block;vertical-align:middle}

  /* 无底色平台图标 */
  .platform-logo{display:inline-flex;align-items:center;gap:4px;height:18px;line-height:1;white-space:nowrap;user-select:none;vertical-align:middle}
  .platform-logo svg{display:block;flex-shrink:0}
  .logo-tencent-text{font-size:11.5px;font-weight:600;color:#3fa9ff;letter-spacing:.2px}
  .logo-netflix-text{font-size:11.5px;font-weight:900;color:#e50914;letter-spacing:.6px;font-family:"Arial Black",Impact,sans-serif}

  /* 首页 Hero */
  .hero{position:relative;border-radius:20px;overflow:hidden;min-height:440px;display:flex;align-items:flex-end;padding:38px 42px;margin-bottom:34px;background:radial-gradient(circle at 72% 42%,rgba(160,130,90,.32),transparent 48%),linear-gradient(to top,rgba(9,10,14,.98) 8%,rgba(9,10,14,.45) 55%,rgba(9,10,14,.2)),linear-gradient(120deg,#1f1a17 0%,#2d241c 50%,#161a24 100%);border:1px solid var(--border)}
  .hero-content{position:relative;z-index:2;max-width:660px}
  .hero-logo-line{font-size:12px;font-weight:800;letter-spacing:2px;color:#e5d3a8;margin-bottom:4px}
  .hero-title{font-size:46px;font-weight:900;letter-spacing:2px;background:linear-gradient(180deg,#f9e7bf 0%,#c99e52 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;line-height:1.1}
  .hero-en{font-family:Georgia,serif;font-size:18px;color:#d6b676;letter-spacing:1px;margin-bottom:12px}
  .hero-meta{font-size:13px;color:#d5dae5;font-weight:600;margin-bottom:10px}
  .hero-desc{font-size:13.5px;line-height:1.65;color:#c8cedb;margin:12px 0 20px}
  .hero-dots{display:flex;justify-content:center;gap:7px;margin-top:20px}
  .hero-dots i{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.28)}
  .hero-dots i.active{background:#fff;width:16px;border-radius:6px}

  .section-head{display:flex;justify-content:space-between;align-items:center;margin:26px 0 14px}
  .section-title{font-size:16px;font-weight:800;letter-spacing:.3px}
  .section-arrow{color:var(--sub);font-size:16px;cursor:pointer}

  .continue-row,.hot-row{display:flex;gap:16px;overflow-x:auto;padding-bottom:8px}
  .continue-card{flex:0 0 240px;border-radius:14px;overflow:hidden;background:#1e2028;cursor:pointer;transition:transform .2s}
  .continue-card:hover{transform:translateY(-3px)}
  .continue-thumb{height:134px;position:relative;display:flex;align-items:flex-end;padding:10px 12px}
  .continue-thumb .time-tag{position:relative;z-index:2;font-size:11px;color:#fff;font-weight:600}
  .continue-prog{height:3px;background:rgba(255,255,255,.15)}
  .continue-prog i{display:block;height:100%;background:#fff}
  .continue-meta{padding:10px 12px 12px;background:#171920}
  .continue-meta h4{font-size:13.5px;font-weight:700;margin-bottom:3px}
  .continue-meta p{font-size:11px;color:var(--muted)}

  .hot-poster{flex:0 0 156px;height:232px;border-radius:14px;position:relative;overflow:hidden;cursor:pointer;border:1px solid rgba(255,255,255,.08);transition:transform .22s;display:flex;align-items:flex-end;padding:12px}
  .hot-poster:hover{transform:translateY(-5px)}
  .hot-poster .poster-title-overlay{position:relative;z-index:2;font-size:14px;font-weight:900;line-height:1.25;text-shadow:0 2px 8px rgba(0,0,0,.9)}

  /* 历史模块（1:1 对齐截图） */
  .history-top-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;margin-bottom:16px}
  .hist-stat-card{background:linear-gradient(155deg,#201b24 0%,#17181f 55%,#13151b 100%);border:1px solid rgba(255,255,255,.07);border-radius:18px;padding:18px 20px;min-height:176px;display:flex;flex-direction:column;justify-content:space-between}
  .hist-card-head{display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:700;color:#eef1f6}
  .hist-card-head span:last-child{font-size:12px;font-weight:500;color:#b2b8c4}
  .hist-big-hours{font-size:26px;font-weight:800;letter-spacing:-.3px;margin-top:8px}
  .hist-big-hours small{font-size:12px;font-weight:500;color:#9aa2b1;margin-left:4px}
  .hist-count-line{font-size:13.5px;font-weight:800;color:#eef1f6;margin-top:4px}
  .hist-count-line small{font-size:12px;font-weight:500;color:#9aa2b1;margin-left:4px}
  .hist-dots-track{display:flex;gap:5px;align-items:center;flex:1;margin-right:12px}
  .hist-dots-track i{width:4px;height:4px;border-radius:50%;background:rgba(255,255,255,.16)}
  .hist-time-labels{display:flex;justify-content:space-between;font-size:10px;color:#7c8492;margin-top:6px}
  .hist-week-bars{display:flex;gap:10px;margin-top:10px}
  .hist-week-bars .bar-col{flex:1;text-align:center;font-size:10px;color:#7c8492}
  .hist-week-bars .bar-col i{display:block;height:4px;border-radius:4px;background:rgba(255,255,255,.14);margin-bottom:6px}
  .hist-spark-wrap{height:56px;margin-top:2px}
  .hist-spark-wrap svg{width:100%;height:100%;overflow:visible}
  .hist-spark-labels{display:flex;justify-content:space-between;font-size:10px;color:#7c8492;margin-top:2px}

  .history-main-panel{background:#15171d;border:1px solid rgba(255,255,255,.07);border-radius:20px;padding:22px 26px 28px}
  .history-main-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px}
  .history-month-select{font-size:19px;font-weight:800;color:#f3f5f9;display:flex;align-items:center;gap:6px}
  .history-month-arrows{display:flex;gap:18px;color:#707888;font-size:18px;cursor:pointer}
  .history-panel-body{display:grid;grid-template-columns:470px 1fr;gap:36px;align-items:start}
  .hist-cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}
  .hist-cal-cell{aspect-ratio:1/1.15;border-radius:8px;background:#1b1d24;position:relative;padding:5px 6px;font-size:11px;color:#707888;cursor:pointer;overflow:hidden;display:flex;align-items:flex-start;justify-content:flex-start}
  .hist-cal-cell.empty{background:transparent;cursor:default}
  .hist-cal-cell.selected{border:2px solid #fff;background:linear-gradient(180deg,#2d303a 0%,#1c1e26 100%);color:#fff;font-weight:700}
  .hist-cal-cell .plus-badge{position:absolute;right:3px;bottom:3px;background:rgba(15,16,20,.88);color:#fff;font-size:9.5px;font-weight:700;padding:1px 4px;border-radius:4px}
  .hist-cal-cell .thumb-fill{position:absolute;inset:0;display:flex;align-items:flex-start;padding:5px 6px;font-weight:700;color:#fff;font-size:11px}
  .hist-cal-cell .thumb-fill.red-poster{background:linear-gradient(160deg,rgba(180,20,20,.85),rgba(40,8,8,.92)),repeating-linear-gradient(135deg,rgba(255,255,255,.14) 0 2px,transparent 2px 8px)}
  .hist-cal-cell .thumb-fill.green-poster{background:radial-gradient(circle at 70% 65%,#c8b568 0%,#4c6b3c 45%,#1d261c 100%)}
  .hist-day-detail h4{font-size:14px;font-weight:800;color:#eef1f6;margin-bottom:16px}
  .hist-media-row{display:flex;align-items:center;gap:14px;margin-bottom:18px}
  .hist-media-poster{width:38px;height:54px;border-radius:6px;background:#23262f;flex-shrink:0;overflow:hidden;display:grid;place-items:center;font-size:10px;color:#9aa2b1}
  .hist-media-poster.red{background:linear-gradient(155deg,#8f1818,#360808)}
  .hist-media-mid{flex:1;min-width:0}
  .hist-media-mid h5{font-size:15px;font-weight:800;color:#f3f5f9;margin-bottom:3px}
  .hist-media-mid p{font-size:11.5px;color:#9aa2b1}
  .hist-media-hours{font-size:13px;font-weight:700;color:#9aa2b1}

  /* 在看/待看/周历 */
  .weekly-header{text-align:center;font-size:15px;font-weight:700;margin:12px 0 22px}
  .watching-list-grid,.want-list-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
  .watching-row-card,.want-item-card{display:flex;gap:14px;padding:14px;border-radius:16px;background:rgba(28,30,40,.72);border:1px solid var(--border);cursor:pointer}
  .want-poster{width:76px;height:108px;border-radius:10px;flex-shrink:0;display:grid;place-items:center;font-weight:900;font-size:15px;text-align:center;padding:6px}
  .want-info{flex:1;min-width:0}
  .want-info-top{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}
  .want-info h4{font-size:15px;font-weight:800;margin-bottom:4px}
  .want-info .meta{font-size:11.5px;color:var(--muted);margin-bottom:8px}
  .want-info .desc{font-size:12px;color:#b8bfcc;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-bottom:8px}

  /* 详情页 & 弹窗 */
  .detail-overlay{position:fixed;inset:0;z-index:500;background:#0b0d13;overflow-y:auto;display:none}
  .detail-overlay.show{display:block}
  .detail-hero{position:relative;min-height:520px;padding:24px 42px 36px;display:flex;flex-direction:column;justify-content:space-between}
  .back-circle{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.18);color:#fff;font-size:20px;cursor:pointer}
  .detail-hero-bottom{position:relative;z-index:2;display:flex;justify-content:space-between;align-items:flex-end;gap:30px;flex-wrap:wrap}
  .detail-logo-title{font-size:34px;font-weight:900;line-height:1.15;margin-bottom:10px}
  .detail-desc{font-size:13.5px;line-height:1.7;color:#d0d6e2;margin-top:10px}
  .res-pill-btn{padding:12px 44px;border-radius:999px;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.22);color:#fff;font-size:13.5px;font-weight:700;cursor:pointer}
  .broadcast-box{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-radius:10px;background:rgba(255,255,255,.06);border:1px solid var(--border);font-size:12.5px;color:#cfd6e3;margin-bottom:18px;cursor:pointer}
  .detail-body-section{padding:0 42px 60px;max-width:1400px;margin:0 auto}

  .ticket-overlay{position:fixed;inset:0;z-index:900;display:grid;place-items:center;background:rgba(5,7,12,.72);backdrop-filter:blur(8px);opacity:0;pointer-events:none;transition:opacity .3s}
  .ticket-overlay.show{opacity:1;pointer-events:auto}
  .ticket-stub{width:430px;padding:18px 20px 16px;border-radius:14px;background:linear-gradient(150deg,#16242b,#121a20);border:1px solid rgba(255,255,255,.22);transform:translateY(-90px) rotate(-11deg) scale(.9);opacity:0;transition:transform .55s cubic-bezier(.2,1.15,.35,1),opacity .4s;display:flex;gap:16px}
  .ticket-overlay.show .ticket-stub{transform:translateY(0) rotate(-11deg) scale(1);opacity:1}
  .ticket-poster{width:88px;height:124px;border-radius:8px;flex-shrink:0;display:flex;align-items:flex-end;padding:6px;font-size:11px;font-weight:900;color:#fff}

  .cal-modal-overlay{position:fixed;inset:0;z-index:850;background:rgba(5,7,12,.72);backdrop-filter:blur(10px);display:grid;place-items:center;opacity:0;pointer-events:none;transition:opacity .25s}
  .cal-modal-overlay.show{opacity:1;pointer-events:auto}
  .cal-modal-card{width:min(520px,92vw);background:rgba(44,46,54,.94);border:1px solid rgba(255,255,255,.14);border-radius:22px;padding:22px 24px}
  .cal-days{display:grid;grid-template-columns:repeat(7,1fr);gap:6px 4px;text-align:center}
  .cal-day-pill{padding:4px 0 6px;border-radius:8px;font-size:13px}
  .cal-day-pill.has-ep{background:rgba(255,255,255,.55);color:#111;font-weight:800}
  .cal-day-pill.has-ep small{display:block;font-size:10px;margin-top:2px}
  .cal-modal-footer{display:flex;justify-content:space-between;align-items:center;margin-top:20px}
  .unsub-btn{padding:8px 16px;border-radius:999px;border:1px solid rgba(255,92,92,.45);background:rgba(255,92,92,.12);color:#ff7b7b;font-size:12.5px;font-weight:700;cursor:pointer}
  .cal-done-btn{padding:8px 22px;border-radius:999px;background:rgba(255,255,255,.22);color:#fff;border:none;font-weight:700;font-size:13px;cursor:pointer}
</style>
</head>
<body>
<header class="topbar">
  <div class="nav-pill">
    <button class="nav-btn active" data-page="home">发现</button>
    <button class="nav-btn" data-page="watching">在看</button>
    <button class="nav-btn" data-page="want">待看</button>
    <button class="nav-btn" data-page="calendar">日历</button>
    <button class="nav-btn" data-page="history">历史</button>
  </div>
</header>

<main class="container">
  <section class="page active" id="page-home">
    <div class="hero">
      <div class="hero-content">
        <div class="hero-logo-line">HBO ORIGINAL</div>
        <div class="hero-title">哈利波特</div>
        <div class="hero-en">Harry Potter</div>
        <div class="hero-meta">科幻奇幻 动作冒险 · 2026-12-25</div>
        <div class="ratings-row" id="heroRatings"></div>
        <p class="hero-desc">少年哈利·波特进入霍格沃茨魔法学校，在魔法世界结识伙伴、学习魔法，并逐渐发现自己的身世与黑魔王伏地魔之间的联系。</p>
        <button class="res-pill-btn" style="padding:9px 28px;font-size:13px" onclick="openDetail('哈利波特')">查看详情 / 追剧日历</button>
      </div>
    </div>
    <div class="section-head"><div class="section-title">继续观看</div></div>
    <div class="continue-row" id="homeContinueRow"></div>
    <div class="section-head"><div class="section-title">正在热映</div></div>
    <div class="hot-row" id="homeHotRow"></div>
  </section>

  <section class="page" id="page-watching"><div class="weekly-header">在看</div><div class="watching-list-grid" id="watchingListGrid"></div></section>
  <section class="page" id="page-want"><div class="weekly-header">待看</div><div class="want-list-grid" id="wantListGrid"></div></section>
  <section class="page" id="page-calendar"><div class="weekly-header">本周追剧排期</div><div id="weeklyScheduleList"></div></section>

  <section class="page" id="page-history">
    <div class="history-top-grid">
      <div class="hist-stat-card">
        <div class="hist-card-head"><span>今天</span><span>2026年12月28日</span></div>
        <div><div class="hist-big-hours">0.0<small>小时</small></div><div class="hist-count-line">0<small>部电影</small></div><div class="hist-count-line">0<small>集剧</small></div></div>
        <div><div class="hist-dots-track"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="hist-time-labels"><span>00:00</span><span>12:00</span><span>24:00</span></div></div>
      </div>
      <div class="hist-stat-card">
        <div class="hist-card-head"><span>本周观看</span><span>2026年12月27日-1月2日</span></div>
        <div><div class="hist-big-hours">0.0<small>小时</small></div><div class="hist-count-line">0<small>部电影</small></div><div class="hist-count-line">0<small>集剧</small></div></div>
        <div class="hist-week-bars"><div class="bar-col"><i></i>周日</div><div class="bar-col"><i></i>周一</div><div class="bar-col"><i></i>周二</div><div class="bar-col"><i></i>周三</div><div class="bar-col"><i></i>周四</div><div class="bar-col"><i></i>周五</div><div class="bar-col"><i></i>周六</div></div>
      </div>
      <div class="hist-stat-card">
        <div class="hist-card-head"><span>最近 30 天</span><span>活跃 3 天</span></div>
        <div><div class="hist-big-hours">40.9<small>小时</small></div><div class="hist-count-line">1<small>部电影</small></div><div class="hist-count-line">60<small>集剧</small></div></div>
        <div>
          <div class="hist-spark-wrap">
            <svg viewBox="0 0 240 56" preserveAspectRatio="none">
              <defs><filter id="pinkGlow" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="4" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
              <path d="M0 50 L150 50 C166 50, 174 8, 182 8 C190 8, 196 50, 212 50 L240 50" fill="none" stroke="#ec5f95" stroke-width="2" filter="url(#pinkGlow)"/>
            </svg>
          </div>
          <div class="hist-spark-labels"><span>30天前</span><span>15天前</span><span>今天</span></div>
        </div>
      </div>
    </div>
    <div class="history-main-panel">
      <div class="history-main-head"><div class="history-month-select">2026年12月 ⌄</div><div class="history-month-arrows"><span>‹</span><span>›</span></div></div>
      <div class="history-panel-body">
        <div class="hist-cal-grid" id="histCalGrid"></div>
        <div class="hist-day-detail" id="histDayDetail"></div>
      </div>
    </div>
  </section>
</main>

<div class="detail-overlay" id="detailOverlay">
  <div class="detail-hero" id="detailHero">
    <button class="back-circle" onclick="closeDetail()">‹</button>
    <div class="detail-hero-bottom">
      <div>
        <div id="detailSubLogo" style="color:#f0c96e;font-weight:800"></div>
        <div class="detail-logo-title" id="detailMainTitle"></div>
        <div id="detailMetaLine" style="font-size:13px;color:#d5dae5"></div>
        <div class="ratings-row" id="detailRatingsRow"></div>
        <p class="detail-desc" id="detailFullDesc"></p>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:12px">
        <button class="res-pill-btn" onclick="addToWantFromDetail()">＋ 加入待看 / 追剧日历</button>
      </div>
    </div>
  </div>
  <div class="detail-body-section" id="detailBodySection"></div>
</div>

<div class="ticket-overlay" id="ticketOverlay">
  <div class="ticket-stub">
    <div class="ticket-poster" id="ticketPoster"><span id="ticketPosterText"></span></div>
    <div style="flex:1">
      <h3 id="ticketTitle" style="font-size:15px;font-weight:800;margin-bottom:6px"></h3>
      <p id="ticketDesc" style="font-size:11.5px;color:#b8c2cf;line-height:1.4;margin-bottom:6px"></p>
      <div id="ticketDate" style="font-size:11px;color:#d6dde8;font-weight:600"></div>
      <div class="ratings-row" id="ticketRatings" style="margin-top:6px"></div>
    </div>
  </div>
</div>

<div class="cal-modal-overlay" id="calModalOverlay">
  <div class="cal-modal-card">
    <h3 id="calModalTitle" style="font-size:15px;font-weight:800;margin-bottom:8px"></h3>
    <div id="calModalSub" style="font-size:12px;color:#b8c0ce;margin-bottom:10px"></div>
    <div style="text-align:center;font-size:15px;font-weight:800;margin-bottom:12px">2026年12月</div>
    <div style="display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:11px;color:#9aa2b2;margin-bottom:8px"><span>周日</span><span>周一</span><span>周二</span><span>周三</span><span>周四</span><span>周五</span><span>周六</span></div>
    <div class="cal-days" id="calModalDays"></div>
    <div class="cal-modal-footer">
      <button class="unsub-btn" onclick="unsubscribeCurrentShow()">取消订阅</button>
      <button class="cal-done-btn" onclick="closeCalendarModal()">完成</button>
    </div>
  </div>
</div>

<script>
function renderRatingsHTML(r){
  if(!r) return '';
  const p=[];
  if(r.imdb) p.push(`<span class="rating-item"><span class="badge-imdb">IMDb</span>${r.imdb}</span>`);
  if(r.tmdb) p.push(`<span class="rating-item"><span class="badge-tmdb">TMDB</span>${r.tmdb}</span>`);
  if(r.trakt) p.push(`<span class="rating-item"><span class="badge-trakt">Trakt</span>${r.trakt}</span>`);
  if(r.rt!==undefined) p.push(`<span class="rating-item"><svg class="icon-tomato" viewBox="0 0 24 24"><circle cx="12" cy="14" r="8" fill="${r.rt<60?'#4caf50':'#fa3c3c'}"/><path d="M12 6c1-2 3-3 5-2-1 2-3 3-5 2z" fill="#2e7d32"/></svg>${r.rt}%</span>`);
  if(r.popcorn!==undefined) p.push(`<span class="rating-item"><svg class="icon-popcorn" viewBox="0 0 24 24"><path d="M5 9h14l-1.5 11h-11L5 9z" fill="#e53935"/><path d="M6 9c0-2 2-2.5 3-1.5 0-2 2.5-2.5 3.5-1 1-1.5 3.5-1 3.5 1 1-1 3-.5 3 1.5H6z" fill="#ffe082"/></svg>${r.popcorn}%</span>`);
  if(r.douban) p.push(`<span class="rating-item"><span class="badge-douban">豆</span>${r.douban}</span>`);
  return p.join('');
}
function platformBadgeHTML(p){
  const map={
    '腾讯视频':`<span class="platform-logo"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M4.2 5.4C4.2 4.1 5.6 3.3 6.7 4L12.2 7.5L8 14.5L4.2 9.8V5.4Z" fill="#00a4ff"/><path d="M12.2 7.5L17.4 4.6C18.6 3.9 20 4.8 20 6.2V9.2L13.6 13L12.2 7.5Z" fill="#00d95f"/><path d="M13.6 13L20 9.2V16.8C20 18.3 18.4 19.2 17.1 18.5L11.2 15.2L13.6 13Z" fill="#ff7a00"/></svg><span class="logo-tencent-text">腾讯视频</span></span>`,
    'Netflix':`<span class="platform-logo"><svg width="14" height="16" viewBox="0 0 20 24"><path d="M3 2H7.2V22H3V2Z" fill="#B20710"/><path d="M12.8 2H17V22H12.8V2Z" fill="#E50914"/><path d="M7 2H11.2L17 22H12.8L7 2Z" fill="#E50914"/></svg><span class="logo-netflix-text">NETFLIX</span></span>`,
    'CCTV-8':`<span class="platform-logo"><span style="display:flex;flex-direction:column;line-height:1;color:#ff4d4f;font-weight:900"><span style="font-size:9.5px">CCTV 8</span><span style="font-size:7px;background:#ff4d4f;color:#fff;padding:1px 2px;border-radius:2px;text-align:center">电视剧</span></span></span>`,
    'bilibili':`<span class="platform-logo"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="6" width="18" height="13" rx="3.2" stroke="#fb7299" stroke-width="1.8"/><path d="M8 3.5L10.5 6M16 3.5L13.5 6" stroke="#fb7299" stroke-width="1.8" stroke-linecap="round"/><circle cx="9" cy="12" r="1.3" fill="#fb7299"/><circle cx="15" cy="12" r="1.3" fill="#fb7299"/></svg><span style="font-size:11.5px;font-weight:700;color:#fb7299">bilibili</span></span>`,
    'YOUKU':`<span class="platform-logo"><svg width="15" height="15" viewBox="0 0 24 24"><path d="M4 5L10.5 12L4 19V5Z" fill="#ff6a00"/><path d="M12 5L18.5 12L12 19V5Z" fill="#00a0ff"/></svg><span style="font-size:11.5px;font-weight:800;color:#3fa9ff">YOUKU</span></span>`,
    'iQIYI':`<span class="platform-logo"><span style="font-size:11.5px;font-weight:800;color:#00be06">iQIYI 爱奇艺</span></span>`,
    'TVING':`<span class="platform-logo"><span style="font-size:13px;font-weight:900;color:#ff153c;letter-spacing:.4px">TVING</span></span>`
  };
  return map[p] || '';
}

const DB={
  '哈利波特':{id:'哈利波特',title:'哈利波特 Harry Potter',meta:'2026-12-25 · 科幻奇幻',bg:'linear-gradient(120deg,#231b15,#3a2a1c 45%,#121620)',posterBg:'linear-gradient(155deg,#3b2c1e,#120f0c)',ratings:{imdb:'8.1',tmdb:'7.2',trakt:'8.8',rt:83,popcorn:76},desc:'少年哈利·波特进入霍格沃茨魔法学校，在魔法世界结识伙伴、学习魔法。',type:'tv',season:'第1季',broadcastInfo:'12-25 集1/8'},
  '一觉醒来':{id:'一觉醒来',title:'一觉醒来就有了最强装备跟太空船，决定以自家独栋建筑为目标当佣兵自由过活',meta:'2026-10-04 · 日本 · 13集',bg:'linear-gradient(125deg,#080e24,#1d2b5c 45%,#382a54)',posterBg:'linear-gradient(155deg,#234e8c,#141b38)',ratings:{imdb:'6.8',tmdb:'7.3',trakt:'7.6'},desc:'身为上班族的佐藤孝弘某天醒来，发现自己身处平时最爱玩的SF游戏世界里。',type:'tv',season:'第1季',broadcastInfo:'12-27 集13/13'},
  '复仇者联盟5':{id:'复仇者联盟5',title:'复仇者联盟5：末日降临',meta:'2026-12-16 · 美国 · 2小时45分钟',bg:'linear-gradient(120deg,#2b1a12,#4a2c1c 45%,#16141c)',posterBg:'linear-gradient(155deg,#b52a22,#1d1210)',ratings:{imdb:'6.7',tmdb:'6.6',trakt:'7.2',rt:39,popcorn:80},desc:'来自三个截然不同宇宙的英雄们，被命运推向一场生死对决。',type:'movie',date:'2026-12-16 上映'}
};
const WANT_LIST=[
  {title:'复仇者联盟5',year:2026,genre:'科幻, 动作, 冒险',ratings:{imdb:'6.7',tmdb:'6.6',trakt:'7.2',rt:39,popcorn:80},desc:'来自三个截然不同宇宙、深受喜爱的英雄们，被命运推向一场生死对决。',color:'#1c3026'},
  {title:'新聊斋',year:2026,genre:'剧情, 科幻奇幻',platform:'腾讯视频',ratings:{imdb:'9.1',tmdb:'7.8',trakt:'7.9'},desc:'市井民间，奇诡异现。人妖神鬼通世故，花木鸟兽皆有灵。',color:'#1c2f28'},
  {title:'心诉',year:2026,genre:'剧情, 悬疑',platform:'CCTV-8',ratings:{imdb:'9.5',trakt:'8.0'},desc:'冷静理智的检察官徐如林在一次庭审中重逢了昔日徒弟罗迅。',color:'#1f2d3c'},
  {title:'镇魂街',year:2016,genre:'动画, 科幻奇幻',platform:'bilibili',ratings:{imdb:'7.0',tmdb:'7.9',trakt:'7.3'},desc:'普通的应届大学毕业生夏铃误入罗刹街并遭到了危险。',color:'#362222'},
  {title:'十万狂花入梦来',year:2026,genre:'剧情',platform:'YOUKU',ratings:{imdb:'8.5',trakt:'8.4'},desc:'魔头岐凤殷邂逅少女鸭毛，被迫绑定的二人相互厌弃又相互救赎。',color:'#3d202c'},
  {title:'折月亮',year:2026,genre:'剧情',platform:'iQIYI',ratings:{imdb:'6.7',tmdb:'7.6',trakt:'7.9'},desc:'少女云厘为向父亲证明自己能够独立生活，报考了南芜的研究生。',color:'#33283e'},
  {title:'身价',year:2022,genre:'剧情, 犯罪',platform:'TVING',ratings:{imdb:'6.6',tmdb:'7.0',trakt:'6.6'},desc:'大楼突然发生大地震，在极端状况下展开身价谈判。',color:'#242836'},
  {title:'怪奇物语',year:2026,genre:'科幻, 悬疑',platform:'Netflix',ratings:{imdb:'8.7',tmdb:'8.5',trakt:'8.8'},desc:'霍金斯小镇异象再起，少年团迎来最终决战。',color:'#3a1820'}
];
const HISTORY_DAYS={
  '2026-12-21':{label:'12月21日 周一',items:[
    {title:'Archives: The Nanyang Mystery',sub:'S1E1–E5, E7–E30',hours:'19.3h'},
    {title:'斩神之凡尘神域',sub:'S1E1–E15',hours:'10.0h',red:true},
    {title:'Battle Through the Heavens: The Battle of Two Emperors',sub:'',hours:'1.5h'}
  ]}
};
let currentDetailId='一觉醒来';

document.getElementById('heroRatings').innerHTML=renderRatingsHTML(DB['哈利波特'].ratings);
document.getElementById('wantListGrid').innerHTML=WANT_LIST.map(w=>`
  <div class="want-item-card" onclick="openDetail('${w.title}')">
    <div class="want-poster" style="background:${w.color}">${w.title}</div>
    <div class="want-info">
      <div class="want-info-top"><h4>${w.title}</h4>${platformBadgeHTML(w.platform)}</div>
      <div class="meta">${w.year} ${w.genre}</div>
      <div class="desc">${w.desc}</div>
      <div class="ratings-row">${renderRatingsHTML(w.ratings)}</div>
    </div>
  </div>`).join('');

function renderHistoryCalendar(){
  let html=`<div class="hist-cal-cell empty"></div>`;
  for(let d=1;d<=31;d++){
    let inner=`${d}`;
    if(d===21) inner+=`<span class="plus-badge">+2</span>`;
    else if(d===22) inner=`<div class="thumb-fill red-poster">22</div>`;
    else if(d===25) inner=`<div class="thumb-fill green-poster">25</div>`;
    html+=`<div class="hist-cal-cell ${d===21?'selected':''}">${inner}</div>`;
  }
  document.getElementById('histCalGrid').innerHTML=html;
  const rec=HISTORY_DAYS['2026-12-21'];
  document.getElementById('histDayDetail').innerHTML=`
    <h4>${rec.label}</h4>
    ${rec.items.map(it=>`
      <div class="hist-media-row">
        <div class="hist-media-poster ${it.red?'red':''}">${it.red?'斩神':''}</div>
        <div class="hist-media-mid"><h5>${it.title}</h5>${it.sub?`<p>${it.sub}</p>`:''}</div>
        <div class="hist-media-hours">${it.hours}</div>
      </div>`).join('')}`;
}
renderHistoryCalendar();

function openDetail(title){
  const item=DB[title]||DB['一觉醒来'];
  currentDetailId=item.id;
  document.getElementById('detailHero').style.background=`linear-gradient(to top,#0b0d13 4%,rgba(11,13,19,.5) 50%),${item.bg}`;
  document.getElementById('detailMainTitle').textContent=item.title;
  document.getElementById('detailMetaLine').textContent=item.meta;
  document.getElementById('detailRatingsRow').innerHTML=renderRatingsHTML(item.ratings);
  document.getElementById('detailFullDesc').textContent=item.desc;
  document.getElementById('detailBodySection').innerHTML=`
    <div class="broadcast-box" onclick="openCalendarModal()">
      <span>📅 播出日历</span><span>${item.broadcastInfo||''} ›</span>
    </div>`;
  document.getElementById('detailOverlay').classList.add('show');
}
function closeDetail(){document.getElementById('detailOverlay').classList.remove('show')}

function addToWantFromDetail(){
  const item=DB[currentDetailId]||DB['一觉醒来'];
  document.getElementById('ticketPoster').style.background=item.posterBg||item.bg;
  document.getElementById('ticketPosterText').textContent=item.title.slice(0,5);
  document.getElementById('ticketTitle').textContent=item.title;
  document.getElementById('ticketDesc').textContent=item.desc;
  document.getElementById('ticketDate').textContent=`${item.date||'2026'} · 已加入追剧日历`;
  document.getElementById('ticketRatings').innerHTML=renderRatingsHTML(item.ratings);
  document.getElementById('ticketOverlay').classList.add('show');
  setTimeout(()=>{document.getElementById('ticketOverlay').classList.remove('show');openCalendarModal();},1700);
}
function openCalendarModal(){
  const item=DB[currentDetailId]||DB['一觉醒来'];
  document.getElementById('calModalTitle').textContent=item.title;
  document.getElementById('calModalSub').textContent=item.meta;
  const hl={6:'10',13:'11',20:'12',27:'13'};
  let html='<div></div><div></div>';
  for(let d=1;d<=31;d++) html+=`<div class="cal-day-pill ${hl[d]?'has-ep':''}">${d}${hl[d]?`<small>${hl[d]}</small>`:''}</div>`;
  document.getElementById('calModalDays').innerHTML=html;
  document.getElementById('calModalOverlay').classList.add('show');
}
function closeCalendarModal(){document.getElementById('calModalOverlay').classList.remove('show')}
function unsubscribeCurrentShow(){closeCalendarModal();alert('已取消订阅该剧集的追剧日历提醒');}

document.querySelectorAll('.nav-btn').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.nav-btn').forEach(x=>x.classList.remove('active'));
  b.classList.add('active');
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-'+b.dataset.page).classList.add('active');
});
</script>
</body>
</html>
