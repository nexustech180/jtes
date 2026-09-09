module.exports = function (pres, ctx, L) {
  const { C, F, M, CW, W, H } = L;

  // ── 1. COVER ────────────────────────────────────────────────────────────
  {
    const s = ctx.plain(true);
    // Motif: three stacked translucent panels representing the three sites
    [0, 1, 2].forEach(i => {
      s.addShape('roundRect', {
        x: 8.55 + i * 0.10, y: 1.62 + i * 1.28, w: 4.05, h: 1.12, rectRadius: 0.10,
        fill: { color: i === 1 ? '1B2748' : '141E3A' },
        line: { color: i === 1 ? C.amber : '2B3A63', width: i === 1 ? 1.5 : 1 }
      });
    });
    const sites = [
      ['jtes', 'Public website & storefront'],
      ['jtes_admin', 'Control room for the whole platform'],
      ['jtes_learn', 'Gamified learning academy']
    ];
    sites.forEach((sv, i) => {
      s.addText(sv[0], {
        x: 8.82 + i * 0.10, y: 1.78 + i * 1.28, w: 3.6, h: 0.30, isTextBox: true, margin: 0,
        fontFace: F.mono, fontSize: 15, bold: true,
        color: i === 1 ? C.amber : C.white, align: 'left', valign: 'middle'
      });
      s.addText(sv[1], {
        x: 8.82 + i * 0.10, y: 2.10 + i * 1.28, w: 3.6, h: 0.42, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 11.5, color: 'A9B8D8', align: 'left', valign: 'top'
      });
    });

    s.addText('JASSAN TECHNOLOGIES & ELECTRICAL SERVICES', {
      x: M, y: 1.55, w: 7.4, h: 0.3, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 12, bold: true, charSpacing: 2.4,
      color: C.amber, align: 'left'
    });
    s.addText('The JTES Digital Platform', {
      x: M, y: 2.00, w: 7.5, h: 1.9, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 54, bold: true, color: C.white,
      align: 'left', valign: 'top', lineSpacingMultiple: 0.92
    });
    s.addText('Operations & Feature Handbook', {
      x: M, y: 3.78, w: 7.3, h: 0.5, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 22, color: C.blueMid, align: 'left', valign: 'top'
    });
    s.addText('Every feature across our three sites, the exact steps to run each task, how to edit content without a developer, the tools we depend on, and how the platform changes as we grow.', {
      x: M, y: 4.45, w: 7.1, h: 1.1, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 13.5, color: 'A9B8D8', align: 'left', valign: 'top',
      lineSpacingMultiple: 1.12
    });
    s.addText('Internal reference  ·  Version 1.0', {
      x: M, y: 6.45, w: 7.0, h: 0.3, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11, charSpacing: 1.2, color: '6E7FA6', align: 'left'
    });
    s.addNotes('Cover. This handbook is the single reference for how the JTES platform works and who does what. It is written so a non-developer team member can run day-to-day operations from it.');
  }

  // ── 2. HOW TO USE THIS HANDBOOK ─────────────────────────────────────────
  {
    const s = ctx.slide('Introduction');
    L.header(s, 'Start here', 'How to use this handbook',
      { sub: 'Seven parts. Read part 1 once, then jump straight to the part that matches the job in front of you.' });

    const parts = [
      ['01', 'The Platform', 'What the three sites are, how they connect, and the tools behind them.', C.blue],
      ['02', 'Public Website', 'Every page and feature customers and clients see on jtes.', C.blue],
      ['03', 'Admin Dashboard', 'All fourteen control panels and the task steps for each.', C.blue],
      ['04', 'Editing Content', 'The two ways to change what the site says — no code involved.', C.amber],
      ['05', 'JTES Learn', 'Courses, gamification, community and the Learn admin panel.', C.blue],
      ['06', 'Operations', 'Deploying, secrets, and an honest read on our security posture.', C.blue],
      ['07', 'The Road Ahead', 'Custom domains, hosting, and the platform rebuild as we scale.', C.amber]
    ];
    const cw = (CW - 0.30 * 2) / 3, ch = 1.36;
    parts.forEach((p, i) => {
      const col = i % 3, row = Math.floor(i / 3);
      const x = M + col * (cw + 0.30), y = 1.85 + row * (ch + 0.28);
      L.card(s, x, y, cw, ch);
      s.addText(p[0], {
        x: x + 0.24, y: y + 0.20, w: 0.8, h: 0.4, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 22, bold: true, color: p[3], align: 'left', valign: 'middle'
      });
      s.addText(p[1], {
        x: x + 0.88, y: y + 0.20, w: cw - 1.12, h: 0.4, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 15, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(p[2], {
        x: x + 0.24, y: y + 0.68, w: cw - 0.48, h: 0.56, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 11.3, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.96
      });
    });

    const noteX = M + (cw + 0.30), noteY = 1.85 + 2 * (ch + 0.28);
    L.card(s, noteX, noteY, cw * 2 + 0.30, ch, { fill: C.amberLt, lineColor: 'F3D8A3' });
    s.addText([
      { text: 'A note on honesty. ', options: { bold: true, color: C.ink } },
      { text: 'This handbook documents the platform as it actually is today — including the parts that are demo-grade, the gaps we know about, and the work still outstanding. Part 6 and Part 7 name those plainly so nobody is surprised by them in front of a customer.', options: { color: C.slate } }
    ], {
      x: noteX + 0.28, y: noteY + 0.18, w: cw * 2 + 0.30 - 0.56, h: ch - 0.36,
      isTextBox: true, margin: 0, fontFace: F.body, fontSize: 12, align: 'left', valign: 'top',
      lineSpacingMultiple: 1.02
    });
    s.addNotes('Point people at the part they need rather than asking them to read cover to cover. Flag that Part 4 (editing) and Part 3 (admin) are the two most used day to day.');
  }

  // ── 3. THREE SITES AT A GLANCE ──────────────────────────────────────────
  {
    const s = ctx.slide('Part 1 · The Platform');
    L.header(s, 'Part 1 · The Platform', 'Three sites, one business',
      { sub: 'Each site is deployed separately and owns one job. They share data, branding and a single administrator.' });

    const sites = [
      { name: 'jtes', tag: 'THE PUBLIC WEBSITE', pages: '11 pages',
        who: 'Customers, prospects and existing clients',
        does: 'Company presence, service requests, 3D design gallery, online store with real payments, blog, and a password-protected Client Portal.',
        accent: C.blue },
      { name: 'jtes_admin', tag: 'THE CONTROL ROOM', pages: '14 panels',
        who: 'JTES staff only — one shared administrator login',
        does: 'Publishes content, manages every incoming request, runs the store, provisions portal accounts, and chats with clients.',
        accent: C.amber },
      { name: 'jtes_learn', tag: 'THE ACADEMY', pages: '15 pages',
        who: 'Students and the training team',
        does: 'A gamified STEM & Robotics learning platform with courses, quizzes, leagues, a community feed, an arcade and certificates.',
        accent: C.blue }
    ];
    const cw = (CW - 0.34 * 2) / 3;
    sites.forEach((sv, i) => {
      const x = M + i * (cw + 0.34), y = 1.95, h = 3.55;
      L.card(s, x, y, cw, h);
      s.addShape('roundRect', {
        x: x, y: y, w: cw, h: 0.60, rectRadius: 0.09,
        fill: { color: sv.accent === C.amber ? C.amberLt : C.blueLt },
        line: { color: sv.accent === C.amber ? C.amberLt : C.blueLt, width: 0 }
      });
      s.addText(sv.name, {
        x: x + 0.26, y: y + 0.08, w: cw - 0.52, h: 0.44, isTextBox: true, margin: 0,
        fontFace: F.mono, fontSize: 16, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(sv.pages, {
        x: x + 0.26, y: y + 0.08, w: cw - 0.52, h: 0.44, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 11.5, bold: true, color: sv.accent, align: 'right', valign: 'middle'
      });
      s.addText(sv.tag, {
        x: x + 0.26, y: y + 0.78, w: cw - 0.52, h: 0.26, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 10, bold: true, charSpacing: 1.6, color: C.muted, align: 'left'
      });
      s.addText(sv.who, {
        x: x + 0.26, y: y + 1.06, w: cw - 0.52, h: 0.62, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 13.5, bold: true, color: C.ink, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.98
      });
      s.addText(sv.does, {
        x: x + 0.26, y: y + 1.74, w: cw - 0.52, h: 1.5, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 11.8, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 1.02
      });
    });

    L.label(s, 'Live addresses today', M, 5.72, 4.0);
    L.mono(s, 'jtes.jassan.workers.dev', M, 6.02, 3.66);
    L.mono(s, 'jtes-admin.jassan.workers.dev', M + 3.98, 6.02, 3.66);
    L.mono(s, 'jtes-learn.jassan.workers.dev', M + 7.96, 6.02, 3.66);
    s.addNotes('All three are separate Cloudflare Workers deployments today, on the free workers.dev subdomain. Part 7 covers moving them onto a real jassantech domain.');
  }

  // ── 4. HOW THE THREE SITES CONNECT ──────────────────────────────────────
  {
    const s = ctx.slide('Part 1 · The Platform');
    L.header(s, 'Part 1 · The Platform', 'How the three sites connect',
      { sub: 'The admin dashboard never talks to Google Drive or Paystack directly — it goes through the jtes Worker, which holds the secrets.' });

    // Row of three site boxes
    const boxes = [
      { x: M,          label: 'jtes_admin',  sub: 'Staff browser', fill: C.amberLt, line: 'F0D5A0' },
      { x: M + 4.28,   label: 'jtes Worker', sub: 'Server-side /api routes', fill: C.navy, line: C.navy, dark: true },
      { x: M + 8.56,   label: 'jtes_learn',  sub: 'Reaches its data directly', fill: C.blueLt, line: 'C3D6FA' }
    ];
    const bw = 3.34;
    boxes.forEach(b => {
      L.card(s, b.x, 2.00, bw, 1.02, { fill: b.fill, lineColor: b.line });
      s.addText(b.label, {
        x: b.x + 0.22, y: 2.14, w: bw - 0.44, h: 0.34, isTextBox: true, margin: 0,
        fontFace: F.mono, fontSize: 14.5, bold: true,
        color: b.dark ? C.white : C.ink, align: 'left', valign: 'middle'
      });
      s.addText(b.sub, {
        x: b.x + 0.22, y: 2.48, w: bw - 0.44, h: 0.30, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 11, color: b.dark ? C.blueMid : C.slate,
        align: 'left', valign: 'middle'
      });
    });
    // Arrows into the Worker
    s.addShape('rightArrow', { x: M + 3.44, y: 2.36, w: 0.72, h: 0.30,
      fill: { color: C.muted }, line: { width: 0, color: C.muted } });
    s.addShape('leftArrow', { x: M + 7.72, y: 2.36, w: 0.72, h: 0.30,
      fill: { color: C.border }, line: { width: 0, color: C.border } });

    // Services fed by the Worker
    L.label(s, 'What the jtes Worker reaches on our behalf', M, 3.42, 8.0);
    const svcs = [
      ['Paystack', 'Takes the card / bank / mobile-money payment and confirms it server-side.'],
      ['Composio → Google Drive', 'Uploads and shares client documents from the admin panel.'],
      ['Firebase Realtime DB', 'Validates stock, writes orders, verifies portal and store logins.']
    ];
    const sw = (CW - 0.30 * 2) / 3;
    svcs.forEach((sv, i) => {
      const x = M + i * (sw + 0.30);
      L.card(s, x, 3.74, sw, 1.30);
      L.chip(s, x + 0.24, 3.96, 0.32, i + 1, { fill: C.blue, size: 12.5 });
      s.addText(sv[0], {
        x: x + 0.68, y: 3.96, w: sw - 0.92, h: 0.32, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 13, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(sv[1], {
        x: x + 0.24, y: 4.38, w: sw - 0.48, h: 0.60, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 11.2, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.96
      });
    });

    L.card(s, M, 5.28, CW, 1.28, { fill: C.panel, lineColor: C.border, shadow: false });
    s.addText('Why it is built this way', {
      x: M + 0.28, y: 5.42, w: 3.4, h: 0.3, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 13, bold: true, color: C.ink, align: 'left', valign: 'middle'
    });
    s.addText('Anything with a secret attached — the Paystack key, the Google Drive connection, the password checks — runs on the Worker, on our server, where a customer cannot read it. The browser only ever gets the public Paystack key. That is the single rule the architecture is built around, and it is the rule to protect whenever the platform changes.', {
      x: M + 0.28, y: 5.74, w: CW - 0.56, h: 0.70, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 12, color: C.slate, align: 'left', valign: 'top',
      lineSpacingMultiple: 1.02
    });
    s.addNotes('The one-way rule: secrets live on the Worker, never in a page a customer can view-source. jtes_learn is the exception in that it talks to its own data store directly — noted in Part 6 as a gap to close.');
  }

  // ── 5. THE TOOLS WE USE ─────────────────────────────────────────────────
  {
    const s = ctx.slide('Part 1 · The Platform');
    L.header(s, 'Part 1 · The Platform', 'The tools the platform runs on',
      { sub: 'Nine external services. Everything else is hand-written HTML, CSS and JavaScript with no build step and no framework.' });

    const tools = [
      ['Cloudflare Workers', 'Hosting', 'Serves all three sites and runs our server-side code. Free tier today.', C.blue],
      ['Firebase Realtime DB', 'Main database', 'Blog posts, events, products, orders, requests, portal accounts and chats.', C.blue],
      ['Cloud Firestore', 'Live data', 'The Learn community feed, comments, presence and direct messages.', C.blue],
      ['JSONBin.io', 'Learn data store', 'Courses, lessons, student progress, shop items and hackathons.', C.blue],
      ['Cloudinary', 'Media hosting', 'Every image and video uploaded through admin, community or Learn.', C.amber],
      ['Paystack', 'Payments', 'Card, bank and mobile-money checkout, plus a webhook that confirms orders.', C.amber],
      ['Composio', 'Google Drive bridge', 'Uploads client documents into our Drive and sets share links.', C.amber],
      ['EmailJS', 'Email delivery', 'Sends newsletter blasts to subscribers when a post or event is published.', C.amber],
      ['Three.js', '3D viewer', 'Renders the interactive 3D models on the Animation-Dot gallery page.', C.blue]
    ];
    const cw = (CW - 0.28 * 2) / 3, ch = 1.24;
    tools.forEach((t, i) => {
      const col = i % 3, row = Math.floor(i / 3);
      const x = M + col * (cw + 0.28), y = 1.92 + row * (ch + 0.24);
      L.card(s, x, y, cw, ch);
      s.addText(t[0], {
        x: x + 0.24, y: y + 0.18, w: cw - 0.48, h: 0.30, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 13.5, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(t[1].toUpperCase(), {
        x: x + 0.24, y: y + 0.50, w: cw - 0.48, h: 0.24, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 9.5, bold: true, charSpacing: 1.4, color: t[3], align: 'left', valign: 'middle'
      });
      s.addText(t[2], {
        x: x + 0.24, y: y + 0.76, w: cw - 0.48, h: 0.40, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.8, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.94
      });
    });

    s.addText([
      { text: 'Also loaded from public CDNs: ', options: { bold: true, color: C.ink } },
      { text: 'Font Awesome 6.5 (icons)  ·  Google Fonts / Manrope (typeface)  ·  Prism.js (code highlighting in lessons)  ·  jsPDF (certificate downloads)', options: { color: C.slate } }
    ], {
      x: M, y: 6.20, w: CW, h: 0.4, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11.5, align: 'left', valign: 'middle'
    });
    s.addNotes('No React, no Vue, no build pipeline. Every page is a single self-contained HTML file with its CSS and JavaScript inline. That keeps deployment trivial today and is the main thing Part 7 proposes changing as the team grows.');
  }

  // ── 6. WHERE CONTENT LIVES ──────────────────────────────────────────────
  {
    const s = ctx.slide('Part 1 · The Platform');
    L.header(s, 'Part 1 · The Platform', 'Where every piece of content lives',
      { sub: 'Before changing anything, know which store it comes from — that decides which tool you edit it in.' });

    const data = [
      ['Blog posts & comments', 'Firebase', 'Admin → Blog Posts'],
      ['Events', 'Firebase', 'Admin → Events'],
      ['Testimonials & FAQs', 'Firebase', 'Admin → Testimonials / FAQs'],
      ['Page wording & images', 'Firebase', 'Visual Edit Mode, or Admin → Site Content'],
      ['Store products & stock', 'Firebase', 'Admin → Store Manager'],
      ['Orders', 'Firebase', 'Written by the Worker; managed in Admin → Store Manager'],
      ['Project / service / design requests', 'Firebase', 'Admin → Service Requests group'],
      ['Client portal accounts, docs & chat', 'Firebase', 'Admin → Client Portal'],
      ['Newsletter subscribers', 'JSONBin', 'Admin → Dashboard (count) and mail-outs'],
      ['Courses, lessons & student progress', 'JSONBin', 'Learn Admin → Courses / Lessons / Students'],
      ['Learn community posts & messages', 'Firestore', 'Learn Admin → Community (moderation)'],
      ['All uploaded images and video', 'Cloudinary', 'Uploaded automatically by any upload button']
    ];
    const colW = [4.9, 1.9, 5.09];
    // header row
    s.addText('CONTENT', { x: M + 0.14, y: 1.98, w: colW[0], h: 0.3, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 10, bold: true, charSpacing: 1.5, color: C.muted, align: 'left', valign: 'middle' });
    s.addText('STORED IN', { x: M + 0.14 + colW[0], y: 1.98, w: colW[1], h: 0.3, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 10, bold: true, charSpacing: 1.5, color: C.muted, align: 'left', valign: 'middle' });
    s.addText('YOU EDIT IT IN', { x: M + 0.14 + colW[0] + colW[1], y: 1.98, w: colW[2], h: 0.3, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 10, bold: true, charSpacing: 1.5, color: C.muted, align: 'left', valign: 'middle' });

    L.rows(s, data, M, 2.32, CW, colW, { rh: 0.355, size: 11.2 });

    s.addText('Nothing on any of the three sites is edited by changing an HTML file — with one exception: the wording of the Terms of Service and Privacy Policy pages, which is written into the page itself and needs a developer.', {
      x: M, y: 6.62, w: CW, h: 0.36, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11, italic: true, color: C.muted, align: 'left', valign: 'top',
      lineSpacingMultiple: 0.96
    });
    s.addNotes('This is the lookup table. If someone asks "where do I change X", start here.');
  }
};
