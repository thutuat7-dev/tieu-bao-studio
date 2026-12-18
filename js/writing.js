/* ==========================================================================
   WRITING.JS — Playful Colorful Ô Mễ Tự (米字格) Brush Studio
   Works both inside the Zero-Scroll Guided Flow Stage AND standalone in Atlas!
   ========================================================================== */

let activeChar = '';
let writeCallback = null;

function mizigeGuidesSvg() {
  return `<svg class="mizige-guides" viewBox="0 0 226 226" aria-hidden="true">
    <line x1="113" y1="0" x2="113" y2="226" stroke="#EF5B4C" stroke-opacity="0.38" stroke-width="1.3" stroke-dasharray="5 5"/>
    <line x1="0" y1="113" x2="226" y2="113" stroke="#EF5B4C" stroke-opacity="0.38" stroke-width="1.3" stroke-dasharray="5 5"/>
    <line x1="0" y1="0" x2="226" y2="226" stroke="#EF5B4C" stroke-opacity="0.22" stroke-width="1.1" stroke-dasharray="5 6"/>
    <line x1="226" y1="0" x2="0" y2="226" stroke="#EF5B4C" stroke-opacity="0.22" stroke-width="1.1" stroke-dasharray="5 6"/>
  </svg>`;
}

function inkPane(chars, onDoneName = '') {
  const list = [...chars];
  return `
    <div class="brush-stage-grid">
      <div class="mizige-frame">
        <div class="mizige-grid">
          ${mizigeGuidesSvg()}
          <div id="ink" class="mizige-canvas" role="img" aria-label="Ô Mễ Tự luyện viết chữ Hán"></div>
        </div>
      </div>
      <div class="stack">
        ${list.length > 1 ? `
          <div>
            <span class="small-cap">Chọn chữ tập viết</span>
            <div class="tabs" style="margin-top:6px">
              ${list.map((c, idx) => `<button type="button" class="btn-sm zh${idx === 0 ? ' picked' : ''}" data-char="${c}" onclick="draw('${c}')">${c}</button>`).join('')}
            </div>
          </div>` : ''}
        <div class="row">
          ${btn(ic('play', 16) + ' Xem mẫu nét', 'writer?.animateCharacter()', 'btn-butter')}
          ${btn(ic('brush', 16) + ' Tự tô nét', 'startBrushQuiz()', 'btn-coral')}
          ${btn(ic('sound', 16) + ' Nghe đọc', 'if(activeChar) speak(activeChar)', 'btn-sky')}
        </div>
        <div id="inkstatus" class="stage-feedback-bar" aria-live="polite">
          <div class="row">
            ${baoAvatar('bao', 44)}
            <div>
              <strong>Bấm "Xem mẫu nét" rồi dùng chuột hoặc tay tô theo nét nhé!</strong>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

function setInkStatus(mood, titleText, detailText = '', kind = '') {
  const el = $('inkstatus');
  if (!el) return;
  el.className = 'stage-feedback-bar' + (kind ? ' ' + kind : '');
  el.innerHTML = `<div class="row">
    ${baoAvatar(mood === 'think' ? 'tra' : 'bao', 44)}
    <div>
      <strong>${titleText}</strong>
      ${detailText ? `<div class="muted" style="font-size:0.88rem">${detailText}</div>` : ''}
    </div>
  </div>`;
}

function draw(c, onComplete = null) {
  if (!c || !$('ink')) return;
  activeChar = c;
  if (onComplete) writeCallback = onComplete;
  const host = $('ink');
  host.replaceChildren();
  document.querySelectorAll('[data-char]').forEach(el => {
    el.classList.toggle('picked', el.dataset.char === c);
  });

  const strokeData = INK[c];
  if (!strokeData || typeof HanziWriter === 'undefined') {
    host.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%"><span class="zh-calli" style="font-size:7rem">${esc(c)}</span></div>`;
    setInkStatus('bao', `Chữ ${c}`, 'Chưa có dữ liệu nét tự động cho chữ này.');
    return;
  }

  const moon = isMoonlit();
  writer = HanziWriter.create(host, c, {
    width: 226,
    height: 226,
    padding: 12,
    strokeAnimationSpeed: 1.05,
    delayBetweenStrokes: 200,
    strokeColor: moon ? '#FBF1E3' : '#3B2C24',
    radicalColor: '#EE5D52',
    outlineColor: moon ? '#463E60' : '#E7DAC6',
    highlightColor: '#267294',
    drawingColor: '#EE5D52',
    drawingWidth: 16,
    showOutline: true,
    charDataLoader: () => strokeData
  });

  const totalStrokes = strokeData.strokes?.length || 0;
  setInkStatus('bao', `Chữ ${c} · ${totalStrokes} nét`, 'Đang vẽ mẫu thứ tự nét — xem xong bấm "Tự tô nét" để vẽ thử!');
  writer.animateCharacter({
    onComplete: () => {
      startBrushQuiz();
    }
  });
}

function startBrushQuiz() {
  if (!writer) return;
  setInkStatus('bao', `Tới lượt bạn vẽ chữ ${activeChar}!`, 'Vẽ theo nét mờ bên trong ô vuông nhé.');
  writer.quiz({
    onMistake: () => {
      playSfx('err');
      setInkStatus('tra', 'Suýt chút nữa!', 'Thử kéo nét theo hướng gợi ý màu xanh nhé.', 'is-err');
    },
    onCorrectStroke: s => {
      playSfx('pop');
      setInkStatus('bao', `Chuẩn nét ${s.strokeNum + 1}!`, s.strokesRemaining ? `Còn ${s.strokesRemaining} nét nữa thôi!` : 'Nét cuối cùng rồi!', 'is-ok');
    },
    onComplete: s => {
      playSfx('combo');
      awardXp(15);
      setInkStatus('bao', `Xuất sắc! Đã vẽ xong chữ ${activeChar} (+15 XP)`, s.totalMistakes === 0 ? 'Không sai nét nào luôn — đỉnh quá!' : `Tổng số lần chỉnh nét: ${s.totalMistakes}.`, 'is-ok');
      if (typeof writeCallback === 'function') {
        const cb = writeCallback;
        writeCallback = null;
        cb(activeChar);
      }
    }
  });
}
