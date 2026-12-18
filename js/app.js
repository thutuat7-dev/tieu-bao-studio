/* ==========================================================================
   APP.JS — Tiểu Bao Studio Core Controller
   Daily Study Flow (3D Flip Vocab Postcards + Ruled Ledger),
   Visual Grammar Textbook, 90-Day Cultural Journey Scroll,
   Spaced Repetition Review Studio (with 3D Flashcards),
   HSK 3.0 Archive, Library, Slide Viewer, Lesson HTML Exporter & Profile
   ========================================================================== */

const basic = ['一十人八小口江永', '十人三你月国小', '你吃妈孩打忙河林热明说花', '零一二三四五六七八九十百两'];
const endTitles = ['Thi thử A', 'Chữa đề A', 'Thi thử B', 'Chữa đề B', 'Thi thử C', 'Tổng ôn nhẹ'];
const missions = [
  'Chào hỏi và tự giới thiệu', 'Hỏi giờ và hẹn gặp', 'Kể một ngày đi học',
  'Hỏi đường và đổi tuyến', 'Gọi món và thanh toán', 'Kể lại chuyến đi',
  'So sánh hai lựa chọn', 'Gọi điện xin nghỉ', 'Giải thích vì sao đến muộn',
  'Nêu ý kiến và dẫn ví dụ', 'Tự kiểm tra trước đề A'
];

const substitute = {
  11: ['Đồ vật và trạng thái', '窗户开着，桌上放着两本书。', 'Chuānghu kāizhe, zhuō shang fàngzhe liǎng běn shū.', 'Cửa sổ mở, trên bàn có hai cuốn sách.', '开了 nhấn vào việc mở hoặc sự thay đổi. 开着 tả trạng thái đang mở.', 'Tả cửa đang đóng và trên ghế có một chiếc áo.', '门关着，椅子上放着一件衣服。', '我最喜欢吃米饭。→ Đổi 米饭 thành 面条儿.', '我最喜欢吃面条儿。'],
  12: ['So sánh mức chênh', '她比我跑得快多了。', 'Tā bǐ wǒ pǎo de kuài duō le.', 'Cô ấy chạy nhanh hơn mình nhiều.', 'Sau 比 không dùng 很 để biểu thị chênh lệch lớn. Đặt 多了 hoặc 得多 sau tính từ.', 'Anh trai mình nói tiếng Trung tốt hơn mình nhiều.', '哥哥汉语说得比我好多了。', '今天 / 昨天 / 比 / 热 / 多了', '今天比昨天热多了。'],
  13: ['Người nhận và số lượng', '我拿给他两本书。', 'Wǒ ná gěi tā liǎng běn shū.', 'Mình mang cho anh ấy hai quyển sách.', '给 đi trước người nhận. Muốn nêu độ chênh, đặt con số sau tính từ.', 'Quyển này đắt hơn quyển kia ba tệ.', '这本书比那本书贵三块钱。', 'Đổi ba tệ thành một chút.', '这本书比那本书贵一点儿。'],
  14: ['Hướng di chuyển', '我在楼上，请把书拿上来。', 'Wǒ zài lóushang, qǐng bǎ shū ná shànglai.', 'Mình ở trên lầu, mang sách lên đây nhé.', '上 và 下 nêu hướng. 来 hướng về người nói, 去 hướng ra xa người nói.', 'Bạn ở tầng dưới. Hãy nhờ bạn mình trên lầu mang sách xuống đây.', '请把书拿下来。', 'Nói “Trong phòng có một người đang ngồi” bằng câu tồn hiện.', '房间里坐着一个人。'],
  15: ['Số lần và thời gian', '我去过上海三次，在那儿住了两个月。', 'Wǒ qù guo Shànghǎi sān cì, zài nàr zhù le liǎng ge yuè.', 'Mình từng đến Thượng Hải ba lần và đã ở đó hai tháng.', '次 đếm số lần. Dùng đơn vị thời gian khi trả lời 多久. Với đại từ chỉ người, đặt đại từ trước cụm số lần.', 'Mình đã gặp anh ấy hai lần.', '我见过他两次。', 'Tòa nhà này cao tới một trăm mét. Dùng 有.', '这座楼有一百米高。']
};

const bridges = [
  ['老师|李老师|李老师好', 'lǎoshī|Lǐ lǎoshī|Lǐ lǎoshī hǎo', 'Chào thầy/cô Lý.', '李老师 có hai thanh 3 liền nhau. Khi nói, đọc Lí lǎoshī. Giữ lǎo thấp rồi lên cao, ngang ở shī. Nối 好 vào cuối.'],
  ['你好|你好吗|老师，你好吗', 'nǐ hǎo|nǐ hǎo ma|lǎoshī, nǐ hǎo ma', 'Thầy cô khỏe không?', 'Đọc ní hǎo ma. Để ma ngắn và nhẹ, đừng đẩy ma thành thanh 1.'],
  ['名字|什么名字|你叫什么名字', 'míngzi|shénme míngzi|nǐ jiào shénme míngzi', 'Bạn tên gì?', 'Giữ đuôi -ng ở míng. Hai âm me và zi ngắn, nhẹ. Đừng dừng sau từng chữ.'],
  ['学生|不是学生|我不是学生', 'xuésheng|bù shì xuésheng|wǒ bù shì xuésheng', 'Mình không phải học sinh.', 'Trước shì thanh 4, 不 đọc bú. Nói bú shì liền nhau rồi thêm xuésheng.'],
  ['朋友|一个朋友|我有一个朋友', 'péngyou|yī ge péngyou|wǒ yǒu yī ge péngyou', 'Mình có một người bạn.', 'Nói wó yǒu, rồi yí ge. Giữ you nhẹ, tránh kéo dài cả hai âm của 朋友.'],
  ['汉语|学习汉语|我在学习汉语', 'Hànyǔ|xuéxí Hànyǔ|wǒ zài xuéxí Hànyǔ', 'Mình đang học tiếng Trung.', 'Tách xué và xí khi luyện chậm. Nối lại, giữ cả hai âm đi lên rồi hạ nhanh ở Hàn.'],
  ['图书馆|去图书馆|明天去图书馆', 'túshūguǎn|qù túshūguǎn|míngtiān qù túshūguǎn', 'Ngày mai đi thư viện.', 'Đọc tú – shū – guǎn theo nhịp lên, ngang, thấp. Đuôi guǎn là -n, khác -ng trong míng.'],
  ['对不起|真对不起|老师，真对不起', 'duìbuqǐ|zhēn duìbuqǐ|lǎoshī, zhēn duìbuqǐ', 'Thầy cô ơi, em thật sự xin lỗi.', 'Bu trong 对不起 nhẹ. Giữ duì dứt khoát và dành hơi cho qǐ.']
];

const CHAPTERS = [
  { lo: 1,  hi: 1,  seal: '音', title: 'Chặng 0 · Nhập môn Pinyin', sub: 'Thanh mẫu, vận mẫu, 4 thanh điệu & biến điệu' },
  { lo: 2,  hi: 19, seal: '初', title: 'Chặng 1 · HSK 1 Khởi Hành', sub: '300 từ nền tảng · Giao tiếp đời sống đầu tiên' },
  { lo: 20, hi: 37, seal: '進', title: 'Chặng 2 · HSK 2 Tầm Đạo', sub: '+200 từ mở rộng · Câu phức & tình huống sinh hoạt' },
  { lo: 38, hi: 73, seal: '登', title: 'Chặng 3 · HSK 3 Đăng Sơn', sub: '+500 từ nâng cao · Hoàn thiện mốc 1.000 từ HSK 3.0' },
  { lo: 74, hi: 84, seal: '融', title: 'Chặng 4 · Luyện Tổng Hợp', sub: '11 chủ đề phản xạ nghe – nói – đọc – viết' },
  { lo: 85, hi: 90, seal: '成', title: 'Chặng 5 · Nước Rút Thi Thử', sub: '3 đề mô phỏng HSK 3.0 & chữa lỗi chuyên sâu' }
];

/* Core Helpers */
function lev(i) { return i <= 1 ? 0 : i <= 19 ? 1 : i <= 37 ? 2 : 3; }
function title(i) { return (i === 1 ? 'Pinyin trong một ngày' : missions[i - 74]) || DATA[i - 2]?.t || endTitles[i - 85]; }
function completed(i) { return Array.from({ length: i === 1 ? 4 : i <= 73 ? 4 : i <= 84 ? 5 : 3 }, (_, j) => u.done[i + '-' + j]).every(Boolean); }
function resume() { for (let i = 1; i <= 90; i++) if (!completed(i)) return i; return 90; }
function totalCompletedDays() { return Array.from({ length: 90 }, (_, i) => completed(i + 1)).filter(Boolean).length; }
function range(a) { return a.length <= 1 ? a.join('') : a[0] + '–' + a.at(-1); }
function fmt(dayObj) { return dayObj.slides.length ? 'Slide ' + range([dayObj.slides[0][0], dayObj.slides.at(-1)[0]]) : 'PDF · tr. ' + range(dayObj.pg); }
function fileLink(dayObj) { return DECKID[dayObj.k] ? drive('PowerPoint ' + dayObj.k, DECKID[dayObj.k]) : ''; }
function pdfLink(dayObj) { return dayObj.pg.length ? link('PDF ngữ pháp · tr. ' + range(dayObj.pg), fileHref(GRAM[+dayObj.k[0]]) + '#page=' + dayObj.pg[0]) : ''; }
function reviewWords() { return [1, 3, 7, 14, 30].flatMap(x => DATA[n - 2 - x]?.words || []); }
function dailySet() {
  const from = Math.floor((n - 74) * 72 / 11);
  const to = Math.floor((n - 73) * 72 / 11);
  return DATA.slice(from, to);
}
function unit() { return units[n - 2]; }

/* ==========================================================================
   VOCABULARY STUDIO — 3D Postcard Focus Mode + Ruled Ledger Mode
   ========================================================================== */
let vocabMode = 'card'; // 'card' | 'ledger'
let cardIdx = 0;
let cardFlipped = false;

function vocabStep() {
  return `
    <div class="vocab-toolbar">
      <div class="mode-switch" role="tablist" aria-label="Chế độ học từ vựng">
        <button type="button" role="tab" aria-selected="${vocabMode === 'card'}" class="${vocabMode === 'card' ? 'is-active' : ''}" onclick="setVocabMode('card')">
          ${ic('cards')} Thẻ lật tập trung
        </button>
        <button type="button" role="tab" aria-selected="${vocabMode === 'ledger'}" class="${vocabMode === 'ledger' ? 'is-active' : ''}" onclick="setVocabMode('ledger')">
          ${ic('book')} Sổ từ vựng (${d.words.length} từ)
        </button>
      </div>
      <div class="row">
        ${btn(ic('spark') + ' Kiểm tra nhanh từ hôm nay', 'testToday()', 'soft')}
      </div>
    </div>
    <div id="slice"></div>
    <div id="exam"></div>
    ${pagodaDivider('讀', 'Luyện đọc & giáo án')}
    ${details('Luyện đọc liền cụm theo thang câu (Pronunciation Ladder)', practice())}
    ${details('Giáo án slide gốc & số trang sách NEW HSK', planFile())}`;
}

function setVocabMode(m) {
  vocabMode = m;
  cardFlipped = false;
  document.querySelectorAll('.mode-switch button').forEach((b, idx) => {
    const active = (idx === 0 && m === 'card') || (idx === 1 && m === 'ledger');
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-selected', String(active));
  });
  renderVocabContent();
}

function renderVocabContent() {
  if (!$('slice') || !d) return;
  if (vocabMode === 'card') renderVocabPostcard();
  else wordSlice(+u.text[n + ':wordsPage'] || 0);
}

