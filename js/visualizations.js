/* visualizations.js — AP Statistics interactive charts */

/* ============================================================
   HELPERS
   ============================================================ */
function ctx(id) {
  const c = document.getElementById(id);
  return c ? c.getContext('2d') : null;
}
function clamp(v,mn,mx){ return Math.min(mx, Math.max(mn, v)); }
function round(v,d){ return Math.round(v * 10**d) / 10**d; }
function range(a,b,step=1){ const r=[];for(let i=a;i<=b;i+=step)r.push(i);return r; }

const COLOR = {
  primary:   '#2563eb',
  primary20: 'rgba(37,99,235,.18)',
  success:   '#16a34a',
  warn:      '#d97706',
  muted:     '#64748b',
  border:    '#e2e8f0',
  text:      '#0f172a',
};

/* Draw a simple axes system */
function drawAxes(c, W, H, pad, xMin, xMax, yMin, yMax, xLabel='', yLabel='') {
  c.strokeStyle = COLOR.border;
  c.lineWidth   = 1;
  // x axis
  c.beginPath();
  c.moveTo(pad, H-pad); c.lineTo(W-pad/2, H-pad); c.stroke();
  // y axis
  c.beginPath();
  c.moveTo(pad, pad/2); c.lineTo(pad, H-pad); c.stroke();
  c.fillStyle = COLOR.muted;
  c.font      = '11px system-ui';
  c.textAlign = 'center';
  if (xLabel) c.fillText(xLabel, W/2, H-4);
  c.textAlign = 'right';
  if (yLabel) { c.save(); c.translate(12, H/2); c.rotate(-Math.PI/2); c.textAlign='center'; c.fillText(yLabel,0,0); c.restore(); }
  return {
    toX: v => pad + (v-xMin)/(xMax-xMin)*(W-pad*1.5),
    toY: v => (H-pad) - (v-yMin)/(yMax-yMin)*(H-pad*1.5),
  };
}

/* ============================================================
   1. HISTOGRAM EXPLORER  (Unit 1)
   Usage: histogramExplorer('canvas-id', defaultData)
   ============================================================ */
function histogramExplorer(canvasId, inputId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const c = canvas.getContext('2d');
  const W = canvas.width  = canvas.offsetWidth  || 640;
  const H = canvas.height = 220;

  function parseData(raw) {
    return raw.split(/[\s,;]+/).map(Number).filter(n => !isNaN(n));
  }

  function draw(data) {
    if (!data.length) { c.clearRect(0,0,W,H); return; }
    c.clearRect(0,0,W,H);
    const min = Math.floor(Math.min(...data));
    const max = Math.ceil(Math.max(...data));
    const bins = Math.min(Math.max(Math.ceil(Math.sqrt(data.length)), 4), 15);
    const bw   = (max - min) / bins;
    const freq = Array(bins).fill(0);
    data.forEach(v => {
      let i = Math.floor((v - min) / bw);
      if (i >= bins) i = bins - 1;
      freq[i]++;
    });
    const maxF = Math.max(...freq);
    const pad  = 40;
    const {toX, toY} = drawAxes(c, W, H, pad, min, max, 0, maxF*1.1, 'Value', 'Count');

    // bars
    freq.forEach((f, i) => {
      const x0 = toX(min + i*bw);
      const x1 = toX(min + (i+1)*bw);
      const y0 = toY(0);
      const y1 = toY(f);
      c.fillStyle = COLOR.primary20;
      c.strokeStyle = COLOR.primary;
      c.lineWidth = 1.5;
      c.fillRect(x0+1, y1, x1-x0-2, y0-y1);
      c.strokeRect(x0+1, y1, x1-x0-2, y0-y1);
    });

    // x-axis labels
    c.fillStyle = COLOR.muted;
    c.font = '10px system-ui';
    c.textAlign = 'center';
    for (let i=0; i<=bins; i++) {
      const v = min + i*bw;
      c.fillText(round(v,1), toX(v), H-pad+14);
    }

    // stats overlay
    const mean = data.reduce((s,v)=>s+v,0)/data.length;
    const med  = [...data].sort((a,b)=>a-b)[Math.floor(data.length/2)];
    c.fillStyle = COLOR.text;
    c.font = 'bold 11px system-ui';
    c.textAlign = 'left';
    c.fillText(`n=${data.length}  mean=${round(mean,2)}  median=${round(med,2)}`, pad, 16);
  }

  const inp = document.getElementById(inputId);
  if (inp) {
    inp.addEventListener('input', () => draw(parseData(inp.value)));
    draw(parseData(inp.value));
  }
}

