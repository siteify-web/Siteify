"use client";

/** Build a pixel grid of <i> cells inside an element sized to the viewport. */
export function buildPixelGrid(
  el: HTMLElement,
  opts: { cols?: number; rows?: number; gap?: number } = {}
) {
  el.innerHTML = "";
  const gap = opts.gap ?? 110;
  const cols = Math.max(8, Math.round(innerWidth / (opts.cols ?? gap)));
  const rows = Math.max(5, Math.round(innerHeight / (opts.rows ?? gap)));
  el.style.gridTemplateColumns = `repeat(${cols},1fr)`;
  el.style.gridTemplateRows = `repeat(${rows},1fr)`;
  const cells: HTMLElement[] = [];
  for (let k = 0; k < cols * rows; k++) {
    const i = document.createElement("i");
    el.appendChild(i);
    cells.push(i);
  }
  return cells;
}

/** Random-order stagger of cell opacity (gsap-free, matches reference). */
export function staggerCells(
  cells: HTMLElement[],
  on: boolean,
  total = 420
) {
  const order = [...cells].sort(() => Math.random() - 0.5);
  order.forEach((c, i) =>
    setTimeout(() => {
      c.style.opacity = on ? "1" : "0";
    }, (i / order.length) * total)
  );
}