function renderVocabPostcard() {
  const words = d.words;
  if (cardIdx < 0 || cardIdx >= words.length) cardIdx = 0;
  const w = words[cardIdx];
  const isHard = u.bad.includes(w[3]);
  const firstChar = [...w[0]].find(c => HAN[c]) || [...w[0]][0];
  const hanInfo = HAN[firstChar];
  const radId = hanInfo?.[0];
  const pieces = hanInfo ? [...hanInfo[2]].filter(x => !/[⿰-⿿？]/.test(x)) : [];

  $('slice').innerHTML = `
    <div class="postcard-stage">
      <div>
        <div class="postcard-scene">
          <div id="vocabCard" class="postcard-inner${cardFlipped ? ' is-flipped' : ''}" onclick="flipVocabCard()" role="button" tabindex="0" aria-label="Bấm để lật thẻ từ ${esc(w[0])}">
            <!-- FRONT: Hanzi as Hero -->
            <div class="postcard-face">
              <div class="postcard-top">
                <span class="mono-cap">Thẻ ${String(cardIdx + 1).padStart(2, '0')} / ${String(words.length).padStart(2, '0')}</span>
                <div class="row" onclick="event.stopPropagation()">
                  ${sound(w[0])}
                  <button type="button" class="mark-hard-btn${isHard ? ' is-hard' : ''}" onclick="toggleHardWord(${w[3]}, this)">${isHard ? '★ Đã lưu ôn' : '☆ Lưu từ khó'}</button>
                </div>
              </div>
              <div class="postcard-hanzi-center">
                <span class="postcard-hanzi-hero">${esc(w[0])}</span>
                <span class="hand-note" style="margin-top:10px">Bấm vào thẻ (hoặc phím Space) để lật xem nghĩa</span>
              </div>
              <div class="postcard-top" style="justify-content:center">
                <span class="mono-cap" style="color:var(--cinnabar)">${ic('flip')} Mặt trước · Nhận diện chữ Hán</span>
              </div>
            </div>

            <!-- BACK: Pinyin + Meaning + Example -->
            <div class="postcard-face postcard-back">
              <div class="postcard-top">
                <span class="mono-cap">Giải nghĩa & Ngữ cảnh</span>
                <div class="row" onclick="event.stopPropagation()">
                  ${sound(w[0])}
                  <button type="button" class="mark-hard-btn${isHard ? ' is-hard' : ''}" onclick="toggleHardWord(${w[3]}, this)">${isHard ? '★ Đã lưu ôn' : '☆ Lưu từ khó'}</button>
                </div>
              </div>
              <div style="position:relative;z-index:2">
                <div class="row" style="gap:12px;align-items:baseline">
                  <span class="zh" style="font-size:2.3rem">${esc(w[0])}</span>
                  <span class="postcard-pinyin-reveal" style="margin:0">${esc(w[1])}</span>
                </div>
                <div class="postcard-meaning">${esc(w[2])}</div>
                <div class="postcard-example" onclick="event.stopPropagation()">
                  <div class="bar">
                    <span class="zh">${esc(w[4])}</span>
                    ${sound(w[4])}
                  </div>
                </div>
              </div>
              <div class="postcard-top" style="justify-content:center">
                <span class="mono-cap">${ic('flip')} Bấm để lật lại mặt chữ</span>
              </div>
            </div>
          </div>
        </div>

        <div class="postcard-nav-bar">
          ${btn(ic('left') + ' Từ trước', 'stepVocabCard(-1)', 'soft', cardIdx === 0 ? 'disabled' : '')}
          <span class="mono-cap" style="text-align:center">Thẻ ${String(cardIdx + 1).padStart(2, '0')} / ${String(words.length).padStart(2, '0')}</span>
          ${btn(cardIdx === words.length - 1 ? 'Kiểm tra từ →' : 'Từ tiếp ' + ic('next'), cardIdx === words.length - 1 ? 'testToday()' : 'stepVocabCard(1)', 'btn-primary')}
        </div>
        <div class="postcard-strip" aria-label="Chọn nhanh từ vựng">
          ${words.map((item, idx) => `<button type="button" class="postcard-jump${idx === cardIdx ? ' picked' : ' ghost-btn'} zh" onclick="jumpVocabCard(${idx})">${item[0]}</button>`).join('')}
        </div>
      </div>

      <!-- Layered Knowledge Discovery Panel (Side Desk) -->
      <div class="postcard-side-panel">
        <div class="ink-frame" style="padding:18px 20px">
          <div class="bar" style="margin-bottom:8px">
            <span class="mono-cap">Soi cấu tạo chữ</span>
            ${radId ? btn('Giải phẫu chi tiết →', `atlasStart(${radId}, ${JSON.stringify(w[0])})`, 'soft') : ''}
          </div>
          ${radId ? `
            <p style="margin:0 0 8px;font-size:0.93rem">
              Chữ <b class="zh" style="font-size:1.25rem">${firstChar}</b> tra theo bộ <b class="zh" style="color:var(--cinnabar)">${BOS[radId - 1][0][0]}</b> (${esc(BOS[radId - 1][1])} · ${esc(BOS[radId - 1][3])}).
            </p>
            ${pieces.length ? `<div class="tabs" style="margin:6px 0 0">${pieces.map(pc => `<span class="hair-tag is-indigo"><b class="zh" style="font-size:1rem">${pc}</b> ${esc(describe(pc, firstChar)[1])}</span>`).join('')}</div>` : ''}
          ` : '<p class="muted" style="margin:0">Bấm Giải phẫu để xem bộ thủ và các từ cùng họ.</p>'}
        </div>

        <div class="memo-slip">
          <span class="mono-cap" style="color:var(--cinnabar)">Tự đặt câu với ${esc(w[0])}</span>
          <div style="margin-top:8px">
            ${field('sent' + w[3], 'Thử viết một câu tiếng Trung chứa ' + w[0] + '…', 2)}
            <div class="row" style="margin-top:8px">
              ${btn('Kiểm tra câu', `hasWord(this, ${w[3]})`, 'soft')}
              <small class="muted"></small>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

function flipVocabCard() {
  cardFlipped = !cardFlipped;
  const el = $('vocabCard');
  if (el) el.classList.toggle('is-flipped', cardFlipped);
}
function stepVocabCard(delta) {
  cardIdx = Math.max(0, Math.min(d.words.length - 1, cardIdx + delta));
  cardFlipped = false;
  renderVocabPostcard();
}
function jumpVocabCard(idx) {
  cardIdx = idx;
  cardFlipped = false;
  renderVocabPostcard();
}

function wordRows(words) {
  return `<div class="vocab-ledger">${words.map(w => {
    const hard = u.bad.includes(w[3]);
    const rKey = boKey(w[0][0]) || 85;
    return `<div class="vocab-entry">
      <div class="vocab-row-main">
        ${sound(w[0])}
        <button type="button" class="vocab-hanzi-btn" onclick="${esc(`atlasStart(${rKey}, ${JSON.stringify(w[0])})`)}">
          <span class="zh">${esc(w[0])}</span>
          <small>Tách chữ →</small>
        </button>
        <div class="vocab-pinyin-col pinyin">${esc(w[1])}</div>
        <div class="vocab-vi-col">${esc(w[2])}</div>
        <div class="vocab-row-actions">
          <button type="button" class="mark-hard-btn${hard ? ' is-hard' : ''}" onclick="toggleHardWord(${w[3]}, this)">${hard ? '★ Đã lưu ôn' : '☆ Lưu ôn'}</button>
        </div>
      </div>
      <div class="vocab-drawer">
        <details>
          <summary>Câu mẫu & tự đặt câu</summary>
          <div class="fold-body">
            <div class="row" style="margin-bottom:10px"><span class="zh" style="font-size:1.25rem">${esc(w[4])}</span>${sound(w[4])}</div>
            ${field('sent' + w[3], 'Đặt câu với ' + w[0] + '…', 2)}
            <div class="row" style="margin-top:8px">${btn('Kiểm tra từ', `hasWord(this, ${w[3]})`, 'soft')}<small class="muted"></small></div>
          </div>
        </details>
      </div>
    </div>`;
  }).join('')}</div>`;
}

function wordSlice(j = 0) {
  const count = Math.ceil(d.words.length / 5);
  if (!Number.isInteger(j) || j < 0 || j >= count) j = 0;
  u.text[n + ':wordsPage'] = String(j);
  save();
  $('slice').innerHTML = `
    <div class="tabs" style="margin-bottom:12px">
      ${Array.from({ length: count }, (_, k) => btn(`Nhóm ${k + 1} (${k * 5 + 1}–${Math.min((k + 1) * 5, d.words.length)})`, `wordSlice(${k})`, j === k ? 'picked' : 'soft')).join('')}
    </div>
    ${wordRows(d.words.slice(j * 5, j * 5 + 5))}
    <div class="tabs" style="margin-top:16px">
      ${j + 1 < count ? btn('Nhóm từ tiếp theo →', `wordSlice(${j + 1})`, 'btn-primary') : btn('Kiểm tra từ mới hôm nay →', 'testToday()', 'btn-indigo')}
    </div>`;
}

function hasWord(b, i) {
  const ta = b.closest('.memo-slip, .fold-body')?.querySelector('textarea');
  const x = ta?.value.trim() || '';
  const target = byId[i][0];
  b.nextElementSibling.innerText = x.includes(target) && x.replace(/[^\u4e00-\u9fff]/g, '').length > target.length
    ? '✓ Đã dùng đúng từ! Hãy đối chiếu trật tự ngữ pháp với câu mẫu.'
    : `Hãy đưa từ “${target}” cùng ít nhất một thành phần khác vào câu.`;
}

function testToday() {
  launch('word', d.words, 'exam');
  $('exam')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/* ==========================================================================
   PRONUNCIATION LADDER, DIALOGUE THEATER & VISUAL GRAMMAR TEXTBOOK
   ========================================================================== */
function ladder() {
  if (n < 10) return bridges[n - 2];
  const a = d || dailySet().at(-1);
  const w = a.words.slice().sort((x, y) => y[0].length - x[0].length)[0];
  const p = a.pair;
  return [
    [w[0], p[0], p[3]].join('|'),
    [w[1], p[1], p[4]].join('|'),
    [w[2], p[2], p[5]].join(' · '),
    'Đọc từ trọng tâm trước, sau đó nghe câu hỏi, tự trả lời rồi đối chiếu câu mẫu. Nếu vấp, lặp riêng hai âm ở chỗ đó 5 lần rồi nối lại cả câu.'
  ];
}
function speakLab(i, speed) { speak(ladder()[0].split('|')[i], speed); }
function practice() {
  const [z, p, v, h] = ladder();
  const labels = n < 10 ? ['01 · Cụm gốc', '02 · Nối thêm', '03 · Cả câu'] : ['01 · Trọng tâm', '02 · Câu hỏi', '03 · Câu đáp'];
  return `<p class="muted">${esc(h)}</p>
    <div style="border-top:1px solid var(--ink);margin:12px 0">
      ${z.split('|').map((t, i) => `<div class="ladder-step">
        <span class="mono-cap">${labels[i]}</span>
        <div><div class="zh" style="font-size:1.5rem">${esc(t)}</div><div class="pinyin">${esc(p.split('|')[i])}</div></div>
        <div class="row">${btn('Chậm', `speakLab(${i}, 0.62)`, 'soft')}${btn(ic('sound') + ' Tự nhiên', `speakLab(${i}, 1)`, 'btn-indigo')}</div>
      </div>`).join('')}
    </div>
    ${details('Bản dịch tiếng Việt', esc(v))}
    <div class="tabs" style="margin-top:12px">
      <span class="mono-cap">Tự đánh giá sau khi đọc:</span>
      ${['Đủ âm tiết', 'Đúng thanh điệu', 'Không ngắt giữa từ'].map((t, i) => btn((u.text[n + ':lab' + i] ? '✓ ' : '') + t, `markLab(this,${i})`, u.text[n + ':lab' + i] ? 'picked' : 'soft', `aria-pressed="${!!u.text[n + ':lab' + i]}"`)).join('')}
    </div>
    <small id="resultLab" class="muted">${labScore()}</small>
    ${details('Quy tắc biến điệu nhanh', `<p>${esc(INTRO[6][2])} ${esc(INTRO[6][3])}</p><div class="links">${drive('Bài 1 · slide 34', DECKID['1-1'])}</div>${src('pairs')}`)}`;
}
function labScore() {
  return [0, 1, 2].every(i => u.text[n + ':lab' + i])
    ? '✓ Đã đạt đủ 3 tiêu chí! Thử che chữ và nói lại 1 lần nữa.'
    : 'Đánh dấu từng tiêu chí sau khi bạn đọc trôi chảy.';
}
function markLab(b, i) {
  const k = n + ':lab' + i;
  u.text[k] = u.text[k] ? '' : '1';
  b.classList.toggle('picked', !!u.text[k]);
  b.setAttribute('aria-pressed', String(!!u.text[k]));
  const raw = ['Đủ âm tiết', 'Đúng thanh điệu', 'Không ngắt giữa từ'][i];
  b.textContent = (u.text[k] ? '✓ ' : '') + raw;
  $('resultLab').textContent = labScore();
  save();
}

function dialogue() {
  return `<div class="dialogue-theater">
    ${[0, 3].map(i => `<div class="utter-line">
      ${sealHtml(i ? '乙' : '甲', i ? 'Người đáp B' : 'Người hỏi A', i ? 'seal-indigo' : '', 'seal-sm')}
      <div>
        <div class="utter-zh">${esc(d.pair[i])}</div>
        <div class="utter-py pinyin">${esc(d.pair[i + 1])}</div>
        <div class="utter-vi">${esc(d.pair[i + 2])}</div>
      </div>
      ${sound(d.pair[i])}
    </div>`).join('')}
  </div>`;
}

function turnB() {
  clearTimeout(waitB);
  speak(d.pair[0]);
  const here = n;
  toast('Nghe lượt A — bạn có 8 giây tự đáp trước khi nghe mẫu B.');
  waitB = setTimeout(() => {
    if (n === here && step === 2 && $('pageView')?.hidden) speak(d.pair[3]);
  }, 8000);
}

/* Visual Color-Coded Grammar Syntax Formula */
function example() {
  const a = unit();
  const s = a.slice(0, -2);
  const slotNames = s.length === 2 ? ['Vế 1', 'Vế 2']
    : s.length === 3 ? ['Thành phần 1', 'Cấu trúc / Động từ', 'Thành phần 3']
    : s.map((_, idx) => 'Cụm ' + (idx + 1));

  return `<div class="ink-frame" style="margin:14px 0 20px">
    <div class="bar" style="margin-bottom:6px">
      <span class="mono-cap">Sơ đồ cấu trúc câu trực quan</span>
      ${sound(s.join(''), 'Nghe cả câu')}
    </div>
    <div class="syntax-formula">
      ${s.map((t, idx) => `<div class="syntax-block tone-${idx % 4}">
        <span class="zh">${esc(t)}</span>
        <span class="syntax-slot">${slotNames[idx]}</span>
      </div>`).join('')}
    </div>
    <p class="pinyin" style="margin:8px 0 4px;font-size:1.05rem">${esc(unitSounds[n - 2])}</p>
    <p style="margin:0 0 8px"><strong>${esc(a.at(-2))}</strong></p>
    <p class="muted" style="margin:0">${esc(a.at(-1))}</p>
  </div>`;
}

function talkStep() {
  return `
    <div class="bar" style="margin-bottom:6px">
      <h3 style="font-family:var(--font-display);font-size:1.35rem">Hội thoại mẫu (Nghe hai lượt)</h3>
      <div class="row">
        ${btn(ic('sound') + ' Nghe A', 'speak(d.pair[0])', 'soft')}
        ${btn(ic('sound') + ' Nghe B', 'speak(d.pair[3])', 'soft')}
        ${btn('Luyện đáp 8 giây', 'turnB()', 'btn-indigo')}
      </div>
    </div>
    ${dialogue()}
    ${pagodaDivider('法', 'Ngữ pháp trọng tâm')}
    <h3 style="font-family:var(--font-display);font-size:1.35rem;margin-bottom:8px">Quy tắc & Mẫu câu</h3>
    <div class="memo-slip" style="margin-bottom:16px">
      <span class="mono-cap" style="color:var(--cinnabar)">Điểm ngữ pháp hôm nay</span>
      <p style="margin:5px 0 0;font-size:1.02rem">${esc(d.g)}</p>
    </div>
    ${example()}

    <div class="arena-shell">
      <span class="mono-cap">Thử vận dụng ngay · Điền từ còn thiếu</span>
      <p class="zh" style="font-size:1.65rem;margin:10px 0 14px">${esc(d.s.replaceAll(d.challenge[0], ' ___ '))}</p>
      <div class="tabs">
        ${shuffle(d.challenge.slice(0, 3)).map(w => btn(`<span class="zh" style="font-size:1.25rem">${esc(w)}</span>`, `checkGap(${JSON.stringify(w)}, this)`, 'soft')).join('')}
      </div>
      <div id="gap"></div>
    </div>

    ${!d.slides.length ? `<div class="tabs">${btn(ic('scroll') + ' Mở phiếu ngữ pháp tự soạn bài ' + d.b, 'openSheet()', 'btn-primary')}</div>` : ''}

    <div style="margin:18px 0">
      <div class="mono-cap" style="margin-bottom:6px">Biến tấu câu của riêng bạn</div>
      <p class="muted" style="margin-bottom:8px">Viết 2 câu giữ nguyên cấu trúc: câu 1 đổi chủ ngữ, câu 2 đổi một dữ kiện thời gian/đồ vật.</p>
      ${field('variants3', '1. …\n2. …', 3)}
    </div>

    ${d.pg.length ? `<div class="links">${pdfLink(d)}<span class="hair-tag">Mục ${esc(d.refs.join(' · '))}</span></div>` : ''}
    ${details('Giáo án slide gốc & trang sách', planFile())}
    ${details('Ghi chú bổ sung từ giáo trình cũ', `<b>${esc(d.old.t)}</b><p style="margin-top:6px">${esc(d.old.g)}</p><p class="zh" style="font-size:1.2rem">${esc(d.old.s)}</p><p class="muted">${esc(d.old.v)}</p><p>${esc(d.old.q)}.</p>`)}`;
}

function checkGap(w, b) {
  const ok = w === d.challenge[0];
  b.classList.add(ok ? 'is-correct' : 'is-wrong');
  $('gap').innerHTML = `<div class="mascot-feedback ${ok ? 'is-ok' : 'is-err'}">
    ${baoPose(ok ? 'happy' : 'encourage', 56)}
    <div>
      <strong>${ok ? 'Chuẩn ngữ pháp!' : 'Chưa chính xác — xem giải thích nhé'}</strong>
      <p style="margin:3px 0 0">${esc(d.challenge[3])}</p>
      ${ok ? `<div class="row" style="margin-top:6px"><span class="zh" style="font-size:1.25rem">${esc(d.s)}</span>${sound(d.s)}</div>` : ''}
    </div>
  </div>`;
  u.text[n + ':gap'] = ok ? '1' : '0';
  save();
}

/* ==========================================================================
   LESSON COURSE STEPS & WORKSHOPS (Day 1, Days 2–73, Days 74–84, Days 85–90)
   ========================================================================== */
function slideTargets() {
  const a = d.slides;
  const g = tags => a.filter(x => tags.includes(x[1])).map(x => x[0]);
  return [['Đọc', g(['Bài khóa'])], ['Nghe', g(['Nghe'])], ['Cấu trúc', g(['Ngữ pháp'])], ['Làm bài', g(['Bài tập', 'Tổng hợp'])]].filter(([, arr]) => arr.length);
}

function planFile() {
  const key = DECKID[d.k];
  const saved = +u.text[n + ':slide'];
  const pg = d.pages.join(', ');
  const sel = d.slides.some(s => s[0] === saved) ? saved : d.slides[0]?.[0];
  let x = `<div class="lesson-slide-bar">
    <div class="bar" style="margin-bottom:10px">
      <strong>NEW HSK ${level} · Bài ${d.b}${d.half ? ' · Lượt ' + d.half + '/2' : ''}</strong>
      <span class="hair-tag is-ochre">${fmt(d)}</span>
    </div>`;
  if (key) {
    x += `<div class="row" style="margin-bottom:10px">${btn(ic('book') + (saved ? ' Đọc tiếp slide ' + sel : ' Mở trình xem giáo án'), `viewer(${sel})`, 'btn-indigo')}<div class="links" style="margin:0">${fileLink(d)}</div></div>`;
    if (pg) x += `<div class="mono-cap" style="margin-bottom:8px">Sách giáo khoa NEW HSK ${level} · Trang ${pg}</div>`;
    x += `<div class="jump-grid">${slideTargets().map(([t, arr]) => `<div class="jump-group"><b>${t}</b>${arr.map(v => btn(v, `viewer(${v})`, 'soft', `aria-label="Xem slide ${v}"`)).join('')}</div>`).join('')}</div>`;
  } else {
    x += `<p class="muted">Kho NEW HSK 2 dừng ở bài 10. Bài này học theo PDF ngữ pháp và phiếu tự soạn chuyên sâu.</p>${btn(ic('scroll') + ' Mở phiếu bài ' + d.b, 'openSheet()', 'btn-indigo')}`;
  }
  if (d.pg.length) x += `<div class="links" style="margin-top:10px">${pdfLink(d)}<span class="hair-tag">Mục ${esc(d.refs.join(' · '))}</span></div>`;
  return x + '</div>';
}

function course() {
  const chars = [...d.write];
  const drill = chars.map(c => all.find(w => w[0].length > 1 && w[0].includes(c)) || all.find(w => w[0] === c)).filter(Boolean);

  return [
    ['Từ mới', 28, vocabStep],
    ['Bộ và chữ', 32, () => `
      <div class="bar" style="margin-bottom:10px">
        <h3 style="font-family:var(--font-display);font-size:1.35rem">Tập viết chữ Hán (Ô Mễ Tự · 米字格)</h3>
        <span class="hair-tag is-cinnabar">${d.write.length} chữ trọng tâm hôm nay</span>
      </div>
      ${inkPane(d.write)}
      <div class="memo-slip" style="margin:18px 0">
        <span class="mono-cap" style="color:var(--cinnabar)">Nghe chính tả & viết ra giấy</span>
        <p style="margin:4px 0 10px" class="muted">Xem mẫu 1 lần, viết theo 2 lần, rồi bấm từng nút nghe bên dưới để viết lại chữ mục tiêu:</p>
        <div class="row">${drill.map((w, i) => btn(ic('sound') + ' Từ ' + (i + 1), `speak(${JSON.stringify(w[0])})`, 'soft')).join('')}</div>
        ${details('Đối chiếu đáp án chính tả', drill.map((w, i) => `<b class="zh">${esc(w[0])}</b> (<span class="pinyin">${esc(w[1])}</span>) · ${esc(w[2])} → chữ viết: <b class="zh" style="color:var(--cinnabar)">${chars[i]}</b>`).join('<br>'))}
      </div>

      ${pagodaDivider('字', 'Nhận diện & Bộ thủ')}
      <h3 style="font-family:var(--font-display);font-size:1.3rem;margin-bottom:8px">Nhận mặt chữ hôm nay (${[...d.read].length} chữ)</h3>
      <p class="muted">Bấm vào bất kỳ chữ nào để soi nét viết ngay phía trên hoặc tra bộ thủ liên quan:</p>
      <div class="char-selector-strip">
        ${[...d.read].map(c => btn(c, INK[c] ? `draw('${c}');$('ink').scrollIntoView({behavior:'smooth',block:'center'})` : `atlasStart(${boKey(c) || 85},'${c}')`, 'char-tile')).join('')}
      </div>
      ${n <= 5 ? `<div class="ink-frame" style="margin:18px 0">
        <span class="mono-cap">Nền tảng chữ viết · Ngày ${n}</span>
        <h4 style="font-family:var(--font-display);font-size:1.25rem;margin:4px 0 8px">${esc(INTRO[n + 6][0])}</h4>
        <p>${esc(INTRO[n + 6][2])} ${esc(INTRO[n + 6][3])}</p>
        <div class="char-selector-strip">${basic[n - 2].split('').map(c => btn(c, `pop('rad','${c}')`, 'char-tile')).join('')}</div>
        ${n === 5 ? `<div class="links">${link('PDF HSK 1 · tr. 5', fileHref(GRAM[1]) + '#page=5')}${drive('Bài 4 · slide 14', DECKID['1-4'])}</div>` : ''}
      </div>` : ''}
      ${details('5 bộ thủ của buổi hôm nay & kiểm tra nhanh', radStudy(), true)}
    `],
    ['Mẫu câu', 25, talkStep],
    ['Luyện tập', 25, workshop]
  ];
}

function workshop() {
  const count = u.scores[n + 'core'];
  return `
    <div id="workshop">
      <div class="ink-frame" style="display:grid;grid-template-columns:auto minmax(0,1fr);gap:20px;align-items:center">
        ${baoPose('happy', 78)}
        <div>
          <span class="mono-cap">Trạm luyện tập tổng hợp · Ngày ${String(n).padStart(2, '0')}</span>
          <h3 style="font-family:var(--font-display);font-size:1.5rem;margin:4px 0 6px">Sẵn sàng thử sức 12 câu hôm nay?</h3>
          <p class="muted" style="margin-bottom:12px">
            ${count ? `Lượt gần nhất của bạn: <b style="color:var(--ink)">${count[0]} / ${count[1]} câu đúng</b>. ` : ''}
            Kết hợp nhận nghĩa, nghe âm, bộ thủ, điền câu mẫu và đọc hiểu hội thoại.
          </p>
          <div class="tabs" style="margin:0">
            ${btn(ic('spark') + ' Bắt đầu 12 câu chính', 'drillStart()', 'btn-primary')}
            ${btn('12 câu mở rộng', 'drillStart(true)', 'soft')}
          </div>
        </div>
      </div>
    </div>

    ${pagodaDivider('練', 'Bài tập tương tác bổ trợ')}
    ${details('Nối cặp chữ Hán – Nghĩa tiếng Việt (Matching Pairs)', `<div id="matchArena">${btn('Bắt đầu ghép 5 cặp từ', 'startMatching()', 'btn-indigo')}</div>`)}
    ${details('Ghép thành phần tạo chữ Hán (Component Assembly)', `<div id="assemblyArena">${btn('Bắt đầu ghép chữ Hán', 'startAssembly()', 'btn-indigo')}</div>`)}
    ${details('Xếp cụm từ thành câu hoàn chỉnh', `<div class="tabs">${sentences().map((x, i) => btn('Câu ' + (i + 1), `sortStart(sentences()[${i}])`, 'soft')).join('')}</div><div id="sort"></div>`)}
    ${details('Dịch tiếng Việt & gõ lại bằng chữ Hán', recall())}
    ${details('Viết đoạn ngắn & Kiểm tra nhanh trước khi nghỉ', `<p style="margin-bottom:10px"><strong>Đề bài:</strong> ${esc(d.q)}.</p>${field('journal', 'Viết ' + (level === 1 ? '2' : level === 2 ? '4' : '6') + ' câu tiếng Trung…', 4)}${field('errors', 'Sổ ghi lỗi: Câu cũ → câu sửa…', 2)}${exitTest()}`)}
    ${details('Ôn nhanh 30 từ trong 6 buổi gần đây', `<div class="tabs">${btn('Kiểm tra 30 từ gần đây', 'launch("week", shuffle(DATA.slice(Math.max(0, n - 7), n - 1).flatMap(x => x.words)).slice(0, 30), "exam")', 'btn-indigo')}</div><div id="exam"></div>`)}`;
}

/* Day 1 Pinyin Fast-Start */
function basics(a, b) {
  return INTRO.slice(a, b).map(x => details(x[0] + ' · ' + x[1], `<p>${esc(x[2])}</p><p class="muted">${esc(x[3])}</p>${keys(x[4].split(' '))}${src(x[13])}<p class="tip-box">${esc(x[6])}</p>`)).join('');
}
function fastStart() {
  return [
    ['Pinyin tổng hợp', 65, () => `
      <div class="ink-frame" style="margin-bottom:20px;display:flex;gap:18px;align-items:center;flex-wrap:wrap">
        ${baoPose('listen', 68)}
        <div style="flex:1;min-width:220px">
          <span class="mono-cap">Nhập môn · Ngày 01</span>
          <h3 style="font-family:var(--font-display);font-size:1.45rem;margin:4px 0 6px">Nền tảng Thanh mẫu, Vận mẫu & 4 Thanh điệu</h3>
          <p class="muted" style="margin:0 0 10px">Nếu bạn đã nắm vững Pinyin, có thể chuyển thẳng sang Ngày 02 (HSK 1 · Bài 1).</p>
          ${btn('Đã thuộc Pinyin → Sang Ngày 02', 'skipPin()', 'btn-primary')}
        </div>
      </div>
      <div class="vowel-banner">m + a + <i style="font-style:normal;color:var(--cinnabar)">¯</i> = <span class="pinyin">mā</span> ${btn(ic('sound'), "play('ma1')", 'sound')}</div>
      ${basics(0, 5)}
    `],
    ['Thanh & biến điệu', 40, () => `
      <p>Luyện 4 thanh điệu chuẩn và các quy tắc biến điệu cốt lõi của 不 (bù/bú), 一 (yī/yí/yì) và hai thanh 3 liền nhau:</p>
      <div class="tabs">${['妈妈','你好','很忙','不是','一件','一天','一本','第一'].map((x, i) => btn(`<span class="zh">${x}</span> <small class="pinyin">${['māma','nǐ hǎo','hěn máng','bú shì','yí jiàn','yì tiān','yì běn','dì yī'][i]}</small>`, `speak('${x}')`, 'soft')).join('')}</div>
      ${basics(5, 8)}
      ${pinTask()}
    `],
    ['Nghe phân biệt', 25, () => `
      <p>Nghe âm mẫu chuẩn (thu âm thật) và chọn đúng âm tiết + thanh điệu Pinyin tương ứng:</p>
      <div id="exam">${btn(ic('sound') + ' Bắt đầu 10 câu nghe Pinyin', 'launch("ear", Object.keys(SOUNDS), "exam")', 'btn-primary')}</div>
    `],
    ['Đọc nối cụm', 20, () => `
      <div class="ink-frame">
        <span class="mono-cap">Bước chuyển sang câu giao tiếp đầu tiên</span>
        <h3 class="zh" style="font-size:2rem;margin:8px 0">你好 → 你好吗？</h3>
        <p class="pinyin" style="font-size:1.15rem">ní hǎo → ní hǎo ma</p>
        <p class="muted">Hai thanh 3 đi liền: chữ đầu chuyển thành thanh 2 (ní), nối nhẹ thanh nhẹ “ma” vào cuối.</p>
        <div class="row" style="margin-top:12px">
          ${btn(ic('sound') + ' Nghe 你好', "speak('你好')", 'soft')}
          ${btn(ic('sound') + ' Nghe 你好吗', "speak('你好吗')", 'btn-indigo')}
        </div>
      </div>
    `]
  ];
}
function skipPin() { for (let i = 0; i < 4; i++) u.done['1-' + i] = true; save(); go(2); }

/* Days 74–84 Intensive Review */
function intensive() {
  const a = dailySet();
  const words = a.flatMap(x => x.words);
  return [
    ['Nối âm', 20, practice],
    ['Bộ thủ', 15, radStudy],
    ['Nghe và đáp', 40, () => `<p>Nghe mỗi câu hai lượt, chép lại rồi tự trả lời trước khi mở đối chiếu:</p>` + a.map((x, i) => `<div style="padding:14px 0;border-bottom:1px solid var(--paper-edge)"><div class="row" style="margin-bottom:8px"><strong>Câu ${i + 1}</strong>${sound(x.pair[0], 'Nghe câu hỏi')}</div>${field('listen' + i, 'Chép câu bạn nghe được…', 2)}${details('Đối chiếu hỏi – đáp', `<p class="zh">${esc(x.pair[0])} — ${esc(x.pair[3])}</p><p class="muted">${esc(x.pair[1])} · ${esc(x.pair[2])}<br>${esc(x.pair[4])} · ${esc(x.pair[5])}</p>${sound(x.pair[3], 'Nghe câu đáp')}`)}</div>`).join('')],
    ['Ôn từ', 40, () => `<div class="tabs">${btn('Kiểm tra ' + words.length + ' từ tổng hợp', 'launch("word", dailySet().flatMap(x => x.words), "exam")', 'btn-primary')}</div><div id="exam"></div>${wordRows(words)}`],
    ['Nói và viết', 50, () => `<div class="ink-frame" style="margin-bottom:18px"><span class="mono-cap">Nhiệm vụ đầu ra · Ngày ${n}</span><h3 style="font-family:var(--font-display);font-size:1.5rem;margin:6px 0">${esc(title(n))}</h3><p class="muted" style="margin:0">Chuẩn bị 60 giây, nói liền mạch 90 giây, sau đó viết 6 câu sử dụng ít nhất 2 mẫu ngữ pháp bên dưới.</p></div>${field('story', 'Viết đoạn văn tiếng Trung của bạn…', 6)}${a.map(x => details(x.t, `<p>${esc(x.g)}</p><div class="row"><span class="zh" style="font-size:1.2rem">${esc(x.s)}</span>${sound(x.s)}</div>`)).join('')}`]
  ];
}

/* Days 85–90 Mock Exams */
function finalDays() {
  const letter = n < 87 ? 'A' : n < 89 ? 'B' : 'C';
  if (n % 2 === 1) {
    return [
      ['Đề thi ' + letter, 78, () => `${src('cti', 'mock')}<div class="ink-frame" style="margin:14px 0"><p>${n === 85 ? 'Mở Sample Questions → HSK 3.0 → 三级. Chọn PDF, audio và đáp án cùng mã.' : 'Dùng tập đề HSK 3.0 (一), đề số ' + (n === 87 ? '1' : '2') + '. Nếu chưa có sách, dùng Try HSK 3.0 của CTI.'}</p><p class="muted" style="margin:0">Nghe 30 câu (~23 phút) · Đọc 30 câu (30 phút) · Viết 5 chữ theo Pinyin + 5 câu theo tranh (20 phút).</p></div>${field('scores', 'Ghi kết quả: Nghe …/30 · Đọc …/30 · Viết …/10', 3)}`],
      ['Thi nói HSKK', 15, () => `${src('oral', 'cti')}<p>Dùng bộ mẫu 三级口语 (tổng 15 phút gồm 6 phút chuẩn bị): Nhắc lại 8 câu, miêu tả 5 tranh và trả lời 2 câu hỏi.</p>${field('oral', 'Ghi chú câu bị thiếu từ hoặc ý cần bổ sung…', 4)}`],
      ['Chấm & chữa đề', 60, () => `<p>Đối chiếu đáp án, ghi 5 lỗi quan trọng nhất và nghe lại đoạn sai. Mục tiêu luyện tập: Nghe ≥ 24/30, Đọc ≥ 24/30, Viết ≥ 8/10.</p>${field('errors', 'Câu số → nguyên nhân sai → câu đúng…', 6)}`]
    ];
  }
  return [
    ['Sửa lỗi đề ' + letter, n === 90 ? 15 : 40, () => `<div class="memo-slip" style="margin-bottom:16px"><span class="mono-cap">Kết quả buổi thi đề ${letter}</span><p style="margin:6px 0 0"><strong>${esc(u.text[(n - 1) + ':scores'] || 'Chưa nhập điểm số')}</strong></p><p style="white-space:pre-wrap;margin:6px 0 0" class="muted">${esc(u.text[(n - 1) + ':errors'] || 'Mở lại đề hôm qua và khoanh các câu sai.')}</p></div><p>${n === 90 ? 'Đọc lại 3 cấu trúc hay nhầm, thư giãn tinh thần và chuẩn bị giấy tờ nếu sắp dự thi.' : 'Nghe lại 5 câu sai đầu tiên, làm lại 5 câu đọc khó và viết lại 5 câu theo tranh.'}</p>${field('repair', 'Lỗi còn lặp lại & cách khắc phục…', 4)}`],
    ['Ôn từ trọng tâm', 15, () => `<p>Ôn lại nhóm từ chưa nhớ trước khi làm nhanh 20 thẻ ngẫu nhiên:</p><div class="tabs">${btn('Mở sổ Từ chưa nhớ (' + u.bad.length + ')', 'pop("review")', 'soft')}${btn('Kiểm tra 20 từ ngẫu nhiên', 'launch("word", shuffle(all).slice(0, 20), "exam")', 'btn-primary')}</div><div id="exam"></div>`],
    ['Phản xạ 60 giây', n === 90 ? 10 : 30, () => `<div class="ink-frame" style="margin-bottom:14px"><span class="mono-cap">Chủ đề tự nói 60 giây</span><p style="margin:6px 0 0;font-size:1.05rem">${({ 86: 'Kể lại một lần đến muộn, nêu nguyên nhân và cách xử lý.', 88: 'Chọn học ở nhà hay thư viện. Nêu hai lý do và một ví dụ cụ thể.', 90: 'Tự giới thiệu bản thân bằng tiếng Trung và chia sẻ điều bạn tự hào nhất sau 90 ngày!' })[n]}</p></div>${field('last', 'Ghi dàn ý hoặc câu tâm đắc…', 4)}`]
  ];
}

/* ==========================================================================
   MAIN DAILY LESSON CONTROLLER (go, render, finish, undo)
   ========================================================================== */
function go(i, j) {
  if (i < 1 || i > 90) return;
  closePop();
  n = i;
  f = i === 1 ? INTRO[0] : null;
  d = DATA[i - 2] || null;
  level = lev(i);
  cardIdx = 0;
  cardFlipped = false;
  parts = f ? fastStart() : d ? course() : n <= 84 ? intensive() : finalDays();
  step = j ?? parts.findIndex((x, k) => !u.done[n + '-' + k]);
  if (step < 0 || step >= parts.length) step = 0;

  /* Update Editorial Hero */
  const levelLabel = f ? 'Nhập môn Pinyin' : n > 84 ? 'Nước rút HSK 3' : n >= 74 ? 'Tổng hợp HSK 1–3' : 'HSK ' + level;
  $('heroGhostNum').textContent = String(n).padStart(2, '0');
  $('date').innerHTML = `
    <div class="day-pager">
      ${btn(ic('left'), 'go(n-1)', '', n === 1 ? 'disabled aria-label="Ngày trước"' : 'aria-label="Ngày trước"')}
      <span class="day-counter">Ngày ${String(n).padStart(2, '0')} / 90</span>
      ${btn(ic('next'), 'go(n+1)', '', n === 90 ? 'disabled aria-label="Ngày sau"' : 'aria-label="Ngày sau"')}
    </div>
    <span class="hair-tag is-cinnabar">${levelLabel}</span>
    ${completed(n) ? sealHtml('完', 'Đã hoàn thành ngày này', 'seal-willow seal-animate', 'seal-sm') : ''}`;

  $('title').textContent = title(n);
  $('sub').innerHTML = f
    ? `<span>Thanh mẫu, vận mẫu, thanh điệu & biến điệu</span>`
    : d
      ? `<span><b>${d.words.length}</b> từ mới</span><span class="meta-dot"></span><span><b>${d.write.length}</b> chữ tập viết</span><span class="meta-dot"></span><span>${d.slides.length ? 'NEW HSK ' + level + ' · Bài ' + d.b : 'Phiếu tự soạn ' + d.b + ' · HSK 2'}</span>`
      : `<span>Ôn luyện tổng hợp chuẩn HSK 3.0 · Cấp 3</span>`;

  const whisperList = [
    'Mỗi ngày một trang giấy dó, 90 ngày chạm đỉnh HSK 3!',
    'Cứ chậm rãi đọc to từng thanh điệu nhé.',
    'Tiểu Bao pha sẵn trà rồi, mình học nào!',
    'Viết từng nét thật đều tay trong ô Mễ tự nhé!'
  ];
  if ($('heroWhisper')) $('heroWhisper').textContent = whisperList[n % whisperList.length];

  syncHeaderProfile();
  syncThemeButtons();
  render(step, false);
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function syncHeaderProfile() {
  const el = $('profile');
  if (!el) return;
  el.innerHTML = `<span class="avatar-seal">${sealHtml(u.name.slice(0, 1).toUpperCase(), u.name, 'seal-outline', 'seal-sm')}</span><strong>${esc(u.name)}</strong>${ic('down')}`;
}

function render(j, focus = true) {
  clearTimeout(waitB);
  currentSound?.pause();
  window.speechSynthesis?.cancel();
  step = j;
  u.last = n;
  u.step = step;
  save();

  /* Left Study Rail */
  $('side').innerHTML = parts.map((a, k) => {
    const isDone = !!u.done[n + '-' + k];
    return `<button type="button" class="step-item${k === step ? ' active' : ''}${isDone ? ' is-done' : ''}" onclick="render(${k})">
      <span class="step-check">${isDone ? '✓' : k + 1}</span>
      <span class="step-name">${esc(a[0])}</span>
      <span class="step-mins">${a[1]}′</span>
    </button>`;
  }).join('');

  const count = parts.filter((a, k) => u.done[n + '-' + k]).length;
  const totalMins = parts.reduce((sum, a) => sum + a[1], 0);
  $('ticks').innerHTML = `
    <div class="rail-progress-block">
      ${bambooRuler('Tiến độ hôm nay · ' + totalMins + ' phút', count, parts.length, 'phần')}
    </div>
    <div class="rail-quick-actions">
      ${btn(ic('download') + ' Tải bài học hôm nay (.html)', 'saveLesson()', 'soft')}
      ${btn(ic('pen') + ' Ghi chú ngày ' + String(n).padStart(2, '0'), 'pop("notes")', 'soft')}
      ${d && DECKID[d.k] ? btn(ic('book') + ' Mở slide bài ' + d.b, `viewer(${d.slides[0]?.[0] || 1})`, 'soft') : ''}
    </div>`;

  /* Main Study Desk */
  const done = !!u.done[n + '-' + j];
  $('desk').innerHTML = `
    <div class="desk-header">
      <div>
        <span class="mono-cap">Phần ${j + 1} / ${parts.length} · Ước tính ${parts[j][1]} phút</span>
        <h2>${esc(parts[j][0])}</h2>
      </div>
      <div class="desk-step-badge">
        ${done ? sealHtml('完', 'Đã xong phần này', 'seal-willow seal-animate', 'seal-sm') : ''}
      </div>
    </div>
    <div>${parts[j][2]()}</div>
    <div class="desk-footer">
      <div class="row">
        ${done ? btn('Bỏ đánh dấu xong', 'undo()', 'soft') : j ? btn(ic('left') + ' Quay lại: ' + parts[j - 1][0], 'render(step - 1)', 'soft') : btn(ic('pen') + ' Mở sổ ghi chú', 'pop("notes")', 'soft')}
      </div>
      ${btn((done ? 'Tiếp tục' : j < parts.length - 1 ? 'Hoàn tất & sang: ' + parts[j + 1][0] : 'Đóng dấu xong Ngày ' + String(n).padStart(2, '0')) + ' ' + ic('right'), 'finish()', 'cta')}
    </div>`;

  if ($('slice')) renderVocabContent();
  if ($('ink')) {
    const firstCharBtn = $('desk').querySelector('[data-char]');
    if (firstCharBtn) draw(firstCharBtn.dataset.char);
  }
  if ($('prompt')) {
    const firstSyll = document.querySelector('[data-syll]');
    if (firstSyll) pinAsk(firstSyll.dataset.syll);
  }
  if ($('sort')) sortStart(sentences()[0]);

  if (focus && ($('desk').getBoundingClientRect().top < 0 || window.innerWidth <= 980)) {
    $('layout').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function finish() {
  u.done[n + '-' + step] = true;
  save();
  if (step < parts.length - 1) return render(step + 1);
  if (!completed(n)) return go(n);
  toast(`Chúc mừng! Bạn đã đóng dấu hoàn thành Ngày ${String(n).padStart(2, '0')}!`);
  if (n < 90) go(n + 1);
  else { render(step); pop('menu'); }
}

function undo() {
  delete u.done[n + '-' + step];
  save();
  render(step, false);
}

/* ==========================================================================
   FULL-PAGE ROUTER & PAGES:
   90-Day Journey, Review Studio (with 3D Flashcards), Timetable, Library, Profile
   ========================================================================== */
const routes = ['hoc-bai', 'lo-trinh', 'bo-thu', 'on-tap', 'giao-an', 'tai-lieu'];
const navItems = [
  ['book', 'Học bài'],
  ['cal', 'Lộ trình'],
  ['radical', 'Bộ thủ'],
  ['cards', 'Ôn tập'],
  ['scroll', 'Giáo án'],
  ['folder', 'Tài liệu']
];

let routing = true;
let lessonY = 0;

function initNav() {
  $('nav').innerHTML = navItems.map(([icon, label], i) => `<a href="#${routes[i]}">${ic(icon)}<span>${label}</span></a>`).join('');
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
  document.body.dataset.page = id;
  if (!routing && location.hash !== '#' + id) {
    try { history.pushState(null, '', '#' + id); } catch {}
  }
}

function showPage(heading, eyebrow, bodyHtml, routeId, artSrc = '') {
  const mainEl = $('lessonMain');
  const pageEl = $('pageView');
  if (!mainEl.hidden) lessonY = window.scrollY;
  clearTimeout(waitB);
  currentSound?.pause();
  window.speechSynthesis?.cancel();

  mainEl.hidden = true;
  pageEl.hidden = false;

  $('pageBanner').innerHTML = `
    <div>
      <span class="mono-cap">${esc(eyebrow)}</span>
      <h1 id="pageTitle">${esc(heading)}</h1>
    </div>
    <div class="row" style="gap:16px">
      ${artSrc ? `<img src="${artSrc}" alt="" class="watercolor-img page-banner-art">` : ''}
      ${btn(ic('left') + ' Về bài học Ngày ' + String(n).padStart(2, '0'), 'closePop()', 'soft')}
    </div>`;

  $('pageBody').innerHTML = bodyHtml;
  activePage(routeId);
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function closePop() {
  const mainEl = $('lessonMain');
  const pageEl = $('pageView');
  if ($('preview') && d) {
    const v = $('desk')?.querySelector('button[onclick^="viewer("]');
    if (v) v.innerHTML = ic('book') + ' Đọc tiếp slide ' + u.text[n + ':slide'];
  }
  const wasHidden = mainEl.hidden;
  pageEl.hidden = true;
  mainEl.hidden = false;
  activePage('hoc-bai');
  if (wasHidden) window.scrollTo(0, lessonY);
  $('pageBody').replaceChildren();
  if ($('inkold')) {
    $('inkold').id = 'ink';
    $('statusold').id = 'inkstatus';
    const first = $('desk')?.querySelector('[data-char]');
    if (first) draw(first.dataset.char);
  }
}

/* 90-Day Journey Scroll */
let journeyQuery = '';
function renderJourneyPage() {
  const doneDays = totalCompletedDays();
  const nextDay = resume();
  const radLearned = BOS.filter((_, j) => boMark(j + 1)).length;

  showPage(
    'Hành trình 90 ngày chinh phục HSK 3',
    'Sổ hành trình · Từ con số 0 đến 1.000 từ & 214 bộ thủ',
    `
      <div class="journey-summary">
        <div>
          <div class="row" style="gap:10px;margin-bottom:10px">
            ${sealHtml('行', 'Hành trình', '', 'seal-sm')}
            <span class="mono-cap">Tổng quan tiến độ thực tế</span>
          </div>
          ${bambooRuler('Số ngày đã hoàn thành', doneDays, 90, 'ngày')}
          <div class="tabs" style="margin-top:14px">
            <span class="hair-tag is-indigo">Đang học: Ngày ${String(n).padStart(2, '0')}</span>
            <span class="hair-tag is-willow">Bộ thủ thuộc: ${radLearned}/214</span>
            <span class="hair-tag ${u.bad.length ? 'is-cinnabar' : ''}">Từ cần ôn lại: ${u.bad.length}</span>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;align-items:flex-end">
          ${btn(ic('right') + ' Tiếp tục học · Ngày ' + String(nextDay).padStart(2, '0'), `go(${nextDay})`, 'btn-primary')}
          <input type="search" style="width:100%;max-width:260px" placeholder="Tìm nhanh ngày hoặc chủ đề…" value="${esc(journeyQuery)}" oninput="journeyQuery=this.value.trim();filterJourneyDays()">
        </div>
      </div>
      <div id="journeyChapters"></div>
    `,
    'lo-trinh',
    'assets/art/peach-lantern.webp'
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
    return `<section class="chapter-block">
      <div class="chapter-header">
        <div class="row" style="gap:12px">
          ${sealHtml(ch.seal, ch.title, chDone === days.length ? 'seal-willow' : 'seal-outline', 'seal-sm')}
          <div>
            <h2>${esc(ch.title)}</h2>
            <small class="muted">${esc(ch.sub)}</small>
          </div>
        </div>
        <div style="min-width:220px">${bambooRuler(`Ngày ${ch.lo}–${ch.hi}`, chDone, days.length, 'ngày')}</div>
      </div>
      <div class="day-stamp-grid">
        ${visible.map(day => {
          const isDone = completed(day);
          const isCurr = day === n;
          return `<button type="button" class="day-stamp${isDone ? ' is-done' : ''}${isCurr ? ' is-current' : ''}" onclick="go(${day})" title="Ngày ${day}: ${esc(title(day))}">
            <span class="ds-num">
              <span>NGÀY ${String(day).padStart(2, '0')}</span>
              ${isDone ? '<span style="color:var(--willow);font-weight:700">✓</span>' : isCurr ? '<span style="color:var(--cinnabar)">●</span>' : ''}
            </span>
            <span class="ds-title">${esc(title(day))}</span>
          </button>`;
        }).join('')}
      </div>
    </section>`;
  }).join('') || '<p class="muted">Không tìm thấy ngày nào khớp từ khóa.</p>';
}

/* Review Studio with Instant 3D Flashcards + SRS + Dictionary */
let revDeck = [], revIdx = 0, revFlipped = false;

function renderReviewPage() {
  const due = reviewWords();
  const hardList = u.bad.map(id => byId[id]).filter(Boolean);
  const radLearned = BOS.filter((_, j) => boMark(j + 1)).length;
  const doneDays = totalCompletedDays();

  showPage(
    'Trạm ôn tập ngắt quãng',
    'SRS 1 · 3 · 7 · 14 · 30 ngày · Sổ từ khó & Tra cứu 1.000 từ',
    `
      <div class="review-metrics">
        <div class="metric-ledger-box"><span class="mono-cap">Từ đến hạn ôn</span><span class="metric-value" style="color:var(--indigo)">${due.length}</span><small>Chu kỳ 1–3–7–14–30 ngày</small></div>
        <div class="metric-ledger-box"><span class="mono-cap">Từ chưa nhớ</span><span class="metric-value" style="color:var(--cinnabar)">${hardList.length}</span><small>Tự ghi nhận từ lỗi sai</small></div>
        <div class="metric-ledger-box"><span class="mono-cap">Bộ thủ đã thuộc</span><span class="metric-value" style="color:var(--willow)">${radLearned}<span style="font-size:1rem;color:var(--ink-soft)">/214</span></span><small>Khang Hy bộ thủ</small></div>
        <div class="metric-ledger-box"><span class="mono-cap">Ngày hoàn thành</span><span class="metric-value">${doneDays}<span style="font-size:1rem;color:var(--ink-soft)">/90</span></span><small>Lộ trình HSK 3.0</small></div>
      </div>

      <div class="review-launchers">
        <button type="button" class="review-launch-btn" onclick="startReviewFlashcards()">
          <span class="hair-tag is-cinnabar">Thẻ lật 3D</span>
          <strong>Ôn nhanh bằng Flashcard</strong>
          <small>Lật thẻ kết hợp âm thanh cho từ đến hạn & từ khó</small>
        </button>
        <button type="button" class="review-launch-btn" onclick='launch("srs", reviewWords(), "mix")'>
          <span class="hair-tag is-indigo">Đến hạn · ${due.length} từ</span>
          <strong>Trắc nghiệm SRS hôm nay</strong>
          <small>Ôn lại từ của 1, 3, 7, 14 và 30 ngày trước</small>
        </button>
        <button type="button" class="review-launch-btn" onclick='launch("srs", u.bad.map(i => byId[i]).filter(Boolean), "mix")'>
          <span class="hair-tag is-cinnabar">Ưu tiên · ${hardList.length} từ</span>
          <strong>Sửa dứt điểm từ chưa nhớ</strong>
          <small>Trả lời đúng để gỡ khỏi danh sách cần ôn</small>
        </button>
        <button type="button" class="review-launch-btn" onclick="earMix()">
          <span class="hair-tag is-ochre">Nghe thanh điệu</span>
          <strong>Luyện tai phân biệt Pinyin</strong>
          <small>10 câu nghe thu âm chuẩn thanh 1–4</small>
        </button>
      </div>

      <div id="mix" style="margin-bottom:28px"></div>

      ${pagodaDivider('查', 'Tra cứu 1.000 từ HSK 1–3')}
      <div style="margin-top:16px">
        <h3 style="font-family:var(--font-display);font-size:1.35rem;margin-bottom:10px">Tra nhanh từ vựng trong giáo trình</h3>
        <input type="search" id="search" style="width:100%;max-width:480px;margin-bottom:14px" placeholder="Nhập chữ Hán, Pinyin hoặc nghĩa tiếng Việt…" oninput="lookup(this.value)">
        <div id="results"></div>
      </div>
    `,
    'on-tap',
    'assets/art/paper-fan.webp'
  );
  lookup('');
}

function startReviewFlashcards() {
  const pool = [...new Map([...u.bad.map(id => byId[id]).filter(Boolean), ...reviewWords()].map(w => [w[3], w])).values()];
  revDeck = pool.length ? shuffle(pool) : shuffle(d ? d.words : all.slice(0, 15));
  revIdx = 0;
  revFlipped = false;
  renderReviewCard();
}

function renderReviewCard() {
  const box = $('mix');
  if (!box) return;
  const w = revDeck[revIdx];
  if (!w) return;
  box.innerHTML = `<div class="ink-frame">
    <div class="bar" style="margin-bottom:14px">
      <span class="mono-cap">Thẻ ôn tập nhanh · ${revIdx + 1} / ${revDeck.length}</span>
      <div class="row">${sound(w[0])}${btn('Tách chữ này →', `atlasStart(${boKey(w[0][0]) || 85}, ${JSON.stringify(w[0])})`, 'soft')}</div>
    </div>
    <div class="postcard-scene" style="max-width:560px;margin:0 auto">
      <div class="postcard-inner${revFlipped ? ' is-flipped' : ''}" onclick="revFlipped=!revFlipped;renderReviewCard()" role="button" tabindex="0">
        <div class="postcard-face" style="align-items:center;justify-content:center;text-align:center">
          <span class="postcard-hanzi-hero">${esc(w[0])}</span>
          <span class="hand-note" style="margin-top:10px">Bấm để lật xem Pinyin & nghĩa</span>
        </div>
        <div class="postcard-face postcard-back" style="justify-content:center;text-align:center">
          <span class="zh" style="font-size:2.4rem">${esc(w[0])}</span>
          <div class="postcard-pinyin-reveal">${esc(w[1])}</div>
          <div class="postcard-meaning">${esc(w[2])}</div>
          <p class="zh" style="margin:6px 0 0">${esc(w[4])}</p>
        </div>
      </div>
    </div>
    <div class="tabs" style="justify-content:center;margin-top:16px">
      ${btn(ic('left') + ' Trước', 'revIdx=Math.max(0,revIdx-1);revFlipped=false;renderReviewCard()', 'soft', revIdx === 0 ? 'disabled' : '')}
      ${btn('Lật thẻ', 'revFlipped=!revFlipped;renderReviewCard()', 'btn-indigo')}
      ${btn('Tiếp ' + ic('next'), 'revIdx=(revIdx+1)%revDeck.length;revFlipped=false;renderReviewCard()', 'btn-primary')}
    </div>
  </div>`;
}

function lookup(t) {
  const box = $('results');
  if (!box) return;
  const q = canon(t.trim());
  const found = q
    ? all.filter(w => w.slice(0, 3).some(z => canon(z).includes(q))).slice(0, 30)
    : (d ? d.words : all.slice(0, 12));
  box.innerHTML = found.length ? wordRows(found) : '<p class="muted">Không tìm thấy từ nào khớp từ khóa.</p>';
}

/* Curriculum Timetable (#giao-an) */
function extraDays(lo, hi) {
  return Array.from({ length: hi - lo + 1 }, (_, j) => `<div class="entry-ledger">
    ${btn('Ngày ' + String(lo + j).padStart(2, '0'), `go(${lo + j}, 0)`, 'soft')}
    <div><strong>${esc(title(lo + j))}</strong></div>
    <span class="mono-cap">${completed(lo + j) ? '✓ Đã học' : ''}</span>
  </div>`).join('');
}

function timetableHtml() {
  let html = `<div class="tabs" style="margin-bottom:20px">
    ${btn('Nhập môn', "$('ref0').scrollIntoView({behavior:'smooth'})", 'soft')}
    ${[1, 2, 3].map(l => btn('NEW HSK ' + l, `$('ref${l}').scrollIntoView({behavior:'smooth'})`, 'soft')).join('')}
    ${btn('Tổng hợp & Thi thử', "$('ref4').scrollIntoView({behavior:'smooth'})", 'soft')}
  </div>
  <h3 id="ref0" style="font-family:var(--font-display);font-size:1.4rem;margin:20px 0 8px">Phát âm & Nhập môn</h3>
  ${extraDays(1, 1)}`;

  for (const l of [1, 2, 3]) {
    html += `<h3 id="ref${l}" style="font-family:var(--font-display);font-size:1.4rem;margin:26px 0 8px">NEW HSK ${l}</h3>`;
    DATA.forEach((z, i) => {
      if (lev(i + 2) !== l) return;
      html += `<div class="entry-ledger">
        ${btn('Ngày ' + String(2 + i).padStart(2, '0'), `go(${2 + i}, 0)`, completed(2 + i) ? 'picked' : 'soft')}
        <div>
          <strong>${esc(z.t)}</strong><br>
          <small class="muted">Bài ${z.b} · ${fmt(z)}${z.pages.length ? ' · Sách tr. ' + z.pages.join(', ') : ''}</small>
        </div>
        <div class="links" style="margin:0">${link(z.slides.length ? 'PPTX gốc' : 'PDF ngữ pháp', fileHref(DECKID[z.k] || GRAM[l]))}</div>
      </div>`;
    });
  }
  return html + `<h3 id="ref4" style="font-family:var(--font-display);font-size:1.4rem;margin:26px 0 8px">Luyện tổng hợp (Ngày 74–84)</h3>${extraDays(74, 84)}<h3 style="font-family:var(--font-display);font-size:1.4rem;margin:26px 0 8px">Luyện đề thi thử (Ngày 85–90)</h3>${extraDays(85, 90)}`;
}

/* Curated Library (#tai-lieu) — Preserves 100% of original links & 43 PPTX decks */
function libraryHtml() {
  const allDecks = [1, 2, 3].map(l => `
    <div style="margin-bottom:14px">
      <div class="mono-cap" style="margin-bottom:6px">NEW HSK ${l}</div>
      <div class="links" style="margin:0">
        ${Array.from({ length: [0, 15, 10, 18][l] }, (_, i) => {
          const k = l + '-' + (i + 1);
          return DECKID[k] ? drive('Bài ' + (i + 1), DECKID[k]) : '';
        }).join('')}
      </div>
    </div>`).join('');

  return `
    <div class="library-grid">
      <div class="lib-column">
        <div class="lib-section">
          <h3>Phát âm & Pinyin</h3>
          <p class="muted">Video khẩu hình, bảng cặp thanh điệu và quy tắc phát âm chuẩn:</p>
          ${src('yo', 'sw', 'retro', 'pairs', 'yang', 'chart', 'rad')}
        </div>
        <div class="lib-section">
          <h3>Nghe & Đọc hiểu mở rộng</h3>
          <p class="muted">Kênh luyện nghe tự nhiên theo chủ đề đời sống:</p>
          ${src('p1', 'p2', 'p3', 'exam', 'voc')}
        </div>
        <div class="lib-section">
          <h3>Luyện thi HSK 3.0</h3>
          ${src('cti', 'oral', 'mock')}
          <div class="links">${link('Đề cương chính thức HSK 3.0 (PDF)', 'https://hsk.cn-bj.ufileos.com/3.0/%E6%96%B0%E7%89%88HSK%E8%80%83%E8%AF%95%E5%A4%A7%E7%BA%B21219.pdf')}</div>
          <p class="muted">Đề A tải ở CTI → Sample Questions. Đề B và C dùng bộ 中文水平考试HSK3.0（三级）全真模拟试卷（一）, ISBN 9787561970171. Nghe–đọc–viết 78 phút, thi nói 15 phút.</p>
        </div>
      </div>

      <div class="lib-column">
        <div class="lib-section">
          <h3>43 Giáo án PowerPoint gốc (NEW HSK 1–3)</h3>
          <p class="muted">Liên kết trực tiếp tới toàn bộ 43 bộ slide bài giảng gốc trên Google Drive:</p>
          ${allDecks}
        </div>
        <div class="lib-section">
          <h3>PDF Ngữ pháp HSK 1–3</h3>
          <div class="links">
            ${[1, 2, 3].map(l => drive('PDF Ngữ pháp HSK ' + l, GRAM[l])).join('')}
          </div>
          <p class="muted">Số trang sách trong từng bài học tuân theo bộ NEW HSK Course. Mốc bắt đầu các cấp là Ngày 02 (HSK 1), Ngày 20 (HSK 2) và Ngày 38 (HSK 3).</p>
        </div>
      </div>
    </div>

    ${LIB ? `<div class="ink-frame" style="margin-bottom:20px"><span class="mono-cap">Kho tài liệu cá nhân</span><div class="links">${drive('ANN · Lộ trình', LIB.ids[5])}${drive('MCC · NEW HSK', LIB.ids[0], true)}${drive('Hương Phạm · Ngữ pháp', LIB.ids[1], true)}${link('Excel · Xếp câu', 'https://docs.google.com/spreadsheets/d/' + LIB.ids[4] + '/edit')}${drive('Kho hình ảnh & phát âm', LIB.ids[2], true)}${drive('Kho tổng hợp', LIB.ids[3], true)}${drive('Giấy ô', LIB.forms)}${drive('214 bộ thủ', LIB.rad)}${drive('50 bộ thủ', LIB.fifty)}${drive('Tập viết nét', LIB.basic)}</div></div>` : ''}

    ${details('Ôn tập Pinyin, nét chữ cơ bản & số đếm (12 chuyên đề)', basics(0, 12))}
    ${details('50 bộ thủ thường gặp nhất', radicalList(RAD))}
    ${details('Nguồn dữ liệu & Giấy phép mã nguồn mở', `<p>${link('HanziGuru · Audio Pinyin', 'https://github.com/hanziguru/pinyin-audio')} (học tập phi thương mại) · ${link('Hanzi Writer 3.7.3', 'https://hanziwriter.org/license.html')} · Dữ liệu nét Make Me a Hanzi (Arphic Public License) · Font Nunito / Be Vietnam Pro / Playfair Display (OFL).</p><pre style="white-space:pre-wrap;font-size:11.5px;max-height:280px;overflow:auto;padding:12px;border:1px solid var(--paper-edge);background:var(--paper)">${esc($('license').content.textContent)}</pre>`)}`;
}

/* Slide Viewer & Substitute Worksheet */
function advice(t) {
  return ({
    'Ngữ pháp': 'Tìm thành phần đứng ngay trước và sau cấu trúc, thay thử một từ rồi đọc to.',
    'Từ mới': 'Che nghĩa, đọc chữ Hán rồi đặt một câu ngắn trước khi xem ví dụ.',
    'Nghe': 'Lượt 1 nghe lấy ý chính. Lượt 2 chú ý thời gian, địa điểm hoặc nhân vật.',
    'Bài tập': 'Làm lại không nhìn mẫu, khoanh lỗi sai và ghi rõ lý do.',
    'Bài khóa': 'Xác định hai nhân vật và mục đích hội thoại; mở đúng trang sách NEW HSK nếu cần.'
  })[t] || 'Chọn một câu quan trọng trong slide này, đọc to rồi kể lại bằng lời của bạn.';
}

function viewer(i) {
  const a = d.slides;
  const z = a.findIndex(x => x[0] === i);
  if (z < 0) return;
  const row = a[z];
  u.text[n + ':slide'] = String(i);
  save();
  const body = TEXTS?.[d.k]?.[i - 1] || '';
  const txt = body
    ? `<div class="transcript" lang="zh-CN">${esc(body)}</div><small class="muted">Nội dung trích từ PPTX. Hình ảnh và âm thanh gốc xem qua liên kết Drive bên dưới.</small>`
    : `<div class="tip-box">Trong PowerPoint gốc, mở đến <b>Slide ${i}</b>${row[2] ? ' · Sách NEW HSK trang ' + row[2] : ''}. Bấm “Nhúng tệp gốc tại đây” hoặc mở trực tiếp trên Google Drive.</div>`;

  showPage(
    `NEW HSK ${level} · Bài ${d.b}`,
    `Trình xem giáo án · Slide ${i} (${row[1]})`,
    `
      <div class="sheetbar">
        ${btn(ic('left') + ' Slide trước', `viewer(${a[z - 1]?.[0] || i})`, 'soft', z === 0 ? 'disabled' : '')}
        <select aria-label="Chọn slide" onchange="viewer(+this.value)">
          ${a.map(([j, t, p]) => `<option value="${j}" ${j === i ? 'selected' : ''}>Slide ${j} · ${t}${p ? ' · tr. ' + p : ''}</option>`).join('')}
        </select>
        ${btn('Slide tiếp ' + ic('next'), `viewer(${a[z + 1]?.[0] || i})`, 'soft', z === a.length - 1 ? 'disabled' : '')}
      </div>
      <div id="preview">${txt}</div>
      <div class="row" style="margin:14px 0">
        ${btn('Nhúng tệp gốc từ Drive tại đây', `embedOriginal(${i})`, 'btn-indigo')}
        <div class="links" style="margin:0">${fileLink(d)}</div>
      </div>
      <div class="memo-slip" style="margin:16px 0"><span class="mono-cap">Gợi ý học phần ${esc(row[1])}</span><p style="margin:4px 0 0">${esc(advice(row[1]))}</p></div>
      ${field('s' + i, 'Ghi chú riêng cho slide ' + i + '…', 3)}
    `,
    'bai-doc'
  );
}

function embedOriginal(i) {
  $('preview').innerHTML = `<p class="muted">Di chuyển đến slide ${i} trong khung xem bên dưới. Nếu Drive báo tệp lớn, hãy mở bằng liên kết PowerPoint gốc.</p><iframe title="Bản gốc từ Google Drive" referrerpolicy="no-referrer" src="https://drive.google.com/file/d/${DECKID[d.k]}/preview" allowfullscreen></iframe>`;
}

function openSheet() {
  const [t, s, py, vi, rule, a, b, c, e] = substitute[d.b];
  showPage(
    t,
    `Tiểu Bao · HSK 2 · Phiếu học tự soạn bài ${d.b}`,
    `
      <div class="ink-frame" style="margin-bottom:20px">
        <h2 style="font-family:var(--font-display);margin-bottom:8px">${esc(d.t)}</h2>
        <div class="links">${pdfLink(d)}<span class="hair-tag">Mục ${esc(d.refs.join(', '))}</span></div>
        <p>${esc(d.g)}</p>
        ${dialogue()}
        <h3 style="font-family:var(--font-display);margin:18px 0 8px">So sánh sắc thái sử dụng</h3>
        <div class="row" style="margin-bottom:4px"><span class="zh" style="font-size:1.35rem">${esc(s)}</span>${sound(s)}</div>
        <div class="pinyin">${esc(py)}</div>
        <p>${esc(vi)}</p>
        <div class="tip-box">${esc(rule)}</div>
        ${[a, c].map((q, idx) => `<h4 style="margin:16px 0 6px">${idx + 1}. ${esc(q)}</h4>${field('ws' + idx, 'Viết câu trả lời của bạn…', 2)}${details('Đáp án gợi ý', `<span class="zh" style="font-size:1.15rem">${esc(idx ? e : b)}</span>`)}`).join('')}
        <h4 style="margin:16px 0 6px">3. ${esc(d.q)}.</h4>
        ${field('ws3', 'Đoạn nói hoặc viết vận dụng của bạn…', 4)}
      </div>
      ${btn('In phiếu / Lưu thành PDF', 'window.print()', 'btn-indigo')}
    `,
    'bai-doc'
  );
}

/* Profile, Notes, Quick Writing & Legacy Pop Entrypoint */
function pop(k, x) {
  if (k === 'menu') return renderJourneyPage();
  if (k === 'review') return renderReviewPage();
  if (k === 'lib') return showPage('Kho tài liệu học tập', '43 bộ slide PPTX · PDF ngữ pháp · Video & Đề thi HSK 3.0', libraryHtml(), 'tai-lieu', 'assets/art/mountains-hero.webp');
  if (k === 'notes') {
    const legacyNotes = Object.entries(u.text).filter(([key]) => key.startsWith('1:old')).map(([key, v]) => details('Nhập môn cũ · ' + esc(key.slice(5)), esc(v))).join('');
    return showPage('Ghi chú Ngày ' + String(n).padStart(2, '0'), esc(title(n)), `<div class="ink-frame">${field('notes', 'Viết ghi chú tự học, câu hỏi cần tra cứu hoặc lỗi phát âm cần sửa…', 9)}</div>${legacyNotes}`, 'ghi-chu');
  }
  if (k === 'rad') {
    showPage('Luyện viết chữ ' + x, 'Ô Mễ Tự · Luyện nét theo thứ tự chuẩn', `<div class="ink-frame">${inkPane(x)}</div>`, 'tap-viet');
    draw(x);
    return;
  }
  if (k === 'ink') {
    const chars = byId[x][0];
    showPage('Luyện viết từ ' + chars, 'Ô Mễ Tự · Luyện nét theo thứ tự chuẩn', `<div class="ink-frame">${inkPane(chars)}</div>`, 'tap-viet');
    draw([...chars][0]);
    return;
  }
  if (k === 'dict') {
    showPage('Tra từ điển HSK 1–3', '1.000 từ vựng cốt lõi trong lộ trình 90 ngày', `<input type="search" id="search" style="width:100%;max-width:480px;margin-bottom:16px" placeholder="Nhập chữ Hán, Pinyin hoặc nghĩa tiếng Việt…" oninput="lookup(this.value)"><div id="results"></div>`, 'tra-tu');
    lookup('');
    return;
  }
  /* Learner Profile (#ho-so) */
  const doneDays = totalCompletedDays();
  showPage(
    'Hồ sơ học viên & Sao lưu',
    'Quản lý tiến độ · Chuyển người học · Xuất nhập JSON',
    `<div class="profile-grid">
      <div class="ink-frame">
        <span class="mono-cap">Danh sách hồ sơ trên thiết bị</span>
        <div class="tabs" style="margin:12px 0 18px">
          ${db.profiles.map((p, i) => btn(esc(p.name) + (i === db.index ? ' · Đang dùng' : ''), `change(${i})`, i === db.index ? 'picked' : 'soft')).join('')}
        </div>
        <div class="row" style="margin-bottom:16px">
          <input type="text" id="username" maxlength="28" placeholder="Nhập tên hồ sơ mới hoặc tên muốn đổi…" style="flex:1;min-width:180px">
          ${btn('Tạo hồ sơ mới', 'addProfile()', 'btn-indigo')}
          ${btn('Đổi tên hiện tại', 'renameMe()', 'soft')}
        </div>
        <div style="margin:18px 0;padding-top:16px;border-top:1px dashed var(--paper-edge)">
          ${bambooRuler('Tiến độ của ' + u.name, doneDays, 90, 'ngày')}
        </div>
        <div class="row" style="margin-top:16px">
          ${btn(themeGlyph(isMoonlit()) + ' Đổi chế độ: ' + (isMoonlit() ? 'Giấy Dó (Sáng)' : 'Đêm Trăng (Tối)'), 'toggleTheme();pop("me")', 'soft')}
        </div>
      </div>

      <div class="memo-slip" style="display:flex;flex-direction:column;gap:14px">
        <div class="row" style="gap:12px">
          ${baoPose('review', 58)}
          <div>
            <span class="mono-cap" style="color:var(--cinnabar)">Bảo vệ dữ liệu học tập</span>
            <p style="margin:3px 0 0" class="muted">Tiến độ lưu trực tiếp trong trình duyệt (LocalStorage). Xuất tệp JSON định kỳ để chuyển máy hoặc lưu dự phòng.</p>
          </div>
        </div>
        <div>${btn(ic('download') + ' Xuất tệp sao lưu tiến độ (.json)', 'exportMe()', 'btn-primary')}</div>
        <div style="padding-top:12px;border-top:1px dashed var(--paper-edge)">
          <div class="mono-cap" style="margin-bottom:6px">Khôi phục từ tệp sao lưu</div>
          <input type="file" accept=".json" onchange="importMe(this)">
        </div>
        ${old ? details('Dữ liệu sổ cũ (v3/v4)', Object.entries(old.notes || {}).map(([id, t]) => `<p>Ngày ${esc(id)} · ${esc(t)}</p>`).join('') + btn('Xuất sổ cũ (.json)', 'exportMe(true)', 'soft')) : ''}
      </div>
    </div>`,
    'ho-so'
  );
}

/* ==========================================================================
   STANDALONE DAILY LESSON DOWNLOADER (saveLesson — Preserved 100%)
   ========================================================================== */
function sheetHTML() {
  const start = `<h1>Ngày ${n} · ${esc(title(n))}</h1><p>${parts.map(x => esc(x[0]) + ' ' + x[1] + '′').join(' · ')}</p>`;
  let out = '';
  if (n >= 2 && n <= 84) {
    const [z, p, v, h] = ladder();
    out = '<h2>Luyện đọc thêm</h2>' + z.split('|').map((x, i) => x + ' · ' + p.split('|')[i]).join('<br>') + `<p>${v}</p><p>${h}</p><h2>Bộ thủ</h2>` + radSet().map(x => x.join(' · ').replaceAll('~', ' ')).join('<br>') + '<div class="write"></div>';
  }
  if (d) {
    const previous = out; out = '';
    if (n <= 5) { const a = INTRO[n + 6]; out += `<h2>${a[0]}</h2>${a[2]} ${a[3]} ${a[6]}`; }
    out += `<h2>NEW HSK ${level} · Bài ${d.b} · ${fmt(d)}</h2>${fileLink(d)} ${pdfLink(d)}${d.pg.length ? '<p>Ngữ pháp · Mục ' + d.refs.join(', ') + '</p>' : ''}`;
    if (d.pages.length) out += `<p>Trang sách NEW HSK Course ${level} · ${d.pages.join(', ')}</p>`;
    out += slideTargets().map(([t, a]) => `<p>${t} · slide ${a.join(', ')}</p>`).join('');
    out += `<h2>Đọc và trả lời</h2><p>${esc(d.pair[0])} · ${esc(d.pair[1])}</p><p>${esc(d.pair[2])}</p><div class="write"></div><h2>Ngữ pháp</h2><p>${esc(d.g)}</p><p>${esc(d.s.replaceAll(d.challenge[0], '___'))} &nbsp; ${shuffle(d.challenge.slice(0, 3)).join(' / ')}</p>`;
    const intro = out; out = '';
    out += '<h2>Từ và câu</h2><table><tr><th>Từ</th><th>Pinyin</th><th>Nghĩa</th><th>Câu mẫu</th></tr>' + d.words.map(w => '<tr>' + [w[0], w[1], w[2], w[4]].map(v => `<td>${esc(v)}</td>`).join('') + '</tr>').join('') + '</table>';
    out += previous + '<h2>Chữ Hán</h2><p>Nhận diện · ' + [...d.read].join(' ') + '</p>' + [...d.write].map(c => `<div class="chars">${c}　　</div>`).join('');
    out += intro + '<h2>Phân tích mẫu</h2>' + unit().slice(0, -2).join(' / ') + `<p>${unitSounds[n - 2]}<br>${unit().at(-2)}</p>${unit().at(-1)}`;
    const tasks = buildDrills(false);
    out += '<h2>12 câu tự luyện</h2>' + tasks.map(([t, h, a, opts, , audio, id], j) => `<p>${j + 1}. ${audio ? 'Chọn chữ theo Pinyin · ' + byId[id][1] : t + ' · ' + h}<br>${shuffle([a, ...opts]).join(' / ')}</p>`).join('') + '<details><summary>Đáp án 12 câu</summary>' + tasks.map((t, j) => `${j + 1}. ${t[2]}`).join(' · ') + '</details>';
    out += `<h2>Thực hành</h2><p>${d.q}.</p><div class="write"></div>`;
    if (!d.slides.length) out += `<h2>Phiếu thay thế</h2><p>${substitute[d.b].slice(0, 5).join('<br>')}</p><p>${substitute[d.b][5]}</p><p>${substitute[d.b][7]}</p>`;
    out += `<details><summary>Đáp án và câu gợi ý</summary><p>${d.pair.slice(3).join('<br>')}</p><p>${d.challenge[0]} · ${d.challenge[3]}</p>${!d.slides.length ? '<p>' + substitute[d.b][6] + '<br>' + substitute[d.b][8] + '</p>' : ''}</details>`;
  } else if (f) {
    out += INTRO.slice(0, 8).map(x => `<h2>${x[0]}</h2>${x[2]} ${x[3]} ${x[6]}${src(x[13])}`).join('');
    out += drive('Luyện âm · Bài 1 · slide 34', DECKID['1-1']) + `<h2>Luyện nghe</h2><p>${f[5]}</p>` + f[4].split(' ').map(k => `<div class="audio"><b>${tone(k)}</b><audio controls preload="none" src="data:audio/mpeg;base64,${SOUNDS[k]}"></audio></div>`).join('');
  } else if (n < 85) {
    out += '<h2>Nghe và đáp · Ôn từ</h2>' + dailySet().map(x => `<p>${x.pair.join(' · ')}</p>${x.g}<p>${x.words.map(w => w[0]).join(' · ')}</p>`).join('') + `<h2>${title(n)}</h2>Nói 90 giây rồi viết 6 câu.<div class="write"></div>`;
  } else {
    out += src('cti', 'oral', 'mock') + parts.map(a => `<h2>${a[0]}</h2><div class="write"></div>`).join('');
  }
  return `<!DOCTYPE html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tiểu Bao · Ngày ${n}</title><style>body{font:16px/1.6 system-ui;color:#2A2724;max-width:820px;margin:auto;padding:4%;background:#F2ECDF}h1,h2{font-family:Georgia,serif;color:#2A2724}h2{border-bottom:1px solid #D6CBB3;padding-bottom:4px;margin-top:24px}td,th{border-bottom:1px solid #D6CBB3;padding:7px;text-align:left}table{border-collapse:collapse;width:100%}.write{height:84px;background:repeating-linear-gradient(transparent 0 26px,#D6CBB3 27px 28px)}.chars{font-size:28px;letter-spacing:16px;border:1px solid #B0392B;padding:4px 10px;margin:6px 0}details{padding:12px;border:1px solid #D6CBB3;background:#E7DECB;margin-top:16px}</style><body><b>TIỂU BAO · SỔ HỌC HSK 3.0</b>${start}${out}</body></html>`;
}

function saveLesson() {
  const a = document.createElement('a');
  a.download = 'Tieu-Bao-ngay-' + String(n).padStart(2, '0') + '.html';
  a.href = URL.createObjectURL(new Blob([sheetHTML()], { type: 'text/html;charset=utf-8' }));
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4500);
  toast('Đã tải xuống giáo án Ngày ' + String(n).padStart(2, '0'));
}

