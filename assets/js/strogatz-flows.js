(() => {
  "use strict";

  const horizon = 8;
  const models = {
    sine: {
      domain: [-6.65, 6.65],
      speedRange: [-1.18, 1.18],
      ticks: [-6, -3, 0, 3, 6],
      initial: 0.785,
      speed: Math.sin,
      roots: [-2, -1, 0, 1, 2].map((k) => [k * Math.PI, k % 2 ? "stable" : "unstable"]),
      solution(x, t) {
        const center = 2 * Math.PI * Math.round(x / (2 * Math.PI));
        return center + 2 * Math.atan(Math.tan((x - center) / 2) * Math.exp(t));
      },
    },
    logistic: {
      domain: [0, 1.8],
      speedRange: [-1.55, 0.4],
      ticks: [0, 0.5, 1, 1.5],
      initial: 0.1,
      speed: (x) => x * (1 - x),
      roots: [
        [0, "unstable"],
        [1, "stable"],
      ],
      solution: (x, t) => x / (x + (1 - x) * Math.exp(-t)),
    },
    well: {
      domain: [-1.55, 1.55],
      speedRange: [-2.35, 2.35],
      ticks: [-1.5, -1, 0, 1, 1.5],
      initial: 0.35,
      speed: (x) => x - x ** 3,
      potential: (x) => x ** 4 / 4 - x ** 2 / 2,
      potentialRange: [-0.33, 0.3],
      roots: [
        [-1, "stable"],
        [0, "unstable"],
        [1, "stable"],
      ],
      solution(x, t) {
        const decay = Math.exp(-2 * t);
        return x / Math.sqrt(decay + x * x * (1 - decay));
      },
    },
    square: {
      domain: [-1.7, 1.7],
      speedRange: [-0.22, 3.15],
      ticks: [-1.5, -1, 0, 1, 1.5],
      initial: -1,
      speed: (x) => x ** 2,
      roots: [[0, "half"]],
      singularity: (x) => (x > 0 ? 1 / x : Infinity),
      solution: (x, t) => x / (1 - x * t),
    },
  };

  const colors = ["bg", "grid", "muted", "axis", "flow", "marker", "heun", "rk4"];
  const palette = (element) => {
    const style = getComputedStyle(element);
    return Object.fromEntries(colors.map((name) => [name, style.getPropertyValue("--strogatz-" + name).trim()]));
  };

  function line(ctx, x1, y1, x2, y2, color, width = 1, dash = []) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function dot(ctx, x, y, radius, fill, stroke = fill) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }

  function arrow(ctx, x, y, direction, color) {
    const tail = x - 9 * direction;
    const tip = x + 9 * direction;
    line(ctx, tail, y, tip, y, color, 1.6);
    line(ctx, tip - 5 * direction, y - 4, tip, y, color, 1.6);
    line(ctx, tip - 5 * direction, y + 4, tip, y, color, 1.6);
  }

  function curve(ctx, points, horizontal, vertical, color, width = 2, dash = []) {
    ctx.beginPath();
    for (const [x, y] of points) {
      ctx.lineTo(horizontal(x), vertical(y));
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineJoin = "round";
    ctx.setLineDash(dash);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function samples(from, to, fn, count = 240) {
    return Array.from({ length: count + 1 }, (_, index) => {
      const x = from + ((to - from) * index) / count;
      return [x, fn(x)];
    });
  }

  function plot(canvas, xDomain, yDomain, xTicks, yTicks, theme, phaseLine = false) {
    const { width, height } = canvas.getBoundingClientRect();
    if (width < 80 || height < 65) return null;

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    const ctx = canvas.getContext("2d");
    ctx.scale(canvas.width / width, canvas.height / height);

    const box = { left: 35, right: width - 14, top: 9, bottom: height - (phaseLine ? 42 : 24) };
    const [xmin, xmax] = xDomain;
    const [ymin, ymax] = yDomain;
    const horizontal = (x) => box.left + ((x - xmin) / (xmax - xmin)) * (box.right - box.left);
    const vertical = (y) => box.bottom - ((y - ymin) / (ymax - ymin)) * (box.bottom - box.top);
    ctx.font = "12px system-ui, sans-serif";
    ctx.fillStyle = theme.muted;
    ctx.textAlign = "center";
    for (const t of xTicks) {
      const x = horizontal(t);
      line(ctx, x, box.top, x, box.bottom, theme.grid);
      ctx.fillText(String(t), x, height - 4);
    }
    ctx.textAlign = "right";
    for (const t of yTicks) {
      const y = vertical(t);
      line(ctx, box.left, y, box.right, y, t === 0 ? theme.axis : theme.grid);
      ctx.fillText(String(t), box.left - 6, y + 4);
    }
    line(ctx, box.left, box.top, box.left, box.bottom, theme.axis);
    line(ctx, box.left, box.bottom, box.right, box.bottom, theme.axis);
    return { ctx, box, horizontal, vertical, width, height };
  }

  function clip(chart) {
    const { ctx, box } = chart;
    ctx.save();
    ctx.beginPath();
    ctx.rect(box.left, box.top, box.right - box.left, box.bottom - box.top);
    ctx.clip();
  }

  function ticksWithin([min, max]) {
    const span = max - min;
    const step = span > 6 ? 2 : span > 3.5 ? 1 : span > 0.8 ? 0.5 : 0.2;
    return Array.from({ length: Math.floor(max / step) - Math.ceil(min / step) + 1 }, (_, index) =>
      Number(((Math.ceil(min / step) + index) * step).toFixed(2))
    );
  }

  function setupFlow(lab) {
    const query = (selector) => lab.querySelector(selector);
    const phaseCanvas = query("[data-phase-chart]");
    const trajectoryCanvas = query("[data-trajectory-chart]");
    const initialInput = query("#strogatz-initial");
    const timeInput = query("#strogatz-time");
    const potentialInput = query("[data-potential]");
    const playButton = query("[data-play]");
    const xOutput = query("[data-state-value]");
    let model = models.sine;
    let initial = model.initial;
    let time = 0;
    let frame = null;
    let lastTime = null;
    let phaseGeometry = null;
    let speedSamples = [];
    let timeSamples = [];
    let blowUp = Infinity;
    let equilibrium = false;

    const state = (t) => {
      if (t >= blowUp) return null;
      if (equilibrium || t === 0) return initial;
      return model.solution(initial, t);
    };

    function drawPhase(theme, current) {
      const potential = Boolean(model.potential && potentialInput.checked);
      const range = potential ? model.potentialRange : model.speedRange;
      const chart = plot(phaseCanvas, model.domain, range, model.ticks, ticksWithin(range), theme, true);
      if (!chart) return;

      const { ctx, box, horizontal, vertical } = chart;
      phaseGeometry = box;
      const phaseY = chart.height - 25;
      const fn = potential ? model.potential : model.speed;
      clip(chart);
      curve(ctx, speedSamples, horizontal, vertical, theme.flow, 2.2);
      if (current !== null && current >= model.domain[0] && current <= model.domain[1]) {
        line(ctx, horizontal(current), box.bottom, horizontal(current), vertical(fn(current)), theme.marker, 1, [3, 3]);
        dot(ctx, horizontal(current), vertical(fn(current)), 4.5, theme.marker);
      }
      ctx.restore();

      line(ctx, box.left, phaseY, box.right, phaseY, theme.axis, 1.1);
      const boundaries = [model.domain[0], ...model.roots.map(([x]) => x), model.domain[1]];
      for (let i = 1; i < boundaries.length; i += 1) {
        const mid = (boundaries[i - 1] + boundaries[i]) / 2;
        if (horizontal(boundaries[i]) - horizontal(boundaries[i - 1]) > 23) {
          arrow(ctx, horizontal(mid), phaseY, Math.sign(model.speed(mid)), theme.axis);
        }
      }

      for (const [root, type] of model.roots) {
        const x = horizontal(root);
        dot(ctx, x, phaseY, 4.2, type === "stable" ? theme.flow : theme.bg, theme.flow);
        if (type === "half") {
          ctx.beginPath();
          ctx.arc(x, phaseY, 4, Math.PI / 2, (3 * Math.PI) / 2);
          ctx.fillStyle = theme.flow;
          ctx.fill();
        }
      }
      if (current !== null && current >= model.domain[0] && current <= model.domain[1]) {
        dot(ctx, horizontal(current), phaseY, 5.5, theme.marker, theme.bg);
      }
    }

    function drawTrajectory(theme, current) {
      const chart = plot(trajectoryCanvas, [0, horizon], model.domain, [0, 2, 4, 6, 8], model.ticks, theme);
      if (!chart) return;
      const { ctx, box, horizontal, vertical } = chart;
      clip(chart);
      for (const [root] of model.roots) {
        line(ctx, box.left, vertical(root), box.right, vertical(root), theme.axis, 0.65, [4, 5]);
      }
      if (blowUp <= horizon) {
        line(ctx, horizontal(blowUp), box.top, horizontal(blowUp), box.bottom, theme.marker, 1.3, [4, 4]);
      }
      curve(ctx, timeSamples, horizontal, vertical, theme.flow, 2.2);
      line(ctx, horizontal(time), box.top, horizontal(time), box.bottom, theme.marker, 1);
      ctx.restore();
      if (current !== null && current >= model.domain[0] && current <= model.domain[1]) {
        dot(ctx, horizontal(time), vertical(current), 4.5, theme.marker, theme.bg);
      }
    }

    function draw() {
      const theme = palette(lab);
      const current = state(time);
      drawPhase(theme, current);
      drawTrajectory(theme, current);
      query("[data-time-value]").value = time.toFixed(2);
      xOutput.value = current === null ? "유한 시간 발산" : current.toFixed(3);
    }

    function syncSamples() {
      const potential = model.potential && potentialInput.checked;
      speedSamples = samples(...model.domain, potential ? model.potential : model.speed);
      const end = blowUp <= horizon ? blowUp * (1 - 0.0001) : horizon;
      timeSamples = samples(0, end, state);
    }

    function describe() {
      if (equilibrium) return "고정점에서 시작해 같은 위치에 머문다.";
      if (blowUp < Infinity) return "오른쪽으로 움직이며 유한 시간에 발산한다. 발산 시각 " + blowUp.toFixed(2);
      const direction = model.speed(initial) > 0 ? "오른쪽" : "왼쪽";
      return model === models.square ? "왼쪽에서 출발해 오른쪽으로 움직이며 원점으로 접근한다." : direction + "의 안정점을 향한다.";
    }

    function stop() {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      lastTime = null;
      playButton.textContent = "재생";
    }

    function setInitial(value) {
      stop();
      initial = value;
      equilibrium = model.roots.some(([point]) => point === value);
      blowUp = model.singularity?.(value) ?? Infinity;
      initialInput.value = String(value);
      initialInput.setAttribute("aria-valuetext", initial.toFixed(3) + (equilibrium ? " 고정점" : ""));
      query("[data-initial-value]").value = initial.toFixed(3);
      time = 0;
      timeInput.value = "0";
      query("[data-flow-status]").textContent = describe();
      syncSamples();
      draw();
    }

    function setPotential() {
      const enabled = Boolean(model.potential && potentialInput.checked);
      query("[data-phase-label]").hidden = enabled;
      query("[data-potential-label]").hidden = !enabled;
      phaseCanvas.setAttribute("aria-label", (enabled ? "퍼텐셜" : "속도 함수") + " 그래프와 위상선의 이동 방향, 고정점, 현재 위치");
      syncSamples();
      draw();
    }

    function select(name) {
      model = models[name];
      initialInput.min = String(model.domain[0]);
      initialInput.max = String(model.domain[1]);
      for (const button of lab.querySelectorAll("[data-model]")) {
        button.setAttribute("aria-pressed", String(button.dataset.model === name));
      }
      for (const eq of lab.querySelectorAll("[data-equation]")) eq.hidden = eq.dataset.equation !== name;
      query("[data-potential-option]").hidden = !model.potential;
      potentialInput.checked = false;
      setInitial(model.initial);
      setPotential();
    }

    function animate(now) {
      const end = Math.min(horizon, blowUp);
      if (lastTime !== null) time = Math.min(end, time + (now - lastTime) / 1000);
      lastTime = now;
      timeInput.value = String(time);
      draw();
      if (time >= end) stop();
      else frame = requestAnimationFrame(animate);
    }

    for (const button of lab.querySelectorAll("[data-model]")) {
      button.addEventListener("click", () => select(button.dataset.model));
    }
    initialInput.addEventListener("input", () => setInitial(initialInput.valueAsNumber));
    timeInput.addEventListener("input", () => {
      stop();
      time = timeInput.valueAsNumber;
      draw();
    });
    phaseCanvas.addEventListener("click", (event) => {
      if (!phaseGeometry) return;
      const { left, right } = phaseGeometry;
      const [min, max] = model.domain;
      const fraction = Math.max(0, Math.min(1, (event.clientX - phaseCanvas.getBoundingClientRect().left - left) / (right - left)));
      const value = min + fraction * (max - min);
      const threshold = (8 * (max - min)) / (right - left);
      const rootsByDistance = [...model.roots].sort(([a], [b]) => Math.abs(value - a) - Math.abs(value - b));
      const [closest] = rootsByDistance[0];
      setInitial(Math.abs(value - closest) < threshold ? closest : Number(value.toFixed(3)));
    });
    potentialInput.addEventListener("change", setPotential);
    playButton.addEventListener("click", () => {
      if (frame !== null) {
        stop();
        return;
      }
      if (time >= Math.min(horizon, blowUp)) time = 0;
      playButton.textContent = "일시정지";
      frame = requestAnimationFrame(animate);
    });
    query("[data-reset]").addEventListener("click", () => setInitial(model.initial));

    select("sine");
    new ResizeObserver(draw).observe(phaseCanvas);
    return draw;
  }

  const methods = {
    euler: {
      label: "오일러",
      color: "marker",
      dash: [],
      advance: (x, h, f) => x + h * f(x),
    },
    heun: {
      label: "개선 오일러",
      color: "heun",
      dash: [2, 4],
      advance: (x, h, f) => x + (h / 2) * (f(x) + f(x + h * f(x))),
    },
    rk4: {
      label: "RK4",
      color: "rk4",
      dash: [6, 3],
      advance(x, h, f) {
        const a = f(x);
        const b = f(x + (h * a) / 2);
        const c = f(x + (h * b) / 2);
        const d = f(x + h * c);
        return x + (h / 6) * (a + 2 * b + 2 * c + d);
      },
    },
  };

  function setupNumerics(lab) {
    const canvas = lab.querySelector("[data-numeric-chart]");
    const stepInput = lab.querySelector("#strogatz-step");
    const toggles = [...lab.querySelectorAll("[data-method]")];
    const exact = (t) => Math.exp(-t);
    const speed = (x) => -x;
    const exactSamples = samples(0, horizon, exact);

    function draw() {
      const h = stepInput.valueAsNumber;
      const theme = palette(lab);
      const enabled = toggles.filter((toggle) => toggle.checked).map((toggle) => methods[toggle.dataset.method]);
      const series = enabled.map((method) => {
        const points = [[0, 1]];
        let x = 1;
        let error = 0;
        for (let n = 1; n <= Math.floor(horizon / h + 1e-9); n += 1) {
          const t = n * h;
          x = method.advance(x, h, speed);
          points.push([t, x]);
          error = Math.max(error, Math.abs(x - exact(t)));
        }
        return { method, points, error };
      });

      const values = series.flatMap(({ points }) => points.map(([, x]) => x));
      const range = [Math.min(-0.2, ...values) - 0.12, Math.max(1, ...values) + 0.12];
      const chart = plot(canvas, [0, horizon], range, [0, 2, 4, 6, 8], ticksWithin(range), theme);
      if (chart) {
        const { ctx, horizontal, vertical } = chart;
        clip(chart);
        curve(ctx, exactSamples, horizontal, vertical, theme.flow, 2.35);
        for (const { method, points } of series) {
          curve(ctx, points, horizontal, vertical, theme[method.color], 1.75, method.dash);
          for (const [t, x] of points) dot(ctx, horizontal(t), vertical(x), h < 0.2 ? 1.2 : 2.5, theme.bg, theme[method.color]);
        }
        ctx.restore();
      }

      let eulerStatus;
      if (h < 1) eulerStatus = "오일러 수치해가 양수에서 단조롭게 감소한다.";
      else if (h === 1) eulerStatus = "오일러 수치해가 첫 스텝에서 평형에 도달한다.";
      else if (h < 2) eulerStatus = "오일러 수치해가 평형을 넘나들며 감쇠한다.";
      else if (h === 2) eulerStatus = "오일러 수치해가 부호를 바꾸며 같은 크기를 유지한다.";
      else eulerStatus = "오일러 수치해가 평형을 넘나들며 크기가 커진다.";

      lab.querySelector("[data-step-value]").value = h.toFixed(2);
      lab.querySelector("[data-numeric-status]").textContent = toggles[0].checked ? eulerStatus : "선택한 수치해를 정확해와 비교한다.";
      lab.querySelector("[data-errors]").value =
        series.map(({ method, error }) => method.label + " " + error.toPrecision(3)).join(" · ") || "선택된 방법 없음";
    }

    stepInput.addEventListener("input", draw);
    toggles.forEach((toggle) => toggle.addEventListener("change", draw));
    new ResizeObserver(draw).observe(canvas);
    draw();
    return draw;
  }

  const redraw = [];
  const phaseLab = document.querySelector("[data-flow-lab]");
  const numericLab = document.querySelector("[data-numeric-lab]");
  if (phaseLab) redraw.push(setupFlow(phaseLab));
  if (numericLab) redraw.push(setupNumerics(numericLab));
  if (redraw.length > 0) {
    new MutationObserver(() => redraw.forEach((draw) => draw())).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
  }
})();
