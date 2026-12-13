(() => {
  const lab = document.querySelector("[data-bifurcation-lab]");
  if (!lab) return;
  const model = lab.querySelector("[data-model]");
  const slider = lab.querySelector("[data-slider]");
  const rOut = lab.querySelector("[data-r]");
  const plot = lab.querySelector("[data-plot]");
  const status = lab.querySelector("[data-status]");
  const budR = lab.querySelector("[data-bud-r]");
  const budK = lab.querySelector("[data-bud-k]");
  const brOut = lab.querySelector("[data-br]");
  const bkOut = lab.querySelector("[data-bk]");
  const budPlot = lab.querySelector("[data-budworm-plot]");
  const budStatus = lab.querySelector("[data-bud-status]");
  const themes = { stable: "#16a34a", unstable: "#dc2626", neutral: "#d97706", curve: "#64748b", growth: "#2563eb", prey: "#d97706" };

  function prep(canvas) {
    const width = canvas.clientWidth || 680;
    const height = Math.round(width * Number(canvas.getAttribute("height")) / Number(canvas.getAttribute("width")));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, width, height };
  }
  function axis(ctx, w, h, x0, x1, y0, y1) {
    const left = 40, top = 12, right = w - 17, bottom = h - 30;
    const sx = x => left + (x - x0) / (x1 - x0) * (right - left);
    const sy = y => bottom - (y - y0) / (y1 - y0) * (bottom - top);
    const fg = getComputedStyle(document.body).color || "#64748b";
    ctx.strokeStyle = fg; ctx.globalAlpha = .36; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(left, sy(Math.max(y0, Math.min(y1, 0)))); ctx.lineTo(right, sy(Math.max(y0, Math.min(y1, 0)))); ctx.moveTo(sx(Math.max(x0, Math.min(x1, 0))), top); ctx.lineTo(sx(Math.max(x0, Math.min(x1, 0))), bottom); ctx.stroke(); ctx.globalAlpha = 1;
    ctx.fillStyle = fg; ctx.font = "12px system-ui";
    ctx.fillText("x", right - 4, Math.min(bottom - 4, sy(0) - 7));
    ctx.fillText("x′", left + 7, top + 12);
    return { sx, sy, top, bottom, left, right };
  }
  function polyline(ctx, fn, sx, sy, xMin, xMax, samples, color) {
    ctx.beginPath();
    for (let i = 0; i <= samples; ++i) {
      const x = xMin + (xMax-xMin)*i/samples, y=fn(x);
      if (i === 0) ctx.moveTo(sx(x), sy(y)); else ctx.lineTo(sx(x),sy(y));
    }
    ctx.strokeStyle=color;ctx.lineWidth=2.5;ctx.stroke();
  }
  function roots(fn, lo, hi, samples = 1600) {
    const a=[];
    let prev=lo, pv=fn(prev);
    for(let i=1;i<=samples;i++){
      const x=lo+(hi-lo)*i/samples, v=fn(x);
      if(pv*v<0){
        let l=prev,u=x,fl=pv;
        for(let j=0;j<36;j++){const m=(l+u)/2,fm=fn(m);if(fl*fm<=0)u=m;else{l=m;fl=fm;}}
        const val=(l+u)/2;
        if(!a.length||Math.abs(a[a.length-1]-val)>1e-5)a.push(val);
      }
      prev=x;pv=v;
    }
    return a;
  }
  // The normal forms have closed-form roots; sign scans miss grid-aligned and even-multiplicity roots.
  function normalFormRoots(kind, r, min, max) {
    const symmetric = y => y > 0 ? [-Math.sqrt(y), Math.sqrt(y)] : y === 0 ? [0] : [];
    let candidates;
    switch (kind) {
      case "saddle":
        candidates = symmetric(r);
        break;
      case "transcritical":
        candidates = [0, r];
        break;
      case "super":
        candidates = [0, ...symmetric(r)];
        break;
      case "sub": {
        // Nonzero equilibria satisfy y² − y − r = 0, where y = x².
        const discriminant = 1 + 4*r;
        candidates = [0];
        if (discriminant >= 0) {
          const z = Math.sqrt(discriminant);
          candidates.push(...symmetric(-2*r/(1+z)), ...symmetric((1+z)/2));
        }
        break;
      }
      default:
        return [];
    }
    return [...new Set(candidates)].filter(x => x >= min && x <= max).sort((a,b) => a-b);
  }
  function paint() {
    const r=Number(slider.value), kind=model.value;
    rOut.textContent=r.toFixed(2);
    const obj={
      saddle:x=>r-x*x,
      transcritical:x=>r*x-x*x,
      super:x=>r*x-x*x*x,
      sub:x=>r*x+x*x*x-x*x*x*x*x
    };
    const f=obj[kind];
    const {ctx,width,height}=prep(plot);
    ctx.clearRect(0,0,width,height);
    const min=-2,max=2;
    const {sx,sy}=axis(ctx,width,height,min,max,-3.5,3.5);
    polyline(ctx,f,sx,sy,min,max,460,themes.curve);
    const rr=normalFormRoots(kind,r,min,max);
    rr.forEach(x=>{
      const slope=(f(x+1e-4)-f(x-1e-4))/2e-4, degenerate=Math.abs(slope)<1e-3;
      ctx.beginPath();ctx.arc(sx(x),sy(0),6,0,2*Math.PI);
      ctx.fillStyle=degenerate?themes.neutral:slope<0?themes.stable:"#fff";
      ctx.fill();ctx.strokeStyle=degenerate?themes.neutral:slope<0?themes.stable:themes.unstable;
      ctx.lineWidth=2.5;ctx.stroke();
    });
    const list=rr.map(x=>{
      const slope=(f(x+1e-4)-f(x-1e-4))/2e-4;
      return `${x.toFixed(3)} (${Math.abs(slope)<1e-3?"퇴화":slope<0?"안정":"불안정"})`;
    });
    status.textContent=rr.length? `고정점 ${rr.length}개: ${list.join(" · ")}`:"표시 범위에 고정점 없음";
  }
  function paintBudworm(){
    const r=Number(budR.value),k=Number(budK.value);
    brOut.textContent=r.toFixed(2);bkOut.textContent=k.toFixed(1);
    const {ctx,width,height}=prep(budPlot);
    ctx.clearRect(0,0,width,height);
    const yMax=Math.max(.55,r*1.12);
    const {sx,sy}=axis(ctx,width,height,0,k,0,yMax);
    const growth=x=>r*(1-x/k), prey=x=>x/(1+x*x);
    polyline(ctx,growth,sx,sy,0,k,350,themes.growth);
    polyline(ctx,prey,sx,sy,0,k,350,themes.prey);
    let rr=roots(x=>growth(x)-prey(x),1e-5,k,3500);
    rr.forEach(x=>{
      const der=-r/k-(1-x*x)/(1+x*x)**2, stable=der<0;
      ctx.beginPath();ctx.arc(sx(x),sy(prey(x)),6,0,Math.PI*2);
      ctx.fillStyle=stable?themes.stable:"#fff";ctx.fill();
      ctx.strokeStyle=stable?themes.stable:themes.unstable;ctx.lineWidth=2.5;ctx.stroke();
    });
    budStatus.textContent=`양의 평형점 ${rr.length}개: ${rr.map(x=>x.toFixed(3)).join(", ")||"없음"} · 파랑: 성장 직선 · 주황: 포식 곡선`;
  }
  model.addEventListener("change",paint);
  slider.addEventListener("input",paint);
  budR.addEventListener("input",paintBudworm);
  budK.addEventListener("input",paintBudworm);
  window.addEventListener("resize",()=>{paint();paintBudworm()});
  paint();paintBudworm();
})();
