/* ==========================================================================
   WRITING.JS — Traditional Ô Mễ Tự (米字格) Calligraphy Practice Studio
   Uses HanziWriter + local INK stroke data, with live Tiểu Bao feedback
   ========================================================================== */

let chosenChar = '';

function mizigeGuidesSvg() {
  return `<svg class="mizige-guides" viewBox="0 0 248 248" fill="none" aria-hidden="true">
    <line x1="124" y1="0" x2="124" y2="248" stroke="var(--cinnabar)" stroke-opacity="0.34" stroke-width="1" stroke-dasharray="4 4"/>
    <line x1="0" y1="124" x2="248" y2="124" stroke="var(--cinnabar)" stroke-opacity="0.34" stroke-width="1" stroke-dasharray="4 4"/>
    <line x1="0" y1="0" x2="248" y2="248" stroke="var(--cinnabar)" stroke-opacity="0.2" stroke-width="0.9" stroke-dasharray="3 5"/>
    <line x1="248" y1="0" x2="0" y2="248" stroke="var(--cinnabar)" stroke-opacity="0.2" stroke-width="0.9" stroke-dasharray="3 5"/>
    <rect x="34" y="34" width="180" height="180" stroke="var(--ochre)" stroke-opacity="0.28" stroke-width="0.8" stroke-dasharray="2 4"/>
  </svg>`;
}

function inkPane(chars) {
  const unique = [...new Set([...chars])].filter(c => INK[c]);
  if (!unique.length) return '<p class="muted">Chưa có dữ liệu nét viết cho ký tự này.</p>';
  return `
    <div class="char-selector-strip" role="group" aria-label="Chọn chữ tập viết">
      ${unique.map(c => btn(c, `draw('${c}')`, 'char-tile', `data-char="${c}"`)).join('')}
    </div>
    <div class="calligraphy-studio">
      <div class="mizige-frame">
        <div class="mizige-grid">
          ${mizigeGuidesSvg()}
          <div id="ink" class="mizige-canvas"></div>
        </div>
      </div>
      <div class="calligraphy-controls">
        <div id="inkstatus" class="ink-status-banner"></div>
        <div class="tabs">
          ${btn(ic('pen') + ' Xem thứ tự nét', 'animateInk()', 'btn-indigo')}
          ${btn(ic('spark') + ' Tự viết trên ô', 'trace()', 'btn-primary')}
          ${btn('Xóa & vẽ lại', 'draw(chosenChar)', 'soft')}
        </div>
        <p class="muted" style="margin:0">
          Dùng chuột hoặc ngón tay viết theo nét mẫu trong ô Mễ tự (米字格). Hệ thống gợi ý nét khi sai 2 lần.
        </p>
      </div>
    </div>`;
}

function draw(c) {
  if (!INK[c]) return;
  const pageView = $('pageView');
  const mainDesk = $('desk');
  if (pageView && !pageView.hidden && pageView.querySelector('#ink') && mainDesk?.querySelector('#ink')) {
    mainDesk.querySelector('#ink').id = 'inkold';
  }
  if (pageView && !pageView.hidden && pageView.querySelector('#inkstatus') && mainDesk?.querySelector('#inkstatus')) {
    mainDesk.querySelector('#inkstatus').id = 'statusold';
  }
  chosenChar = c;
  document.querySelectorAll('[data-char]').forEach(b => b.classList.toggle('picked', b.dataset.char === c));

  const target = $('ink');
  if (!target) return;
  target.replaceChildren();

  const moon = isMoonlit();
  writer = HanziWriter.create('ink', c, {
    width: 248,
    height: 248,
    padding: 16,
    strokeColor: moon ? '#E9E2D3' : '#2A2724',
    drawingColor: moon ? '#698BC4' : '#2F4B7C',
    highlightColor: moon ? '#DF6B5C' : '#B0392B',
    outlineColor: moon ? '#3B4454' : '#DDD2BE',
    strokeAnimationSpeed: 0.8,
    delayBetweenStrokes: 290,
    drawingWidth: 16,
    charDataLoader: (v, on) => on(INK[v])
  });

  renderInkStatus(c, 'brush', `Bấm <b>Xem thứ tự nét</b> hoặc <b>Tự viết trên ô</b> để luyện chữ <b class="zh">${c}</b>.`);
}

function renderInkStatus(c, mood, msgHtml) {
  const box = $('inkstatus');
  if (!box) return;
  const strokeCount = INK[c]?.strokes?.length || 0;
  const py = (typeof HAN !== 'undefined' && HAN[c]?.[1]) ? HAN[c][1] : '';
  const canAtlas = typeof HAN !== 'undefined' && HAN[c] && $('pageView')?.hidden;
  box.innerHTML = `
    ${baoPose(mood, 54)}
    <div style="flex:1;min-width:0">
      <div class="row" style="gap:8px;margin-bottom:4px">
        <strong class="zh" style="font-size:1.65rem;line-height:1">${c}</strong>
        ${py ? `<span class="pinyin">${esc(py)}</span>` : ''}
        <span class="hair-tag">${strokeCount} nét</span>
        ${sound(c)}
        ${canAtlas ? btn('Tách chữ →', `atlasStart(${boKey(c)}, '${c}')`, 'soft') : ''}
      </div>
      <div style="font-size:0.9rem;color:var(--ink-soft)">${msgHtml}</div>
    </div>`;
}

function animateInk() {
  if (!chosenChar) return;
  draw(chosenChar);
  renderInkStatus(chosenChar, 'read', 'Quan sát hướng đi và thứ tự từng nét bút lông...');
  writer.animateCharacter({
    onComplete: () => renderInkStatus(chosenChar, 'brush', 'Đã xem xong mẫu. Bấm <b>Tự viết trên ô</b> để thử tay nhé!')
  });
}

function trace() {
  if (!chosenChar) return;
  draw(chosenChar);
  writer.hideCharacter();
  const total = INK[chosenChar].strokes.length;
  renderInkStatus(chosenChar, 'brush', `Bắt đầu viết nét <b>1 / ${total}</b> trong khung Mễ tự.`);
  writer.quiz({
    showHintAfterMisses: 2,
    onCorrectStroke: e => {
      renderInkStatus(chosenChar, 'happy', `Chuẩn rồi! Đúng nét <b>${e.strokeNum + 1} / ${total}</b>.`);
    },
    onMistake: e => {
      renderInkStatus(chosenChar, 'encourage', `Chưa đúng chiều nét <b>${e.strokeNum + 1}</b> — thử lại nhẹ tay nhé!`);
    },
    onComplete: e => {
      const note = e.totalMistakes === 0
        ? 'Hoàn hảo không sai nét nào! Đóng dấu son khen thưởng.'
        : `Hoàn thành chữ <b class="zh">${chosenChar}</b> (${e.totalMistakes} lần chỉnh nét). Viết thêm 1 lượt để nhớ lâu hơn!`;
      renderInkStatus(chosenChar, 'happy', note);
    }
  });
}
