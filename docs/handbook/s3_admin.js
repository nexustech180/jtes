module.exports = function (pres, ctx, L) {
  const { C, F, M, CW } = L;
  const SEC = 'Part 3 · The Admin Dashboard';

  L.divider(pres, ctx, 3, 'Part Three', 'The Admin Dashboard',
    'jtes_admin — one login, fourteen panels, and every day-to-day task the business runs through. This is the part of the platform the team touches most.',
    ['Dashboard & Reports', 'Content: posts, events, FAQs', 'Service requests', 'Store Manager', 'Client Portal admin', 'Staff & Settings']);

  // ── SIDEBAR MAP ─────────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'The dashboard at a glance',
      { sub: 'A collapsible sidebar with four grouped menus. Badges show how many items are waiting in each queue.' });

    const groups = [
      { name: 'Dashboard', accent: C.amber, items: [['Dashboard', 'Live counts of every request type and status.']] },
      { name: 'Content', accent: C.blue, items: [
        ['Blog Posts', 'Write, publish and edit articles; moderate comments.'],
        ['Events', 'Events with date, time, location and media.'],
        ['Testimonials', 'Client testimonials shown on the site.'],
        ['FAQs', 'Questions and answers on the Contact page.']
      ] },
      { name: 'Service Requests', accent: C.blue, items: [
        ['Project Space', 'Incoming project requests, plus the public project folders.'],
        ['Store Manager', 'Products, stock, orders and store customer accounts.'],
        ['Animations', 'The Animation-Dot gallery and its incoming design requests.'],
        ['Prime Aide', 'Incoming service requests against our six service lines.']
      ] },
      { name: 'Site & Portal', accent: C.blue, items: [
        ['Client Portal', 'Client accounts, documents, progress, chat and tickets.'],
        ['Site Content', 'Form-based editing of every page\'s wording and imagery.']
      ] },
      { name: 'Operations', accent: C.blue, items: [
        ['Staff', 'The staff list used to assign work to people.'],
        ['Reports', 'Order and request breakdowns by status.'],
        ['Settings', 'Contact details site-wide, plus integration status.']
      ] }
    ];

    let x = M;
    const colWs = [1.90, 2.24, 2.42, 2.22, 2.22];
    groups.forEach((g, gi) => {
      const w = colWs[gi];
      L.label(s, g.name, x, 1.92, w, gi === 0 ? C.amber : C.muted);
      let y = 2.22;
      g.items.forEach(it => {
        const h = 0.84;
        L.card(s, x, y, w, h, { fill: gi === 0 ? C.amberLt : C.white, lineColor: gi === 0 ? 'F1DCB0' : C.border });
        s.addText(it[0], {
          x: x + 0.18, y: y + 0.09, w: w - 0.36, h: 0.26, isTextBox: true, margin: 0,
          fontFace: F.head, fontSize: 12, bold: true, color: C.ink, align: 'left', valign: 'middle'
        });
        s.addText(it[1], {
          x: x + 0.18, y: y + 0.35, w: w - 0.36, h: 0.44, isTextBox: true, margin: 0,
          fontFace: F.body, fontSize: 9.8, color: C.slate, align: 'left', valign: 'top',
          lineSpacingMultiple: 0.92
        });
        y += h + 0.13;
      });
      x += w + 0.22;
    });

    L.card(s, M, 6.08, CW, 0.76, { fill: C.panel, lineColor: C.border, shadow: false });
    s.addText([
      { text: 'Signing in.  ', options: { bold: true, color: C.ink } },
      { text: 'One shared administrator password, entered on the login screen. The session lasts until the browser tab is closed or you use Logout. There is no per-person admin account today — that is a Part 7 item.', options: { color: C.slate } }
    ], {
      x: M + 0.28, y: 6.16, w: CW - 0.56, h: 0.58, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11.5, align: 'left', valign: 'middle', lineSpacingMultiple: 0.98
    });
    s.addNotes('The sidebar collapses on both desktop and mobile — the hamburger button at the top left. Badges on Project Space, Store, Animations, Prime Aide and Client Portal show pending counts.');
  }

  // ── DASHBOARD + REPORTS ─────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Dashboard and Reports',
      { sub: 'What to check each morning. The two read-only panels answer "what came in" and "how are we doing".' });

    L.label(s, 'Dashboard — the daily queue', M, 1.90, 5.6, C.amber);
    L.card(s, M, 2.20, 5.72, 2.34, { fill: C.amberLt, lineColor: 'F1DCB0' });
    L.bullets(s, [
      'Counts of Project, Service, Design and Order requests',
      'Each split by status: Pending, Completed, Declined',
      'A recent-activity feed of what has just come in',
      'Newsletter subscriber count',
      'Every count is a live number, not a cached one'
    ], M + 0.28, 2.42, 5.16, 1.94, { size: 11.8, spaceAfter: 8 });

    L.label(s, 'Reports — the trend view', M + 6.16, 1.90, 5.4, C.blue);
    L.card(s, M + 6.16, 2.20, CW - 6.16, 2.34);
    L.bullets(s, [
      'Orders broken down by status — Pending, Processing, Delivered, Cancelled, Refunded, Returned',
      'Project, Service and Design requests each broken down the same way',
      'Shown as proportion bars so an unhealthy queue is obvious at a glance'
    ], M + 6.44, 2.42, CW - 6.72, 1.94, { size: 11.8, spaceAfter: 10 });

    L.label(s, 'A suggested daily routine', M, 4.78, 8.0, C.blue);
    const routine = [
      ['1', 'Open the Dashboard', 'Note anything sitting in Pending.'],
      ['2', 'Clear new requests', 'Assign an owner and set a status on each one.'],
      ['3', 'Check Store orders', 'Move paid orders into Processing.'],
      ['4', 'Answer portal messages', 'The Client Portal panel shows unread threads.'],
      ['5', 'Glance at Reports', 'Weekly is enough — look for a status piling up.']
    ];
    const rw = (CW - 0.24 * 4) / 5;
    routine.forEach((r, i) => {
      const x = M + i * (rw + 0.24);
      L.card(s, x, 5.06, rw, 1.42);
      L.chip(s, x + 0.20, 5.22, 0.30, r[0], { fill: C.blue, size: 12 });
      s.addText(r[1], {
        x: x + 0.20, y: 5.58, w: rw - 0.40, h: 0.40, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 11.5, bold: true, color: C.ink, align: 'left', valign: 'top'
      });
      s.addText(r[2], {
        x: x + 0.20, y: 6.00, w: rw - 0.40, h: 0.42, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.3, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.92
      });
    });
    s.addNotes('This routine is the closest thing the platform has to an operating rhythm. Ten minutes a morning keeps every queue from silting up.');
  }

  // ── BLOG POSTS ──────────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Publishing a blog post',
      { sub: 'The Article Editor is a separate full-screen writing tool, opened from the Blog Posts panel.' });

    L.label(s, 'The steps', M, 1.90, 6.4, C.blue);
    L.steps(s, [
      { t: 'Admin → Content → Blog Posts, then New Post', d: 'The floating button at the bottom right opens the Article Editor.' },
      { t: 'Write the article', d: 'Add headings, paragraphs, images, quotes and lists as stacked blocks. Blocks can be reordered or removed.' },
      { t: 'Add a cover image or video', d: 'Uploads go to Cloudinary automatically, with a progress bar.' },
      { t: 'Set the category and publish', d: 'It appears on the public Blog page immediately.' },
      { t: 'Optionally notify subscribers', d: 'Emails the post to everyone on the newsletter list, one at a time.' }
    ], M, 2.24, 6.4, { rowH: 0.46, gap: 0.16, tSize: 13, dSize: 11.2 });

    L.label(s, 'Afterwards', M + 6.96, 1.90, 4.6, C.amber);
    const after = [
      ['Edit', 'Reopen any published post and change anything in it.'],
      ['Delete', 'Removes the post and its comments from the site.'],
      ['Moderate comments', 'Reader comments appear straight away; delete anything unwanted from here.'],
      ['Reactions', 'Readers react once per device — the count is shown on the post.']
    ];
    let y = 2.24;
    after.forEach(a => {
      L.card(s, M + 6.96, y, CW - 6.96, 0.84);
      s.addText(a[0], {
        x: M + 7.20, y: y + 0.12, w: CW - 7.44, h: 0.28, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 12.5, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(a[1], {
        x: M + 7.20, y: y + 0.42, w: CW - 7.44, h: 0.42, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.8, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.93
      });
      y += 0.92;
    });

    L.card(s, M, 6.02, CW, 0.82, { fill: C.redLt, lineColor: 'EFC9C9' });
    s.addText([
      { text: 'Before you press "notify subscribers".  ', options: { bold: true, color: C.red } },
      { text: 'It is a one-way action — there is no recall. Read the post through once on the live site first, then send.', options: { color: C.slate } }
    ], {
      x: M + 0.28, y: 6.14, w: CW - 0.56, h: 0.60, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11.5, align: 'left', valign: 'middle'
    });
    s.addNotes('The same block-based editor is used for events. Emails go out through EmailJS with a deliberate pause between each so the provider does not rate-limit us.');
  }

  // ── EVENTS / TESTIMONIALS / FAQS ────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Events, Testimonials and FAQs',
      { sub: 'Three small panels that keep the public site current. All three follow the same add-edit-delete pattern.' });

    const panels = [
      { name: 'Events', accent: C.blue, steps: [
        'Content → Events → fill the form',
        'Title, description, date, time and location',
        'Pick a category',
        'Upload a cover image or video',
        'Choose public or private visibility',
        'Save — then edit or delete any time',
        'Optionally email the event to subscribers'
      ] },
      { name: 'Testimonials', accent: C.blue, steps: [
        'Content → Testimonials',
        'Enter the client\'s name and role',
        'Paste the quote',
        'Save — it appears on the site immediately',
        'Delete to remove it',
        'Keep them short; long quotes crowd the layout'
      ] },
      { name: 'FAQs', accent: C.blue, steps: [
        'Content → FAQs',
        'Type the question and the answer',
        'Save — it joins the accordion on Contact',
        'Delete to remove one',
        'Order follows the order you added them',
        'Write answers as we would say them aloud'
      ] }
    ];
    const cw = (CW - 0.34 * 2) / 3;
    panels.forEach((p, i) => {
      const x = M + i * (cw + 0.34);
      L.card(s, x, 1.94, cw, 3.66);
      s.addShape('roundRect', {
        x: x, y: 1.94, w: cw, h: 0.62, rectRadius: 0.09,
        fill: { color: C.blueLt }, line: { color: C.blueLt, width: 0 }
      });
      s.addText(p.name, {
        x: x + 0.26, y: 1.94, w: cw - 0.52, h: 0.62, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 15, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      L.bullets(s, p.steps, x + 0.26, 2.76, cw - 0.52, 2.70, { size: 11.5, spaceAfter: 9 });
    });

    L.card(s, M, 5.86, CW, 0.94, { fill: C.panel, lineColor: C.border, shadow: false });
    s.addText([
      { text: 'The shape of every content panel is the same:  ', options: { bold: true, color: C.ink } },
      { text: 'a form at the top, a list of what already exists below it, and Edit / Delete on each row. Learn one and you have learned all of them.', options: { color: C.slate } }
    ], {
      x: M + 0.28, y: 5.98, w: CW - 0.56, h: 0.70, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 12, align: 'left', valign: 'middle'
    });
    s.addNotes('Private events are visible in admin but not published to the site — useful for staging something before announcing it.');
  }

  // ── STORE MANAGER ───────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Store Manager — products, orders and customers',
      { sub: 'Three tabs behind one panel. This is where the money moves.' });

    L.label(s, 'Products', M, 1.90, 3.7, C.blue);
    L.card(s, M, 2.20, 3.74, 2.62);
    L.bullets(s, [
      'Add, edit and delete products',
      'Name, category, price, description',
      'An optional Specifications block',
      'Multiple images per product',
      'Stock number — blank means unlimited',
      'Live product count'
    ], M + 0.26, 2.42, 3.22, 2.24, { size: 11.4, spaceAfter: 8 });

    L.label(s, 'Orders', M + 4.10, 1.90, 3.7, C.amber);
    L.card(s, M + 4.10, 2.20, 3.74, 2.62, { fill: C.amberLt, lineColor: 'F1DCB0' });
    L.bullets(s, [
      'Every order with its full contents',
      'Set status: Pending → Processing → Delivered',
      'Or Cancelled, Refunded, Returned',
      'Assign an order to a staff member',
      'Edit customer details on an order',
      'Delete an order outright'
    ], M + 4.36, 2.42, 3.22, 2.24, { size: 11.4, spaceAfter: 8 });

    L.label(s, 'Store Customers', M + 8.20, 1.90, 3.7, C.blue);
    L.card(s, M + 8.20, 2.20, CW - 8.20, 2.62);
    L.bullets(s, [
      'Every self-registered store account',
      'Their saved name, phone and address',
      'Reset a customer\'s password',
      'Delete an account',
      'Customers cannot reset their own password — they must ask us'
    ], M + 8.46, 2.42, CW - 8.72, 2.24, { size: 11.4, spaceAfter: 8 });

    L.label(s, 'Processing an order — the steps', M, 5.06, 8.0, C.amber);
    const os = [
      ['1', 'Open the Orders tab', 'New orders sit at the top as Pending.'],
      ['2', 'Check the payment', 'Online orders arrive confirmed. Cash on Delivery is collected on handover.'],
      ['3', 'Assign it to someone', 'Pick a name from the Staff list so it has an owner.'],
      ['4', 'Move it to Processing', 'Then to Delivered once it is with the customer.'],
      ['5', 'Handle exceptions', 'Cancelled, Refunded and Returned exist — use them, never delete.']
    ];
    const ow = (CW - 0.22 * 4) / 5;
    os.forEach((o, i) => {
      const x = M + i * (ow + 0.22);
      L.card(s, x, 5.26, ow, 1.52);
      L.chip(s, x + 0.20, 5.42, 0.30, o[0], { fill: C.amber, size: 12 });
      s.addText(o[1], {
        x: x + 0.20, y: 5.78, w: ow - 0.40, h: 0.38, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 11.3, bold: true, color: C.ink, align: 'left', valign: 'top'
      });
      s.addText(o[2], {
        x: x + 0.20, y: 6.18, w: ow - 0.40, h: 0.54, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.2, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.92
      });
    });
    s.addNotes('Deleting an order destroys the record. Use Cancelled or Refunded instead so the history and the Reports panel stay truthful.');
  }

  // ── SERVICE REQUESTS ────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Handling an incoming request',
      { sub: 'Project, service and design requests all arrive the same way and are worked the same way.' });

    const kinds = [
      ['Project requests', 'From Project Space', 'A brief for a piece of work — scope, budget and timeline.'],
      ['Service requests', 'From Prime Aide', 'An enquiry against one of our six service lines.'],
      ['Design requests', 'From Animation-Dot', 'A request for design or animation work.']
    ];
    const kw = (CW - 0.30 * 2) / 3;
    kinds.forEach((k, i) => {
      const x = M + i * (kw + 0.30);
      L.card(s, x, 1.92, kw, 1.28);
      s.addText(k[0], {
        x: x + 0.24, y: 2.06, w: kw - 0.48, h: 0.30, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 13.5, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(k[1].toUpperCase(), {
        x: x + 0.24, y: 2.36, w: kw - 0.48, h: 0.24, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 9.5, bold: true, charSpacing: 1.4, color: C.blue, align: 'left', valign: 'middle'
      });
      s.addText(k[2], {
        x: x + 0.24, y: 2.62, w: kw - 0.48, h: 0.48, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 11, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.94
      });
    });

    L.label(s, 'The steps, whichever kind it is', M, 3.42, 6.4, C.amber);
    L.steps(s, [
      { t: 'Open the matching panel', d: 'Project Space, Prime Aide or Animations, under Service Requests.' },
      { t: 'Read the request', d: 'Every field the customer filled in, with their phone and email.' },
      { t: 'Assign it to a staff member', d: 'From the Staff list — this is what makes it somebody\'s job.' },
      { t: 'Set a status', d: 'Pending, Completed or Declined. Set it even when declining.' },
      { t: 'Reply through your normal channel', d: 'Phone or email. The platform does not send the reply for you.' }
    ], M, 3.74, 6.3, { rowH: 0.60, gap: 0.06, tSize: 12.5, dSize: 10.8, accent: C.amber });

    L.card(s, M + 6.90, 3.42, CW - 6.90, 3.02, { fill: C.blueLt, lineColor: 'C9DAFB' });
    s.addText('Why the phone number matters', {
      x: M + 7.16, y: 3.60, w: CW - 7.42, h: 0.32, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 14, bold: true, color: C.ink, align: 'left', valign: 'middle'
    });
    s.addText('The phone number on a request is the thread that ties everything together. It is how the customer tracks their own request on the public site, and it is how a request shows up inside a Client Portal account once we create one for them.\n\nSo: enter it carefully, and when you create a portal account for a client, use the same number they submitted requests with. Get that wrong and their portal will look empty to them even though the work exists.', {
      x: M + 7.16, y: 3.98, w: CW - 7.42, h: 2.30, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11.6, color: C.slate, align: 'left', valign: 'top',
      lineSpacingMultiple: 1.04
    });
    s.addNotes('The single most common operational mistake is a mistyped phone number. It silently breaks tracking and the portal link.');
  }

  // ── CLIENT PORTAL ADMIN ─────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Running a client\'s portal account',
      { sub: 'Everything the client sees in their portal is put there from this one panel.' });

    const tasks = [
      ['Create an account', 'Name, username, generated password shown once, and their phone number.'],
      ['Share a document', 'Upload from your computer, pick a file already in our Google Drive, or paste a link. It is shared read-only and appears in their Documents view.'],
      ['Set project progress', 'Add milestones, tick them off, and the percentage updates itself. Add written log entries as work moves.'],
      ['Chat with the client', 'A thread per client, with a list of everyone waiting for a reply.'],
      ['Answer a ticket', 'Read the feedback or issue they raised and set its status so they can see it moving.'],
      ['Reset a password', 'Generates a new one, shown once, and instantly ends every session on the old password.']
    ];
    const cw = (CW - 0.28 * 2) / 3;
    tasks.forEach((t, i) => {
      const x = M + (i % 3) * (cw + 0.28), y = 1.94 + Math.floor(i / 3) * 1.60;
      L.featureCard(s, x, y, cw, 1.46, i + 1, t[0], t[1], { accent: i === 5 ? C.amber : C.blue, bSize: 11 });
    });

    L.card(s, M, 5.24, CW, 1.46, { fill: C.navy, lineColor: C.navy });
    s.addText('Sharing a document — the exact steps', {
      x: M + 0.30, y: 5.40, w: 6.0, h: 0.30, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 14, bold: true, color: C.white, align: 'left', valign: 'middle'
    });
    const ds = [
      ['1', 'Open their account', 'Client Portal → find them → Documents.'],
      ['2', 'Choose how to add it', 'Upload from computer, pick from Drive, or paste a link.'],
      ['3', 'Uploads to our Drive', 'Through the Worker, so the connection stays server-side.'],
      ['4', 'Set to view-only', 'Then it appears in the client\'s Documents list.']
    ];
    const dw = (CW - 0.60 - 0.26 * 3) / 4;
    ds.forEach((d, i) => {
      const x = M + 0.30 + i * (dw + 0.26);
      L.chip(s, x, 5.80, 0.30, d[0], { fill: C.amber, size: 12 });
      s.addText(d[1], {
        x: x + 0.40, y: 5.80, w: dw - 0.40, h: 0.30, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 11.3, bold: true, color: C.white, align: 'left', valign: 'middle'
      });
      s.addText(d[2], {
        x: x, y: 6.16, w: dw, h: 0.44, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.3, color: 'AEBFE0', align: 'left', valign: 'top',
        lineSpacingMultiple: 0.92
      });
    });
    s.addNotes('Document sharing depends on the Composio → Google Drive connection being configured. If uploads fail, check Settings → integration status before assuming the file is at fault.');
  }

  // ── STAFF + SETTINGS ────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Staff and Settings',
      { sub: 'The two panels that shape how everything else behaves.' });

    L.label(s, 'Staff', M, 1.92, 5.6, C.blue);
    L.card(s, M, 2.24, 5.72, 2.06);
    s.addText('A simple list of the people who can be assigned work. Add a name, remove a name. Every "Assign to" dropdown across orders and requests is fed from this list, so keep it current — a staff member who has left should be removed, and a new one added on their first day.', {
      x: M + 0.28, y: 2.46, w: 5.16, h: 1.66, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 12, color: C.slate, align: 'left', valign: 'top',
      lineSpacingMultiple: 1.05
    });

    L.label(s, 'Settings', M + 6.16, 1.92, 5.4, C.amber);
    L.card(s, M + 6.16, 2.24, CW - 6.16, 2.06, { fill: C.amberLt, lineColor: 'F1DCB0' });
    L.bullets(s, [
      'WhatsApp number used site-wide',
      'Support email and support phone',
      'Business address',
      'A live integration status readout'
    ], M + 6.44, 2.46, CW - 6.72, 1.66, { size: 12, spaceAfter: 10 });

    L.label(s, 'The integration status readout — and how to read it', M, 4.54, 8.0, C.blue);
    const ints = [
      ['Payments', 'Paystack key present on the server'],
      ['Admin API', 'The token the admin panel uses to reach the Worker'],
      ['Google Drive', 'The Composio connection for document sharing'],
      ['Portal login', 'The signing key for client portal sessions'],
      ['Store login', 'The signing key for store customer sessions']
    ];
    const iw = (CW - 0.24 * 4) / 5;
    ints.forEach((it, i) => {
      const x = M + i * (iw + 0.24);
      L.card(s, x, 4.86, iw, 1.06);
      L.chip(s, x + 0.20, 5.04, 0.28, '✓', { fill: C.green, size: 12 });
      s.addText(it[0], {
        x: x + 0.56, y: 5.02, w: iw - 0.76, h: 0.32, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 12, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(it[1], {
        x: x + 0.20, y: 5.40, w: iw - 0.40, h: 0.42, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.2, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.92
      });
    });

    L.card(s, M, 6.10, CW, 0.72, { fill: C.panel, lineColor: C.border, shadow: false });
    s.addText([
      { text: 'It reports true or false only — never the secret values themselves.  ', options: { bold: true, color: C.ink } },
      { text: 'If a feature stops working, check here first: a "not confirmed" reading means the key is missing on the server, not that the feature is broken.', options: { color: C.slate } }
    ], {
      x: M + 0.28, y: 6.20, w: CW - 0.56, h: 0.52, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11.4, align: 'left', valign: 'middle'
    });
    s.addNotes('Settings is the first stop for any "it stopped working" report. It distinguishes a configuration problem from a code problem in one glance.');
  }
};
