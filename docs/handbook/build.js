// ── JTES Digital Platform Handbook — deck generator ───────────────────────
// Regenerate with:  node build.js
const pptxgen = require('pptxgenjs');
const L = require('./lib');

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE';           // 13.333 x 7.5
pres.author = 'Jassan Technologies and Electrical Services';
pres.company = 'Jassan Technologies and Electrical Services';
pres.title = 'JTES Digital Platform — Operations & Feature Handbook';
pres.subject = 'Features, task walkthroughs, content editing, tooling and roadmap for jtes, jtes_admin and jtes_learn';

const ctx = { n: 0, section: '' };

// Wrap slide creation so every content slide gets a numbered footer.
ctx.slide = function (sectionLabel, dark) {
  ctx.n += 1;
  const s = L.baseSlide(pres, dark ? L.C.navy : L.C.white);
  L.footer(s, sectionLabel || ctx.section, ctx.n, dark);
  return s;
};
// Cover / dividers: numbered but no running footer text.
ctx.plain = function (dark) {
  ctx.n += 1;
  return L.baseSlide(pres, dark ? L.C.navy : L.C.white);
};

require('./s1_open')(pres, ctx, L);
require('./s2_site')(pres, ctx, L);
require('./s3_admin')(pres, ctx, L);
require('./s4_editing')(pres, ctx, L);
require('./s5_learn')(pres, ctx, L);
require('./s6_ops')(pres, ctx, L);
require('./s7_future')(pres, ctx, L);

pres.writeFile({ fileName: 'JTES-Platform-Handbook.pptx' })
  .then(() => console.log('Wrote JTES-Platform-Handbook.pptx —', ctx.n, 'slides'));
