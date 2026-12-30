// Sample a tube around a trefoil curve and project its surface onto the canvas.
export function drawCloud(
  ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
  compact: boolean,
) {
  const { sin, cos, PI, hypot } = Math;
  const points = [];

  const rings = compact ? 280 : 520,
    samples = compact ? 54 : 90;
  const dotScale = compact ? 1.7 : 1;
  for (let i = 0; i < rings; i++) {
    const t = (i * 2 * PI) / rings;
    const x = sin(t) + 2 * sin(2 * t),
      y = cos(t) - 2 * cos(2 * t),
      z = -sin(3 * t);
    const dx = cos(t) + 4 * cos(2 * t),
      dy = -sin(t) + 4 * sin(2 * t),
      dz = -3 * cos(3 * t);
    const h = hypot(dx, dy),
      l = hypot(h, dz);
    for (let j = 0; j < samples; j++) {
      const a = (j * 2 * PI) / samples,
        u = 0.69 * cos(a),
        v = 0.69 * sin(a);
      const X = x + (u * dy) / h + (v * dx * dz) / h / l,
        Y = y - (u * dx) / h + (v * dy * dz) / h / l,
        Z = z - (v * h) / l;
      const px = X * cos(0.36) - Y * sin(0.36),
        py = X * sin(0.36) + Y * cos(0.36);
      const depth = Z * 0.94 + py * 0.34;
      points.push({
        x: px,
        y: py * 0.94 - Z * 0.34,
        depth,
        light: 0.35 + 0.65 * Math.abs(sin(a)),
      });
    }
  }
  const minX = Math.min(...points.map((p) => p.x)),
    maxX = Math.max(...points.map((p) => p.x));
  const minY = Math.min(...points.map((p) => p.y)),
    maxY = Math.max(...points.map((p) => p.y));
  const scale = Math.min(1080 / (maxX - minX), 948 / (maxY - minY));
  ctx.clearRect(0, 0, 1200, 1060);
  ctx.globalCompositeOperation = "lighter";
  for (const p of points) {
    const x = 600 + (p.x - (maxX + minX) / 2) * scale,
      y = 530 + (p.y - (maxY + minY) / 2) * scale;
    const d = (p.depth + 2.7) / 5.4;
    const hue = 183 + (78 * x) / 1200 + (14 * y) / 1060;
    ctx.fillStyle = "hsla(" + Math.round(hue) + ",100%,64%," + (0.24 + 0.72 * d) * p.light + ")";
    ctx.beginPath();
    ctx.arc(x, y, (1 + 1.4 * d) * dotScale, 0, PI * 2);
    ctx.fill();
  }
}