/* ============================================================
   2. NORMAL DISTRIBUTION EXPLORER  (Unit 1)
   Usage: normalExplorer('canvas-id', 'mu-slider', 'sigma-slider')
   ============================================================ */
function normalExplorer(canvasId, muId, sigmaId, muValId, sigmaValId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const c = canvas.getContext('2d');

  function normalPDF(x, mu, sigma) {
    return Math.exp(-0.5*((x-mu)/sigma)**2) / (sigma * Math.sqrt(2*Math.PI));
  }

  function draw() {
    const W  = canvas.width  = canvas.offsetWidth || 600;
    const H  = canvas.height = 220;
    const mu    = parseFloat(document.getElementById(muId)?.value    ?? 0);
    const sigma = parseFloat(document.getElementById(sigmaId)?.value ?? 1);
    if (document.getElementById(muValId))    document.getElementById(muValId).textContent    = mu;
    if (document.getElementById(sigmaValId)) document.getElementById(sigmaValId).textContent = sigma;

    c.clearRect(0,0,W,H);
    const xMin = mu - 4*sigma, xMax = mu + 4*sigma;
    const yMax = normalPDF(mu, mu, sigma) * 1.15;
    const pad  = 40;
    const toX  = v => pad + (v-xMin)/(xMax-xMin)*(W-pad*1.5);
    const toY  = v => (H-pad) - v/yMax*(H-pad*1.5);

    // shade ±1σ, ±2σ, ±3σ
    const regions = [
      { lo: mu-3*sigma, hi: mu+3*sigma, alpha: 0.06 },
      { lo: mu-2*sigma, hi: mu+2*sigma, alpha: 0.10 },
      { lo: mu-1*sigma, hi: mu+1*sigma, alpha: 0.18 },
    ];
    regions.forEach(({lo,hi,alpha}) => {
      c.beginPath();
      const steps = 80;
      for (let i=0;i<=steps;i++) {
        const x = lo + (hi-lo)*i/steps;
        const y = normalPDF(x,mu,sigma);
        i===0 ? c.moveTo(toX(x), toY(y)) : c.lineTo(toX(x), toY(y));
      }
      c.lineTo(toX(hi), toY(0));
      c.lineTo(toX(lo), toY(0));
      c.closePath();
      c.fillStyle = `rgba(37,99,235,${alpha})`;
      c.fill();
    });

    // curve
    c.beginPath();
    const steps = 200;
    for (let i=0; i<=steps; i++) {
      const x = xMin + (xMax-xMin)*i/steps;
      const y = normalPDF(x,mu,sigma);
      i===0 ? c.moveTo(toX(x),toY(y)) : c.lineTo(toX(x),toY(y));
    }
    c.strokeStyle = COLOR.primary;
    c.lineWidth   = 2.5;
    c.stroke();

    // axis
    c.strokeStyle = COLOR.border; c.lineWidth = 1;
    c.beginPath(); c.moveTo(pad,H-pad); c.lineTo(W-pad/2,H-pad); c.stroke();

    // σ tick marks
    [-3,-2,-1,0,1,2,3].forEach(k => {
      const x = toX(mu + k*sigma);
      c.fillStyle = COLOR.muted; c.font='10px system-ui'; c.textAlign='center';
      c.fillText(k===0?'μ':`μ${k>0?'+':''}${k}σ`, x, H-pad+14);
      c.strokeStyle=COLOR.border; c.lineWidth=1;
      c.beginPath(); c.moveTo(x,H-pad); c.lineTo(x,H-pad+4); c.stroke();
    });

    // empirical rule label
    c.fillStyle=COLOR.text; c.font='bold 11px system-ui'; c.textAlign='left';
    c.fillText(`μ = ${mu}   σ = ${sigma}`, pad, 14);
    c.fillStyle=COLOR.muted; c.font='10px system-ui';
    c.fillText('68% within ±1σ   95% within ±2σ   99.7% within ±3σ', pad, 28);
  }

  [muId, sigmaId].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', draw);
  });
  window.addEventListener('resize', draw);
  draw();
}

/* ============================================================
   3. BOXPLOT VISUALIZER  (Unit 1)
   Usage: boxplotViz('canvas-id', 'input-id')
   ============================================================ */
