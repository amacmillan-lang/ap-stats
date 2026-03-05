/* app.js — AP Statistics site core */

/* ============================================================
   NAV DATA  — single source of truth for all units & lessons
   ============================================================ */
const NAV = [
  {
    id: 1, title: "Exploring One-Variable Data", weight: "15–23%",
    lessons: [
      { id:"1-1", title:"Introduction to Statistics",      file:"1-1-intro.html",            time:"15 min" },
      { id:"1-2", title:"Representing Categorical Data",   file:"1-2-categorical-data.html", time:"20 min" },
      { id:"1-3", title:"Representing Quantitative Data",  file:"1-3-quantitative-data.html",time:"25 min" },
      { id:"1-4", title:"Describing Distributions (SOCS)", file:"1-4-describing.html",       time:"20 min" },
      { id:"1-5", title:"Measures of Center",              file:"1-5-center.html",           time:"20 min" },
      { id:"1-6", title:"Measures of Spread",              file:"1-6-spread.html",           time:"25 min" },
      { id:"1-7", title:"Boxplots and Outliers",           file:"1-7-boxplots.html",         time:"20 min" },
      { id:"1-8", title:"Normal Distribution & Z-Scores",  file:"1-8-normal.html",           time:"30 min" },
    ]
  },
  {
    id: 2, title: "Exploring Two-Variable Data", weight: "5–7%",
    lessons: [
      { id:"2-1", title:"Categorical Associations & Two-Way Tables", file:"2-1-two-way-tables.html",time:"20 min" },
      { id:"2-2", title:"Scatterplots",                              file:"2-2-scatterplots.html",  time:"15 min" },
      { id:"2-3", title:"Correlation",                               file:"2-3-correlation.html",   time:"20 min" },
      { id:"2-4", title:"Least Squares Regression Line",             file:"2-4-lsrl.html",          time:"30 min" },
      { id:"2-5", title:"Residuals and Residual Plots",              file:"2-5-residuals.html",     time:"20 min" },
      { id:"2-6", title:"Influential Points & Transformations",      file:"2-6-influential.html",   time:"20 min" },
    ]
  },
  {
    id: 3, title: "Collecting Data", weight: "12–15%",
    lessons: [
      { id:"3-1", title:"Introduction to Data Collection",     file:"3-1-data-collection.html",  time:"15 min" },
      { id:"3-2", title:"Sampling Methods",                    file:"3-2-sampling-methods.html", time:"25 min" },
      { id:"3-3", title:"Sources of Bias",                     file:"3-3-bias.html",             time:"20 min" },
      { id:"3-4", title:"Observational Studies vs Experiments",file:"3-4-experiments.html",      time:"20 min" },
      { id:"3-5", title:"Principles of Experimental Design",   file:"3-5-design.html",           time:"25 min" },
    ]
  },
  {
    id: 4, title: "Probability, Random Variables & Distributions", weight: "10–20%",
    lessons: [
      { id:"4-1", title:"Basic Probability Rules",         file:"4-1-probability.html",    time:"25 min" },
      { id:"4-2", title:"Conditional Probability",         file:"4-2-conditional.html",    time:"25 min" },
      { id:"4-3", title:"Independence",                    file:"4-3-independence.html",   time:"20 min" },
      { id:"4-4", title:"Random Variables",                file:"4-4-random-vars.html",    time:"20 min" },
      { id:"4-5", title:"Expected Value and Variance",     file:"4-5-expected-value.html", time:"25 min" },
      { id:"4-6", title:"Combining Random Variables",      file:"4-6-combining-rv.html",   time:"20 min" },
      { id:"4-7", title:"Binomial Distribution",           file:"4-7-binomial.html",       time:"30 min" },
      { id:"4-8", title:"Geometric Distribution",          file:"4-8-geometric.html",      time:"20 min" },
    ]
  },
  {
    id: 5, title: "Sampling Distributions", weight: "7–12%",
    lessons: [
      { id:"5-1", title:"Introduction to Sampling Distributions",    file:"5-1-intro-sampling.html", time:"20 min" },
      { id:"5-2", title:"Sampling Distribution of Sample Proportion",file:"5-2-prop-dist.html",      time:"25 min" },
      { id:"5-3", title:"Sampling Distribution of Sample Mean",      file:"5-3-mean-dist.html",      time:"25 min" },
      { id:"5-4", title:"Central Limit Theorem",                     file:"5-4-clt.html",            time:"25 min" },
    ]
  },
  {
    id: 6, title: "Inference for Categorical Data: Proportions", weight: "12–15%",
    lessons: [
      { id:"6-1", title:"Introduction to Inference",           file:"6-1-intro-inference.html",  time:"20 min" },
      { id:"6-2", title:"Confidence Intervals for Proportions",file:"6-2-ci-proportions.html",   time:"30 min" },
      { id:"6-3", title:"Hypothesis Tests for Proportions",    file:"6-3-ht-proportions.html",   time:"30 min" },
      { id:"6-4", title:"Type I & Type II Errors",             file:"6-4-errors.html",           time:"20 min" },
      { id:"6-5", title:"Power of a Test",                     file:"6-5-power.html",            time:"20 min" },
      { id:"6-6", title:"Two-Proportion Inference",            file:"6-6-two-prop.html",         time:"25 min" },
    ]
  },
  {
    id: 7, title: "Inference for Quantitative Data: Means", weight: "10–18%",
    lessons: [
      { id:"7-1", title:"The t-Distribution",           file:"7-1-t-dist.html",          time:"20 min" },
      { id:"7-2", title:"One-Sample t Interval",        file:"7-2-t-interval.html",      time:"25 min" },
      { id:"7-3", title:"One-Sample t Test",            file:"7-3-t-test.html",          time:"30 min" },
      { id:"7-4", title:"Two-Sample t Procedures",      file:"7-4-two-sample-t.html",    time:"25 min" },
      { id:"7-5", title:"Paired t Procedures",          file:"7-5-paired-t.html",        time:"25 min" },
    ]
  },
  {
    id: 8, title: "Inference for Categorical Data: Chi-Square", weight: "2–5%",
    lessons: [
      { id:"8-1", title:"Chi-Square Goodness of Fit",       file:"8-1-gof.html",  time:"25 min" },
      { id:"8-2", title:"Chi-Square Test for Homogeneity",  file:"8-2-homo.html", time:"25 min" },
      { id:"8-3", title:"Chi-Square Test for Independence", file:"8-3-indep.html",time:"20 min" },
    ]
  },
  {
    id: 9, title: "Inference for Quantitative Data: Slopes", weight: "2–5%",
    lessons: [
      { id:"9-1", title:"Sampling Distribution of the Slope", file:"9-1-slope-dist.html", time:"20 min" },
      { id:"9-2", title:"Confidence Interval for Slope",      file:"9-2-ci-slope.html",   time:"25 min" },
      { id:"9-3", title:"Significance Test for Slope",        file:"9-3-test-slope.html", time:"25 min" },
    ]
  },
];

