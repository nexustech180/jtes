// ── JTES Handbook — shared design system + slide helpers ──────────────────
const C = {
  navy:    '0A0F1E',
  navy2:   '16203C',
  blue:    '2563EB',
  blueLt:  'EDF3FF',
  blueMid: '93B4FB',
  amber:   'F59E0B',
  amberLt: 'FEF5E6',
  green:   '15803D',
  greenLt: 'E9F7EF',
  red:     'B91C1C',
  redLt:   'FCEEEE',
  ink:     '0F172A',
  slate:   '44506B',
  muted:   '78849B',
  border:  'DCE3EE',
  panel:   'F6F8FC',
  white:   'FFFFFF'
};

const F = { head: 'Calibri', body: 'Calibri', mono: 'Courier New' };
const W = 13.333, H = 7.5;
const M = 0.72;                 // left/right margin
const CW = W - M * 2;           // content width = 11.893

function shadow() {
  return { type: 'outer', color: '8A97AE', blur: 10, offset: 2, angle: 90, opacity: 0.16 };
}

// ── Slide chrome ──────────────────────────────────────────────────────────
function baseSlide(pres, bg) {
  const s = pres.addSlide();
  s.background = { color: bg || C.white };
  return s;
}

// Standard content slide header: eyebrow + title (+ optional deck-tab label)
function header(s, eyebrow, title, opts) {
  opts = opts || {};
  const dark = !!opts.dark;
  if (eyebrow) {
    s.addText(eyebrow.toUpperCase(), {
      x: M, y: 0.42, w: CW, h: 0.26, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 11.5, bold: true, charSpacing: 2.2,
      color: dark ? C.amber : C.amber, align: 'left'
    });
  }
  s.addText(title, {
    x: M, y: eyebrow ? 0.70 : 0.50, w: opts.tw || CW, h: opts.th || 0.62,
    isTextBox: true, margin: 0, fontFace: F.head,
    fontSize: opts.size || 30, bold: true,
    color: dark ? C.white : C.ink, align: 'left', valign: 'top'
  });
  if (opts.sub) {
    s.addText(opts.sub, {
      x: M, y: (eyebrow ? 0.70 : 0.50) + (opts.th || 0.62) - 0.06, w: opts.subw || CW, h: 0.34,
      isTextBox: true, margin: 0, fontFace: F.body, fontSize: 13.5,
      color: dark ? C.blueMid : C.slate, align: 'left', valign: 'top'
    });
  }
}

// Page footer: running section label + page number
function footer(s, label, n, dark) {
  s.addText(label, {
    x: M, y: H - 0.46, w: CW - 0.7, h: 0.24, isTextBox: true, margin: 0,
    fontFace: F.body, fontSize: 9.5, charSpacing: 1.1,
    color: dark ? '5D6B8C' : C.muted, align: 'left'
  });
  s.addText(String(n), {
    x: W - M - 0.7, y: H - 0.46, w: 0.7, h: 0.24, isTextBox: true, margin: 0,
    fontFace: F.body, fontSize: 9.5, bold: true,
    color: dark ? '5D6B8C' : C.muted, align: 'right'
  });
}

// ── Building blocks ───────────────────────────────────────────────────────

// A soft panel card. Returns nothing; draw text on top yourself.
function card(s, x, y, w, h, opts) {
  opts = opts || {};
  s.addShape('roundRect', {
    x, y, w, h, rectRadius: opts.radius || 0.09,
    fill: { color: opts.fill || C.white },
    line: opts.line === false ? { color: opts.fill || C.white, width: 0 }
                              : { color: opts.lineColor || C.border, width: 1 },
    shadow: opts.shadow === false ? undefined : shadow()
  });
}

// Small filled circle with a short glyph/number inside.
function chip(s, x, y, d, text, opts) {
  opts = opts || {};
  s.addShape('ellipse', {
    x, y, w: d, h: d,
    fill: { color: opts.fill || C.blue },
    line: { color: opts.fill || C.blue, width: 0 }
  });
  s.addText(String(text), {
    x, y, w: d, h: d, isTextBox: true, margin: 0,
    fontFace: F.head, fontSize: opts.size || (d * 20),
    bold: true, color: opts.color || C.white,
    align: 'center', valign: 'middle'
  });
}

