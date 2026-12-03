import rough from 'roughjs';

const generator = rough.generator();

// Only source shapes explicitly marked data-rough take part in the build step.
export function sketchIllustrations(fragment) {
  let seed = 740;
  return fragment.replace(/<(path|line|circle|rect)\b([^<>]*?) data-rough="(outline|hatch)"\s*\/>/g,
    (source, shape, attributes, finish) => {
      const attrs = Object.fromEntries([...attributes.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, key, value]) => [key, value]));
      const coord = (name) => Number(attrs[name] ?? 0);
      const settings = {
        seed: ++seed,
        stroke: attrs.stroke,
        strokeWidth: Number(attrs['stroke-width'] ?? 1) * 0.85,
        roughness: 0.85,
        bowing: 0.7,
        maxRandomnessOffset: 1.2,
        fixedDecimalPlaceDigits: 2,
      };
      // Keep rounded corners on the original geometry with a hand-drawn inset stroke.
      const rounded = shape === 'rect' && coord('rx') > 0;
      function draw(options) {
        switch (shape) {
          case 'path': return generator.path(attrs.d, options);
          case 'line': return generator.line(coord('x1'), coord('y1'), coord('x2'), coord('y2'), options);
          case 'circle': return generator.circle(coord('cx'), coord('cy'), coord('r') * 2, options);
          default: {
            const x = coord('x'), y = coord('y'), w = coord('width'), h = coord('height');
            if (!rounded) return generator.rectangle(x, y, w, h, options);
            const r = Math.min(coord('rx'), w / 2, h / 2);
            return generator.path(`M${x+r} ${y} H${x+w-r} Q${x+w} ${y} ${x+w} ${y+r} V${y+h-r} Q${x+w} ${y+h} ${x+w-r} ${y+h} H${x+r} Q${x} ${y+h} ${x} ${y+h-r} V${y+r} Q${x} ${y} ${x+r} ${y} Z`, options);
          }
        }
      }
      const original = source.replace(/ data-rough="[^"]*"/, '').replace(/ stroke="[^"]*"/, ' stroke="none"');
      const paths = (drawable) => generator.toPaths(drawable).map(({ d, stroke, strokeWidth, fill }) =>
        `<path d="${d}" stroke="${stroke}" stroke-width="${strokeWidth}" fill="${fill}" />`
      ).join('');
      const hatch = finish === 'hatch'
        ? '<g opacity="0.16">' + paths(draw({ ...settings, stroke: 'none', fill: attrs.stroke, hachureGap: 8, fillWeight: 0.55 })) + '</g>'
        : '';
      return original + '<g aria-hidden="true" class="rough-ink" stroke-linecap="round">' + hatch + paths(draw(settings)) + '</g>';
    });
}
