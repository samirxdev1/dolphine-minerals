/**
 * Writes text with sand: grains blow in from a source point, settle into the
 * shape of each letter from left to right, then the finished letter fades in.
 *
 * The real DOM text is only hidden with opacity while this runs, so it stays
 * available to screen readers and search engines.
 */

interface Point {
  x: number;
  y: number;
}

interface SandWriterOptions {
  canvas: HTMLCanvasElement;
  /** Elements to write, in order; each should contain plain text */
  elements: HTMLElement[];
  /** Where the grains come from, in px relative to the canvas */
  source: Point;
  onDone: () => void;
}

interface Glyph {
  char: string;
  x: number;
  baseline: number;
  font: string;
  color: string;
  /** Seconds at which the letter's sand has settled */
  settled: number;
}

interface Letter {
  char: string;
  rect: DOMRect;
  font: string;
  color: string;
  ascent: number;
}

interface Grain {
  from: Point;
  bend: Point;
  to: Point;
  start: number;
  flight: number;
  size: number;
  glyph: Glyph;
}

const SAND = ["#F3E6CC", "#E3CFA8", "#D8C3A0", "#C0A067"];
const FIRST_LINE_AT = 1; // seconds until the first letter has settled
const LINE_OVERLAP = 0.5; // next line starts when this share of a line is done
const HOLD = 0.12; // how long a letter stays pure sand
const FADE = 0.4; // sand to finished letter

const rand = (min: number, max: number) => min + Math.random() * (max - min);

/** Random offset within ±range, mostly near 0 */
const spread = (range: number) =>
  ((Math.random() + Math.random() + Math.random()) / 1.5 - 1) * range;

export function writeWithSand({
  canvas,
  elements,
  source,
  onDone,
}: SandWriterOptions): () => void {
  const ctx = canvas.getContext("2d");
  const probe = document
    .createElement("canvas")
    .getContext("2d", { willReadFrequently: true });
  const box = canvas.getBoundingClientRect();
  if (!ctx || !probe || !box.width) {
    onDone();
    return () => {};
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(box.width * dpr);
  canvas.height = Math.round(box.height * dpr);

  const glyphs: Glyph[] = [];
  const groups: Grain[][] = SAND.map(() => []);
  let lineStart = FIRST_LINE_AT;

  for (const element of elements) {
    const fontSize = parseFloat(getComputedStyle(element).fontSize);
    const large = fontSize >= 30;
    const step = large ? Math.max(2, fontSize / 30) : 1.6;
    const lineDuration = large ? 0.8 : 0.5;

    for (const line of readLines(element, probe)) {
      const left = line[0].rect.left;
      const width = line[line.length - 1].rect.right - left || 1;

      for (const { char, rect, font, color, ascent } of line) {
        const glyph: Glyph = {
          char,
          x: rect.left - box.left,
          baseline: rect.top - box.top + ascent,
          font,
          color,
          settled: lineStart + ((rect.left - left) / width) * lineDuration,
        };
        glyphs.push(glyph);

        for (const dot of inkOf(probe, glyph, ascent, rect, step)) {
          const to = { x: glyph.x + dot.x, y: rect.top - box.top + dot.y };
          // Spread along the falling stream, densest in the middle
          const drop = spread(70);
          const from = {
            x: source.x - drop * 0.15 + spread(22),
            y: source.y + drop,
          };
          const flight = rand(0.7, 1.15);
          groups[Math.floor(Math.random() * SAND.length)].push({
            from,
            to,
            // Carried up by the wind, then dropping onto the letter
            bend: {
              x: from.x + (to.x - from.x) * rand(0.35, 0.65),
              y: Math.min(from.y, to.y) + rand(-90, 110),
            },
            start: glyph.settled - flight - rand(0, 0.15),
            flight,
            size: large ? rand(1.4, 3) : rand(0.9, 1.6),
            glyph,
          });
        }
      }
      lineStart += lineDuration * LINE_OVERLAP;
    }
  }

  const end =
    Math.max(0, ...glyphs.map((glyph) => glyph.settled)) + HOLD + FADE;
  const begun = performance.now();
  let frame = 0;

  const draw = () => {
    const now = (performance.now() - begun) / 1000;
    if (now >= end) {
      onDone();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, box.width, box.height);

    groups.forEach((grains, i) => {
      ctx.fillStyle = SAND[i];
      for (const g of grains) {
        const t = (now - g.start) / g.flight;
        if (t <= 0) continue;
        const shown = 1 - letterProgress(g.glyph, now);
        if (shown <= 0) continue;
        if (t >= 1) {
          ctx.globalAlpha = shown;
          ctx.fillRect(g.to.x, g.to.y, g.size, g.size);
          continue;
        }
        const e = t * t * (3 - 2 * t); // lifts off and lands gently
        const a = (1 - e) ** 2;
        const b = 2 * e * (1 - e);
        const c = e * e;
        ctx.globalAlpha = Math.min(1, t * 12) * 0.9;
        ctx.fillRect(
          a * g.from.x + b * g.bend.x + c * g.to.x,
          a * g.from.y + b * g.bend.y + c * g.to.y,
          g.size,
          g.size
        );
      }
    });

    for (const glyph of glyphs) {
      const alpha = letterProgress(glyph, now);
      if (alpha <= 0) continue;
      ctx.globalAlpha = alpha;
      ctx.font = glyph.font;
      ctx.fillStyle = glyph.color;
      ctx.fillText(glyph.char, glyph.x, glyph.baseline);
    }

    frame = requestAnimationFrame(draw);
  };

  frame = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(frame);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
}

/** 0 while the letter is still sand, 1 once it is finished text */
function letterProgress(glyph: Glyph, now: number) {
  return Math.min(1, Math.max(0, (now - glyph.settled - HOLD) / FADE));
}

/** Visible characters of an element with their exact position, grouped by line */
function readLines(element: HTMLElement, probe: CanvasRenderingContext2D) {
  const lines: Letter[][] = [];
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let lastBaseline = NaN;

  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    const style = getComputedStyle(node.parentElement ?? element);
    const font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    probe.font = font;
    const ascent = probe.measureText("x").fontBoundingBoxAscent;
    for (let i = 0; i < node.length; i++) {
      const char = node.data[i];
      if (!char.trim()) continue;
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      const rect = range.getBoundingClientRect();
      // Fonts differ in height, so compare baselines to tell lines apart
      const baseline = rect.top + ascent;
      if (!(Math.abs(baseline - lastBaseline) < 6)) lines.push([]);
      lastBaseline = baseline;
      lines[lines.length - 1].push({
        char,
        rect,
        font,
        color: style.color,
        ascent,
      });
    }
  }
  return lines;
}

/** Points inside a letter's shape, spaced roughly `step` px apart */
function inkOf(
  probe: CanvasRenderingContext2D,
  glyph: Glyph,
  ascent: number,
  rect: DOMRect,
  step: number
): Point[] {
  const pad = Math.ceil(rect.height * 0.25); // italics lean outside their box
  const width = Math.ceil(rect.width) + pad * 2;
  const height = Math.ceil(rect.height);
  probe.canvas.width = width;
  probe.canvas.height = height;
  probe.font = glyph.font; // resizing a canvas resets its state
  probe.fillText(glyph.char, pad, ascent);
  const { data } = probe.getImageData(0, 0, width, height);

  const points: Point[] = [];
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      if (data[(Math.floor(y) * width + Math.floor(x)) * 4 + 3] > 110) {
        points.push({
          x: x - pad + rand(-step, step) / 2,
          y: y + rand(-step, step) / 2,
        });
      }
    }
  }
  return points;
}