// Rough text metrics for Calibri-like faces, used to auto-size rows so a long
// description never spills past the block below it.
function estLines(text, wIn, fsPt) {
  if (!text) return 0;
  const cpl = Math.max(8, Math.floor(wIn / (0.550 * fsPt / 72)));
  return String(text).split('\n').reduce(function (n, seg) {
    return n + Math.max(1, Math.ceil(seg.length / cpl));
  }, 0);
}
function lineH(fsPt, mult) { return (fsPt * 1.24 / 72) * (mult || 1); }

// Numbered step list. items: [{t: 'Title', d: 'Detail'}]
// Returns the y just past the last step.
function steps(s, items, x, y, w, opts) {
  opts = opts || {};
  const gap = opts.gap !== undefined ? opts.gap : 0.12;
  const d = opts.dia || 0.34;
  const tSize = opts.tSize || 13.5;
  const dSize = opts.dSize || 11.5;
  const minRow = opts.rowH || 0.62;
  const accent = opts.accent || C.blue;
  const tw = w - d - 0.16;
  let cy = y;
  items.forEach((it, i) => {
    const tH = Math.max(0.26, estLines(it.t, tw, tSize) * lineH(tSize, 0.98));
    const dH = it.d ? estLines(it.d, tw, dSize) * lineH(dSize, 0.94) : 0;
    const rowTotal = tH + (it.d ? 0.04 + dH : 0) + 0.04;
    chip(s, x, cy + 0.03, d, opts.bullets ? '\u2022' : (opts.start || 1) + i,
         { fill: accent, size: opts.numSize || 13 });
    s.addText(it.t, {
      x: x + d + 0.16, y: cy, w: tw, h: tH, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: tSize, bold: true, color: opts.tColor || C.ink,
      align: 'left', valign: 'top', lineSpacingMultiple: 0.98
    });
    if (it.d) {
      s.addText(it.d, {
        x: x + d + 0.16, y: cy + tH + 0.04, w: tw, h: dH,
        isTextBox: true, margin: 0, fontFace: F.body, fontSize: dSize,
        color: opts.dColor || C.slate, align: 'left', valign: 'top', lineSpacingMultiple: 0.94
      });
    }
    cy += Math.max(rowTotal, minRow) + gap;
  });
  return cy;
}

// Bulleted text block inside a given box.
function bullets(s, lines, x, y, w, h, opts) {
  opts = opts || {};
  s.addText(lines.map((l, i) => ({
    text: l, options: { bullet: true, breakLine: i !== lines.length - 1 }
  })), {
    x, y, w, h, isTextBox: true, margin: 0,
    fontFace: F.body, fontSize: opts.size || 12,
    color: opts.color || C.slate, align: 'left', valign: 'top',
    paraSpaceAfter: opts.spaceAfter !== undefined ? opts.spaceAfter : 5,
    lineSpacingMultiple: 0.95
  });
}

// Feature card: chip glyph + bold heading + body copy.
function featureCard(s, x, y, w, h, glyph, title, body, opts) {
  opts = opts || {};
  card(s, x, y, w, h, { fill: opts.fill || C.white, lineColor: opts.lineColor });
  const d = 0.34;
  chip(s, x + 0.24, y + 0.24, d, glyph, { fill: opts.accent || C.blue, size: 13 });
  s.addText(title, {
    x: x + 0.24 + d + 0.14, y: y + 0.245, w: w - 0.48 - d - 0.14, h: 0.32,
    isTextBox: true, margin: 0, fontFace: F.head, fontSize: opts.tSize || 13.5,
    bold: true, color: C.ink, align: 'left', valign: 'middle'
  });
  s.addText(body, {
    x: x + 0.24, y: y + 0.70, w: w - 0.48, h: h - 0.92,
    isTextBox: true, margin: 0, fontFace: F.body, fontSize: opts.bSize || 11.3,
    color: C.slate, align: 'left', valign: 'top', lineSpacingMultiple: 0.96
  });
}

// Big number + label callout.
function stat(s, x, y, w, value, label, opts) {
  opts = opts || {};
  s.addText(String(value), {
    x, y, w, h: 0.78, isTextBox: true, margin: 0,
    fontFace: F.head, fontSize: opts.size || 44, bold: true,
    color: opts.color || C.blue, align: opts.align || 'left', valign: 'middle'
  });
  s.addText(label, {
    x, y: y + 0.74, w, h: 0.5, isTextBox: true, margin: 0,
    fontFace: F.body, fontSize: opts.lSize || 11.5, color: opts.lColor || C.slate,
    align: opts.align || 'left', valign: 'top', lineSpacingMultiple: 0.95
  });
}

