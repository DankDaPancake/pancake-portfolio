import rough from 'roughjs';

export function initSketchPaper(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d');
  const tile = document.createElement('canvas');
  const tileContext = tile.getContext('2d');
  if (!context || !tileContext) return;

  const size = 320;
  tile.width = size;
  tile.height = size;
  const pencil = rough.canvas(tile);
  const grid = { roughness: 0.6, bowing: 0.8, strokeWidth: 0.7, stroke: 'rgba(92, 64, 45, 0.19)' };
  for (let x = 20; x < size; x += 32) pencil.line(x, 0, x, size, { ...grid, seed: 1100 + x });
  for (let y = 20; y < size; y += 32) pencil.line(0, y, size, y, { ...grid, seed: 1500 + y });
  pencil.line(16, 20, 24, 20, { ...grid, seed: 1901, strokeWidth: 1.2 });
  pencil.line(20, 16, 20, 24, { ...grid, seed: 1902, strokeWidth: 1.2 });
  pencil.circle(264, 254, 78, { seed: 1903, roughness: 2.2, stroke: 'rgba(138, 90, 43, 0.13)' });
  const pattern = context.createPattern(tile, 'repeat');
  if (!pattern) return;

  const paint = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    context.fillStyle = pattern;
    context.fillRect(0, 0, width, height);
  };

  let timer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(paint, 120);
  });
  paint();
}