function boxplotViz(canvasId, inputId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const c = canvas.getContext('2d');

  function parseData(raw){ return raw.split(/[\s,;]+/).map(Number).filter(n=>!isNaN(n)); }
  function quartile(sorted, q) {
    const pos = (sorted.length-1)*q;
    const lo  = Math.floor(pos), hi = Math.ceil(pos);
    return sorted[lo] + (pos-lo)*(sorted[hi]-sorted[lo]);
  }

  function draw(data) {
    const W = canvas.width = canvas.offsetWidth || 600;
    const H = canvas.height = 140;
    c.clearRect(0,0,W,H);
    if (data.length < 4) {
      c.fillStyle=COLOR.muted; c.font='13px system-ui'; c.textAlign='center';
      c.fillText('Enter at least 4 values', W/2, H/2); return;
    }
    const sorted = [...data].sort((a,b)=>a-b);
    const q1 = quartile(sorted,.25), med=quartile(sorted,.5), q3=quartile(sorted,.75);
    const iqr = q3-q1;
    const lo_fence = q1 - 1.5*iqr, hi_fence = q3 + 1.5*iqr;
    const whisker_lo = sorted.find(v=>v>=lo_fence) ?? sorted[0];
    const whisker_hi = [...sorted].reverse().find(v=>v<=hi_fence) ?? sorted[sorted.length-1];
    const outliers   = sorted.filter(v=>v<lo_fence||v>hi_fence);

    const min = sorted[0], max = sorted[sorted.length-1];
    const span = max - min || 1;
    const pad  = 40;
    const toX  = v => pad + (v - (min-span*.1)) / (span*1.2) * (W - pad*2);
    const midY = H/2;
    const boxH = 32;

    // whiskers
    c.strokeStyle=COLOR.primary; c.lineWidth=2;
    [[whisker_lo,q1],[q3,whisker_hi]].forEach(([a,b])=>{
      c.beginPath(); c.moveTo(toX(a),midY); c.lineTo(toX(b),midY); c.stroke();
      [a,b].forEach(v=>{ c.beginPath(); c.moveTo(toX(v),midY-8); c.lineTo(toX(v),midY+8); c.stroke(); });
    });
    // box
    c.fillStyle=COLOR.primary20; c.strokeStyle=COLOR.primary; c.lineWidth=2;
    c.fillRect(toX(q1),midY-boxH/2,toX(q3)-toX(q1),boxH);
    c.strokeRect(toX(q1),midY-boxH/2,toX(q3)-toX(q1),boxH);
    // median
    c.strokeStyle='#1d4ed8'; c.lineWidth=2.5;
    c.beginPath(); c.moveTo(toX(med),midY-boxH/2); c.lineTo(toX(med),midY+boxH/2); c.stroke();
    // outliers
    outliers.forEach(v=>{
      c.fillStyle=COLOR.warn;
      c.beginPath(); c.arc(toX(v),midY,5,0,Math.PI*2); c.fill();
    });
    // labels
    c.fillStyle=COLOR.text; c.font='10px system-ui'; c.textAlign='center';
    [[whisker_lo,'Min*'],[q1,'Q1'],[med,'Med'],[q3,'Q3'],[whisker_hi,'Max*']].forEach(([v,l])=>{
      c.fillStyle=COLOR.muted; c.fillText(l,toX(v),midY-boxH/2-6);
      c.fillStyle=COLOR.text;  c.fillText(round(v,1),toX(v),midY+boxH/2+14);
    });
    // stats
    c.fillStyle=COLOR.text; c.font='bold 11px system-ui'; c.textAlign='left';
    c.fillText(`IQR=${round(iqr,2)}  Outlier fences: [${round(lo_fence,2)}, ${round(hi_fence,2)}]  Outliers: ${outliers.length}`, pad, 16);
  }

  const inp = document.getElementById(inputId);
  if (inp) {
    inp.addEventListener('input', () => draw(parseData(inp.value)));
    draw(parseData(inp.value));
  }
}

/* ============================================================
   4. SCATTER PLOT + REGRESSION  (Unit 2)
   Usage: scatterRegression('canvas-id')
   — click canvas to add points, button to clear
   ============================================================ */
