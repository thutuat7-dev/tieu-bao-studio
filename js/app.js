/* ==========================================================================
   APP.JS — Tiểu Bao Pop Studio Core Controller
   Clean 4-Tab Nav, Zero-Scroll Launchpad, 90-Day Colorful Landmark Map,
   Library (43 PPTX + 3 PDF), Slide Viewer, Lesson HTML Exporter & Profile
   ========================================================================== */

const endTitles = ['Thi thử A', 'Chữa đề A', 'Thi thử B', 'Chữa đề B', 'Thi thử C', 'Tổng ôn nhẹ'];
const missions = [
  'Chào hỏi và tự giới thiệu', 'Hỏi giờ và hẹn gặp', 'Kể một ngày đi học',
  'Hỏi đường và đổi tuyến', 'Gọi món và thanh toán', 'Kể lại chuyến đi',
  'So sánh hai lựa chọn', 'Gọi điện xin nghỉ', 'Giải thích vì sao đến muộn',
  'Nêu ý kiến và dẫn ví dụ', 'Tự kiểm tra trước đề A'
];

const CHAPTERS = [
  { lo: 1,  hi: 1,  seal: '音', bg: 'var(--butter)', title: 'Chặng 0 · Nhập môn Pinyin', sub: 'Thanh mẫu, vận mẫu & 4 thanh điệu vui nhộn' },
  { lo: 2,  hi: 19, seal: '初', bg: 'var(--coral)',  title: 'Chặng 1 · HSK 1 Khởi Hành', sub: '300 từ nền tảng · Giao tiếp đời sống đầu tiên' },
  { lo: 20, hi: 37, seal: '進', bg: 'var(--mint)',   title: 'Chặng 2 · HSK 2 Tầm Đạo', sub: '+200 từ mở rộng · Hội thoại sinh hoạt hằng ngày' },
  { lo: 38, hi: 73, seal: '登', bg: 'var(--sky)',    title: 'Chặng 3 · HSK 3 Đăng Sơn', sub: '+500 từ nâng cao · Hoàn thiện mốc 1.000 từ' },
  { lo: 74, hi: 84, seal: '融', bg: 'var(--peach)',  title: 'Chặng 4 · Luyện Tổng Hợp', sub: '11 chủ đề phản xạ nghe – ghép câu – viết' },
  { lo: 85, hi: 90, seal: '成', bg: 'var(--plum)',   title: 'Chặng 5 · Nước Rút Thi Thử', sub: '3 đề mô phỏng HSK 3.0 & chữa lỗi chuyên sâu' }
];

/* Helpers */
function lev(i) { return i <= 1 ? 0 : i <= 19 ? 1 : i <= 37 ? 2 : 3; }
function title(i) { return (i === 1 ? 'Pinyin trong một ngày' : missions[i - 74]) || DATA[i - 2]?.t || endTitles[i - 85]; }
function completed(i) { return Array.from({ length: i === 1 ? 4 : i <= 73 ? 4 : i <= 84 ? 5 : 3 }, (_, j) => u.done[i + '-' + j]).every(Boolean); }
function resume() { for (let i = 1; i <= 90; i++) if (!completed(i)) return i; return 90; }
function totalCompletedDays() { return Array.from({ length: 90 }, (_, i) => completed(i + 1)).filter(Boolean).length; }
function range(a) { return a.length <= 1 ? a.join('') : a[0] + '–' + a.at(-1); }
function fmt(dayObj) { return dayObj.slides.length ? 'Slide ' + range([dayObj.slides[0][0], dayObj.slides.at(-1)[0]]) : 'PDF · tr. ' + range(dayObj.pg); }
function fileLink(dayObj) { return DECKID[dayObj.k] ? drive('PowerPoint ' + dayObj.k, DECKID[dayObj.k]) : ''; }
function pdfLink(dayObj) { return dayObj.pg.length ? link('PDF ngữ pháp · tr. ' + range(dayObj.pg), fileHref(GRAM[+dayObj.k[0]]) + '#page=' + dayObj.pg[0]) : ''; }

/* ==========================================================================
   DAILY LESSON LAUNCHPAD (Zero-Clutter Above-The-Fold Entry!)
   ========================================================================== */
