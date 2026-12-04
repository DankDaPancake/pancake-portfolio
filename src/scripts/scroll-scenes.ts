import { watchLazyAsset } from './lazy-assets';

export function initScrollScenes(motion: EventTarget) {
  if (!('IntersectionObserver' in window)) return;
  const motionEnabled = () => document.documentElement.dataset.forceMotion !== 'false';

  function observeScroll(target: Element, draw: () => void, reset: () => void) {
    let nearViewport = false;
    let listening = false;
    let frame = 0;

    function render() {
      frame = 0;
      draw();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(render);
    }

    function updateListeners() {
      const shouldListen = nearViewport && motionEnabled();
      if (shouldListen !== listening) {
        listening = shouldListen;
        if (listening) {
          window.addEventListener('scroll', schedule, { passive: true });
          window.addEventListener('resize', schedule);
        } else {
          window.removeEventListener('scroll', schedule);
          window.removeEventListener('resize', schedule);
          cancelAnimationFrame(frame);
          frame = 0;
        }
      }

      if (listening) schedule();
      if (!motionEnabled()) reset();
    }

    const observer = new IntersectionObserver(([entry]) => {
      const wasListening = listening;
      nearViewport = entry.isIntersecting;
      updateListeners();
      if (wasListening && !listening && motionEnabled()) draw();
    }, { rootMargin: '250px' });

    observer.observe(target);
    motion.addEventListener('change', updateListeners);
  }

  const clamp = (n: number) => Math.max(0, Math.min(1, n));
  const header = document.querySelector('.top-bar')!;

  function sceneProgress(scene: Element, entry = 0.8) {
    const height = window.innerHeight;
    const scroll = window.scrollY;
    const bottom = Math.max(0, document.documentElement.scrollHeight - height);
    const top = scene.getBoundingClientRect().top + scroll;

    // Finish before the top of the artwork reaches the sticky header.
    const finishLine = Math.min(header.getBoundingClientRect().bottom + height * 0.08, height * 0.95);
    const entryLine = Math.max(height * entry, finishLine + 16);
    const end = Math.max(0, Math.min(top - finishLine, bottom));
    const start = Math.max(0, Math.min(top - entryLine, end - height * 0.2));
    return end > start ? clamp((scroll - start) / (end - start)) : 1;
  }

  const diagram = document.querySelector<HTMLElement>('.mini-pipeline-box')!;
  observeScroll(diagram, () => {
    diagram.style.setProperty('--origin-travel', (sceneProgress(diagram) * 120).toFixed(2) + 'px');
  }, () => diagram.style.removeProperty('--origin-travel'));

  const sorter = document.querySelector<HTMLElement>('#stage-sort .illustration-stage')!;
  const loops = new IntersectionObserver(entries => {
    for (const entry of entries) entry.target.toggleAttribute('data-scene-visible', entry.isIntersecting);
  });
  loops.observe(diagram);
  loops.observe(sorter);

  const beans = [...sorter.querySelectorAll<SVGElement>('.conveyor-bean')];
  // Spend half of each bean's trip crossing the scanner (x=284 to x=396).
  function beanX(t: number) {
    if (t < 0.25) return 58 + (284 - 58) * t / 0.25;
    if (t < 0.75) return 284 + (396 - 284) * (t - 0.25) / 0.5;
    return 396 + (622 - 396) * (t - 0.75) / 0.25;
  }

  observeScroll(sorter, () => {
    const progress = sceneProgress(sorter, 0.55);
    let scanning = false;
    beans.forEach((bean, index) => {
      const t = progress * 1.68 - index * 0.17;
      const x = beanX(clamp(t));
      scanning ||= t >= 0.25 && t < 0.75;
      bean.dataset.sortPosition = '';
      bean.dataset.sortResult = t >= 0.75 ? (index === 2 ? 'review' : 'accepted') : '';
      bean.style.setProperty('--sort-x', (x - 44).toFixed(2) + 'px');
      bean.style.opacity = t < 0 || t > 1 ? '0' : '1';
    });
    sorter.style.setProperty('--scanner-opacity', scanning ? '0.58' : '0.22');
    sorter.toggleAttribute('data-scanning', scanning);
  }, () => {
    beans.forEach((bean) => {
      delete bean.dataset.sortPosition;
      delete bean.dataset.sortResult;
      bean.style.removeProperty('--sort-x');
      bean.style.removeProperty('opacity');
    });
    sorter.style.removeProperty('--scanner-opacity');
    sorter.removeAttribute('data-scanning');
  });

  const roast = document.querySelector<HTMLElement>('.roast-scene')!;
  const drawTrace = watchLazyAsset(roast, motion, async () => {
    const { createRoastTrace } = await import('./roast-trace');
    return createRoastTrace(roast);
  });
  const marks = [...roast.querySelectorAll('.roast-mark')];
  const roastStages = [
    { start: 0, turn: 0, speed: 260, color: '#637A5B', heat: 0.55 },
    { start: 0.25, turn: 65, speed: 400, color: '#A36837', heat: 0.75 },
    { start: 0.5, turn: 165, speed: 620, color: '#784226', heat: 1 },
    { start: 0.75, turn: 320, speed: 200, color: '#4A2E1F', heat: 0.62 },
  ];

  observeScroll(roast, () => {
    const progress = sceneProgress(roast, 0.55);
    const index = Math.min(Math.floor(progress * roastStages.length), roastStages.length - 1);
    const phase = roastStages[index];
    const turn = phase.turn + (progress - phase.start) * phase.speed;
    roast.dataset.roastStage = String(index);
    roast.style.setProperty('--roast-turn', turn.toFixed(2) + 'deg');
    roast.style.setProperty('--roast-color', phase.color);
    roast.style.setProperty('--roast-heat', String(phase.heat));
    roast.style.setProperty('--roast-remaining', String(1 - progress));
    marks.forEach((mark, i) => mark.toggleAttribute('data-active', i === index));
    drawTrace(progress);
  }, () => {
    delete roast.dataset.roastStage;
    marks.forEach((mark) => mark.removeAttribute('data-active'));
    ['turn', 'color', 'heat', 'remaining'].forEach((name) => roast.style.removeProperty('--roast-' + name));
  });

  const brew = document.querySelector<HTMLElement>('.brew-scene')!;
  const brewSteps = [...brew.querySelectorAll('.brew-steps li')];
  const brewProperties = ['turn', 'drop', 'beans', 'grounds-x', 'grounds-y', 'powder', 'bed', 'flow', 'swirl', 'fill'];

  observeScroll(brew, () => {
    const progress = sceneProgress(brew);
    const grind = clamp(progress / 0.34);
    const transfer = clamp((progress - 0.34) / 0.28);
    const extract = clamp((progress - 0.62) / 0.38);
    const settled = clamp((transfer - 0.8) / 0.2);
    const values = [
      grind * 420 + 'deg',
      grind * 64 + 'px',
      1 - clamp((grind - 0.75) / 0.25),
      transfer * 242 + 'px',
      (transfer * -52) + 'px',
      progress >= 0.34 ? 1 - settled : 0,
      settled,
      Math.min(extract * 5, (1 - extract) * 6, 1),
      -extract * 34,
      clamp((extract - 0.1) / 0.9),
    ];
    brewProperties.forEach((name, i) => brew.style.setProperty('--brew-' + name, String(values[i])));
    const active = progress < 0.34 ? 0 : progress < 0.62 ? 1 : 2;
    brewSteps.forEach((step, i) => step.toggleAttribute('data-active', i === active));
  }, () => {
    brewProperties.forEach((name) => brew.style.removeProperty('--brew-' + name));
    brewSteps.forEach((step) => step.removeAttribute('data-active'));
  });

  const serve = document.querySelector<HTMLElement>('.serve-scene')!;
  const cup = serve.querySelector<SVGSVGElement>('[data-serve-cup]')!;
  const drawCup = watchLazyAsset(serve.querySelector('.cupping-svg-wrap')!, motion, async () => {
    const { createServeCup } = await import('./serve-cup');
    return createServeCup(serve, cup);
  });
  const serveProperties = ['fill', 'stream', 'steam'];

  observeScroll(serve, () => {
    const progress = sceneProgress(serve);
    const values = [
      clamp((progress - 0.08) / 0.78),
      Math.min(progress * 16, (1 - progress) * 9, 1),
      clamp((progress - 0.7) / 0.26),
    ];
    serveProperties.forEach((name, index) => serve.style.setProperty('--serve-' + name, String(values[index])));
    serve.toggleAttribute('data-cup-full', progress >= 0.86);
    drawCup(progress);
  }, () => {
    serveProperties.forEach((name) => serve.style.removeProperty('--serve-' + name));
    serve.removeAttribute('data-cup-full');
  });
}