function scatterRegression(canvasId, clearBtnId, outputId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const c = canvas.getContext('2d');
  let pts = [];

  function lsrl(pts) {
    if (pts.length < 2) return null;
    const n  = pts.length;
    const mx = pts.reduce((s,p)=>s+p.x,0)/n;
    const my = pts.reduce((s,p)=>s+p.y,0)/n;
    const sx = Math.sqrt(pts.reduce((s,p)=>s+(p.x-mx)**2,0)/(n-1));
    const sy = Math.sqrt(pts.reduce((s,p)=>s+(p.y-my)**2,0)/(n-1));
    if (!sx||!sy) return null;
    const r  = pts.reduce((s,p)=>s+(p.x-mx)*(p.y-my),0)/((n-1)*sx*sy);
    const b  = r * sy/sx;
    const a  = my - b*mx;
    return { b, a, r, sx, sy, mx, my };
  }

  function draw() {
    const W = canvas.width  = canvas.offsetWidth || 500;
    const H = canvas.height = 300;
    c.clearRect(0,0,W,H);
    const pad = 36;
    if (pts.length === 0) {
      c.fillStyle=COLOR.muted; c.font='13px system-ui'; c.textAlign='center';
      c.fillText('Click to add data points', W/2, H/2); return;
    }
    const xs=pts.map(p=>p.x), ys=pts.map(p=>p.y);
    const xMin=Math.min(...xs),xMax=Math.max(...xs);
    const yMin=Math.min(...ys),yMax=Math.max(...ys);
    const xR=xMax-xMin||1, yR=yMax-yMin||1;
    const toX=v=>pad+(v-(xMin-xR*.15))/(xR*1.3)*(W-pad*2);
    const toY=v=>(H-pad)-(v-(yMin-yR*.15))/(yR*1.3)*(H-pad*1.5);

    // axes
    c.strokeStyle=COLOR.border; c.lineWidth=1;
    c.beginPath(); c.moveTo(pad,H-pad); c.lineTo(W-pad/2,H-pad); c.stroke();
    c.beginPath(); c.moveTo(pad,pad/2); c.lineTo(pad,H-pad); c.stroke();

    // points
    pts.forEach(p => {
      c.fillStyle=COLOR.primary;
      c.beginPath(); c.arc(toX(p.x),toY(p.y),5,0,Math.PI*2); c.fill();
    });

    // regression line
    const reg = lsrl(pts);
    if (reg) {
      const x0=xMin-xR*.15, x1=xMax+xR*.15;
      c.strokeStyle=COLOR.warn; c.lineWidth=2;
      c.beginPath(); c.moveTo(toX(x0),toY(reg.a+reg.b*x0)); c.lineTo(toX(x1),toY(reg.a+reg.b*x1)); c.stroke();

      // output
      const out = document.getElementById(outputId);
      if (out) out.innerHTML =
        `<strong>ŷ = ${round(reg.a,3)} + ${round(reg.b,3)}x</strong>&nbsp;&nbsp;|&nbsp;&nbsp;
         r = ${round(reg.r,4)}&nbsp;&nbsp;|&nbsp;&nbsp;r² = ${round(reg.r**2,4)}`;
    }
  }

  canvas.addEventListener('click', e => {
    const W=canvas.offsetWidth, H=canvas.offsetHeight;
    const rect=canvas.getBoundingClientRect();
    const px=e.clientX-rect.left, py=e.clientY-rect.top;
    // convert from pixel to "data" (we'll just store pixel coords for simplicity)
    const x=Math.round(px/W*100), y=Math.round((1-py/H)*100);
    pts.push({x,y}); draw();
  });

  const cb = document.getElementById(clearBtnId);
  if (cb) cb.addEventListener('click', ()=>{ pts=[]; draw(); const out=document.getElementById(outputId); if(out) out.innerHTML=''; });

  window.addEventListener('resize', draw);
  draw();
}

/* ============================================================
   5. SAMPLING SIMULATOR  (Unit 5)
   Usage: samplingSimulator('canvas-id','n-slider','runs-btn','n-val-id','output-id')
   ============================================================ */
