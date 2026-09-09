module.exports = function (pres, ctx, L) {
  const { C, F, M, CW } = L;
  const SEC = 'Part 2 · The Public Website';

  // ── DIVIDER ─────────────────────────────────────────────────────────────
  L.divider(pres, ctx, 2, 'Part Two', 'The Public Website',
    'jtes — everything a customer, a prospect or an existing client can see and do. Eleven pages, four of which are full applications in their own right.',
    ['Home, About & Prime Aide', 'Animation-Dot 3D gallery', 'Project Space', 'My Store & checkout', 'Blog & Contact', 'Client Portal']);

  // ── PAGE MAP ────────────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'The eleven pages and what each one is for',
      { sub: 'The top navigation carries nine of them. Terms and Privacy sit in the footer.' });

    const pages = [
      ['Home', 'index.html', 'Hero carousel, service preview, why-choose-us, project and blog previews, newsletter signup.'],
      ['About', 'about.html', 'Our story, vision, values, who we serve, the team, and a photo gallery.'],
      ['Prime Aide', 'prime-aide.html', 'Our six service lines in detail, each with its own request form.'],
      ['Animation-Dot', 'gallery.html', 'Design showcase — images, video, and rotatable 3D models. Request a design.'],
      ['Project Space', 'projects.html', 'Shared project folders and downloadable resources. Request a project.'],
      ['My Store', 'sales.html', 'Full storefront: catalogue, cart, checkout, payment, order tracking, accounts.'],
      ['Blog', 'blog.html', 'Published articles with reactions and reader comments.'],
      ['Contact', 'contact.html', 'Contact details, map, enquiry form, and an FAQ accordion.'],
      ['Client Portal', 'portal.html', 'Password-protected client area: documents, progress, chat, tickets.'],
      ['Terms of Service', 'terms.html', 'Legal terms. Fixed text — a developer change, not an admin one.'],
      ['Privacy Policy', 'privacy-policy.html', 'Data and privacy notice. Also fixed text.']
    ];
    const cw = (CW - 0.26 * 2) / 3, ch = 1.08;
    pages.forEach((p, i) => {
      const col = i % 3, row = Math.floor(i / 3);
      const x = M + col * (cw + 0.26), y = 1.88 + row * (ch + 0.16);
      const isLegal = i >= 9;
      L.card(s, x, y, cw, ch, { fill: isLegal ? C.panel : C.white });
      s.addText(p[0], {
        x: x + 0.22, y: y + 0.14, w: cw - 0.44, h: 0.28, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 13.5, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(p[1], {
        x: x + 0.22, y: y + 0.42, w: cw - 0.44, h: 0.24, isTextBox: true, margin: 0,
        fontFace: F.mono, fontSize: 9.8, color: isLegal ? C.muted : C.blue, align: 'left', valign: 'middle'
      });
      s.addText(p[2], {
        x: x + 0.22, y: y + 0.66, w: cw - 0.44, h: 0.42, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.6, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.93
      });
    });
    s.addNotes('Nine navigation pages plus two legal pages. Four of them — Store, Portal, Project Space and Animation-Dot — behave like applications rather than brochure pages.');
  }

  // ── HOME ────────────────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Home — the shop window',
      { sub: 'Seven sections, every one of them editable and re-orderable without touching code.' });

    const secs = [
      ['1', 'Hero carousel', 'Rotating full-width slides with headline, supporting text and a call-to-action button. Auto-advances, pauses on hover, and you can add or remove slides yourself.'],
      ['2', 'Ecosystem strip', '"Four Destinations" — the fixed block that points visitors at Prime Aide, Animation-Dot, Project Space and My Store. Always sits directly under the hero.'],
      ['3', 'About preview', 'A short company summary that links through to the full About page.'],
      ['4', 'Services', 'Cards for our six service lines, each linking into Prime Aide.'],
      ['5', 'Why choose us', 'Our differentiators as a list of points.'],
      ['6', 'Projects & Blog previews', 'The latest work and the latest articles, pulled live so they update themselves.'],
      ['7', 'Newsletter signup', 'Captures an email into the subscriber list used for mail-outs.']
    ];
    let y = 1.92;
    const colW = 5.72;
    secs.slice(0, 4).forEach((sv, i) => {
      L.chip(s, M, y + 0.02, 0.32, sv[0], { fill: C.blue, size: 12.5 });
      s.addText(sv[1], { x: M + 0.46, y: y, w: colW - 0.46, h: 0.26, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 13.5, bold: true, color: C.ink, align: 'left', valign: 'top' });
      s.addText(sv[2], { x: M + 0.46, y: y + 0.26, w: colW - 0.46, h: 0.72, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 11.3, color: C.slate, align: 'left', valign: 'top', lineSpacingMultiple: 0.95 });
      y += 1.06;
    });
    y = 1.92;
    secs.slice(4).forEach((sv) => {
      const x = M + colW + 0.48;
      L.chip(s, x, y + 0.02, 0.32, sv[0], { fill: C.blue, size: 12.5 });
      s.addText(sv[1], { x: x + 0.46, y: y, w: colW - 0.46, h: 0.26, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 13.5, bold: true, color: C.ink, align: 'left', valign: 'top' });
      s.addText(sv[2], { x: x + 0.46, y: y + 0.26, w: colW - 0.46, h: 0.72, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 11.3, color: C.slate, align: 'left', valign: 'top', lineSpacingMultiple: 0.95 });
      y += 1.06;
    });

    L.card(s, M + colW + 0.48, y + 0.06, colW, 1.02, { fill: C.blueLt, lineColor: 'C9DAFB' });
    s.addText('Also on every page', {
      x: M + colW + 0.72, y: y + 0.18, w: colW - 0.48, h: 0.26, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 12, bold: true, color: C.ink, align: 'left', valign: 'top' });
    s.addText('Sticky top navigation with a mobile hamburger menu, a scroll-progress indicator, a floating "Shop Now" button, and a footer with contact details and legal links.', {
      x: M + colW + 0.72, y: y + 0.44, w: colW - 0.48, h: 0.52, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11, color: C.slate, align: 'left', valign: 'top', lineSpacingMultiple: 0.95 });

    s.addText('Every numbered section above can be hidden, shown, re-worded, re-imaged or moved up and down — see Part 4.', {
      x: M, y: 6.34, w: colW, h: 0.5, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11.5, italic: true, color: C.muted, align: 'left', valign: 'top',
      lineSpacingMultiple: 0.98
    });
    s.addNotes('The ecosystem strip is deliberately not part of the reorderable set — it is pinned under the hero by code.');
  }

  // ── ABOUT + PRIME AIDE ──────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'About and Prime Aide',
      { sub: 'The two pages that explain who we are and what we sell.' });

    L.label(s, 'About', M, 1.86, 5.6, C.blue);
    L.card(s, M, 2.14, 5.72, 2.30);
    L.bullets(s, [
      'Hero carousel with its own editable slides',
      'Our Story — the company narrative',
      'Vision & Mission',
      'Core Values, shown as a list of points',
      'Who We Serve — schools, industry, government, individuals',
      'The Team — photo, name and role per member',
      'Photo gallery of our work and workshops',
      'Newsletter signup'
    ], M + 0.28, 2.34, 5.16, 1.94, { size: 11.4 });

    L.label(s, 'Prime Aide — our six service lines', M + 6.16, 1.86, 5.4, C.amber);
    const svc = ['STEM, STEAM & Robotics Education', 'Research & Product Development',
      'Electrical & Electronics Services', 'IoT & Smart Automation',
      'Curriculum Development & Consulting', 'Sales of Electrical & Electronics Components'];
    const bw = (CW - 6.16 - 0.24) / 2;
    svc.forEach((v, i) => {
      const x = M + 6.16 + (i % 2) * (bw + 0.24), y = 2.14 + Math.floor(i / 2) * 0.76;
      L.card(s, x, y, bw, 0.64, { fill: C.amberLt, lineColor: 'F1DCB0', shadow: false });
      s.addText(v, {
        x: x + 0.18, y: y, w: bw - 0.36, h: 0.64, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 11.3, bold: true, color: C.ink,
        align: 'left', valign: 'middle', lineSpacingMultiple: 0.94
      });
    });

    L.card(s, M, 4.72, CW, 1.72, { fill: C.panel, lineColor: C.border, shadow: false });
    s.addText('How a visitor requests a service', {
      x: M + 0.30, y: 4.88, w: 5.0, h: 0.30, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 14, bold: true, color: C.ink, align: 'left', valign: 'middle'
    });
    const pa = [
      ['1', 'Open Prime Aide and pick the service', 'Each of the six blocks has its own "Request Service" button.'],
      ['2', 'Fill in the request form', 'Name, phone, email and project details. Saved against the phone number given.'],
      ['3', 'They receive a reference number', 'Also stored on their device so it survives a page refresh.'],
      ['4', 'They use "Track my request"', 'Reference number or phone number — either one works.']
    ];
    const paw = (CW - 0.60 - 0.26 * 3) / 4;
    pa.forEach((p, i) => {
      const x = M + 0.30 + i * (paw + 0.26);
      L.chip(s, x, 5.28, 0.30, p[0], { fill: C.amber, size: 12 });
      s.addText(p[1], {
        x: x + 0.40, y: 5.28, w: paw - 0.40, h: 0.30, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 11.3, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(p[2], {
        x: x, y: 5.66, w: paw, h: 0.62, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.4, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.93
      });
    });
    s.addNotes('Prime Aide is where most inbound service enquiries start. Each request lands in the admin dashboard under Service Requests.');
  }

  // ── ANIMATION-DOT ───────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Animation-Dot — the design gallery',
      { sub: 'Our design and animation showcase, including 3D models a visitor can turn around in the browser.' });

    L.label(s, 'What visitors can do', M, 1.90, 5.6, C.blue);
    L.steps(s, [
      { t: 'Filter the gallery', d: 'All, Images, Videos, 3D models and Projects, each with a live count.' },
      { t: 'Open anything in a lightbox', d: 'Full-screen viewing for images and video.' },
      { t: 'Explore a 3D model', d: 'Rotate, zoom, reset the camera, toggle a grid, switch shading, solid or wireframe.' },
      { t: 'Request a design', d: 'A design-request form with reference-number tracking.' }
    ], M, 2.22, 5.68, { rowH: 0.48, gap: 0.14, tSize: 12.6, dSize: 10.8 });

    L.card(s, M + 6.10, 1.90, CW - 6.10, 2.30, { fill: C.navy, lineColor: C.navy });
    s.addText('The 3D viewer, in plain terms', {
      x: M + 6.36, y: 2.08, w: CW - 6.62, h: 0.32, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 14, bold: true, color: C.white, align: 'left', valign: 'middle'
    });
    s.addText('The page loads Three.js and renders real 3D model files (.obj and .glTF) inside the browser — no plugin, no download. Orbit controls let the visitor drag to spin the model and scroll to zoom. It is the single most technically demanding feature on the public site, and the one that most clearly signals we build real things.', {
      x: M + 6.36, y: 2.48, w: CW - 6.62, h: 1.52, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 12, color: 'B9C8E6', align: 'left', valign: 'top',
      lineSpacingMultiple: 1.06
    });

    L.label(s, 'Adding a new gallery item — the steps', M, 5.12, 8.0, C.amber);
    const gsteps = [
      ['1', 'Admin → Animations', 'The gallery is fed from the Animations panel.'],
      ['2', 'Choose the upload mode', 'Single file, or a folder for a multi-file 3D model with its textures.'],
      ['3', 'Upload and label it', 'Give it a title, description and category. The file goes to Cloudinary automatically.'],
      ['4', 'Publish', 'It appears in the gallery immediately — no deployment needed.']
    ];
    const gw = (CW - 0.26 * 3) / 4;
    gsteps.forEach((g, i) => {
      const x = M + i * (gw + 0.26);
      L.card(s, x, 5.44, gw, 1.32);
      L.chip(s, x + 0.22, 5.60, 0.32, g[0], { fill: C.amber, size: 12.5 });
      s.addText(g[1], {
        x: x + 0.22, y: 5.98, w: gw - 0.44, h: 0.30, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 12, bold: true, color: C.ink, align: 'left', valign: 'top'
      });
      s.addText(g[2], {
        x: x + 0.22, y: 6.28, w: gw - 0.44, h: 0.44, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.6, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.93
      });
    });
    s.addNotes('The folder upload mode exists because a 3D model is rarely one file — the .obj needs its .mtl and texture images alongside it.');
  }

  // ── PROJECT SPACE ───────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Project Space — shared files and resources',
      { sub: 'Where we publish project folders and downloadable material for schools, partners and the public.' });

    const feats = [
      ['A', 'Project folders', 'Each folder is a named project with a cover, a description and any number of files inside it.'],
      ['B', 'Grid or list view', 'Visitors switch between a visual grid and a compact list.'],
      ['C', 'In-browser viewer', 'Images, PDFs and documents open in a viewer rather than forcing a download.'],
      ['D', 'Download anything', 'Every file has a direct download.'],
      ['E', 'Resource filtering', 'Filter the resource library by file type to find what they need.'],
      ['F', 'Request a project', 'A full project brief form — with the same reference-number tracking used elsewhere.']
    ];
    const cw = (CW - 0.28 * 2) / 3;
    feats.forEach((f, i) => {
      const x = M + (i % 3) * (cw + 0.28), y = 1.92 + Math.floor(i / 3) * 1.44;
      L.featureCard(s, x, y, cw, 1.30, f[0], f[1], f[2], { accent: C.blue });
    });

    L.card(s, M, 4.88, CW, 1.66, { fill: C.blueLt, lineColor: 'C9DAFB' });
    s.addText('Publishing a new project folder — the steps', {
      x: M + 0.30, y: 5.04, w: 6.0, h: 0.30, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 14, bold: true, color: C.ink, align: 'left', valign: 'middle'
    });
    const ps = [
      ['1', 'Admin → Project Space', 'Open the Service Requests group in the sidebar.'],
      ['2', 'Create Folder', 'Name it, describe it, and save.'],
      ['3', 'Add files', 'Drag files in — each uploads to Cloudinary and shows a progress bar.'],
      ['4', 'Add more later', '"Add More Files" reopens the same folder at any time.']
    ];
    const pw = (CW - 0.60 - 0.24 * 3) / 4;
    ps.forEach((p, i) => {
      const x = M + 0.30 + i * (pw + 0.24);
      L.chip(s, x, 5.44, 0.30, p[0], { fill: C.blue, size: 12 });
      s.addText(p[1], {
        x: x + 0.40, y: 5.44, w: pw - 0.40, h: 0.30, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 11.5, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(p[2], {
        x: x, y: 5.80, w: pw, h: 0.54, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.5, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.93
      });
    });
    s.addNotes('Project Space is public — anything put in a folder here can be seen by anyone with the link. Client-confidential documents belong in the Client Portal instead.');
  }

  // ── MY STORE: BROWSING ──────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'My Store — browsing and the cart',
      { sub: 'A working e-commerce storefront for electrical and electronics components.' });

    const left = [
      { t: 'Category browsing and search', d: 'Category tiles, a live search box, and filter chips showing what is narrowing the list.' },
      { t: 'Product detail sheet', d: 'Slides up over the page with an image carousel, full specifications, quantity picker and related products.' },
      { t: 'Cart', d: 'Add from the grid or the detail sheet, change quantities, remove lines, with a running total and a live item badge.' },
      { t: 'Stock awareness', d: 'The cart warns before checkout if an item has gone out of stock.' }
    ];
    L.label(s, 'Shopping', M, 1.90, 5.6, C.blue);
    L.steps(s, left, M, 2.22, 5.68, { bullets: true, rowH: 0.48, gap: 0.14, tSize: 12.6, dSize: 10.8, accent: C.blue });

    L.label(s, 'Saved Buckets — our own twist', M + 6.10, 1.90, 5.4, C.amber);
    L.card(s, M + 6.10, 2.22, CW - 6.10, 2.05, { fill: C.amberLt, lineColor: 'F1DCB0' });
    s.addText('A "bucket" is a saved cart. A school ordering the same set of components each term saves the cart once, names it, and reloads it in a single click next time. Buckets live on the customer\'s own device, so they work whether or not the customer has an account.', {
      x: M + 6.36, y: 2.42, w: CW - 6.62, h: 1.20, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 12, color: C.slate, align: 'left', valign: 'top',
      lineSpacingMultiple: 1.04
    });
    s.addText('Save · Load · Delete — from the bucket drawer', {
      x: M + 6.36, y: 3.72, w: CW - 6.62, h: 0.32, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 11.5, bold: true, color: C.amber, align: 'left', valign: 'middle'
    });

    L.label(s, 'Adding a product to the store — the steps', M, 5.26, 8.0, C.blue);
    const st = [
      ['1', 'Admin → Store', 'Open Store Manager, Products tab.'],
      ['2', 'Fill in the product', 'Name, category, price, description and optional specifications.'],
      ['3', 'Add images', 'Upload one or more; the first becomes the thumbnail.'],
      ['4', 'Set stock', 'A number tracks stock; blank means unlimited.'],
      ['5', 'Save', 'It is live on the storefront immediately.']
    ];
    const sw = (CW - 0.22 * 4) / 5;
    st.forEach((p, i) => {
      const x = M + i * (sw + 0.22);
      L.card(s, x, 5.58, sw, 1.28);
      L.chip(s, x + 0.20, 5.72, 0.30, p[0], { fill: C.blue, size: 12 });
      s.addText(p[1], {
        x: x + 0.20, y: 6.08, w: sw - 0.40, h: 0.28, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 11.5, bold: true, color: C.ink, align: 'left', valign: 'top'
      });
      s.addText(p[2], {
        x: x + 0.20, y: 6.36, w: sw - 0.40, h: 0.46, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.3, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.92
      });
    });
    s.addNotes('Leaving stock blank is the "unlimited" case — worth explaining, because a blank field looks like a mistake but is deliberate.');
  }

  // ── MY STORE: CHECKOUT ──────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'My Store — checkout, payment and tracking',
      { sub: 'Two payment routes. Both validate the cart on our server before an order is ever written.' });

    L.label(s, 'What the customer does', M, 1.88, 5.6, C.blue);
    L.steps(s, [
      { t: 'Open the cart and choose Checkout' },
      { t: 'Enter name, phone, email and delivery address' },
      { t: 'Pick a region', d: 'The page shows the delivery estimate for that region — 1–2 days for Ashanti through to 3–5 days for the furthest.' },
      { t: 'Choose Pay Now or Cash on Delivery', d: 'Pay Now opens the Paystack window for card, mobile money or bank.' },
      { t: 'Place the order and keep the reference', d: 'The order number is shown on screen and saved to their device for tracking.' }
    ], M, 2.20, 5.68, { rowH: 0.44, gap: 0.13, tSize: 12.5, dSize: 10.8 });

    L.label(s, 'What happens on our side', M + 6.10, 1.88, 5.4, C.amber);
    const server = [
      ['Stock is re-checked on the server', 'The browser is never trusted about what is in stock or what it costs.'],
      ['Paystack is asked to confirm the payment', 'We verify with Paystack directly — never on the customer\'s word that it worked.'],
      ['Stock is decremented and the order written', 'Only after payment is confirmed.'],
      ['A webhook is the safety net', 'If the customer closes the tab mid-payment, Paystack calls us and the order still completes.']
    ];
    let y = 2.20;
    server.forEach((sv, i) => {
      L.card(s, M + 6.10, y, CW - 6.10, 0.94, { fill: i === 3 ? C.greenLt : C.white, lineColor: i === 3 ? 'BFE3CD' : C.border });
      L.chip(s, M + 6.34, y + 0.16, 0.30, i + 1, { fill: i === 3 ? C.green : C.amber, size: 12 });
      s.addText(sv[0], {
        x: M + 6.74, y: y + 0.13, w: CW - 6.98, h: 0.32, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 12, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(sv[1], {
        x: M + 6.74, y: y + 0.46, w: CW - 6.98, h: 0.40, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.6, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.93
      });
      y += 1.02;
    });

    L.card(s, M, 5.86, 5.68, 0.90, { fill: C.panel, lineColor: C.border, shadow: false });
    s.addText([
      { text: 'Tracking an order.  ', options: { bold: true, color: C.ink } },
      { text: '"Track Order" on the store accepts an order number or a phone number, and also lists every order placed from that device.', options: { color: C.slate } }
    ], {
      x: M + 0.26, y: 5.98, w: 5.16, h: 0.66, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11.3, align: 'left', valign: 'middle', lineSpacingMultiple: 0.98
    });
    s.addNotes('The two-route design matters: Cash on Delivery is one server call, Pay Now is prepare → Paystack popup → verify. Both end in the same stock-and-order write.');
  }

  // ── STORE ACCOUNTS ──────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Store accounts — optional by design',
      { sub: 'A customer can sign up, but never has to. Guest checkout works exactly as it always did.' });

    const cards = [
      ['Sign up', 'Anyone can create an account from the store itself. The password is scrambled before it is stored — we never hold the readable version.'],
      ['Sign in', 'Checked on our server against the scrambled version. A session lasts 30 days, then quietly expires.'],
      ['Saved details', 'Name, phone, address and region are remembered and pre-filled at checkout.'],
      ['My Orders', 'Orders placed while signed in are tagged to the account and listed in one place.']
    ];
    const cw = (CW - 0.28 * 3) / 4;
    cards.forEach((c, i) => {
      const x = M + i * (cw + 0.28);
      L.featureCard(s, x, 1.94, cw, 1.90, i + 1, c[0], c[1], { accent: C.blue, bSize: 10.9 });
    });

    L.card(s, M, 4.10, CW, 1.36, { fill: C.amberLt, lineColor: 'F1DCB0' });
    s.addText('The rule we deliberately kept', {
      x: M + 0.30, y: 4.24, w: 5.0, h: 0.30, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 14, bold: true, color: C.ink, align: 'left', valign: 'middle'
    });
    s.addText('A broken, missing or expired login never blocks a sale. If the account system fails for any reason, the checkout simply treats the shopper as a guest and the order still goes through. Accounts are a convenience layer on top of the store, never a gate in front of it — and any future change to the store must keep it that way.', {
      x: M + 0.30, y: 4.58, w: CW - 0.60, h: 0.80, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 12, color: C.slate, align: 'left', valign: 'top',
      lineSpacingMultiple: 1.02
    });

    L.card(s, M, 5.62, CW, 1.10, { fill: C.redLt, lineColor: 'EFC9C9' });
    s.addText('Known limitation — be honest about this one', {
      x: M + 0.30, y: 5.76, w: 6.0, h: 0.28, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 12.5, bold: true, color: C.red, align: 'left', valign: 'middle'
    });
    s.addText('Orders placed as a guest are never linked back to an account later, even if the same person signs up afterwards with the same phone number. If a customer wants their history in one place, they need to sign in before checking out. Say so up front rather than promising to merge it later.', {
      x: M + 0.30, y: 6.06, w: CW - 0.60, h: 0.58, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11.4, color: C.slate, align: 'left', valign: 'top',
      lineSpacingMultiple: 0.98
    });
    s.addNotes('Password reset for store customers is admin-driven today — a customer cannot reset their own password without contacting us. That is on the roadmap in Part 7.');
  }

  // ── BLOG + CONTACT ──────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Blog and Contact',
      { sub: 'The two pages that carry our voice and our inbound enquiries.' });

    L.label(s, 'Blog', M, 1.90, 5.6, C.blue);
    L.card(s, M, 2.20, 5.72, 2.92);
    L.bullets(s, [
      'Articles published from the admin Article Editor',
      'Filter pills to narrow by topic',
      'Full article opens in a reading modal',
      'Readers can react to a post — one reaction per device',
      'Readers can comment; comments appear immediately',
      'Comments are moderated from the admin side',
      'A local cache keeps the list fast on repeat visits',
      'Newsletter signup at the foot of the page'
    ], M + 0.28, 2.42, 5.16, 2.52, { size: 11.6, spaceAfter: 7 });

    L.label(s, 'Contact', M + 6.16, 1.90, 5.4, C.amber);
    L.card(s, M + 6.16, 2.20, CW - 6.16, 2.92);
    L.bullets(s, [
      'Hero carousel with editable slides',
      'Contact details — phone, email, address, hours',
      'An embedded map showing where we are',
      'Enquiry form: name, email, phone, organisation, service and message',
      'A service picker listing all six service lines',
      'A consent checkbox on the form',
      'An FAQ accordion answering the questions we get most',
      'Newsletter signup'
    ], M + 6.44, 2.42, CW - 6.72, 2.52, { size: 11.6, spaceAfter: 7 });

    L.card(s, M, 5.40, CW, 0.94, { fill: C.panel, lineColor: C.border, shadow: false });
    s.addText([
      { text: 'Both pages are fully editable in Visual Edit Mode  ', options: { bold: true, color: C.ink } },
      { text: '— including the contact details, the map location, the FAQ questions and answers, and every hero slide. See Part 4.', options: { color: C.slate } }
    ], {
      x: M + 0.30, y: 5.52, w: CW - 0.60, h: 0.70, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 12, align: 'left', valign: 'middle'
    });
    s.addNotes('Blog comments are public the moment they are posted — moderation is after the fact, from the admin panel. Worth watching if traffic grows.');
  }

  // ── CLIENT PORTAL — FEATURES ────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Client Portal — seven views behind one login',
      { sub: 'Where an existing client sees their own project, their own documents and their own conversation with us.' });

    const views = [
      ['Dashboard', 'A summary with the single "next action" we owe them, so they always know what happens next.'],
      ['Documents', 'Every file we have shared with them, opened in a viewer or downloaded. Files live in our Google Drive.'],
      ['Progress', 'Milestones with completion percentages, plus a written progress log we update as work moves.'],
      ['Requests', 'Every project, service and design request they have submitted, matched to their phone number.'],
      ['Messages', 'A direct chat thread with us, with unread indicators, that refreshes itself while open.'],
      ['Feedback & Tickets', 'They raise an issue; we set its status. Their own tickets only — never anyone else\'s.'],
      ['Activity', 'A timeline of everything that has happened on their account.']
    ];
    const cw = (CW - 0.26 * 3) / 4;
    views.forEach((v, i) => {
      const col = i % 4, row = Math.floor(i / 4);
      const x = M + col * (cw + 0.26), y = 1.94 + row * (1.60 + 0.24);
      L.featureCard(s, x, y, cw, 1.60, i + 1, v[0], v[1], { accent: C.blue, bSize: 11 });
    });

    L.card(s, M + 3 * (cw + 0.26), 1.94 + 1.84, cw, 1.60, { fill: C.navy, lineColor: C.navy });
    s.addText('Sessions expire after 12 hours', {
      x: M + 3 * (cw + 0.26) + 0.24, y: 1.94 + 2.04, w: cw - 0.48, h: 0.56, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 13, bold: true, color: C.white, align: 'left', valign: 'top',
      lineSpacingMultiple: 0.96
    });
    s.addText('Resetting a client\'s password also cuts off every session they already have.', {
      x: M + 3 * (cw + 0.26) + 0.24, y: 1.94 + 2.62, w: cw - 0.48, h: 0.80, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 10.8, color: 'B9C8E6', align: 'left', valign: 'top',
      lineSpacingMultiple: 0.96
    });

    s.addText('A client can only ever see their own data. The server decides whose data to return from the login they used — nothing the browser sends can change that.', {
      x: M, y: 5.78, w: CW, h: 0.4, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 12, italic: true, color: C.muted, align: 'left', valign: 'middle'
    });
    s.addNotes('The seven views map one-to-one to the portal sidebar. The "next action" card on the dashboard is the feature clients comment on most — it removes the "what is happening with my project" email.');
  }

  // ── CLIENT PORTAL — HOW A CLIENT USES IT ────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Getting a client into the portal',
      { sub: 'Two sides of the same task: what we do, and what the client then does.' });

    L.label(s, 'What we do — once per client', M, 1.90, 5.6, C.amber);
    L.steps(s, [
      { t: 'Admin → Client Portal → Create Account', d: 'Enter the client\'s name and choose a username.' },
      { t: 'Let the system generate the password', d: 'It is shown on screen exactly once. Copy it there and then — it is never recoverable afterwards.' },
      { t: 'Add their phone number', d: 'This is what links their portal account to the requests they have already submitted.' },
      { t: 'Send them the username and password', d: 'Use the channel you already use with that client. Password changes are done by us.' }
    ], M, 2.24, 5.68, { rowH: 0.48, gap: 0.16, tSize: 12.5, dSize: 11, accent: C.amber });

    L.label(s, 'What the client does', M + 6.10, 1.90, 5.4, C.blue);
    L.steps(s, [
      { t: 'Opens the Portal link in the top navigation' },
      { t: 'Signs in with the username and password we sent' },
      { t: 'Lands on their dashboard', d: 'Sees the next action we owe them, and any unread messages.' },
      { t: 'Works through the sidebar', d: 'Documents, progress, their requests, chat and tickets.' },
      { t: 'Signs out, or is signed out after 12 hours' }
    ], M + 6.10, 2.24, CW - 6.10, { rowH: 0.48, gap: 0.16, tSize: 12.5, dSize: 11 });

    L.card(s, M, 5.62, CW, 1.06, { fill: C.redLt, lineColor: 'EFC9C9' });
    s.addText('If a client loses their password', {
      x: M + 0.30, y: 5.74, w: 5.0, h: 0.28, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 12.5, bold: true, color: C.red, align: 'left', valign: 'middle'
    });
    s.addText('There is no self-service reset. Go to Admin → Client Portal → find the account → Reset Password. A fresh password is generated and shown once; the old one and every open session stop working the instant you do it. Send the new one the same way you sent the first.', {
      x: M + 0.30, y: 6.04, w: CW - 0.60, h: 0.54, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11.4, color: C.slate, align: 'left', valign: 'top',
      lineSpacingMultiple: 0.98
    });
    s.addNotes('Emphasise: the generated password is shown exactly once. If nobody copies it, the only fix is to reset it again.');
  }
};
