import Zdog from 'zdog';
import type { SceneAsset } from './lazy-assets';

export function createServeCup(scene: HTMLElement, svg: SVGSVGElement): SceneAsset {
  const cup = new Zdog.Anchor({ rotate: { x: -0.38 } });
  const horizontal = { x: Zdog.TAU / 4 };

  new Zdog.Ellipse({
    addTo: cup, width: 88, height: 65, translate: { y: 34 }, rotate: horizontal,
    fill: true, stroke: 2, color: '#DFD3C3',
  });
  new Zdog.Ellipse({
    addTo: cup, width: 20, height: 31, translate: { x: 31, y: 0 },
    stroke: 5, color: '#665448',
  });
  new Zdog.Cylinder({
    addTo: cup, diameter: 59, length: 55, rotate: horizontal, stroke: false,
    color: '#F2EAE0', frontFace: '#DFD3C3', backface: '#EBE0D2',
  });
  new Zdog.Ellipse({
    addTo: cup, diameter: 58, translate: { y: -28 }, rotate: horizontal,
    stroke: 3, color: '#665448',
  });
  const coffee = new Zdog.Ellipse({
    addTo: cup, diameter: 49, translate: { y: -29 }, rotate: horizontal,
    fill: true, stroke: false, color: '#75472F',
  });

  let lastProgress: number | undefined;
  return {
    draw(progress) {
      if (progress !== lastProgress) {
        lastProgress = progress;
        cup.rotate.y = (progress - 0.5) * 0.48;
        const fill = Math.max(0, Math.min(1, (progress - 0.08) / 0.78));
        coffee.visible = fill > 0;
        coffee.scale.set({ x: 0.42 + fill * 0.58, y: 0.42 + fill * 0.58, z: 1 });
        cup.updateGraph();
        cup.renderGraphSvg(svg);
      }
      scene.dataset.serveEnhanced = '';
    },
    hide() {
      delete scene.dataset.serveEnhanced;
    },
  };
}