// Monospace path / URL / code token.
function mono(s, text, x, y, w, opts) {
  opts = opts || {};
  card(s, x, y, w, opts.h || 0.32, {
    fill: opts.fill || C.panel, lineColor: C.border, shadow: false, radius: 0.05
  });
  s.addText(text, {
    x: x + 0.12, y, w: w - 0.24, h: opts.h || 0.32, isTextBox: true, margin: 0,
    fontFace: F.mono, fontSize: opts.size || 10.5, color: opts.color || C.navy2,
    align: 'left', valign: 'middle'
  });
}

// Column header label used above card stacks.
function label(s, text, x, y, w, color) {
  s.addText(text.toUpperCase(), {
    x, y, w, h: 0.24, isTextBox: true, margin: 0,
    fontFace: F.head, fontSize: 10.5, bold: true, charSpacing: 1.6,
    color: color || C.muted, align: 'left', valign: 'middle'
  });
}

// Simple two-column table drawn as rows (no pptx table styling headaches).
function rows(s, data, x, y, w, colW, opts) {
  opts = opts || {};
  const rh = opts.rh || 0.4;
  data.forEach((r, i) => {
    const yy = y + i * rh;
    if (i % 2 === 0 && opts.zebra !== false) {
      s.addShape('rect', { x, y: yy, w, h: rh, fill: { color: C.panel }, line: { width: 0, color: C.panel } });
    }
    let cx = x + 0.14;
    r.forEach((cell, j) => {
      s.addText(cell, {
        x: cx, y: yy, w: colW[j] - 0.2, h: rh, isTextBox: true, margin: 0,
        fontFace: j === 0 ? F.head : F.body, fontSize: opts.size || 11.2,
        bold: j === 0, color: j === 0 ? C.ink : C.slate,
        align: 'left', valign: 'middle', lineSpacingMultiple: 0.9
      });
      cx += colW[j];
    });
  });
  return y + data.length * rh;
}


// Full-bleed dark section divider with an oversized numeral motif.
function divider(pres, ctx, num, kicker, title, sub, items) {
  ctx.n += 1;
  const s = baseSlide(pres, C.navy);
  s.addText(String(num).padStart(2, '0'), {
    x: M, y: 0.45, w: 3.2, h: 2.3, isTextBox: true, margin: 0,
    fontFace: F.head, fontSize: 130, bold: true, color: '1E2A4D',
    align: 'left', valign: 'middle'
  });
  s.addText(kicker.toUpperCase(), {
    x: M + 0.06, y: 2.60, w: 6.6, h: 0.3, isTextBox: true, margin: 0,
    fontFace: F.head, fontSize: 12, bold: true, charSpacing: 2.4,
    color: C.amber, align: 'left'
  });
  s.addText(title, {
    x: M + 0.06, y: 2.92, w: 7.0, h: 1.15, isTextBox: true, margin: 0,
    fontFace: F.head, fontSize: 40, bold: true, color: C.white,
    align: 'left', valign: 'top'
  });
  s.addText(sub, {
    x: M + 0.06, y: 4.10, w: 6.4, h: 0.9, isTextBox: true, margin: 0,
    fontFace: F.body, fontSize: 14, color: C.blueMid,
    align: 'left', valign: 'top', lineSpacingMultiple: 1.05
  });
  if (items && items.length) {
    let y = 2.05;
    items.forEach(function (it) {
      s.addShape('roundRect', {
        x: 8.35, y: y, w: 4.25, h: 0.52, rectRadius: 0.08,
        fill: { color: '141F3D' }, line: { color: '27345C', width: 1 }
      });
      s.addText(it, {
        x: 8.62, y: y, w: 3.9, h: 0.52, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 12, color: 'C6D2EC', align: 'left', valign: 'middle'
      });
      y += 0.66;
    });
  }
  footer(s, '', ctx.n, true);
  return s;
}

module.exports = {
  divider, estLines, lineH, C, F, W, H, M, CW, shadow, baseSlide, header, footer, card, chip,
                   steps, bullets, featureCard, stat, mono, label, rows };
