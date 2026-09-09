module.exports = function (pres, ctx, L) {
  const { C, F, M, CW } = L;
  const SEC = 'Part 5 · JTES Learn';

  L.divider(pres, ctx, 5, 'Part Five', 'JTES Learn',
    'Our STEM and Robotics academy — a gamified learning platform with its own courses, its own economy, its own community and its own admin panel. Sign-in is mandatory: there is no guest browsing.',
    ['The course catalogue', 'The lesson player', 'XP, gems, hearts & streaks', 'Leagues & certificates', 'Community, Arcade & Shop', 'The Learn admin panel']);

  // ── OVERVIEW ────────────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'What a student can do',
      { sub: 'Fifteen pages behind one mandatory sign-in. Four navigation destinations, everything else reached from within them.' });

    const feats = [
      ['1', 'Courses', 'Browse the catalogue by category and level, enrol, and pick up where you left off.'],
      ['2', 'Lessons', 'Work through teach-and-practise steps or straight quizzes, with hearts and hints.'],
      ['3', 'Leaderboard', 'Six leagues, promotion by earned XP, and a ranked list of everyone in your league.'],
      ['4', 'Community', 'A social feed with posts, images, video, threaded comments and reactions.'],
      ['5', 'Messages', 'Add friends and hold private one-to-one conversations, including media.'],
      ['6', 'Shop', 'Spend gems on hearts and hint tokens.'],
      ['7', 'Arcade', 'Four mini-games that earn coins, convertible into gems.'],
      ['8', 'Achievements', 'Missions and badges across enrolment, lessons, streaks and category mastery.'],
      ['9', 'Profile', 'Avatar, level, a real streak calendar, sound settings and dark mode.'],
      ['10', 'Certificate', 'A downloadable certificate once a course is fully complete.']
    ];
    const cw = (CW - 0.26 * 4) / 5, ch = 1.42;
    feats.forEach((f, i) => {
      const x = M + (i % 5) * (cw + 0.26), y = 1.92 + Math.floor(i / 5) * (ch + 0.24);
      L.card(s, x, y, cw, ch);
      L.chip(s, x + 0.20, y + 0.18, 0.30, f[0], { fill: C.blue, size: 11.5 });
      s.addText(f[1], {
        x: x + 0.20, y: y + 0.54, w: cw - 0.40, h: 0.30, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 12.5, bold: true, color: C.ink, align: 'left', valign: 'top'
      });
      s.addText(f[2], {
        x: x + 0.20, y: y + 0.84, w: cw - 0.40, h: 0.50, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.2, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.92
      });
    });

    L.card(s, M, 5.14, CW, 1.52, { fill: C.amberLt, lineColor: 'F1DCB0' });
    s.addText('It works even if the data store is unreachable', {
      x: M + 0.32, y: 5.30, w: 6.4, h: 0.32, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 14, bold: true, color: C.ink, align: 'left', valign: 'middle'
    });
    s.addText('Learn keeps a complete demo catalogue built into the pages themselves. If the live data store is empty, unreachable, or returns no courses, the platform falls back to that built-in catalogue and keeps working. It means a demo never fails in front of an audience — but it also means an empty catalogue looks identical to a broken connection, so check the Learn admin panel rather than the student view when something seems wrong.', {
      x: M + 0.32, y: 5.66, w: CW - 0.64, h: 0.90, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 12, color: C.slate, align: 'left', valign: 'top',
      lineSpacingMultiple: 1.02
    });
    s.addNotes('Every page redirects to a login gate if no session is found. There is deliberately no guest mode.');
  }

  // ── CATALOGUE ───────────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'The catalogue and its content status',
      { sub: 'The structure is complete. The written content is not — the single biggest piece of outstanding work on the platform.' });

    L.stat(s, M, 1.92, 2.2, '21', 'topics, from robotics fundamentals to biomedical robotics');
    L.stat(s, M + 2.50, 1.92, 2.2, '63', 'courses — every topic at Beginner, Intermediate and Advanced');
    L.stat(s, M + 5.00, 1.92, 2.2, '2,016', 'lessons across the full catalogue', { size: 40 });
    L.stat(s, M + 7.50, 1.92, 2.4, '192', 'lessons fully hand-written today', { color: C.green });

    L.label(s, 'The six categories', M, 3.44, 6.0, C.blue);
    const cats = ['Robotics', 'STEM', 'Electronics', 'AI', 'IoT', 'Fabrication'];
    cats.forEach((c, i) => {
      const x = M + (i % 3) * 1.90, y = 3.74 + Math.floor(i / 3) * 0.62;
      L.card(s, x, y, 1.74, 0.50, { fill: C.blueLt, lineColor: 'C9DAFB', shadow: false });
      s.addText(c, {
        x: x, y: y, w: 1.74, h: 0.50, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 12, bold: true, color: C.ink, align: 'center', valign: 'middle'
      });
    });
    s.addText('These same six values drive the category tabs students filter by and the Category Mastery badges they earn — so a new course must use one of them.', {
      x: M, y: 5.02, w: 5.5, h: 0.62, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11, italic: true, color: C.muted, align: 'left', valign: 'top',
      lineSpacingMultiple: 0.96
    });

    L.label(s, 'Content status — stated plainly', M + 6.10, 3.44, 5.4, C.amber);
    L.card(s, M + 6.10, 3.74, CW - 6.10, 1.42, { fill: C.greenLt, lineColor: 'BFE3CD' });
    s.addText('Finished to the quality bar', {
      x: M + 6.36, y: 3.88, w: CW - 6.62, h: 0.28, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 12.5, bold: true, color: C.green, align: 'left', valign: 'middle'
    });
    s.addText('Programming Foundations and Robotics Fundamentals — all three levels of each. 192 lessons, hand-written, not templated. These are the reference for what a finished course looks like.', {
      x: M + 6.36, y: 4.18, w: CW - 6.62, h: 0.88, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11.2, color: C.slate, align: 'left', valign: 'top',
      lineSpacingMultiple: 0.96
    });
    L.card(s, M + 6.10, 5.26, CW - 6.10, 1.42, { fill: C.redLt, lineColor: 'EFC9C9' });
    s.addText('Still empty shells', {
      x: M + 6.36, y: 5.40, w: CW - 6.62, h: 0.28, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 12.5, bold: true, color: C.red, align: 'left', valign: 'middle'
    });
    s.addText('The other 19 topics — 57 courses, roughly 1,824 lessons. Real titles and real structure, but each lesson currently shows a "coming soon" placeholder. Writing these to the same standard is the next major content project.', {
      x: M + 6.36, y: 5.70, w: CW - 6.62, h: 0.88, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11.2, color: C.slate, align: 'left', valign: 'top',
      lineSpacingMultiple: 0.96
    });
    s.addNotes('Be straight about this in any customer conversation. Two courses are genuinely finished; the rest is scaffolding. Selling it as a complete catalogue would be a promise we cannot keep today.');
  }

  // ── THE LESSON PLAYER ───────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Taking a lesson',
      { sub: 'Two lesson formats, one results screen, and a set of mechanics designed to keep a student coming back.' });

    L.label(s, 'The two formats', M, 1.90, 5.6, C.blue);
    L.card(s, M, 2.20, 5.72, 1.16, { fill: C.blueLt, lineColor: 'C9DAFB' });
    s.addText('Stepped — a normal lesson', {
      x: M + 0.28, y: 2.32, w: 5.16, h: 0.28, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 13, bold: true, color: C.ink, align: 'left', valign: 'middle'
    });
    s.addText('Ten short teach-then-practise steps. Each is a punchy paragraph followed by one question — multiple choice, fill-in-the-blank from a word bank, or typed by hand for coding questions.', {
      x: M + 0.28, y: 2.62, w: 5.16, h: 0.66, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11.2, color: C.slate, align: 'left', valign: 'top',
      lineSpacingMultiple: 0.96
    });
    L.card(s, M, 3.48, 5.72, 1.10, { fill: C.amberLt, lineColor: 'F1DCB0' });
    s.addText('Quiz — a straight test', {
      x: M + 0.28, y: 3.60, w: 5.16, h: 0.28, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 13, bold: true, color: C.ink, align: 'left', valign: 'middle'
    });
    s.addText('No teaching. Used only for a module\'s Checkpoint, Practice Quiz and Final Assessment.', {
      x: M + 0.28, y: 3.90, w: 5.16, h: 0.56, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11.2, color: C.slate, align: 'left', valign: 'top',
      lineSpacingMultiple: 0.96
    });

    L.label(s, 'What a student does', M + 6.10, 1.90, 5.4, C.amber);
    L.steps(s, [
      { t: 'Open a course and enrol' },
      { t: 'Pick a lesson from the course outline', d: 'Modules expand to show their lessons.' },
      { t: 'Work through the steps or questions', d: 'A progress bar tracks the way through.' },
      { t: 'Use a hint if stuck', d: 'The "Stuck?" button spends a hint token to reveal help.' },
      { t: 'Watch the hearts', d: 'Five hearts. A wrong answer costs one. Run out and the lesson stops until hearts are refilled.' },
      { t: 'Finish and collect the rewards', d: 'XP and gems on the shared results screen, with a completion animation.' }
    ], M + 6.10, 2.20, CW - 6.10, { rowH: 0.66, gap: 0.06, tSize: 12.3, dSize: 10.8, accent: C.amber });

    L.label(s, 'Also inside the player', M, 4.78, 5.6, C.blue);
    const extras = [
      ['Course outline', 'Jump between modules and lessons at any time.'],
      ['Embedded media', 'Images and YouTube video inside a lesson step.'],
      ['Combo badge', 'Rewards a run of correct answers in a row.'],
      ['Module & course bonuses', 'Extra gems for finishing a whole module or course.']
    ];
    extras.forEach((e, i) => {
      const x = M + (i % 2) * 2.94, y = 5.10 + Math.floor(i / 2) * 0.82;
      L.card(s, x, y, 2.78, 0.70, { shadow: false });
      s.addText(e[0], {
        x: x + 0.18, y: y + 0.05, w: 2.42, h: 0.26, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 11.3, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(e[1], {
        x: x + 0.18, y: y + 0.31, w: 2.42, h: 0.34, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 9.8, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.9
      });
    });
    s.addNotes('Hearts are the pressure mechanic and the shop is the release valve. That loop is what makes the gem economy matter.');
  }

  // ── THE ECONOMY ─────────────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'The economy — five things a student collects',
      { sub: 'Each one earns differently and spends differently. Together they are the reason students come back.' });

    const cur = [
      ['XP', 'Experience', 'Earned from every completed lesson. Drives level, profile display and the leaderboard.', C.blue],
      ['Gems', 'The currency', 'Five gems per module finished, three per achievement unlocked. Spent in the Shop.', C.amber],
      ['Hearts', 'Your lives', 'Five at most. A wrong answer costs one; at zero the lesson stops. Refilled from the Shop.', C.red],
      ['Hints', 'Help when stuck', 'Hint tokens, spent on the "Stuck?" button inside a lesson. Bought with gems.', C.green],
      ['Coins', 'Arcade winnings', 'Won in the arcade mini-games. 150 coins convert to 1 gem.', C.blue]
    ];
    const cw = (CW - 0.26 * 4) / 5;
    cur.forEach((c, i) => {
      const x = M + i * (cw + 0.26);
      L.card(s, x, 1.94, cw, 2.06);
      s.addText(c[0], {
        x: x + 0.22, y: 2.12, w: cw - 0.44, h: 0.42, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 20, bold: true, color: c[3], align: 'left', valign: 'middle'
      });
      s.addText(c[1].toUpperCase(), {
        x: x + 0.22, y: 2.56, w: cw - 0.44, h: 0.24, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 9.5, bold: true, charSpacing: 1.3, color: C.muted, align: 'left', valign: 'middle'
      });
      s.addText(c[2], {
        x: x + 0.22, y: 2.86, w: cw - 0.44, h: 0.98, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.8, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.95
      });
    });

    L.label(s, 'What the Shop sells', M, 4.24, 5.6, C.amber);
    const shop = [
      ['1 Heart', 'A quick top-up', '4 gems'],
      ['3 Hearts', 'Better value per heart', '10 gems'],
      ['Full Refill', 'Always fills you to five', '15 gems'],
      ['Starter Pack', 'Full refill plus five hint tokens', '20 gems']
    ];
    let y = 4.56;
    shop.forEach((it, i) => {
      L.card(s, M, y, 5.72, 0.52, { fill: i === 3 ? C.amberLt : C.white, lineColor: i === 3 ? 'F1DCB0' : C.border, shadow: false });
      s.addText(it[0], {
        x: M + 0.22, y: y, w: 1.7, h: 0.52, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 11.8, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(it[1], {
        x: M + 1.92, y: y, w: 2.6, h: 0.52, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.8, color: C.slate, align: 'left', valign: 'middle'
      });
      s.addText(it[2], {
        x: M + 4.50, y: y, w: 1.0, h: 0.52, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 11.8, bold: true, color: C.amber, align: 'right', valign: 'middle'
      });
      y += 0.58;
    });

    L.label(s, 'Streaks', M + 6.10, 4.24, 5.4, C.blue);
    L.card(s, M + 6.10, 4.56, CW - 6.10, 2.10, { fill: C.navy, lineColor: C.navy });
    s.addText('A real calendar, not a counter', {
      x: M + 6.36, y: 4.72, w: CW - 6.62, h: 0.32, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 14, bold: true, color: C.white, align: 'left', valign: 'middle'
    });
    s.addText('The profile page draws a streak calendar from the student\'s actual login history rather than a stored number, so it cannot drift out of step with reality. Streak achievements run from 3 days through 7, 14, 30 and 60 to a 100-day "Streak Legend".\n\nThat honesty is deliberate: a streak a student knows is real is worth far more than one they suspect is generous.', {
      x: M + 6.36, y: 5.08, w: CW - 6.62, h: 1.44, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11.5, color: 'B9C8E6', align: 'left', valign: 'top',
      lineSpacingMultiple: 1.04
    });
    s.addNotes('Test accounts get unlimited gems, coins and hint tokens and never lose hearts — useful for demos, but remember to exclude them from the leaderboard.');
  }

  // ── LEAGUES, ACHIEVEMENTS, CERTIFICATES ─────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Leagues, achievements and certificates',
      { sub: 'The three long-horizon reward systems — what keeps a student going past week one.' });

    L.label(s, 'Six leagues', M, 1.90, 3.7, C.blue);
    const leagues = ['Breadboard', 'Circuit', 'Motherboard', 'Processor', 'Mainframe', 'Supercomputer'];
    leagues.forEach((lg, i) => {
      const y = 2.20 + i * 0.50;
      L.card(s, M, y, 3.74, 0.42, { fill: i === 5 ? C.blueLt : C.white, lineColor: i === 5 ? 'C9DAFB' : C.border, shadow: false });
      L.chip(s, M + 0.12, y + 0.06, 0.30, i + 1, { fill: i === 5 ? C.blue : C.muted, size: 11.5 });
      s.addText(lg, {
        x: M + 0.52, y: y, w: 3.0, h: 0.42, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 12, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
    });
    s.addText('Promotion is a fixed threshold: earn 200 league XP and you move up. There is no time limit, no demotion, and nothing you earn is ever discarded — anything past the threshold carries straight over toward the next promotion.', {
      x: M, y: 5.26, w: 3.74, h: 1.10, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11, color: C.slate, align: 'left', valign: 'top',
      lineSpacingMultiple: 0.98
    });

    L.label(s, 'Achievements & missions', M + 4.10, 1.90, 3.7, C.amber);
    const ach = [
      ['Enrolment', 'First Steps → All In (10 courses)'],
      ['Course completion', 'Finish Line → Course Crusher'],
      ['Lesson milestones', 'First Lesson → Unstoppable (200)'],
      ['Streaks', 'Streak Starter → Streak Legend (100 days)'],
      ['Category mastery', 'One badge per category — six in total'],
      ['Daily missions', 'Short goals, refreshed regularly']
    ];
    let y = 2.20;
    ach.forEach(a => {
      L.card(s, M + 4.10, y, 3.74, 0.66, { shadow: false, fill: C.amberLt, lineColor: 'F1DCB0' });
      s.addText(a[0], {
        x: M + 4.30, y: y + 0.04, w: 3.34, h: 0.26, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 11.3, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(a[1], {
        x: M + 4.30, y: y + 0.30, w: 3.34, h: 0.32, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 9.8, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.9
      });
      y += 0.70;
    });
    s.addText('Every achievement unlocked pays out 3 gems.', {
      x: M + 4.10, y: 6.46, w: 3.74, h: 0.3, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11, italic: true, color: C.muted, align: 'left', valign: 'middle'
    });

    L.label(s, 'Certificates', M + 8.20, 1.90, 3.7, C.green);
    L.card(s, M + 8.20, 2.20, CW - 8.20, 2.44, { fill: C.greenLt, lineColor: 'BFE3CD' });
    L.bullets(s, [
      'Unlocked at 100% course completion',
      'Rendered live with the student\'s name',
      'Name and place editable by the student',
      'Downloads as a PNG or a PDF',
      'Carries a QR code and a watermark',
      'Completions are visible in Learn admin'
    ], M + 8.46, 2.42, CW - 8.72, 2.04, { size: 10.6, spaceAfter: 7 });

    L.card(s, M + 8.20, 4.80, CW - 8.20, 1.56, { fill: C.navy, lineColor: C.navy });
    s.addText('Hackathons', {
      x: M + 8.46, y: 4.94, w: CW - 8.72, h: 0.32, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 14, bold: true, color: C.white, align: 'left', valign: 'middle'
    });
    s.addText('Run from the profile page: students see open hackathons, register, and submit an entry. We create them, track registrations and declare a winner from the Learn admin panel.', {
      x: M + 8.46, y: 5.30, w: CW - 8.72, h: 0.92, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11, color: 'B9C8E6', align: 'left', valign: 'top',
      lineSpacingMultiple: 1.0
    });
    s.addNotes('Promotion is resolved the next time a student opens the leaderboard after crossing the threshold — there is no server timer behind it. Mention that if anyone asks why it is not instant.');
  }

  // ── COMMUNITY, MESSAGES, ARCADE ─────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Community, Messages and the Arcade',
      { sub: 'The social and play side of Learn — the parts that make it a place rather than a course list.' });

    L.label(s, 'Community feed', M, 1.90, 3.7, C.blue);
    L.card(s, M, 2.20, 3.74, 2.90);
    L.bullets(s, [
      'Post text, images or video',
      'Post anonymously if you prefer',
      'Threaded comments and replies',
      'React to posts and comments',
      '"Witness" a post — our endorsement',
      'A live indicator of who is around',
      'Report a post or comment',
      'Delete your own posts and comments'
    ], M + 0.26, 2.42, 3.22, 2.52, { size: 10.8, spaceAfter: 7 });

    L.label(s, 'Messages', M + 4.10, 1.90, 3.7, C.amber);
    L.card(s, M + 4.10, 2.20, 3.74, 2.90, { fill: C.amberLt, lineColor: 'F1DCB0' });
    L.bullets(s, [
      'Add friends from the student directory',
      'One-to-one private conversations',
      'Send images and video, not just text',
      'A thread list with message previews',
      'Conversations update live while open',
      'Timestamps shown as "2 hours ago"'
    ], M + 4.36, 2.42, 3.22, 2.52, { size: 10.8, spaceAfter: 9 });

    L.label(s, 'Arcade — four games', M + 8.20, 1.90, 3.7, C.blue);
    const games = [
      ['Runner', 'An endless-runner reflex game'],
      ['Jigsaw', 'Picture puzzle assembly'],
      ['Word Search', 'Find the hidden terms'],
      ['Block Puzzle', 'Fit the shapes into the grid']
    ];
    let y = 2.20;
    games.forEach((g, i) => {
      L.card(s, M + 8.20, y, CW - 8.20, 0.62, { shadow: false });
      L.chip(s, M + 8.40, y + 0.15, 0.32, i + 1, { fill: C.blue, size: 12 });
      s.addText(g[0], {
        x: M + 8.84, y: y + 0.04, w: CW - 9.10, h: 0.28, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 11.8, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(g[1], {
        x: M + 8.84, y: y + 0.30, w: CW - 9.10, h: 0.28, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 9.8, color: C.slate, align: 'left', valign: 'middle'
      });
      y += 0.70;
    });
    L.card(s, M + 8.20, y + 0.04, CW - 8.20, 0.86, { fill: C.blueLt, lineColor: 'C9DAFB', shadow: false });
    s.addText('Coins won in the arcade convert to gems at 150 coins to 1 gem, on the arcade page.', {
      x: M + 8.44, y: y + 0.04, w: CW - 8.68, h: 0.86, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 10.8, color: C.slate, align: 'left', valign: 'middle',
      lineSpacingMultiple: 0.96
    });

    L.card(s, M, 5.38, 7.84, 1.30, { fill: C.panel, lineColor: C.border, shadow: false });
    s.addText('Moderating the community', {
      x: M + 0.28, y: 5.50, w: 6.0, h: 0.28, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 13, bold: true, color: C.ink, align: 'left', valign: 'middle'
    });
    s.addText('Reported posts and comments collect in Learn Admin → Community, alongside a feed of recent posts. From there we delete anything that breaches the rules, or dismiss a report that does not. Because the feed is live, moderation is after the fact — a post is visible the moment it is made. Check it daily while student numbers are small enough that daily is enough.', {
      x: M + 0.28, y: 5.80, w: 7.28, h: 0.78, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11.3, color: C.slate, align: 'left', valign: 'top',
      lineSpacingMultiple: 0.98
    });
    s.addNotes('The community runs on a live database, so posts appear instantly for everyone. That is a feature and a moderation obligation at the same time.');
  }

  // ── LEARN ADMIN — PANELS ────────────────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'The Learn admin panel — ten tabs',
      { sub: 'A separate admin tool from the main dashboard, with its own login.' });

    const tabs = [
      ['Overview', 'Headline numbers and a recent-activity feed.'],
      ['Courses', 'Create and edit courses, modules and their structure.'],
      ['Lessons', 'Author lesson content — steps, questions and media.'],
      ['Students', 'Every registered student, their progress, and their balances.'],
      ['Community', 'Recent posts and the reported-content queue.'],
      ['Shop', 'Prices and contents of the heart and hint bundles.'],
      ['Arcade', 'Per-student arcade progress, with a reset.'],
      ['Hackathons', 'Create, edit, close and declare winners.'],
      ['Certificates', 'Course completions and certificate generation.'],
      ['Settings', 'Platform settings and the data-store key.']
    ];
    const cw = (CW - 0.26 * 4) / 5, ch = 1.24;
    tabs.forEach((t, i) => {
      const x = M + (i % 5) * (cw + 0.26), y = 1.92 + Math.floor(i / 5) * (ch + 0.24);
      L.card(s, x, y, cw, ch);
      s.addText(t[0], {
        x: x + 0.22, y: y + 0.18, w: cw - 0.44, h: 0.32, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 13.5, bold: true, color: C.ink, align: 'left', valign: 'middle'
      });
      s.addText(t[1], {
        x: x + 0.22, y: y + 0.52, w: cw - 0.44, h: 0.60, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.6, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.94
      });
    });

    L.card(s, M, 4.86, CW, 1.80, { fill: C.redLt, lineColor: 'EFC9C9' });
    s.addText('An open gap you should know about', {
      x: M + 0.32, y: 5.02, w: 6.0, h: 0.32, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 14.5, bold: true, color: C.red, align: 'left', valign: 'middle'
    });
    s.addText('The Learn admin panel has no sign-in gate of its own — anyone who knows the address can open it. It was built as an internal tool on the assumption that its address stayed private, and that assumption has not been revisited.\n\nUntil it is fixed: do not share the Learn admin address, do not open it on a shared or public screen, and treat closing this gap as a priority item rather than a nice-to-have. It is listed as such in Part 7.', {
      x: M + 0.32, y: 5.38, w: CW - 0.64, h: 1.16, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11.8, color: C.slate, align: 'left', valign: 'top',
      lineSpacingMultiple: 1.02
    });
    s.addNotes('Do not gloss over this slide. It is the most serious known gap on the platform and the fix is small compared to the exposure.');
  }

  // ── LEARN ADMIN — BUILDING A COURSE ─────────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Building a course, module and lesson',
      { sub: 'The full authoring flow, in the order you actually do it.' });

    L.label(s, 'Step 1 — the course shell', M, 1.90, 3.7, C.blue);
    L.card(s, M, 2.20, 3.74, 3.20);
    L.steps(s, [
      { t: 'Courses → New Course' },
      { t: 'Title, description, level', d: 'Beginner, Intermediate or Advanced.' },
      { t: 'Pick one of six categories', d: 'Drives filters and mastery badges.' },
      { t: 'Upload a thumbnail' },
      { t: 'Save the course' }
    ], M + 0.24, 2.42, 3.26, { rowH: 0.44, gap: 0.10, tSize: 11.3, dSize: 9.8, dia: 0.28, numSize: 11 });

    L.label(s, 'Step 2 — modules and lessons', M + 4.10, 1.90, 3.7, C.amber);
    L.card(s, M + 4.10, 2.20, 3.74, 3.20, { fill: C.amberLt, lineColor: 'F1DCB0' });
    L.steps(s, [
      { t: 'Add a module', d: 'A named group of lessons.' },
      { t: 'Add lessons to the module' },
      { t: 'Choose the lesson type', d: 'Stepped to teach; Quiz for checkpoints.' },
      { t: 'Reorder or delete', d: 'Modules and lessons move freely.' },
      { t: 'Save the structure' }
    ], M + 4.34, 2.42, 3.26, { rowH: 0.44, gap: 0.10, tSize: 11.3, dSize: 9.8, dia: 0.28, numSize: 11, accent: C.amber, start: 6 });

    L.label(s, 'Step 3 — writing the content', M + 8.20, 1.90, 3.7, C.blue);
    L.card(s, M + 8.20, 2.20, CW - 8.20, 3.20);
    L.steps(s, [
      { t: 'Open the lesson editor' },
      { t: 'For a stepped lesson', d: 'Ten teach paragraphs, one question each.' },
      { t: 'Pick a question type', d: 'Multiple choice, word bank or typed.' },
      { t: 'Add media', d: 'Images or YouTube video per step.' },
      { t: 'For a quiz', d: 'Questions only, no teaching text.' }
    ], M + 8.44, 2.42, CW - 8.68, { rowH: 0.44, gap: 0.10, tSize: 11.3, dSize: 9.8, dia: 0.28, numSize: 11, start: 11 });

    L.card(s, M, 5.56, CW, 1.30, { fill: C.navy, lineColor: C.navy });
    s.addText('Two rules worth writing on the wall', {
      x: M + 0.32, y: 5.68, w: 6.0, h: 0.30, isTextBox: true, margin: 0,
      fontFace: F.head, fontSize: 14, bold: true, color: C.white, align: 'left', valign: 'middle'
    });
    const rules = [
      ['Save before you navigate', 'The lesson editor does not warn you on the way out. Leaving a half-written lesson loses it.'],
      ['Match the two finished courses', 'Programming Foundations and Robotics Fundamentals set the bar. Open one before writing a new lesson and match its length, tone and question mix.']
    ];
    const rw = (CW - 0.64 - 0.40) / 2;
    rules.forEach((r, i) => {
      const x = M + 0.32 + i * (rw + 0.40);
      s.addText(r[0], {
        x: x, y: 6.02, w: rw, h: 0.28, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 11.5, bold: true, color: C.amber, align: 'left', valign: 'top'
      });
      s.addText(r[1], {
        x: x, y: 6.30, w: rw, h: 0.50, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.6, color: 'B9C8E6', align: 'left', valign: 'top',
        lineSpacingMultiple: 0.96
      });
    });
    s.addNotes('Authoring one full stepped lesson is roughly an hour of real work. Scoping the remaining 1,824 lessons honestly against that number is the point of the catalogue slide.');
  }

  // ── LEARN ADMIN — STUDENTS AND SETTINGS ─────────────────────────────────
  {
    const s = ctx.slide(SEC);
    L.header(s, SEC, 'Managing students, the shop and hackathons',
      { sub: 'The operational half of the Learn admin panel.' });

    const tasks = [
      ['Edit a student', 'Adjust their gems, coins, hearts and hint tokens directly — for putting right a genuine mistake, not for favours.'],
      ['Exclude from the leaderboard', 'Keeps staff and demo accounts out of the student rankings.'],
      ['Mark a test account', 'Unlimited everything, hearts that never deplete, and every course unlocked. For demos and content checking.'],
      ['Reset progress', 'Wipes a student\'s course progress back to zero. There is no undo.'],
      ['Reset arcade progress', 'Clears arcade scores and coin history for one student.'],
      ['Delete a student', 'Removes the account entirely. Also has no undo.'],
      ['Set shop prices', 'Change what each heart and hint bundle costs in gems.'],
      ['Run a hackathon', 'Create it, watch registrations and entries, then declare a winner.'],
      ['Generate a certificate', 'Issue one directly from the completions table.']
    ];
    const cw = (CW - 0.28 * 2) / 3, ch = 1.20;
    tasks.forEach((t, i) => {
      const x = M + (i % 3) * (cw + 0.28), y = 1.92 + Math.floor(i / 3) * (ch + 0.20);
      const danger = [3, 5].includes(i);
      L.card(s, x, y, cw, ch, { fill: danger ? C.redLt : C.white, lineColor: danger ? 'EFC9C9' : C.border });
      s.addText(t[0], {
        x: x + 0.24, y: y + 0.16, w: cw - 0.48, h: 0.30, isTextBox: true, margin: 0,
        fontFace: F.head, fontSize: 13, bold: true, color: danger ? C.red : C.ink, align: 'left', valign: 'middle'
      });
      s.addText(t[1], {
        x: x + 0.24, y: y + 0.50, w: cw - 0.48, h: 0.62, isTextBox: true, margin: 0,
        fontFace: F.body, fontSize: 10.8, color: C.slate, align: 'left', valign: 'top',
        lineSpacingMultiple: 0.95
      });
    });

    L.card(s, M, 6.02, CW, 0.80, { fill: C.panel, lineColor: C.border, shadow: false });
    s.addText([
      { text: 'The two red cards have no undo and no confirmation beyond the one on screen.  ', options: { bold: true, color: C.red } },
      { text: 'Resetting or deleting a student destroys their progress, their streak and their certificates permanently. Read the name twice before you click.', options: { color: C.slate } }
    ], {
      x: M + 0.28, y: 6.14, w: CW - 0.56, h: 0.58, isTextBox: true, margin: 0,
      fontFace: F.body, fontSize: 11.5, align: 'left', valign: 'middle'
    });
    s.addNotes('Adjusting a student balance is a support tool, not a reward tool. Using it casually undermines the whole economy.');
  }
};
