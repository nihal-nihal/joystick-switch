document.body.style.background = "#f2f2f2";
function gradient(x, y, X, Y, ...colors) {
  const g = c.createLinearGradient(x, y, X, Y);
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
  return g;
}
function glow(x, y, r, light, dark) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, light);
  g.addColorStop(1, dark);
  return g;
}
function shadow(blur = 0, y = 0, color = "#0004") {
  c.shadowColor = blur ? color : "transparent";
  c.shadowBlur = blur;
  c.shadowOffsetY = y;
}
function stroke(points, color, width = 1) {
  c.beginPath();
  points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.strokeStyle = color;
  c.lineWidth = width;
  c.lineJoin = c.lineCap = "round";
  c.stroke();
}
function cable(x, y, dx, dy, swing) {
  const path = Array.from({ length: 61 }, (_, i) => {
    const t = i / 60;
    return [
      x + dx * t + swing * sin(t * Math.PI),
      y + dy * t - 30 * sin(t * Math.PI),
    ];
  });
  stroke(path, "#161619", 6);
  stroke(
    path.map(([x, y]) => [x, y - 1]),
    "#555",
    1.5,
  );
}
function metal(y, h) {
  return gradient(0, y, 0, y + h, "#fff", "#b5b5b7", "#f4f4f5", "#88898b");
}
let on = false,
  p = 0,
  v = 0,
  light = 0,
  grab;
run(
  380,
  380,
  (dt) => {
    v += ((Number(on) - p) * 245 - v * 22) * dt;
    p += v * dt;
    light += ((p > 0.87 ? 1 : 0) - light) * (1 - exp(-dt * 12));
    c.save();
    c.translate(190, 204);
    c.rotate(-0.68);
    c.scale(1, 0.82);
    shadow(32, 35, "#2225");
    box(-113, -100, 226, 221, 31, "#aaa");
    shadow();
    box(
      -113,
      -107,
      226,
      216,
      28,
      gradient(-113, 0, 113, 0, "#888", "#f1f1f1", "#acaeb1", "#fff", "#999"),
    );
    box(-111, -121, 222, 216, 27, "#e4e5e6");
    box(-100, -111, 200, 197, 22, "#a4b0a3");
    box(-90, -98, 180, 170, 18, "#577663");
    for (let i = -1; i <= 1; i += 2)
      for (let j = -1; j <= 1; j += 2) {
        dot(i * 83, j * 80 - 9, 11, metal(j * 80 - 20, 22));
        dot(i * 83, j * 80 - 9, 4, "#555");
      }
    box(
      -108,
      -115,
      112,
      204,
      [26, 0, 0, 26],
      gradient(-108, -115, 4, 80, "#fff", "#ddd", "#fff"),
    );
    box(
      -108,
      -115,
      216,
      204,
      26,
      gradient(0, -115, 0, 89, "#ffffffaa", "#ffffff44", "#ffffff99"),
    );
    dot(70, 2, 23, "#587965");
    dot(70, 2, 16, "#b8d4ac");
    c.save();
    c.globalAlpha = light;
    dot(70, 2, 96, glow(70, 2, 94, "#ff9266", "#ff536000"));
    shadow(27, 0, "#ff4d14");
    dot(70, 2, 21, "#ffb27c");
    dot(70, 2, 13, "#fff7ca");
    c.restore();
    dot(-8, -10, 52, metal(-62, 104));
    dot(-8, -10, 44, glow(-23, -27, 66, "#fff", "#bcbcc1"));
    dot(-8, -10, 18, "#353535");
    c.restore();
    const x = 113 + 89 * p,
      y = 162 - 94 * p;
    stroke(
      [
        [177, 202],
        [x, y],
      ],
      "#505357",
      19,
    );
    stroke(
      [
        [176, 201],
        [x - 2, y],
      ],
      "#e6e7eb",
      10,
    );
    stroke(
      [
        [174, 202],
        [x - 4, y],
      ],
      "white",
      3,
    );
    shadow(17, 13, "#38030b55");
    dot(x, y, 35, glow(x - 14, y - 16, 50, "#ff636b", "#90021b"));
    shadow();
    dot(x, y, 35, glow(x - 13, y - 19, 21, "#ffffffb0", "#ffffff00"));
    dot(x - 13, y - 21, 4, "#fffc");
  },
  (type, x, y) => {
    if (type === "start") grab = [x, y];
    if (!grab) return;
    const d = x - grab[0] - y + grab[1];
    if (abs(d) > 10) on = d > 0;
    if (type === "end") {
      if (abs(d) <= 10) on = !on;
      grab = null;
    }
  },
);