/* ============================================================
   PROGRESS  — stored in localStorage
   ============================================================ */
const STORAGE_KEY = 'ap_stats_progress';

function loadProgress() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
  catch(e) { return {}; }
}
function saveProgress(p) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
}
function markLesson(lessonId, done) {
  const p = loadProgress();
  if (done) p[lessonId] = 1; else delete p[lessonId];
  saveProgress(p);
}
function isLessonDone(lessonId) { return !!loadProgress()[lessonId]; }

function overallProgress() {
  const total = NAV.reduce((s,u) => s + u.lessons.length, 0);
  const done  = NAV.reduce((s,u) => s + u.lessons.filter(l => isLessonDone(l.id)).length, 0);
  return { total, done, pct: total ? Math.round(done/total*100) : 0 };
}
function unitProgress(unitId) {
  const unit = NAV.find(u => u.id === unitId);
  if (!unit) return { total:0, done:0, pct:0 };
  const total = unit.lessons.length;
  const done  = unit.lessons.filter(l => isLessonDone(l.id)).length;
  return { total, done, pct: total ? Math.round(done/total*100) : 0 };
}

/* ============================================================
   SIDEBAR GENERATION
   ============================================================ */
function getPageLessonId() {
  return document.body.dataset.lesson || null;
}
function getPageUnitId() {
  const lid = getPageLessonId();
  if (!lid) return null;
  return parseInt(lid.split('-')[0]);
}

