import { gsap } from 'gsap';
import type { SceneAsset } from './lazy-assets';

export function createRoastTrace(scene: HTMLElement): SceneAsset {
  const curve = scene.querySelector<SVGPathElement>('.roast-curve-line')!;
  const marker = scene.querySelector<SVGCircleElement>('[data-roast-curve-marker]')!;
  const length = curve.getTotalLength();
  const trace = gsap.timeline({ paused: true }).fromTo(curve, { strokeDashoffset: 1 }, {
    strokeDashoffset: 0,
    // The SVG normalizes its path length to 1, so rounding would snap the trace.
    autoRound: false,
    ease: 'none',
    duration: 1,
    immediateRender: false,
  });

  return {
    draw(progress) {
      // Scrub the paused timeline using the same progress as the drum and phase markers.
      trace.progress(progress);
      const point = curve.getPointAtLength(length * progress);
      marker.setAttribute('cx', point.x.toFixed(2));
      marker.setAttribute('cy', point.y.toFixed(2));
      scene.dataset.roastEnhanced = '';
    },
    hide() {
      delete scene.dataset.roastEnhanced;
      curve.style.removeProperty('stroke-dashoffset');
    },
  };
}