/* Hash Router & Keyboard Accessibility */
function route() {
  routing = true;
  const id = location.hash.slice(1);
  if (id === 'giao-an') showPage('Giáo án NEW HSK 3.0', 'Lịch học 90 ngày · Slide PPTX & PDF ngữ pháp', timetableHtml(), 'giao-an', 'assets/art/mountains-hero.webp');
  else if (id === 'bo-thu') {
    const st = history.state;
    if (st?.radical && Number.isInteger(st.radical) && BOS[st.radical - 1] && typeof st.word === 'string' && [...st.word].every(c => HAN[c])) {
      atlasStart(st.radical, st.word);
      if (st.word.includes(st.char) && HAN[st.char]) { boC = st.char; boPage(); }
    } else atlasStart(bo);
  }
  else if (id === 'lo-trinh') pop('menu');
  else if (id === 'on-tap') pop('review');
  else if (id === 'tai-lieu') pop('lib');
  else if (id === 'ho-so') pop('me');
  else if (id === 'ghi-chu') pop('notes');
  else if (id === 'tra-tu') pop('dict');
  else closePop();
  routing = false;
}

/* Boot */
history.scrollRestoration = 'manual';
window.addEventListener('hashchange', route);
document.addEventListener('keydown', e => {
  const tag = document.activeElement?.tagName;
  const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
  if (e.key === 'Escape' && !$('pageView').hidden) { closePop(); return; }
  if (!typing && $('pageView').hidden && d && step === 0 && vocabMode === 'card') {
    if (e.code === 'Space') { e.preventDefault(); flipVocabCard(); }
    else if (e.key === 'ArrowRight' && cardIdx < d.words.length - 1) stepVocabCard(1);
    else if (e.key === 'ArrowLeft' && cardIdx > 0) stepVocabCard(-1);
  }
});

initNav();
if ($('brandMark')) $('brandMark').innerHTML = baoPose('read', 34);
if ($('footerArt')) $('footerArt').innerHTML = engravedFooterSvg();
if (fresh && LIB) skipPin();
else go(u.last || 1, u.step || 0);
route();
