module.exports = function (pres, ctx, L) {
  const { C, F, M, CW } = L;
  const SEC = 'Part 4 · Editing Content';

  L.divider(pres, ctx, 4, 'Part Four', 'Editing the Site',
    'Two ways to change what the website says, and neither of them involves code, a developer, or a deployment. This is the part to hand to whoever owns marketing.',
    ['Visual Edit Mode', 'The Site Content editor', 'Replacing images', 'Reordering & hiding sections', 'What still needs a developer']);

  // ── TWO WAYS TO EDIT ────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Two ways to edit — pick the right one',
      { sub: 'They write to exactly the same place. The difference is whether you want to see the page while you work.' });

    const opts = [
      { name: 'Visual Edit Mode', tag: 'RECOMMENDED FOR MOST EDITS', accent: C.amber, fill: C.amberLt, line: 'F1DCB0',
        blurb: 'Open the real page with editing switched on. Click any text and type over it. Click any image to swap it. Use each section\'s little toolbar to move it up, move it down, or hide it.',
        best: 'Best for: rewording a headline, swapping a photo, fixing a typo, reordering the page — anything where seeing the result matters.' },
      { name: 'Site Content editor', tag: 'INSIDE THE ADMIN DASHBOARD', accent: C.blue, fill: C.white, line: C.border,
        blurb: 'A form-based editor in the admin panel. Every section is listed with labelled fields — headings, body text, image URLs, list items — which you fill in and save.',
        best: 'Best for: bulk edits, adding several new cards at once, or working on a page you would rather not scroll through visually.' }
    ];
    const cw = (CW - 0.40) / 2;
    opts.forEach((o, i) => {
      const x = M + i * (cw + 0.40);
      L.card(s, x, 1.94, cw, 2.90, { fill: o.fill, lineColor: o.line });
      s.addText(o.name, {
        x: x + 0.30, y: 2.14, w: cw - 0.60, h: 0.40, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 20, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(o.tag, {
        x: x + 0.30, y: 2.56, w: cw - 0.60, h: 0.26, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 9.5, bold: true, charSpacing: 1.5, color: o.accent, align: 'left', valign: 'middle'
      });
      s.addText(o.blurb, {
        x: x + 0.30, y: 2.90, w: cw - 0.60, h: 1.10, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 12.2, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 1.05
      });
      s.addText(o.best, {
        x: x + 0.30, y: 4.02, w: cw - 0.60, h: 0.70, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 11.5, italic: true, color: C.ink, align: 'left', valign: 'top',
        lineSpacingMultiple: 1.0
      });
    });

    L.card(s, M, 5.10, CW, 1.58, { fill: C.navy, lineColor: C.navy });
    s.addText('Three things that are true of both', {
      x: M + 0.32, y: 5.26, w: 6.0, h: 0.32, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 15, bold: true, color: C.white, align: 'left', valign: 'middle'
    });
    const truths = [
      ['Changes are live the moment you save', 'There is no publish step, no queue and no deployment. Save means visitors see it.'],
      ['There is no undo and no version history', 'Nothing keeps the previous wording. Copy anything long into a document before you rewrite it.'],
      ['Access is via the admin login only', 'Visual Edit Mode has no second password — reaching it means going through the dashboard.']
    ];
    const tw = (CW - 0.64 - 0.30 * 2) / 3;
    truths.forEach((t, i) => {
      const x = M + 0.32 + i * (tw + 0.30);
      s.addText(t[0], {
        x: x, y: 5.68, w: tw, h: 0.44, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 11.8, bold: true, color: C.amber, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.95
      });
      s.addText(t[1], {
        x: x, y: 6.12, w: tw, h: 0.48, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.8, color: 'B9C8E6', align: 'left', valign: 'top',
        lineSpacingMultiple: 0.94
      });
    });
    s.addNotes('The "no undo" point is the one to labour. It is the most likely way someone loses work on this platform.');
  }

  // ── VISUAL EDIT MODE — STEPS ────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Visual Edit Mode — the walkthrough',
      { sub: 'Available on Home, About, Prime Aide and Contact.' });

    L.label(s, 'Getting in', M, 1.90, 6.0, C.amber);
    L.steps(s, [
      { t: 'Sign in to the admin dashboard' },
      { t: 'Go to Site & Portal → Site Content' },
      { t: 'Pick the page you want to change', d: 'Homepage, About, Services or Contact along the top.' },
      { t: 'Click "Edit the … visually"', d: 'The real page opens in a new tab with editing switched on.' }
    ], M, 2.22, 5.72, { rowH: 0.42, gap: 0.12, tSize: 12.5, dSize: 11, accent: C.amber });

    L.label(s, 'Making the change', M, 4.62, 6.0, C.amber);
    L.steps(s, [
      { t: 'Click any text and type', d: 'A formatting bar appears — bold, italic, underline, colour.' },
      { t: 'Click any image to replace it', d: 'Choose a file from your computer; it uploads automatically.' },
      { t: 'Press Save Changes', d: 'The "unsaved changes" marker clears and the live page is updated.' }
    ], M, 4.94, 5.72, { rowH: 0.42, gap: 0.12, tSize: 12.5, dSize: 11, accent: C.amber, start: 5 });

    L.label(s, 'What each section\'s toolbar gives you', M + 6.26, 1.90, 5.3, C.blue);
    const tools = [
      ['Move up / Move down', 'Changes where the section sits on the page.'],
      ['Hide / Show', 'Takes a section off the live page without deleting anything in it.'],
      ['Add slide / Add card / Add item', 'Creates a new hero slide, service card, value or team member.'],
      ['Remove', 'Deletes that slide, card or list item.'],
      ['Edit link', 'Changes where a button or link points.']
    ];
    let y = 2.22;
    tools.forEach(t => {
      L.card(s, M + 6.26, y, CW - 6.26, 0.70);
      s.addText(t[0], {
        x: M + 6.52, y: y + 0.10, w: CW - 6.78, h: 0.28, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 12, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(t[1], {
        x: M + 6.52, y: y + 0.38, w: CW - 6.78, h: 0.42, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.8, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.93
      });
      y += 0.76;
    });

    L.card(s, M + 6.26, y + 0.08, CW - 6.26, 0.92, { fill: C.redLt, lineColor: 'EFC9C9' });
    s.addText('Leaving without saving loses everything', {
      x: M + 6.52, y: y + 0.18, w: CW - 6.78, h: 0.28, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 12, bold: true, color: C.red, align: 'left', valign: 'middle'
    });
    s.addText('The page shows a marker while you have unsaved edits. Close the tab and every change since your last save is gone.', {
      x: M + 6.52, y: y + 0.46, w: CW - 6.78, h: 0.44, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 10.8, color: C.slate, align: 'left', valign: 'top',
      lineSpacingMultiple: 0.93
    });
    s.addNotes('Links inside the page are disabled while editing so a stray click does not navigate away mid-edit.');
  }

  // ── SITE CONTENT EDITOR ─────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'The Site Content editor',
      { sub: 'Four pages, twenty sections. Each is a set of labelled fields you fill in and save — no code anywhere.' });

    const pages = [
      { p: 'Homepage', accent: C.amber, secs: ['Hero Carousel', 'About Preview', 'Services Preview', 'Why Choose Us', 'Featured Projects', 'Blog Preview', 'Newsletter'] },
      { p: 'About page', accent: C.blue, secs: ['Hero Carousel', 'Our Story', 'Vision & Mission', 'Core Values', 'Who We Serve', 'Team', 'Gallery', 'Newsletter'] },
      { p: 'Services page', accent: C.blue, secs: ['Hero', 'STEM & Robotics', 'Research & Development', 'Electrical Services', 'IoT & Automation', 'Curriculum Development', 'Component Sales', 'Newsletter'] },
      { p: 'Contact page', accent: C.blue, secs: ['Hero Carousel', 'Contact Info & Form', 'Map', 'Newsletter'] }
    ];
    const cw = (CW - 0.28 * 3) / 4;
    pages.forEach((pg, i) => {
      const x = M + i * (cw + 0.28);
      L.card(s, x, 1.94, cw, 3.34, { fill: i === 0 ? C.amberLt : C.white, lineColor: i === 0 ? 'F1DCB0' : C.border });
      s.addText(pg.p, {
        x: x + 0.24, y: 2.10, w: cw - 0.48, h: 0.34, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 14.5, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(pg.secs.length + ' sections', {
        x: x + 0.24, y: 2.44, w: cw - 0.48, h: 0.24, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 9.5, bold: true, charSpacing: 1.3, color: pg.accent, align: 'left', valign: 'middle'
      });
      L.bullets(s, pg.secs, x + 0.24, 2.78, cw - 0.48, 2.36, { size: 11, spaceAfter: 7 });
    });

    L.label(s, 'Editing a section — the steps', M, 5.34, 8.0, C.blue);
    const es = [
      ['1', 'Pick the page tab', 'Homepage, About, Services or Contact.'],
      ['2', 'Open the section', 'Sections are listed down the panel.'],
      ['3', 'Change the fields', 'Headings, body text, list items, images and links.'],
      ['4', 'Add or reorder', 'Add a card, move one up or down, remove one.'],
      ['5', 'Toggle visibility', 'Hide a whole section from the live page.'],
      ['6', 'Save Changes', 'Live immediately.']
    ];
    const ew = (CW - 0.20 * 5) / 6;
    es.forEach((e, i) => {
      const x = M + i * (ew + 0.20);
      L.card(s, x, 5.62, ew, 1.24, { shadow: false });
      L.chip(s, x + 0.16, 5.74, 0.26, e[0], { fill: C.blue, size: 11 });
      s.addText(e[1], {
        x: x + 0.16, y: 6.06, w: ew - 0.32, h: 0.30, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 10.6, bold: true, color: C.ink, align: 'left', valign: 'top'
      });
      s.addText(e[2], {
        x: x + 0.16, y: 6.36, w: ew - 0.32, h: 0.44, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 9.6, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.9
      });
    });
    s.addNotes('The Services page in this editor is the Prime Aide page on the live site — the internal name never caught up with the public one. Worth knowing so nobody hunts for a missing page.');
  }

  // ── IMAGES + WHAT NEEDS A DEVELOPER ─────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Images, and the limits of self-service editing',
      { sub: 'What happens when you upload a picture, and the short list of things you still cannot change yourself.' });

    L.label(s, 'What happens when you upload an image', M, 1.90, 6.0, C.blue);
    L.steps(s, [
      { t: 'You pick a file', d: 'From the visual editor, the admin panel, or any upload button on the platform.' },
      { t: 'It goes straight to Cloudinary', d: 'Our media host. A progress bar shows the upload.' },
      { t: 'Cloudinary returns a permanent web address', d: 'That address is what gets saved — not the file itself.' },
      { t: 'The page starts using it immediately', d: 'Cloudinary serves it fast, worldwide, at the right size.' }
    ], M, 2.22, 5.72, { rowH: 0.72, gap: 0.10, tSize: 12.5, dSize: 11 });

    L.card(s, M, 5.36, 5.72, 1.30, { fill: C.blueLt, lineColor: 'C9DAFB' });
    s.addText('Practical advice on images', {
      x: M + 0.28, y: 5.48, w: 5.16, h: 0.28, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 12.5, bold: true, color: C.ink, align: 'left', valign: 'middle'
    });
    s.addText('Use landscape images for hero slides and squarish ones for cards and team photos. Nothing crops for you, so an awkward shape stays awkward. Replacing an image never deletes the old one — it stays in Cloudinary, so nothing breaks if you change your mind.', {
      x: M + 0.28, y: 5.78, w: 5.16, h: 0.78, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11, color: C.slate, align: 'left', valign: 'top',
      lineSpacingMultiple: 0.96
    });

    L.label(s, 'Still needs a developer', M + 6.26, 1.90, 5.3, C.red);
    const dev = [
      ['Terms of Service and Privacy Policy', 'The wording of both legal pages is written into the page itself.'],
      ['Page layout and design', 'Colours, spacing, fonts and the overall structure of a page.'],
      ['Adding a brand-new page', 'A new page or a new navigation item.'],
      ['New section types', 'You can add cards to an existing section; a new kind of section is a code change.'],
      ['The four ecosystem tiles under the hero', 'Deliberately pinned in place and not part of the editable set.'],
      ['Anything on JTES Learn', 'Learn has its own admin panel — see Part 5.']
    ];
    let y = 2.22;
    dev.forEach((d, i) => {
      L.card(s, M + 6.26, y, CW - 6.26, 0.74, { shadow: false, fill: i === 5 ? C.panel : C.white });
      s.addText(d[0], {
        x: M + 6.50, y: y + 0.06, w: CW - 6.74, h: 0.28, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 11.5, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(d[1], {
        x: M + 6.50, y: y + 0.34, w: CW - 6.74, h: 0.34, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.4, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.92
      });
      y += 0.77;
    });
    s.addNotes('Everything on the left is self-service. Everything on the right is a ticket. Being clear about the line saves a lot of "can you just…" conversations.');
  }
};