function go(i) {
  stopArcadeTimer();
  if (flow) flow.closed = true;
  flow = null;
  n = Math.max(1, Math.min(90, i));
  d = n >= 2 && n <= 73 ? DATA[n - 2] : null;
  level = lev(n);
  u.last = n;
  save();
  syncNavStats();
  syncThemeButtons();
  $('pageView').hidden = true;
  $('lessonMain').hidden = false;
  activePage('hoc-bai');
  renderLaunchpad();
}

function renderLaunchpad() {
  const isDone = completed(n);
  const doneDays = totalCompletedDays();
  const wordCount = d ? d.words.length : 0;
  const writeCount = d ? [...d.write].length : n === 1 ? 4 : 0;
  const estSteps = buildGuidedPlaylist(n, 'full').length - 1;
  const levelLabel = level === 0 ? 'Nhập môn Pinyin' : n <= 73 ? 'NEW HSK ' + level : n <= 84 ? 'Tổng hợp HSK 1–3' : 'Thi thử HSK 3.0';
  const greeting = isDone
    ? 'Ngày này xong rồi — chơi lại để tăng Combo nhé!'
    : n === 1
    ? 'Chào bạn mới! 4 thanh điệu vui lắm, bấm học ngay thôi!'
    : 'Học đến đâu bày ra đến đó — không cần cuộn trang!';

  const previewChips = d
    ? d.words.slice(0, 6).map(w => `<span class="preview-hanzi-chip" title="${esc(w[1])} · ${esc(w[2])}">${esc(w[0])}</span>`).join('')
    : n === 1
    ? ['mā', 'má', 'mǎ', 'mà', 'b p m f'].map(x => `<span class="preview-hanzi-chip pinyin">${x}</span>`).join('')
    : `<span class="preview-hanzi-chip">Ôn phản xạ tổng hợp</span>`;

  $('lessonMain').innerHTML = `
    <div class="launchpad-wrap anim-stage">
      <!-- Full-Bleed Illustrated Japanese Storybook Teahouse Hero -->
      <section class="launchpad-hero">
        ${storyArt('hero', 'Tiểu Bao và Tiểu Trà thưởng trà ăn bánh bao bên cửa sổ đèn lồng hoa đào', 'hero-art-bg')}
        <div class="hero-veil" aria-hidden="true"></div>
        <div class="hero-left">
          <div class="row" style="gap:8px">
            <div class="day-switcher">
              <button type="button" onclick="go(${n - 1})" ${n === 1 ? 'disabled' : ''} aria-label="Ngày trước">${ic('left', 16)}</button>
              <span class="day-badge-text">NGÀY ${String(n).padStart(2, '0')} / 90</span>
              <button type="button" onclick="go(${n + 1})" ${n === 90 ? 'disabled' : ''} aria-label="Ngày tiếp theo">${ic('right', 16)}</button>
            </div>
            <span class="sticker-pill is-coral">${esc(levelLabel)}</span>
            ${isDone ? `<span class="sticker-pill is-mint">${ic('check', 14)} Đã xong</span>` : ''}
          </div>

          <h1 id="title" class="launchpad-title">${esc(title(n))}</h1>
          <p class="launchpad-greeting">${esc(greeting)}</p>

          <div class="launchpad-preview-chips">${previewChips}</div>

          <div class="launchpad-cta-row">
            ${btn(ic('play', 18) + ` Bắt đầu học mượt (${estSteps} bước)`, "startGuidedLesson('full')", 'btn-coral btn-lg')}
            ${btn(ic('game', 18) + ' Chơi mini-game ngay', "startGuidedLesson('game')", 'btn-soft')}
          </div>
        </div>
      </section>

      <!-- 4 Illustrated Quick-Jump Cards (Lush hand-drawn thumbnails!) -->
      <section class="quick-dock" aria-label="Chọn nhanh kỹ năng">
        <button type="button" class="quick-tile" onclick="startGuidedLesson('full')">
          ${storyArt('kitchen', 'Bếp hấp bánh bao học từ mới', 'qt-thumb')}
          <span>
            <span class="qt-title">Học từ & Ghép cặp</span>
            <span class="qt-sub">${wordCount ? wordCount + ' từ + Hấp Bánh Bao' : 'Nghe âm & Pinyin'}</span>
          </span>
        </button>

        <button type="button" class="quick-tile" onclick="startGuidedLesson('write')">
          ${storyArt('brush', 'Xưởng thư pháp tô nét Ô Mễ Tự', 'qt-thumb')}
          <span>
            <span class="qt-title">Vẽ nét Ô Mễ Tự</span>
            <span class="qt-sub">${writeCount ? writeCount + ' chữ tô nét trực tiếp' : 'Tập viết chữ Hán'}</span>
          </span>
        </button>

        <button type="button" class="quick-tile" onclick="${d ? "startGuidedLesson('chat')" : "pop('review')"}">
          ${storyArt('tones', 'Tàu lượn thanh điệu và hội thoại', 'qt-thumb')}
          <span>
            <span class="qt-title">${d ? 'Chat với Tiểu Bao' : 'Sân chơi thông minh'}</span>
            <span class="qt-sub">${d ? 'Ghép câu & mẹo ngữ pháp' : '4 trò chơi luyện phản xạ'}</span>
          </span>
        </button>

        <button type="button" class="quick-tile" onclick="${d ? `atlasStart(${boKey(d.words[0][0][0]) || 85}, ${JSON.stringify(d.words[0][0])})` : "atlasStart(85)"}">
          ${storyArt('lego', 'Xếp khối gỗ Hanzi Lego', 'qt-thumb')}
          <span>
            <span class="qt-title">Mổ xẻ Hanzi Lego</span>
            <span class="qt-sub">Soi bộ thủ & họ chữ</span>
          </span>
        </button>
      </section>

      <!-- Tidy Compact Utility Bar (Progress + Slides + Notes + Download HTML) -->
      <section class="launchpad-footer-bar">
        <div class="row" style="flex:1;min-width:220px;gap:12px">
          <span class="small-cap">Hành trình 90 ngày: ${doneDays}/90</span>
          <div class="chunky-progress" style="max-width:220px;height:14px">
            <div class="chunky-progress-fill" style="width:${Math.round((doneDays / 90) * 100)}%"></div>
          </div>
        </div>
        <div class="row" style="gap:8px">
          ${d && DECKID[d.k] ? btn(ic('folder', 15) + ' Xem Slide gốc', `viewer('${d.k}')`, 'btn-soft btn-sm') : ''}
          ${btn(ic('pen', 15) + ' Ghi chú', 'pop("notes")', 'btn-soft btn-sm')}
          ${btn(ic('download', 15) + ' Tải bài (.html)', 'saveLesson()', 'btn-soft btn-sm')}
        </div>
      </section>
    </div>`;
}

