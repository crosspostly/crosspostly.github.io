(function() {
  const canvas = document.getElementById('domCanvas_3');
  if (!canvas) return;

  const dpr = window.devicePixelRatio || 1;
  const W = 800, H = 420;
  const PAD = 24;
  const BG = '#f4f0e8';
  const INK = '#152439';
  const ACCENT = '#946944';

  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const reducedMotion = window.matchMedia ?
    window.matchMedia('(prefers-reduced-motion: reduce)').matches : false;

  const rows = [
    ['Rooms & locations', 'matches your list?'],
    ['Interior / exterior scope', 'scope listed?'],
    ['Time of day access', 'day / dusk / dawn / golden / night?'],
    ['Models & people', 'identifiable or blurred?'],
    ['Stylist / set designer', 'needed or not?'],
    ['Deadlines & timeline', 'shot & delivery dates?'],
    ['Usage scope & territories', 'channels & regions?'],
    ['Photo count', 'number stated?']
  ];

  const col1X = PAD + 8;
  const col2X = W / 2 + 14;
  const titleY = 24;
  const headerY = 88;
  const headerRuleY = 100;
  const rowStartY = 114;
  const rowH = 23;
  const openPanelY = 298;
  const openPanelH = H - openPanelY - PAD;

  function drawFrame(elapsed) {
    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = INK;
    ctx.font = '600 20px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Brief vs Quote \u2014 planning schematic', PAD, titleY);

    ctx.fillStyle = 'rgba(21, 36, 57, 0.65)';
    ctx.font = '13px system-ui, -apple-system, sans-serif';
    ctx.fillText('Run each supplier proposal against the same list', PAD, titleY + 26);

    ctx.strokeStyle = ACCENT;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    const lineProgress = Math.min(1, elapsed / 800);
    ctx.beginPath();
    ctx.moveTo(PAD, titleY + 50);
    ctx.lineTo(PAD + 80 * lineProgress, titleY + 50);
    ctx.stroke();

    ctx.fillStyle = ACCENT;
    ctx.font = '700 16px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('YOUR BRIEF', col1X, headerY);
    ctx.fillText('QUOTE CHECK', col2X, headerY);

    ctx.strokeStyle = 'rgba(21, 36, 57, 0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(PAD, headerRuleY);
    ctx.lineTo(W - PAD, headerRuleY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(W / 2, headerRuleY + 4);
    ctx.lineTo(W / 2, openPanelY - 8);
    ctx.stroke();

    const cycleMs = 8000;
    for (let i = 0; i < rows.length; i++) {
      const y = rowStartY + i * rowH;

      if (i % 2 === 0) {
        ctx.fillStyle = 'rgba(21, 36, 57, 0.04)';
        ctx.fillRect(PAD, y - rowH / 2 + 1, W - PAD * 2, rowH - 1);
      }

      if (!reducedMotion) {
        const localT = (elapsed - i * 500) % cycleMs;
        if (localT > 0 && localT < 1400) {
          const fade = 1 - localT / 1400;
          ctx.fillStyle = 'rgba(148, 105, 68, ' + (0.14 * fade) + ')';
          ctx.fillRect(PAD, y - rowH / 2 + 1, W - PAD * 2, rowH - 1);
        }
      }

      ctx.fillStyle = INK;
      ctx.font = '500 15px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(rows[i][0], col1X, y);

      ctx.fillStyle = 'rgba(21, 36, 57, 0.85)';
      ctx.font = '14px system-ui, -apple-system, sans-serif';
      ctx.fillText(rows[i][1], col2X, y);
    }

    ctx.fillStyle = 'rgba(148, 105, 68, 0.10)';
    ctx.fillRect(PAD, openPanelY, W - PAD * 2, openPanelH);
    ctx.strokeStyle = ACCENT;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(PAD + 0.5, openPanelY + 0.5, W - PAD * 2 - 1, openPanelH - 1);

    ctx.fillStyle = ACCENT;
    ctx.font = '700 16px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('OPEN QUESTIONS', PAD + 12, openPanelY + 12);

    ctx.fillStyle = INK;
    ctx.font = '15px system-ui, -apple-system, sans-serif';
    ctx.fillText('models  \u2022  styling  \u2022  scouting  \u2022  deadlines  \u2022  usage', PAD + 12, openPanelY + 40);
  }

  drawFrame(0);

  if (!reducedMotion) {
    let startTime = -1;
    function tick(t) {
      if (startTime < 0) startTime = t;
      const e = Math.max(0, t - startTime);
      drawFrame(e);
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
})();