/* Detect the root path relative to the current page */
function rootPath() {
  const depth = (window.location.pathname.match(/\//g) || []).length - 1;
  return depth <= 1 ? '' : '../../';
}

function buildSidebar() {
  const root  = rootPath();
  const curLesson = getPageLessonId();
  const curUnit   = getPageUnitId();
  const prog = overallProgress();

  let html = `
    <div class="sidebar-logo">
      <a href="${root}index.html">
        <div class="logo-title">AP Statistics</div>
        <div class="logo-sub">Complete Course Guide</div>
      </a>
    </div>
    <div class="sidebar-overall">
      <div class="prog-label">
        <span>Overall progress</span>
        <span id="sb-pct">${prog.pct}%</span>
      </div>
      <div class="prog-track"><div class="prog-fill" id="sb-fill" style="width:${prog.pct}%"></div></div>
    </div>
    <div class="sidebar-search">
      <input type="search" id="lesson-search" placeholder="Search lessons…" autocomplete="off">
    </div>
    <nav class="sidebar-nav" id="sidebar-nav">`;

  NAV.forEach(unit => {
    const isOpen    = (unit.id === curUnit);
    const p         = unitProgress(unit.id);
    const svgChevron = `<svg class="nav-chevron" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="3,2 7,5 3,8"/></svg>`;
    html += `
      <div class="nav-unit">
        <div class="nav-unit-hdr ${isOpen ? 'open active-unit':''}" onclick="toggleUnit(this)">
          <span class="nav-unit-num">${unit.id}</span>
          <span>${unit.title}</span>
          ${svgChevron}
        </div>
        <div class="nav-lessons ${isOpen ? 'open':''}">`;
    unit.lessons.forEach(lesson => {
      const done   = isLessonDone(lesson.id);
      const active = (lesson.id === curLesson);
      const href   = root + `units/unit${unit.id}/${lesson.file}`;
      html += `
          <a href="${href}" class="nav-lesson ${active?'active':''} ${done?'done':''}">
            <span class="l-dot"></span>${lesson.title}
          </a>`;
    });
    html += `</div></div>`;
  });

  html += `</nav>`;
  return html;
}

function toggleUnit(hdr) {
  hdr.classList.toggle('open');
  hdr.nextElementSibling.classList.toggle('open');
}

/* ============================================================
   MARK-AS-DONE BUTTON
   ============================================================ */
function initMarkDone() {
  const btn = document.querySelector('.mark-done-btn');
  if (!btn) return;
  const lid = getPageLessonId();
  if (!lid) return;
  if (isLessonDone(lid)) { btn.textContent = '✓ Completed'; btn.classList.add('done'); }
  btn.addEventListener('click', () => {
    const nowDone = !isLessonDone(lid);
    markLesson(lid, nowDone);
    btn.textContent = nowDone ? '✓ Completed' : 'Mark as Complete';
    btn.classList.toggle('done', nowDone);
    // update sidebar dot
    const links = document.querySelectorAll('.nav-lesson');
    links.forEach(a => {
      const href = a.getAttribute('href') || '';
      const matched = href.includes(document.location.pathname.split('/').pop());
      if (matched) a.classList.toggle('done', nowDone);
    });
    updateProgressBars();
  });
}

/* ============================================================
   PROGRESS BARS (sidebar + page)
   ============================================================ */
function updateProgressBars() {
  const prog = overallProgress();
  const fill = document.getElementById('sb-fill');
  const pct  = document.getElementById('sb-pct');
  if (fill) fill.style.width = prog.pct + '%';
  if (pct)  pct.textContent  = prog.pct + '%';
  // hero bar on dashboard
  const hero = document.getElementById('hero-fill');
  const heroTxt = document.getElementById('hero-pct');
  if (hero)    hero.style.width = prog.pct + '%';
  if (heroTxt) heroTxt.textContent = prog.pct + '% complete';
}

/* Update unit progress cards on dashboard / unit pages */
function updateUnitCards() {
  document.querySelectorAll('[data-unit-card]').forEach(el => {
    const uid = parseInt(el.dataset.unitCard);
    const p   = unitProgress(uid);
    const fill = el.querySelector('.prog-fill');
    const txt  = el.querySelector('.prog-pct');
    if (fill) fill.style.width = p.pct + '%';
    if (txt)  txt.textContent  = `${p.done}/${p.total} lessons`;
  });
  // also update lesson list items
  document.querySelectorAll('.lesson-item[data-lesson]').forEach(el => {
    const lid = el.dataset.lesson;
    el.classList.toggle('done', isLessonDone(lid));
    const num = el.querySelector('.lesson-item-num');
    if (num) num.textContent = isLessonDone(lid) ? '✓' : num.dataset.n || '';
    const tag = el.querySelector('.lesson-item-tag');
    if (tag) tag.textContent = isLessonDone(lid) ? 'Done' : (tag.dataset.time || '');
  });
}

/* ============================================================
   DEEP DIVE COLLAPSIBLES
   ============================================================ */
function initDeepDives() {
  document.querySelectorAll('.dd-hdr').forEach(hdr => {
    hdr.addEventListener('click', () => {
      hdr.classList.toggle('open');
      hdr.nextElementSibling.classList.toggle('open');
    });
  });
}

/* ============================================================
   PRACTICE PROBLEMS
   ============================================================ */
function initPractice() {
  document.querySelectorAll('.problem').forEach(prob => {
    const choices = prob.querySelectorAll('.choice-btn');
    const correct = prob.dataset.answer;
    choices.forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        choices.forEach(b => { b.disabled = true; });
        if (btn.dataset.choice === correct) {
          btn.classList.add('correct');
        } else {
          btn.classList.add('incorrect');
          choices.forEach(b => { if (b.dataset.choice === correct) b.classList.add('correct'); });
        }
      });
    });
    const revealBtn = prob.querySelector('.reveal-btn');
    const solution  = prob.querySelector('.solution');
    if (revealBtn && solution) {
      revealBtn.addEventListener('click', () => {
        solution.classList.toggle('visible');
        revealBtn.textContent = solution.classList.contains('visible') ? 'Hide Solution' : 'Show Solution';
      });
    }
  });
}