/* ==========================================================================
   CLEAN 4-TAB NAVIGATION & ROUTER
   ========================================================================== */
const routes = ['hoc-bai', 'san-choi', 'lo-trinh', 'bo-thu'];
const navItems = [
  ['home', 'Học hôm nay'],
  ['game', 'Sân chơi'],
  ['map', 'Bản đồ 90 ngày'],
  ['lantern', 'Bộ thủ & Kho']
];

let routing = true;

function initNav() {
  $('nav').innerHTML = navItems.map(([icon, label], i) => `<a href="#${routes[i]}">${ic(icon, 18)}<span>${label}</span></a>`).join('');
  $('nav').addEventListener('click', e => {
    const a = e.target.closest('a');
    if (a && a.hash === location.hash && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      route();
    }
  });
}

function activePage(id) {
  const current = routes.indexOf(id);
  Array.from($('nav').children).forEach((a, i) => {
    a.classList.toggle('active', i === current);
    if (i === current) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  document.title = 'Tiểu Bao · ' + (navItems[current]?.[1] || $('pageTitle')?.textContent || 'Học tiếng Trung');
  if (!routing && location.hash !== '#' + id) {
    try { history.pushState(null, '', '#' + id); } catch {}
  }
}

function showPage(heading, sub, bodyHtml, routeId) {
  stopArcadeTimer();
  if (flow) flow.closed = true;
  flow = null;
  currentSound?.pause();
  window.speechSynthesis?.cancel();

  $('lessonMain').hidden = true;
  $('pageView').hidden = false;

  $('pageBanner').innerHTML = `
    <div>
      <h1 id="pageTitle">${esc(heading)}</h1>
      <p class="muted" style="font-size:0.92rem;margin-top:2px">${esc(sub)}</p>
    </div>
    <div class="row">
      ${btn(ic('play', 16) + ' Về Ngày ' + String(n).padStart(2, '0'), 'closePop()', 'btn-coral btn-sm')}
    </div>`;

  $('pageBody').innerHTML = bodyHtml;
  activePage(routeId);
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function closePop() {
  stopArcadeTimer();
  $('pageView').hidden = true;
  $('lessonMain').hidden = false;
  activePage('hoc-bai');
  renderLaunchpad();
}

/* ==========================================================================
   90-DAY COLORFUL LANDMARK MAP (#lo-trinh)
   ========================================================================== */
let journeyQuery = '';
function renderJourneyPage() {
  const doneDays = totalCompletedDays();
  const nextDay = resume();
  const st = getStats();

  showPage(
    'Bản đồ 90 ngày HSK 3.0',
    'Chạm bất kỳ ngày nào để mở bài học mượt · Từ 0 đến 1.000 từ & 214 bộ thủ',
    `
      <div class="journey-top-card">
        ${storyArt('map', 'Bản đồ làng đèn lồng 90 ngày chinh phục HSK 3.0', 'journey-map-bg')}
        <div class="journey-map-veil" aria-hidden="true"></div>
        <div class="journey-map-content">
          <div class="row">
            <span class="sticker-pill is-mint">${doneDays} / 90 ngày đã xong</span>
            <span class="sticker-pill is-butter">${ic('bao', 15)} ${st.xp || 0} XP</span>
            <span class="sticker-pill is-coral">${u.bad.length} từ cần ôn</span>
          </div>
          <div class="chunky-progress" style="height:18px">
            <div class="chunky-progress-fill" style="width:${Math.max(4, Math.round((doneDays / 90) * 100))}%"></div>
          </div>
          <div class="row" style="gap:10px">
            ${btn(ic('play', 16) + ' Học tiếp Ngày ' + String(nextDay).padStart(2, '0'), `go(${nextDay});startGuidedLesson('full')`, 'btn-coral')}
            <input type="search" style="flex:1;min-width:200px" placeholder="Tìm nhanh ngày hoặc chủ đề…" value="${esc(journeyQuery)}" oninput="journeyQuery=this.value.trim();filterJourneyDays()">
          </div>
        </div>
      </div>
      <div id="journeyChapters"></div>
    `,
    'lo-trinh'
  );
  filterJourneyDays();
}

function filterJourneyDays() {
  const box = $('journeyChapters');
  if (!box) return;
  const q = canon(journeyQuery);
  box.innerHTML = CHAPTERS.map(ch => {
    const days = Array.from({ length: ch.hi - ch.lo + 1 }, (_, k) => ch.lo + k);
    const chDone = days.filter(day => completed(day)).length;
    const visible = q ? days.filter(day => String(day) === q || canon(title(day)).includes(q)) : days;
    if (q && !visible.length) return '';
    return `<section class="chapter-card">
      <div class="chapter-top">
        <div class="row" style="gap:12px">
          <span class="chapter-badge" style="background:${ch.bg}">${ch.seal}</span>
          <div>
            <h3>${esc(ch.title)}</h3>
            <small class="muted">${esc(ch.sub)}</small>
          </div>
        </div>
        <span class="sticker-pill ${chDone === days.length ? 'is-mint' : 'is-butter'}">${chDone} / ${days.length} ngày</span>
      </div>
      <div class="day-pill-grid">
        ${visible.map(day => {
          const isDone = completed(day);
          const isCurr = day === n;
          return `<button type="button" class="day-node${isDone ? ' is-done' : ''}${isCurr ? ' is-current' : ''}" onclick="go(${day})">
            <span class="dn-top">
              <span>NGÀY ${String(day).padStart(2, '0')}</span>
              <span>${isDone ? '✓' : isCurr ? '★' : ''}</span>
            </span>
            <span class="dn-title">${esc(title(day))}</span>
          </button>`;
        }).join('')}
      </div>
    </section>`;
  }).join('') || '<p class="muted">Không tìm thấy ngày nào khớp từ khóa.</p>';
}

/* ==========================================================================
   DICTIONARY, LIBRARY (43 PPTX + 3 GRAM PDFs), TIMETABLE & SLIDE VIEWER
   ========================================================================== */
function lookup(t) {
  const box = $('results');
  if (!box) return;
  const q = canon(t.trim());
  const found = q
    ? all.filter(w => w.slice(0, 3).some(z => canon(z).includes(q))).slice(0, 30)
    : (d ? d.words : all.slice(0, 14));
  box.innerHTML = found.length
    ? found.map(w => `<div class="word-pill-row">
        ${sound(w[0])}
        ${btn(`<span class="zh" style="font-size:1.35rem">${esc(w[0])}</span>`, `atlasStart(${boKey(w[0][0]) || 85}, ${JSON.stringify(w[0])})`, 'btn-butter btn-sm')}
        <span class="pinyin">${colorPinyin(w[1])}</span>
        <span class="wp-vi">${esc(w[2])}</span>
        <button type="button" class="btn-sm${u.bad.includes(w[3]) ? ' btn-coral' : ''}" onclick="toggleHardWord(${w[3]}, this)">${u.bad.includes(w[3]) ? '★ Đã lưu' : '☆ Lưu ôn'}</button>
      </div>`).join('')
    : '<p class="muted">Không tìm thấy từ nào khớp từ khóa.</p>';
}

function libraryHtml() {
  return `<div class="lib-grid">
    <div class="comic-card comic-card-yellow">
      <h3>Thư mục học liệu & PDF Ngữ pháp</h3>
      <p class="muted" style="margin:6px 0 12px">Giữ trọn bộ 43 slide PPTX gốc và 3 sách PDF ngữ pháp NEW HSK 1–3.</p>
      <div class="links">
        ${drive('Thư mục Google Drive gốc', FOLDER, true)}
        ${[1, 2, 3].map(l => drive('PDF Ngữ pháp HSK ' + l, GRAM[l])).join('')}
      </div>
    </div>
    <div class="comic-card comic-card-sky">
      <h3>43 Bộ Slide PowerPoint NEW HSK</h3>
      ${[1, 2, 3].map(l => details('NEW HSK ' + l + ' · Danh sách bài giảng', `<div class="links">${Object.keys(DECKID).filter(k => +k[0] === l).map(k => drive('Bài ' + k.slice(2), DECKID[k])).join('')}</div>`, l === 1)).join('')}
    </div>
    <div class="comic-card comic-card-mint">
      <h3>Video Pinyin & Đề thi HSK 3.0</h3>
      <div class="links">
        ${link(SRC.yoyo[0], SRC.yoyo[1])}
        ${link(SRC.yoyoc[0], SRC.yoyoc[1])}
        ${link(SRC.cti[0], SRC.cti[1])}
        ${link(SRC.oral[0], SRC.oral[1])}
        ${link(SRC.mock[0], SRC.mock[1])}
      </div>
      ${details('Giấy phép & Bản quyền dữ liệu', `<pre style="white-space:pre-wrap;font-size:0.78rem;max-height:220px;overflow:auto">${esc($('license')?.innerHTML || '')}</pre>`)}
    </div>
  </div>`;
}

function timetableHtml() {
  let html = '<div class="comic-card">';
  for (const l of [1, 2, 3]) {
    html += `<h3 style="margin:${l === 1 ? '0' : '22px'} 0 10px">NEW HSK ${l}</h3>`;
    DATA.forEach((z, i) => {
      if (lev(i + 2) !== l) return;
      html += `<div class="word-pill-row" style="grid-template-columns:auto 1fr auto">
        ${btn('Ngày ' + String(2 + i).padStart(2, '0'), `go(${2 + i})`, completed(2 + i) ? 'btn-mint btn-sm' : 'btn-butter btn-sm')}
        <div><strong>${esc(z.t)}</strong> <small class="muted">· Bài ${z.b} · ${fmt(z)}</small></div>
        <div class="links" style="margin:0">${link(z.slides.length ? 'PPTX gốc' : 'PDF', fileHref(DECKID[z.k] || GRAM[l]))}</div>
      </div>`;
    });
  }
  return html + '</div>';
}

function viewer(k) {
  const id = DECKID[k];
  if (!id) return toast('Chưa có slide cho bài này.');
  showPage(
    `Slide bài giảng · NEW HSK ${k[0]} Bài ${k.slice(2)}`,
    'Xem trực tiếp slide PowerPoint gốc trên Google Drive',
    `<div class="comic-card">
      <div class="bar" style="margin-bottom:10px">
        <strong>Bài ${esc(k)}</strong>
        <div class="links" style="margin:0">${drive('Mở toàn màn hình trên Drive →', id)}</div>
      </div>
      <iframe class="slide-iframe" src="https://drive.google.com/file/d/${id}/preview" title="Slide bài ${esc(k)}"></iframe>
    </div>`,
    'bo-thu'
  );
}

/* ==========================================================================
   PROFILE, NOTES & STANDALONE HTML LESSON EXPORTER
   ========================================================================== */
function pop(k) {
  if (k === 'menu') return renderJourneyPage();
  if (k === 'review') return renderPlaygroundPage();
  if (k === 'lib') return atlasStart(bo, '', 'lib');
  if (k === 'notes') {
    return showPage(
      'Ghi chú Ngày ' + String(n).padStart(2, '0'),
      esc(title(n)),
      `<div class="comic-card">${field('notes', 'Viết ghi chú tự học, mẹo nhớ hoặc câu hỏi cần xem lại…', 8)}</div>`,
      'ghi-chu'
    );
  }

  /* Learner Profile (#ho-so) */
  const doneDays = totalCompletedDays();
  const st = getStats();
  showPage(
    'Hồ sơ & Sao lưu tiến độ',
    'Chuyển người học · Xuất nhập tệp JSON · Tương thích hoàn toàn sổ cũ',
    `<div class="profile-grid">
      <div class="comic-card comic-card-yellow">
        <h3>Người học trên máy này</h3>
        <div class="tabs" style="margin:12px 0 16px">
          ${db.profiles.map((p, i) => btn(esc(p.name) + (i === db.index ? ' · Đang dùng' : ''), `change(${i})`, i === db.index ? 'btn-coral btn-sm' : 'btn-soft btn-sm')).join('')}
        </div>
        <div class="row" style="margin-bottom:16px">
          <input type="text" id="username" maxlength="28" placeholder="Tên hồ sơ mới hoặc tên muốn đổi…" style="flex:1;min-width:160px">
          ${btn('Tạo mới', 'addProfile()', 'btn-mint btn-sm')}
          ${btn('Đổi tên', 'renameMe()', 'btn-soft btn-sm')}
        </div>
        <div class="row">
          <span class="sticker-pill is-mint">${doneDays}/90 ngày xong</span>
          <span class="sticker-pill is-butter">${ic('bao', 15)} ${st.xp || 0} XP</span>
          <span class="sticker-pill is-sky">Kỷ lục 60s: ${st.bestArcade || 0}</span>
        </div>
      </div>

      <div class="comic-card comic-card-sky stack">
        <div class="row">
          ${baoAvatar('tra', 50)}
          <div>
            <h3>Sao lưu & Khôi phục JSON</h3>
            <p class="muted" style="font-size:0.9rem">Xuất tệp JSON để chuyển tiến độ sang máy khác bất cứ lúc nào.</p>
          </div>
        </div>
        <div>${btn(ic('download', 17) + ' Xuất tệp sao lưu (.json)', 'exportMe()', 'btn-coral')}</div>
        <div style="padding-top:10px;border-top:2px dashed var(--bg-dot)">
          <div class="small-cap" style="margin-bottom:6px">Khôi phục từ tệp sao lưu</div>
          <input type="file" accept=".json" onchange="importMe(this)">
        </div>
        ${old ? details('Dữ liệu sổ cũ (v3/v4)', btn('Xuất sổ cũ (.json)', 'exportMe(true)', 'btn-soft btn-sm')) : ''}
      </div>
    </div>`,
    'ho-so'
  );
}

function sheetHTML() {
  const wordsHtml = d
    ? '<table><tr><th>Từ</th><th>Pinyin</th><th>Nghĩa</th><th>Câu mẫu</th></tr>' +
      d.words.map(w => `<tr><td><b>${esc(w[0])}</b></td><td>${esc(w[1])}</td><td>${esc(w[2])}</td><td>${esc(w[4])}</td></tr>`).join('') +
      '</table>' +
      `<h2>Hội thoại & Ngữ pháp</h2><p><b>${esc(d.pair[0])}</b> (${esc(d.pair[1])}) — ${esc(d.pair[2])}</p><p><b>Trả lời:</b> ${esc(d.pair[3])} (${esc(d.pair[4])})</p><p><b>Ngữ pháp:</b> ${esc(d.g)}</p>`
    : `<p>${esc(title(n))}</p>`;
  return `<!DOCTYPE html><html lang="vi"><meta charset="utf-8"><title>Tiểu Bao · Ngày ${n}</title><style>body{font:16px/1.6 system-ui;color:#3B2C24;max-width:820px;margin:auto;padding:24px;background:#FDF6EC}h1,h2{color:#EE5D52}table{border-collapse:collapse;width:100%;background:#FFFFFF;border-radius:12px;overflow:hidden}td,th{border:1px solid #EFE2CE;padding:10px;text-align:left}</style><body><h1>Tiểu Bao · Ngày ${n} · ${esc(title(n))}</h1>${wordsHtml}</body></html>`;
}

function saveLesson() {
  const a = document.createElement('a');
  a.download = 'Tieu-Bao-ngay-' + String(n).padStart(2, '0') + '.html';
  a.href = URL.createObjectURL(new Blob([sheetHTML()], { type: 'text/html;charset=utf-8' }));
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4500);
  toast('Đã tải xuống bài học Ngày ' + String(n).padStart(2, '0'));
}

/* ==========================================================================
   HASH ROUTER & KEYBOARD ERGONOMICS
   ========================================================================== */
function route() {
  routing = true;
  const id = location.hash.slice(1);
  if (id === 'san-choi' || id === 'on-tap') renderPlaygroundPage();
  else if (id === 'lo-trinh') renderJourneyPage();
  else if (id === 'bo-thu') atlasStart(bo, boWord, 'radicals');
  else if (id === 'tai-lieu') atlasStart(bo, '', 'lib');
  else if (id === 'giao-an') atlasStart(bo, '', 'plan');
  else if (id === 'ho-so') pop('me');
  else if (id === 'ghi-chu') pop('notes');
  else closePop();
  routing = false;
}

window.addEventListener('hashchange', route);
document.addEventListener('keydown', e => {
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (e.key === 'Escape') {
    if (isFlowActive()) exitGuidedLesson();
    else if (!$('pageView').hidden) closePop();
    return;
  }
  if (isFlowActive() && (e.code === 'Space' || e.key === 'Enter')) {
    const cur = flow.steps[flow.idx];
    if (cur.type === 'DISCOVER' || cur.type === 'PINYIN_SOUND') {
      e.preventDefault();
      nextFlowStep();
    } else if (cur.type === 'TONE_COASTER' || cur.type === 'QUICK_QUIZ' || cur.type === 'GRAMMAR_QUIZ' || cur.type === 'PINYIN_TONE_QUIZ') {
      if (flow.stepState?.answered) { e.preventDefault(); nextFlowStep(); }
    } else if (cur.type === 'HANZI_LEGO' || cur.type === 'COMIC_CHAT') {
      if (flow.stepState?.solved) { e.preventDefault(); nextFlowStep(); }
    } else if (cur.type === 'SPEED_MATCH') {
      if (flow.stepState?.matched?.size === flow.stepState?.pairs?.length) { e.preventDefault(); nextFlowStep(); }
    }
  }
});

/* Boot */
initNav();
if ($('brandMark')) $('brandMark').innerHTML = baoAvatar('bao', 42);
syncThemeButtons();
syncNavStats();
go(u.last || 2);
route();
