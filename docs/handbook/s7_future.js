module.exports = function (pres, ctx, L) {
  const { C, F, M, CW } = L;
  const SEC = 'Part 7 · The Road Ahead';

  L.divider(pres, ctx, 7, 'Part Seven', 'The Road Ahead',
    'What changes as we grow — starting with our own domain, then the hardening the platform needs before it carries real scale, and finally the rebuild that lets a team work on it instead of one person.',
    ['What triggers each change', 'Phase 1 — our own domain', 'The migration checklist', 'Phase 2 — hardening', 'Phase 3 — rebuild', 'Cost outlook']);

  // ── TRIGGERS ────────────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'What tells us it is time to change something',
      { sub: 'Not dates — signals. Each row is a thing to watch for, and the change it should trigger.' });

    const trig = [
      ['We start quoting the website in print, on a vehicle or on a business card', 'Move to our own domain. Phase 1.'],
      ['A customer asks for an @ourdomain email address', 'Move to our own domain. Phase 1.'],
      ['We take Paystack live and process real money at volume', 'Own domain first, then database rules. Phase 1 + 2.'],
      ['More than one person needs admin access', 'Individual admin accounts. Phase 2.'],
      ['Students on Learn pass roughly a hundred', 'Put a login on the Learn admin panel and add database rules. Phase 2.'],
      ['We store anything a client would call confidential', 'Database rules become urgent, not planned. Phase 2.'],
      ['Two orders collide over the last unit of stock', 'Make the stock check atomic. Phase 2.'],
      ['More than one developer works on the code', 'Split the shared code out of the page files. Phase 3.'],
      ['A page takes more than a day to change safely', 'Rebuild that page properly. Phase 3.'],
      ['Traffic outgrows the free hosting tier', 'Move to paid hosting — a small, planned cost. Phase 4.']
    ];
    const colW = [7.4, 4.49];
    s.addText('SIGNAL', {
      x: M + 0.14, y: 1.94, w: colW[0], h: 0.3, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 10, bold: true, charSpacing: 1.5, color: C.muted, align: 'left', valign: 'middle'
    });
    s.addText('WHAT IT TRIGGERS', {
      x: M + 0.14 + colW[0], y: 1.94, w: colW[1], h: 0.3, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 10, bold: true, charSpacing: 1.5, color: C.muted, align: 'left', valign: 'middle'
    });
    L.rows(s, trig, M, 2.28, CW, colW, { rh: 0.40, size: 11.2 });

    s.addText('Nothing on this list is broken today. Each one is a line we have not crossed yet — and crossing it without the matching change is how a platform that works becomes a platform that embarrasses you.', {
      x: M, y: 6.42, w: CW, h: 0.40, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11.2, italic: true, color: C.muted, align: 'left', valign: 'middle'
    });
    s.addNotes('Review this list quarterly. It converts "we should probably upgrade at some point" into a decision with a trigger.');
  }

  // ── ROADMAP ─────────────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'The roadmap — four phases',
      { sub: 'In dependency order. Each phase makes the next one safe to attempt.' });

    const phases = [
      { n: '1', name: 'Our own domain', when: 'Next — do this first', accent: C.amber, fill: C.amberLt, line: 'F1DCB0',
        items: ['Register the domain', 'Point all three sites at it', 'Business email on the domain', 'Update every cross-reference', 'Retire the temporary addresses'] },
      { n: '2', name: 'Hardening', when: 'Before real scale or real money', accent: C.red, fill: C.redLt, line: 'EFC9C9',
        items: ['Database access rules', 'Login on the Learn admin panel', 'Individual admin accounts', 'Move the admin password server-side', 'Make the stock check atomic'] },
      { n: '3', name: 'Rebuild for a team', when: 'When more than one developer works on it', accent: C.blue, fill: C.blueLt, line: 'C9DAFB',
        items: ['Shared code out of page files', 'One shared design system', 'A build and test step', 'Consolidate the data stores', 'Self-service password reset'] },
      { n: '4', name: 'Scale', when: 'When the numbers demand it', accent: C.blue, fill: C.white, line: C.border,
        items: ['Paid hosting tier', 'Paid media and database tiers', 'Backups and a restore drill', 'Monitoring and alerting', 'Analytics we read'] }
    ];
    const cw = (CW - 0.28 * 3) / 4;
    phases.forEach((p, i) => {
      const x = M + i * (cw + 0.28);
      L.card(s, x, 1.94, cw, 3.90, { fill: p.fill, lineColor: p.line });
      L.chip(s, x + 0.26, 2.18, 0.44, p.n, { fill: p.accent, size: 18 });
      s.addText(p.name, {
        x: x + 0.26, y: 2.74, w: cw - 0.52, h: 0.58, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 16, bold: true, color: C.ink, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.94
      });
      s.addText(p.when.toUpperCase(), {
        x: x + 0.26, y: 3.32, w: cw - 0.52, h: 0.36, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 9, bold: true, charSpacing: 1.2, color: p.accent,
        align: 'left', valign: 'top', lineSpacingMultiple: 0.92
      });
      L.bullets(s, p.items, x + 0.26, 3.76, cw - 0.52, 1.98, { size: 10.6, spaceAfter: 7 });
    });

    L.card(s, M, 6.06, CW, 0.78, { fill: C.panel, lineColor: C.border, shadow: false });
    s.addText([
      { text: 'Do them in order.  ', options: { bold: true, color: C.ink } },
      { text: 'Moving the domain after a rebuild means doing the migration twice. Hardening after scaling means hardening under pressure. Phase 1 is cheap, quick, and everything else reads better once it is done.', options: { color: C.slate } }
    ], {
      x: M + 0.28, y: 6.18, w: CW - 0.56, h: 0.56, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11.8, align: 'left', valign: 'middle'
    });
    s.addNotes('Phase 1 is days of work. Phase 2 is weeks. Phase 3 is months and should not start until there is a second developer to justify it.');
  }

  // ── PHASE 1: DOMAIN ─────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Phase 1 — moving to our own domain',
      { sub: 'Today all three sites sit on free temporary addresses. This is the change that makes us look like the company we are.' });

    L.label(s, 'Where we are', M, 1.90, 5.6, C.muted);
    ['jtes.jassan.workers.dev', 'jtes-admin.jassan.workers.dev', 'jtes-learn.jassan.workers.dev'].forEach((u, i) => {
      L.mono(s, u, M, 2.20 + i * 0.44, 5.72, { color: C.muted });
    });

    L.label(s, 'Where we are going', M + 6.10, 1.90, 5.4, C.amber);
    ['www.ourdomain.com', 'admin.ourdomain.com', 'learn.ourdomain.com'].forEach((u, i) => {
      L.mono(s, u, M + 6.10, 2.20 + i * 0.44, CW - 6.10, { fill: C.amberLt, color: C.ink, size: 11.5 });
    });
    s.addText('Sub-domains, not separate domains. One registration covers all three, one certificate secures all three, and the family resemblance is obvious to a customer.', {
      x: M + 6.10, y: 3.58, w: CW - 6.10, h: 0.60, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11, italic: true, color: C.muted, align: 'left', valign: 'top',
      lineSpacingMultiple: 0.96
    });

    L.label(s, 'The migration, step by step', M, 4.06, 8.0, C.amber);
    const ms = [
      ['1', 'Register the domain', 'Buy it through Cloudflare or any registrar. Register the obvious near-misses too, so nobody else takes them.'],
      ['2', 'Bring it under Cloudflare', 'Point the registrar\'s nameservers at Cloudflare. The only step with a wait — allow up to a day.'],
      ['3', 'Attach each sub-domain', 'In each site\'s settings, add the custom domain. The certificate is issued automatically — nothing to buy or install.'],
      ['4', 'Update every cross-reference', 'The sites refer to each other by address in several places. Every one has to change together — the next slide lists them all.'],
      ['5', 'Re-point the payment webhook', 'Paystack must be told the new address, or paid orders stop completing when the tab is closed.'],
      ['6', 'Run both, then retire the old', 'Keep the temporary addresses alive for a couple of weeks so nothing in the wild breaks, then switch them off.']
    ];
    const mw = (CW - 0.24 * 2) / 3;
    ms.forEach((m, i) => {
      const x = M + (i % 3) * (mw + 0.24), y = 4.34 + Math.floor(i / 3) * 1.24;
      L.card(s, x, y, mw, 1.14);
      L.chip(s, x + 0.20, y + 0.12, 0.30, m[0], { fill: C.amber, size: 12 });
      s.addText(m[1], {
        x: x + 0.58, y: y + 0.10, w: mw - 0.78, h: 0.34, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 12, bold: true, color: C.ink, align: 'left', valign: 'top'
      });
      s.addText(m[2], {
        x: x + 0.20, y: y + 0.48, w: mw - 0.40, h: 0.58, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.2, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.92
      });
    });
    s.addNotes('The whole migration is a day of work plus a nameserver wait. The risk is not the move itself — it is forgetting one of the cross-references on the next slide.');
  }

  // ── MIGRATION CHECKLIST ─────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'The migration checklist',
      { sub: 'Everything that must change with the domain. Miss one and something silently stops working.' });

    L.label(s, 'In the code — a developer does these', M, 1.90, 5.6, C.red);
    const code = [
      ['The permitted origin on the jtes Worker', 'It only accepts requests from the admin site\'s exact address — wrong address, and uploads fail.'],
      ['The site address stored in the admin panel', 'Admin calls the main site for uploads and payments.'],
      ['The Visual Edit Mode links', 'The admin panel builds these from the site address.'],
      ['The admin link in the site navigation', 'The small admin shortcut in the top nav.'],
      ['Any hard-coded link between the sites', 'Search all three repositories for the old addresses before declaring it done.']
    ];
    let y = 2.22;
    code.forEach(c => {
      L.card(s, M, y, 5.72, 0.70, { fill: C.redLt, lineColor: 'EFC9C9', shadow: false });
      s.addText(c[0], {
        x: M + 0.24, y: y + 0.06, w: 5.24, h: 0.28, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 11.8, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(c[1], {
        x: M + 0.24, y: y + 0.32, w: 5.24, h: 0.36, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.2, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.91
      });
      y += 0.75;
    });

    L.label(s, 'Outside the code — the business does these', M + 6.10, 1.90, 5.4, C.blue);
    const biz = [
      ['Paystack webhook address', 'In the Paystack dashboard. Non-negotiable.'],
      ['Business email on the new domain', 'And update every signature.'],
      ['Google Business, social profiles, directories', 'Wherever we have published a web address.'],
      ['Print, vehicles, signage, business cards', 'Anything with the old address on it.'],
      ['Search engines', 'Redirect the old addresses so links and rankings survive.'],
      ['This handbook', 'Update the address slides so the next person is not misled.']
    ];
    y = 2.22;
    biz.forEach((b, i) => {
      L.card(s, M + 6.10, y, CW - 6.10, 0.60, { shadow: false, fill: i === 0 ? C.amberLt : C.white, lineColor: i === 0 ? 'F1DCB0' : C.border });
      L.chip(s, M + 6.30, y + 0.08, 0.26, i + 1, { fill: i === 0 ? C.amber : C.blue, size: 11 });
      s.addText(b[0], {
        x: M + 6.66, y: y + 0.02, w: CW - 6.92, h: 0.28, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 11.5, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(b[1], {
        x: M + 6.66, y: y + 0.30, w: CW - 6.92, h: 0.30, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.2, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.9
      });
      y += 0.64;
    });

    L.card(s, M, 6.14, CW, 0.72, { fill: C.navy, lineColor: C.navy });
    s.addText([
      { text: 'Test in this order after the switch:  ', options: { bold: true, color: C.amber } },
      { text: 'load all three sites · sign in to admin · upload a document · open Visual Edit Mode and save · place a test order and pay · sign in to the portal · sign in to Learn. If all seven pass, the migration is done.', options: { color: 'B9C8E6' } }
    ], {
      x: M + 0.30, y: 6.22, w: CW - 0.60, h: 0.56, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11.2, align: 'left', valign: 'middle'
    });
    s.addNotes('The seven-test list is the acceptance criteria. Do not call the migration finished on "the homepage loads".');
  }

  // ── PHASE 2 ─────────────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Phase 2 — hardening before real scale',
      { sub: 'Five changes. Each one closes a gap named in Part 6, and each one gets harder to do the longer it waits.' });

    const fixes = [
      ['Database access rules', 'Highest priority', 'Today the database answers a request that goes around our server. Rules would make it refuse, so a request that bypasses everything we built gets nothing back. The single biggest improvement available to us.'],
      ['A login on Learn admin', 'Quick win', 'The same gate the main dashboard already has. Small piece of work, disproportionate reduction in exposure.'],
      ['Individual admin accounts', 'Needed at two people', 'One password per person instead of one shared password, so we can see who did what and remove one person\'s access without changing everyone\'s.'],
      ['Admin password server-side', 'Do with the above', 'The password is currently readable in the page source. Checking it on the server instead makes that impossible.'],
      ['Make the stock check atomic', 'Before high volume', 'Check and decrement stock in one indivisible step so two simultaneous orders cannot both claim the last unit.']
    ];
    const cw = (CW - 0.26 * 2) / 3;
    fixes.forEach((f, i) => {
      const x = M + (i % 3) * (cw + 0.26), y = 1.94 + Math.floor(i / 3) * 2.28;
      const hot = i === 0;
      L.card(s, x, y, cw, 2.10, { fill: hot ? C.redLt : C.white, lineColor: hot ? 'EFC9C9' : C.border });
      s.addText(f[0], {
        x: x + 0.24, y: y + 0.18, w: cw - 0.48, h: 0.34, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 14, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(f[1].toUpperCase(), {
        x: x + 0.24, y: y + 0.54, w: cw - 0.48, h: 0.24, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 9.2, bold: true, charSpacing: 1.3,
        color: hot ? C.red : C.blue, align: 'left', valign: 'middle'
      });
      s.addText(f[2], {
        x: x + 0.24, y: y + 0.82, w: cw - 0.48, h: 1.16, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.8, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.96
      });
    });

    L.card(s, M + 2 * (cw + 0.26), 4.22, cw, 2.10, { fill: C.navy, lineColor: C.navy });
    s.addText('Also in this phase', {
      x: M + 2 * (cw + 0.26) + 0.24, y: 4.40, w: cw - 0.48, h: 0.32, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 13.5, bold: true, color: C.white, align: 'left', valign: 'middle'
    });
    L.bullets(s, [
      'Backups of the databases, and a restore we have actually tested',
      'Self-service password reset for store customers',
      'A written record of who holds which key'
    ], M + 2 * (cw + 0.26) + 0.24, 4.80, cw - 0.48, 1.40, { size: 10.8, color: 'B9C8E6', spaceAfter: 8 });
    s.addNotes('If only one item from this deck gets funded, make it the database rules. Everything else in Part 6 is mitigated by care; that one is not.');
  }

  // ── PHASE 3 + 4 ─────────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Phases 3 and 4 — rebuild, then scale',
      { sub: 'The changes that only make sense once there is a team and real volume behind them.' });

    L.label(s, 'Phase 3 — rebuild for a team', M, 1.90, 5.6, C.blue);
    const p3 = [
      ['The problem it solves', 'Every page is one large self-contained file with its styling and behaviour inside it. That is why one person can move fast — and why two people cannot work on the same page without colliding.'],
      ['Pull the shared code out', 'Navigation, footer, styling and helpers become shared files instead of being repeated in every page.'],
      ['One design system', 'So a colour or a button style changes in one place rather than eleven.'],
      ['A build and test step', 'Catches a mistake before a customer does.'],
      ['Consolidate the data stores', 'Three different stores today. One would be simpler to secure, back up and reason about.']
    ];
    let y = 2.22;
    p3.forEach((p, i) => {
      L.card(s, M, y, 5.72, 0.84, { shadow: false, fill: i === 0 ? C.blueLt : C.white, lineColor: i === 0 ? 'C9DAFB' : C.border });
      s.addText(p[0], {
        x: M + 0.24, y: y + 0.06, w: 5.24, h: 0.28, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 11.8, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(p[1], {
        x: M + 0.24, y: y + 0.34, w: 5.24, h: 0.44, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.3, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.91
      });
      y += 0.90;
    });

    L.label(s, 'Phase 4 — what growth actually costs', M + 6.10, 1.90, 5.4, C.amber);
    const costs = [
      ['Domain', 'A yearly registration fee. The one certain cost, and a small one.'],
      ['Hosting', 'Free while traffic is modest, then a low flat monthly fee per site.'],
      ['Database', 'Free at our size. Charged on stored data and traffic beyond that.'],
      ['Media hosting', 'Free allowance, then storage and delivery. Video eats this fastest.'],
      ['Email delivery', 'Free monthly allowance. A growing subscriber list pushes us past it.'],
      ['Payments', 'A percentage of each transaction — scales with revenue.']
    ];
    y = 2.22;
    costs.forEach((c, i) => {
      L.card(s, M + 6.10, y, CW - 6.10, 0.58, { shadow: false, fill: i === 5 ? C.amberLt : C.white, lineColor: i === 5 ? 'F1DCB0' : C.border });
      s.addText(c[0], {
        x: M + 6.34, y: y, w: 2.0, h: 0.58, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 11.8, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(c[1], {
        x: M + 8.10, y: y, w: CW - 8.36, h: 0.58, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.3, color: C.slate, align: 'left', valign: 'middle',
        lineSpacingMultiple: 0.91
      });
      y += 0.64;
    });

    L.card(s, M + 6.10, y + 0.06, CW - 6.10, 0.72, { fill: C.panel, lineColor: C.border, shadow: false });
    s.addText('Every one of these is free or near-free at today\'s volumes. Confirm current prices with each provider before budgeting — they change.', {
      x: M + 6.34, y: y + 0.06, w: CW - 6.58, h: 0.72, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 10.6, italic: true, color: C.slate, align: 'left', valign: 'middle',
      lineSpacingMultiple: 0.95
    });
    s.addNotes('Do not commit to figures in a customer meeting from this slide. The shape of the costs is stable; the numbers are not.');
  }

  // ── CLOSING / QUICK REFERENCE ───────────────────────────────────────────
  {
    const s = ctx.plain(true);
    s.addText('IN SUMMARY', {
      x: M, y: 0.80, w: 6.0, h: 0.30, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 12, bold: true, charSpacing: 2.4, color: C.amber, align: 'left'
    });
    s.addText('Where we stand', {
      x: M, y: 1.14, w: 7.0, h: 0.72, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 38, bold: true, color: C.white, align: 'left', valign: 'top'
    });

    const summary = [
      ['What we have built', 'Three working sites, a real storefront that takes real payments, a client portal, a full learning platform, and a content system anyone on the team can use without a developer.'],
      ['What we do next', 'Move onto our own domain. It is days of work, it costs almost nothing, and everything about how we present ourselves improves the moment it is done.'],
      ['What we owe ourselves', 'The hardening in Phase 2 — above all, rules on the database itself. We should do it while it is a planned piece of work rather than an urgent one.'],
      ['What we should not pretend', 'Two Learn courses are finished; the other fifty-seven are structure without content. Say so plainly and the platform still sells itself.']
    ];
    const cw = (CW - 0.30) / 2;
    summary.forEach((sm, i) => {
      const x = M + (i % 2) * (cw + 0.30), y = 2.28 + Math.floor(i / 2) * 1.62;
      s.addShape('roundRect', {
        x: x, y: y, w: cw, h: 1.42, rectRadius: 0.10,
        fill: { color: '141F3D' }, line: { color: i === 1 ? C.amber : '27345C', width: i === 1 ? 1.5 : 1 }
      });
      s.addText(sm[0], {
        x: x + 0.28, y: y + 0.18, w: cw - 0.56, h: 0.32, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 14, bold: true, color: i === 1 ? C.amber : C.white,
        align: 'left', valign: 'middle'
      });
      s.addText(sm[1], {
        x: x + 0.28, y: y + 0.54, w: cw - 0.56, h: 0.74, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 11.8, color: 'B9C8E6', align: 'left', valign: 'top',
        lineSpacingMultiple: 1.02
      });
    });

    s.addText('Jassan Technologies & Electrical Services  ·  JTES Digital Platform Handbook  ·  Version 1.0', {
      x: M, y: 6.30, w: CW, h: 0.32, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11, charSpacing: 1.0, color: '6E7FA6', align: 'left', valign: 'middle'
    });
    L.footer(s, '', ctx.n, true);
    s.addNotes('Close on the two actions: register the domain, and schedule the database rules work. Everything else in this deck is reference.');
  }
};