function samplingSimulator(canvasId, nSliderId, runBtnId, nValId, outputId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const c = canvas.getContext('2d');
  let means = [];
  // Population: right-skewed (exponential-like)
  function popSample(n) {
    const a=[]; for(let i=0;i<n;i++) a.push(-Math.log(1-Math.random())*10+20); return a;
  }

  function sampleMean(n) {
    const s=popSample(n); return s.reduce((a,b)=>a+b,0)/n;
  }

  function drawHist(data) {
    const W = canvas.width  = canvas.offsetWidth || 560;
    const H = canvas.height = 200;
    c.clearRect(0,0,W,H);
    if (!data.length) { c.fillStyle=COLOR.muted; c.font='13px system-ui'; c.textAlign='center'; c.fillText('Click "Take Samples" to simulate', W/2, H/2); return; }
    const mn=Math.min(...data), mx=Math.max(...data);
    const bins=20; const bw=(mx-mn)/bins||1;
    const freq=Array(bins).fill(0);
    data.forEach(v=>{ let i=Math.floor((v-mn)/bw); if(i>=bins)i=bins-1; freq[i]++; });
    const maxF=Math.max(...freq)||1;
    const pad=36;
    const toX=v=>pad+(v-mn)/(mx-mn+bw)*(W-pad*1.5);
    const toY=v=>(H-pad)-v/maxF*(H-pad*1.5);
    freq.forEach((f,i)=>{
      const x0=toX(mn+i*bw), x1=toX(mn+(i+1)*bw);
      c.fillStyle=COLOR.primary20; c.strokeStyle=COLOR.primary; c.lineWidth=1;
      c.fillRect(x0+1,toY(f),x1-x0-2,(H-pad)-toY(f));
      c.strokeRect(x0+1,toY(f),x1-x0-2,(H-pad)-toY(f));
    });
    // mean line
    const m=data.reduce((a,b)=>a+b,0)/data.length;
    c.strokeStyle=COLOR.warn; c.lineWidth=2; c.setLineDash([4,3]);
    c.beginPath(); c.moveTo(toX(m),pad/2); c.lineTo(toX(m),H-pad); c.stroke();
    c.setLineDash([]);
    // axis
    c.strokeStyle=COLOR.border; c.lineWidth=1;
    c.beginPath(); c.moveTo(pad,H-pad); c.lineTo(W-pad/2,H-pad); c.stroke();
    c.fillStyle=COLOR.muted; c.font='10px system-ui'; c.textAlign='center';
    c.fillText(round(mn,1),pad,H-pad+14);
    c.fillText(round(mx,1),W-pad/2,H-pad+14);
    const out=document.getElementById(outputId);
    const sd=Math.sqrt(data.reduce((s,v)=>s+(v-m)**2,0)/data.length);
    if(out) out.innerHTML=`<strong>Samples taken:</strong> ${data.length}&nbsp;&nbsp;<strong>Mean of x̄:</strong> ${round(m,3)}&nbsp;&nbsp;<strong>SD of x̄:</strong> ${round(sd,3)}`;
  }

  const nSlider = document.getElementById(nSliderId);
  const nVal    = document.getElementById(nValId);
  if (nSlider && nVal) nSlider.addEventListener('input', ()=>{ nVal.textContent=nSlider.value; });

  const runBtn = document.getElementById(runBtnId);
  if (runBtn) runBtn.addEventListener('click', ()=>{
    const n = parseInt(nSlider?.value ?? 30);
    for(let i=0;i<200;i++) means.push(sampleMean(n));
    drawHist(means);
  });

  const resetBtn = document.getElementById(runBtnId+'_reset');
  if (resetBtn) resetBtn.addEventListener('click', ()=>{ means=[]; drawHist([]); });

  window.addEventListener('resize', ()=>drawHist(means));
  drawHist(means);
}

/* ============================================================
   6. CONFIDENCE INTERVAL VISUALIZER  (Unit 6/7)
   Usage: ciVisualizer('canvas-id', 'run-btn-id', 'level-slider-id', 'output-id')
   ============================================================ */
