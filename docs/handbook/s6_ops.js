module.exports = function (pres, ctx, L) {
  const { C, F, M, CW } = L;
  const SEC = 'Part 6 · Operations';

  L.divider(pres, ctx, 6, 'Part Six', 'Running the Platform',
    'How a change gets from a developer to a customer, what has to be configured for the platform to work at all, and an honest account of where we are strong and where we are exposed.',
    ['Deploying a change', 'Configuration & secrets', 'Security posture', 'When something breaks']);

  // ── DEPLOYMENT ──────────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'How a change goes live',
      { sub: 'There is no build step. A page is a single file, and deploying it is a file copy.' });

    L.label(s, 'The normal path', M, 1.90, 6.4, C.blue);
    L.steps(s, [
      { t: 'A developer edits the page file', d: 'Each page is one self-contained HTML file with its styling and behaviour inside it.' },
      { t: 'The change is committed and pushed', d: 'To the repository for that site — jtes, jtes_admin or jtes_learn.' },
      { t: 'Cloudflare builds and uploads it', d: 'Triggered automatically by the push.' },
      { t: 'It is promoted to live traffic', d: 'Depending on the deploy command, this is either automatic or a one-click promotion in the Cloudflare dashboard.' }
    ], M, 2.24, 6.3, { rowH: 0.86, gap: 0.10, tSize: 13, dSize: 11.2 });

    L.card(s, M, 5.90, 6.3, 0.86, { fill: C.amberLt, lineColor: 'F1DCB0' });
    s.addText('If a change does not appear, check whether the new version was uploaded but never promoted. That is the most common false alarm.', {
      x: M + 0.26, y: 5.90, w: 5.78, h: 0.86, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11.3, color: C.slate, align: 'left', valign: 'middle',
      lineSpacingMultiple: 0.98
    });

    L.label(s, 'What does NOT need a deployment', M + 6.86, 1.90, 4.7, C.green);
    L.card(s, M + 6.86, 2.24, CW - 6.86, 2.36, { fill: C.greenLt, lineColor: 'BFE3CD' });
    L.bullets(s, [
      'Any wording or image change on the site',
      'Publishing a post, event, testimonial or FAQ',
      'Adding or editing a store product',
      'Any order or request status change',
      'Portal accounts, documents and progress',
      'Courses, lessons and Learn settings'
    ], M + 7.12, 2.46, CW - 7.38, 1.98, { size: 11.5, spaceAfter: 8 });
    s.addText('All of it is data, changed through an admin panel and live the moment you save.', {
      x: M + 6.86, y: 4.68, w: CW - 6.86, h: 0.44, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11, italic: true, color: C.muted, align: 'left', valign: 'top',
      lineSpacingMultiple: 0.96
    });

    L.label(s, 'Running a site locally', M + 6.86, 5.26, 4.7, C.blue);
    L.mono(s, 'python3 -m http.server 8080', M + 6.86, 5.58, CW - 6.86);
    s.addText('Then open localhost:8080. Serving over HTTP rather than opening the file directly matters — some browsers block the font and icon services otherwise.', {
      x: M + 6.86, y: 5.98, w: CW - 6.86, h: 0.72, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 10.8, color: C.slate, align: 'left', valign: 'top',
      lineSpacingMultiple: 0.95
    });
    s.addNotes('The no-build-step design is why a marketing person can be trusted with the content and a developer can ship a fix in minutes. It is also why the codebase will not scale to a larger team — see Part 7.');
  }

  // ── CONFIGURATION ───────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'What has to be configured',
      { sub: 'Seven server-side settings. None is stored in the code, and none should ever be pasted into a page, a chat or a document.' });

    const cfg = [
      ['Payments key', 'Lets the Worker charge a card, verify the payment with Paystack, and check a notification really came from them.', 'Checkout stops working'],
      ['Admin API token', 'Proves that a request to our document routes came from our own admin panel.', 'Document upload stops'],
      ['Google Drive link', 'The connection between the Worker and the Drive account that receives client documents.', 'Document sharing stops'],
      ['Drive folder', 'Which folder in that Drive receives uploads. Optional — without it, files land in the Drive root.', 'Files land loose in Drive'],
      ['Portal session key', 'Signs client portal logins. Anyone holding it could impersonate any client.', 'Portal login stops'],
      ['Store session key', 'Signs store customer logins. Must be a different value from the portal key.', 'Store login stops; guest checkout unaffected'],
      ['Learn data-store key', 'Reads and writes courses, lessons and student progress.', 'Learn falls back to the built-in demo catalogue']
    ];
    const cw = (CW - 0.26 * 3) / 4, ch = 1.72;
    cfg.forEach((c, i) => {
      const x = M + (i % 4) * (cw + 0.26), y = 1.94 + Math.floor(i / 4) * (ch + 0.24);
      L.card(s, x, y, cw, ch);
      s.addText(c[0], {
        x: x + 0.22, y: y + 0.16, w: cw - 0.44, h: 0.30, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 12.8, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(c[1], {
        x: x + 0.22, y: y + 0.50, w: cw - 0.44, h: 0.86, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.4, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.93
      });
      s.addText('IF MISSING: ' + c[2], {
        x: x + 0.22, y: y + 1.38, w: cw - 0.44, h: 0.30, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 9.2, bold: true, color: C.red, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.9
      });
    });

    L.card(s, M + 3 * (cw + 0.26), 1.94 + (ch + 0.24), cw, ch, { fill: C.navy, lineColor: C.navy });
    s.addText('Where they live', {
      x: M + 3 * (cw + 0.26) + 0.22, y: 1.94 + (ch + 0.24) + 0.16, w: cw - 0.44, h: 0.30,
      isTextBox: true, margin: 0, fontFace: F.head, fontSize: 12.8, bold: true, color: C.white,
      align: 'left', valign: 'middle'
    });
    s.addText('Cloudflare dashboard → the Worker → Settings → Variables and secrets. Marked as Secrets: replaceable, never readable — not even by us.', {
      x: M + 3 * (cw + 0.26) + 0.22, y: 1.94 + (ch + 0.24) + 0.50, w: cw - 0.44, h: 1.06,
      isTextBox: true, margin: 0, fontFace: F.body, fontSize: 10.6, color: 'B9C8E6',
      align: 'left', valign: 'top', lineSpacingMultiple: 0.96
    });

    L.card(s, M, 5.72, CW, 1.10, { fill: C.redLt, lineColor: 'EFC9C9' });
    s.addText('The rule on secrets', {
      x: M + 0.32, y: 5.84, w: 5.0, h: 0.30, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 13.5, bold: true, color: C.red, align: 'left', valign: 'middle'
    });
    s.addText('Never paste a key into a document, a slide, a message or a page. If one is ever shared by accident, replace it rather than hoping — every one of them can be rotated in minutes from the Cloudflare dashboard, and the cost of rotating is far lower than the cost of not.', {
      x: M + 0.32, y: 6.16, w: CW - 0.64, h: 0.56, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11.8, color: C.slate, align: 'left', valign: 'top',
      lineSpacingMultiple: 1.0
    });
    s.addNotes('Deliberately no key values on this slide. Anyone who needs one gets it from the Cloudflare dashboard, not from a deck.');
  }

  // ── SECURITY POSTURE ────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Security posture — the honest version',
      { sub: 'Worth reading in full before the platform carries more customers, more money or more student data than it does today.' });

    L.label(s, 'What is genuinely solid', M, 1.90, 5.6, C.green);
    const good = [
      ['Payments are verified server-side', 'We confirm every payment with Paystack directly, and a webhook completes the order even if the customer closes the tab.'],
      ['Cart totals cannot be tampered with', 'Prices and stock are re-checked on our server; the browser is never trusted about either.'],
      ['Passwords are never stored readably', 'Portal and store passwords are scrambled before storage and checked on the server.'],
      ['Sessions expire and can be revoked', 'Portal sessions last 12 hours; resetting a password ends every existing session instantly.'],
      ['Clients only ever see their own data', 'Whose data to return is decided from the login used, not from anything the browser asks for.']
    ];
    let y = 2.22;
    good.forEach(g => {
      L.card(s, M, y, 5.72, 0.84, { fill: C.greenLt, lineColor: 'BFE3CD', shadow: false });
      L.chip(s, M + 0.20, y + 0.10, 0.26, '✓', { fill: C.green, size: 11 });
      s.addText(g[0], {
        x: M + 0.56, y: y + 0.06, w: 4.98, h: 0.28, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 11.8, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(g[1], {
        x: M + 0.56, y: y + 0.34, w: 4.98, h: 0.44, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.2, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.91
      });
      y += 0.90;
    });

    L.label(s, 'What is not, and needs fixing', M + 6.10, 1.90, 5.4, C.red);
    const bad = [
      ['The database has no rules of its own', 'The Worker guards the front door properly, but the database behind it will still answer a request that goes around the Worker. This is the biggest single item.'],
      ['The Learn admin panel has no login', 'Reachable by anyone who knows the address.'],
      ['One shared admin password', 'No individual accounts, so no way to tell who did what, and no way to remove one person\'s access.'],
      ['The admin password ships in the page', 'Because the admin panel is a static page, anyone who views its source can read it. It stops casual traffic, not a determined attacker.'],
      ['Two orders can race for the last unit', 'Stock is checked then written as two separate steps, so a genuine tie could oversell by one. Accepted at today\'s volumes; not at ten times them.']
    ];
    y = 2.22;
    bad.forEach((b, i) => {
      const h = i === 0 || i === 4 ? 0.96 : 0.84;
      L.card(s, M + 6.10, y, CW - 6.10, h, { fill: C.redLt, lineColor: 'EFC9C9', shadow: false });
      L.chip(s, M + 6.30, y + 0.10, 0.26, '!', { fill: C.red, size: 11 });
      s.addText(b[0], {
        x: M + 6.66, y: y + 0.06, w: CW - 6.92, h: 0.28, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 11.8, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(b[1], {
        x: M + 6.66, y: y + 0.34, w: CW - 6.92, h: h - 0.38, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.2, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.91
      });
      y += h + 0.06;
    });
    s.addNotes('None of this is a reason to panic — the platform is appropriate for its current stage. It is a reason to do Part 7 phase 2 before the platform carries materially more than it does today.');
  }

  // ── TROUBLESHOOTING ─────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'When something breaks — first moves',
      { sub: 'Work down this list before calling a developer. Most reports are configuration, not code.' });

    const issues = [
      ['Checkout fails at payment', 'Check Settings → integration status for the payments key. Then check the Paystack dashboard for the transaction — the money may have moved even though the page did not say so.'],
      ['Document upload fails in admin', 'Check the Google Drive connection in the integration status. A failed upload is almost always a lapsed connection, not a bad file.'],
      ['A client says the portal is empty', 'Check the phone number on their portal account matches the number they used on their requests. A mismatch shows an empty portal even when the work exists.'],
      ['A content change did not appear', 'Confirm the save actually completed. Then hard-refresh. If the change was to a page file rather than content, check the deployment was promoted.'],
      ['Learn shows the wrong courses', 'Learn falls back to a built-in demo catalogue when it cannot reach its data store. Check the Learn admin panel, not the student view.'],
      ['An image will not upload', 'Try a smaller file. Uploads go to our media host, and very large files can time out on a slow connection.'],
      ['A student lost their progress', 'Check whether the account was reset or deleted in the Learn admin panel. Neither can be undone.'],
      ['Nobody can log in to admin', 'Confirm the password with whoever holds it. There is no reset — the password lives in the page and only a developer can change it.']
    ];
    const cw = (CW - 0.28) / 2, ch = 1.06;
    issues.forEach((it, i) => {
      const x = M + (i % 2) * (cw + 0.28), y = 1.92 + Math.floor(i / 2) * (ch + 0.18);
      L.card(s, x, y, cw, ch);
      s.addText(it[0], {
        x: x + 0.24, y: y + 0.14, w: cw - 0.48, h: 0.28, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 12.5, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(it[1], {
        x: x + 0.24, y: y + 0.42, w: cw - 0.48, h: 0.58, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.8, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.94
      });
    });
    s.addNotes('Settings → integration status answers roughly half of all "it is broken" reports in one glance.');
  }
};
