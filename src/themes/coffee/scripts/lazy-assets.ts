import { fullMotionEnabled } from './motion-controller';

export interface SceneAsset {
  draw(progress: number): void;
  hide(): void;
}

export function watchLazyAsset(target: Element, motion: EventTarget, load: () => Promise<SceneAsset>) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let asset: SceneAsset | undefined;
  let requested = false;
  let nearby = false;
  let visible = false;
  let progress = 1;

  const enabled = () => fullMotionEnabled(reduced.matches);
  function render() {
    if (visible && enabled()) asset?.draw(progress);
    else asset?.hide();
  }

  function update() {
    if (nearby && enabled() && !requested) {
      requested = true;
      void load().then(result => {
        asset = result;
        render();
      }).catch(() => {
        // The inline SVG and scroll-driven styles remain usable if loading fails.
      });
    }
    render();
  }

  new IntersectionObserver(([entry]) => {
    nearby = entry.isIntersecting;
    update();
  }, { rootMargin: '250px' }).observe(target);

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    render();
  }).observe(target);

  motion.addEventListener('change', update);
  reduced.addEventListener('change', update);

  return (value: number) => {
    progress = value;
    if (visible && enabled()) asset?.draw(progress);
  };
}