/* ============================================================
   SEARCH
   ============================================================ */
function initSearch() {
  const input = document.getElementById('lesson-search');
  const nav   = document.getElementById('sidebar-nav');
  if (!input || !nav) return;
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) {
      nav.querySelectorAll('.nav-unit').forEach(el => el.style.display = '');
      nav.querySelectorAll('.nav-lessons').forEach(el => {
        // restore to original open/closed state based on class
        el.style.display = '';
      });
      return;
    }
    NAV.forEach(unit => {
      const unitEl = nav.querySelector(`.nav-unit:nth-child(${unit.id})`);
      // find by data attribute instead
    });
    // simpler approach: iterate all lesson links
    let anyUnitVisible = false;
    nav.querySelectorAll('.nav-unit').forEach((unitEl, idx) => {
      const lessonsEl = unitEl.querySelector('.nav-lessons');
      const links = lessonsEl ? lessonsEl.querySelectorAll('.nav-lesson') : [];
      let anyMatch = false;
      links.forEach(link => {
        const text = link.textContent.toLowerCase();
        const match = text.includes(q);
        link.style.display = match ? '' : 'none';
        if (match) anyMatch = true;
      });
      unitEl.style.display = anyMatch ? '' : 'none';
      if (anyMatch && lessonsEl) lessonsEl.style.display = 'block';
      if (anyMatch) anyUnitVisible = true;
    });
  });
}

/* ============================================================
   MOBILE MENU
   ============================================================ */
function toggleMobileMenu() {
  document.getElementById('sidebar').classList.toggle('open');
}

/* ============================================================
   PAGE INIT
   ============================================================ */
function initPage() {
  // Build sidebar
  const sb = document.getElementById('sidebar');
  if (sb) sb.innerHTML = buildSidebar();

  initMarkDone();
  initDeepDives();
  initPractice();
  initSearch();
  updateProgressBars();
  updateUnitCards();

  // Close sidebar on link click (mobile)
  document.querySelectorAll('.nav-lesson').forEach(a => {
    a.addEventListener('click', () => {
      document.getElementById('sidebar')?.classList.remove('open');
    });
  });
}

document.addEventListener('DOMContentLoaded', initPage);
