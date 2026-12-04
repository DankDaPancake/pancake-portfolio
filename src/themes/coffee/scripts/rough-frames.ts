import rough from 'roughjs';

const svgNamespace = 'http://www.w3.org/2000/svg';

function roundedFrame(w: number, h: number, inset: number, top: number, bottom: number) {
  const right = w - inset;
  const floor = h - inset;
  const r = Math.min(top, (w - inset * 2) / 2, (h - inset * 2) / 2);
  const b = Math.min(bottom, r);
  return `M${inset + r} ${inset}H${right - r}A${r} ${r} 0 0 1 ${right} ${inset + r}`
    + `V${floor - b}A${b} ${b} 0 0 1 ${right - b} ${floor}H${inset + b}`
    + `A${b} ${b} 0 0 1 ${inset} ${floor - b}V${inset + r}A${r} ${r} 0 0 1 ${inset + r} ${inset}Z`;
}

export function initRoughFrames(roughness: number, bowing: number) {
  if (!('IntersectionObserver' in window) || !('ResizeObserver' in window)) return;
  const frames = new WeakMap<HTMLElement, SVGSVGElement>();
  const nearby = new Set<HTMLElement>();
  const dirty = new Set<HTMLElement>();
  let timer = 0;

  function draw(element: HTMLElement) {
    const { offsetWidth: width, offsetHeight: height } = element;
    if (width < 20 || height < 20) return;

    const viewBox = `0 0 ${width} ${height}`;
    const previous = frames.get(element);
    if (previous?.getAttribute('viewBox') === viewBox) return;

    const svg = previous ?? document.createElementNS(svgNamespace, 'svg');
    const seed = Number(element.dataset.roughSeed);
    const kind = element.dataset.roughFrame;
    svg.setAttribute('class', 'rough-frame-layer');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('viewBox', viewBox);
    const pencil = rough.svg(svg);
    const ink = { seed, roughness, bowing, stroke: '#6D5241', strokeWidth: 1.15 };
    if (kind === 'divider') {
      svg.replaceChildren(pencil.line(2, height - 2, width - 2, height - 2, {
        ...ink, roughness: roughness * (1.25 / 0.95), stroke: '#AB9684', strokeWidth: 0.85,
      }));
    } else if (kind === 'arch') {
      const radius = Number.parseFloat(getComputedStyle(element).borderTopLeftRadius);
      svg.replaceChildren(
        pencil.path(roundedFrame(width, height, 1.8, radius, 11), { ...ink, stroke: '#C47D3E' }),
        pencil.path(roundedFrame(width, height, 7, radius - 6, 6), { ...ink, seed: seed + 1, stroke: '#2B1D14' }),
      );
    } else {
      const radius = Number.parseFloat(getComputedStyle(element).borderTopLeftRadius) || 5;
      const pill = kind === 'pill' || kind === 'button';
      svg.replaceChildren(pencil.path(roundedFrame(width, height, 2, radius, radius), {
        ...ink, roughness: pill ? roughness * (0.72 / 0.95) : roughness, strokeWidth: pill ? 0.9 : ink.strokeWidth,
      }));
    }
    if (!previous) {
      element.append(svg);
      frames.set(element, svg);
      element.classList.add('rough-ready');
    }
  }

  const sizes = new ResizeObserver(entries => {
    for (const entry of entries) dirty.add(entry.target as HTMLElement);
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      for (const element of dirty) if (nearby.has(element)) draw(element);
      dirty.clear();
    }, 120);
  });
  const visibility = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const element = entry.target as HTMLElement;
      if (entry.isIntersecting) {
        nearby.add(element);
        draw(element);
        sizes.observe(element);
      } else {
        nearby.delete(element);
        sizes.unobserve(element);
      }
    }
  }, { rootMargin: '200px' });

  document.querySelectorAll<HTMLElement>('[data-rough-frame][data-rough-seed]').forEach(frame => visibility.observe(frame));
}