function ciVisualizer(canvasId, runBtnId, levelId, levelValId, outputId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const c = canvas.getContext('2d');
  const TRUE_P = 0.5;

  function zStar(level) {
    const z = { 90:1.645, 95:1.960, 99:2.576 };
    return z[level] || 1.96;
  }

  function buildCI(n, level) {
    let count=0; const arr=[];
    for(let i=0;i<n;i++) count+=(Math.random()<TRUE_P?1:0);
    const phat=count/n;
    const se=Math.sqrt(phat*(1-phat)/n);
    const z=zStar(level);
    const lo=phat-z*se, hi=phat+z*se;
    return { lo, hi, captures: lo<=TRUE_P&&TRUE_P<=hi };
  }

  let intervals = [];

  function draw() {
    const W = canvas.width  = canvas.offsetWidth || 580;
    const H = canvas.height = Math.min(intervals.length*8 + 40, 440);
    c.clearRect(0,0,W,H);
    if (!intervals.length) {
      c.fillStyle=COLOR.muted; c.font='13px system-ui'; c.textAlign='center';
      c.fillText('Click "Generate CIs" to simulate', W/2, 60); return;
    }
    const pad=40;
    const toX=v=>pad+(v-0)/(1-0)*(W-pad*2);

    // TRUE_P line
    c.strokeStyle=COLOR.warn; c.lineWidth=1.5; c.setLineDash([4,3]);
    c.beginPath(); c.moveTo(toX(TRUE_P),0); c.lineTo(toX(TRUE_P),H-10); c.stroke();
    c.setLineDash([]);

    const rowH = (H-30) / intervals.length;
    let hits=0;
    intervals.forEach((ci,i) => {
      const y=10+i*rowH+rowH/2;
      const clr=ci.captures?COLOR.primary:COLOR.error;
      if(ci.captures) hits++;
      c.strokeStyle=clr; c.lineWidth=1.5;
      c.beginPath(); c.moveTo(toX(Math.max(0,ci.lo)),y); c.lineTo(toX(Math.min(1,ci.hi)),y); c.stroke();
      c.fillStyle=clr;
      c.beginPath(); c.arc(toX((ci.lo+ci.hi)/2),y,2,0,Math.PI*2); c.fill();
    });

    const out=document.getElementById(outputId);
    if(out) out.innerHTML=`<strong>${hits}/${intervals.length}</strong> intervals captured the true proportion (${round(hits/intervals.length*100,1)}%)`;
  }

  const lvl=document.getElementById(levelId);
  const lvlVal=document.getElementById(levelValId);
  if(lvl&&lvlVal){ lvl.addEventListener('input',()=>lvlVal.textContent=lvl.value+'%'); }

  const runBtn=document.getElementById(runBtnId);
  if(runBtn) runBtn.addEventListener('click',()=>{
    const level=parseInt(lvl?.value??95);
    intervals=[];
    for(let i=0;i<50;i++) intervals.push(buildCI(40,level));
    draw();
  });

  window.addEventListener('resize',draw);
  draw();
}

/* ============================================================
   7. BINOMIAL DISTRIBUTION EXPLORER  (Unit 4)
   Usage: binomialExplorer('canvas-id', 'n-id', 'p-id', ...)
   ============================================================ */
function binomialExplorer(canvasId, nId, pId, nValId, pValId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const c = canvas.getContext('2d');

  function binom(n,k){ let r=1; for(let i=0;i<k;i++) r=r*(n-i)/(i+1); return r; }
  function binomPMF(n,k,p){ return binom(n,k)*p**k*(1-p)**(n-k); }

  function draw() {
    const W = canvas.width = canvas.offsetWidth || 580;
    const H = canvas.height = 220;
    const n=parseInt(document.getElementById(nId)?.value??10);
    const p=parseFloat(document.getElementById(pId)?.value??0.5);
    if(document.getElementById(nValId)) document.getElementById(nValId).textContent=n;
    if(document.getElementById(pValId)) document.getElementById(pValId).textContent=round(p,2);

    const probs=Array.from({length:n+1},(_,k)=>({k,prob:binomPMF(n,k,p)}));
    const maxP=Math.max(...probs.map(d=>d.prob));
    const pad=40; const bw=(W-pad*2)/(n+1);
    c.clearRect(0,0,W,H);

    const toY=v=>(H-pad)-v/maxP*(H-pad*1.5);
    const mean=n*p, sd=Math.sqrt(n*p*(1-p));

    probs.forEach(({k,prob})=>{
      const x=pad+k*bw;
      c.fillStyle=COLOR.primary20; c.strokeStyle=COLOR.primary; c.lineWidth=1.5;
      c.fillRect(x+2,toY(prob),bw-4,(H-pad)-toY(prob));
      c.strokeRect(x+2,toY(prob),bw-4,(H-pad)-toY(prob));
      if(n<=15){ c.fillStyle=COLOR.muted; c.font='9px system-ui'; c.textAlign='center'; c.fillText(k,x+bw/2,H-pad+13); }
    });

    // axis
    c.strokeStyle=COLOR.border; c.lineWidth=1;
    c.beginPath(); c.moveTo(pad,H-pad); c.lineTo(W-pad/2,H-pad); c.stroke();

    c.fillStyle=COLOR.text; c.font='bold 11px system-ui'; c.textAlign='left';
    c.fillText(`Binomial(n=${n}, p=${round(p,2)})   μ=${round(mean,2)}   σ=${round(sd,2)}`, pad, 14);
  }

  [nId,pId].forEach(id=>{ const el=document.getElementById(id); if(el) el.addEventListener('input',draw); });
  window.addEventListener('resize',draw);
  draw();
}
