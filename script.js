const messages = [
  "أهلا يا هنا 😉",
  "معرفتش ازاي ممكن أراضيكي بالكلام فعملت ده عشان اخفف عنك شوية",
  "انا اسف عشان اليوم مكنش حلو",
  "انا بحبك جدا يا هنا وبحب انك موجودة فحياتي",
  "متزعليش أبدًا ❤️"
];

const GAP = 18; // الجزء الصغير الظاهر من كل بطاقة خلفية

/* ---------- رسم البكسلات ---------- */
function drawPixels(el, rows, palette, size) {
  const w = rows[0].length, h = rows.length;
  let rects = "";
  rows.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (palette[ch]) rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${palette[ch]}"/>`;
    });
  });
  el.innerHTML = `<svg width="${w * size}" height="${h * size}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${rects}</svg>`;
}

drawPixels(document.getElementById("creature"), [
  "..XXXXXXXXXX..",
  ".XXXXXXXXXXXX.",
  "XXXXXXXXXXXXXX",
  "XXX..XXXX..XXX",
  "XXX..XXXX..XXX",
  "XXXXXXXXXXXXXX",
  "XXXXXXXXXXXXXX",
  ".XXXXXXXXXXXX.",
  ".XX.XX..XX.XX.",
  ".XX.XX..XX.XX."
], { X: "#f47a4d", ".": null }, 6);
// العيون داكنة
document.querySelectorAll("#creature rect").forEach(() => {});
(function eyes() {
  const rows = [
    "..XXXXXXXXXX..",
    ".XXXXXXXXXXXX.",
    "XXXXXXXXXXXXXX",
    "XXXeeXXXXeeXXX",
    "XXXeeXXXXeeXXX",
    "XXXXXXXXXXXXXX",
    "XXXXXXXXXXXXXX",
    ".XXXXXXXXXXXX.",
    ".XX.XX..XX.XX.",
    ".XX.XX..XX.XX."
  ];
  drawPixels(document.getElementById("creature"), rows, { X: "#f47a4d", e: "#1a0f1f" }, 6);
})();

drawPixels(document.getElementById("moon"), [
  "....WWWWWWWW....",
  "..WWWWWWWWWWWW..",
  ".WWWWWW.........",
  "WWWWW...........",
  "WWWWW...........",
  "WWWWW...........",
  "WWWWW...........",
  ".WWWWWW.........",
  "..WWWWWWWWWWWW..",
  "....WWWWWWWW...."
], { W: "#f4f6ff" }, 8);

const cloud = [
  "......BBBBBB......",
  "....BBBBBBBBBB....",
  "..BBBBBBBBBBBBBB..",
  "BBBBBBBBBBBBBBBBBB"
];
drawPixels(document.getElementById("cloud1"), cloud, { B: "#6f86d8" }, 8);
drawPixels(document.getElementById("cloud2"), cloud, { B: "#5a70c4" }, 6);

/* نجوم */
const sky = document.getElementById("sky");
for (let i = 0; i < 28; i++) {
  const s = document.createElement("span");
  s.className = "star";
  const size = Math.random() < .25 ? 6 : 4;
  s.style.cssText = `width:${size}px;height:${size}px;top:${Math.random() * 92}%;left:${Math.random() * 98}%;animation-delay:${(Math.random() * 2.4).toFixed(2)}s`;
  sky.appendChild(s);
}

/* ---------- البطاقات ---------- */
const stack = document.getElementById("stack");
const counter = document.getElementById("counter");
const hint = document.getElementById("hint");
const n = messages.length;
let order = messages.map((_, i) => i); // order[0] = البطاقة الأمامية

const cards = messages.map((text, i) => {
  const c = document.createElement("div");
  c.className = "card";
  c.tabIndex = 0;
  c.setAttribute("role", "button");
  c.innerHTML = `<span class="tag">${i + 1} / ${n}</span><p class="msg">${text}</p>`;
  c.addEventListener("click", () => bringToFront(i));
  c.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); bringToFront(i); }
  });
  stack.appendChild(c);
  return c;
});

for (let i = 0; i < n; i++) {
  const d = document.createElement("i");
  counter.appendChild(d);
}

function layout() {
  order.forEach((cardIndex, pos) => {
    const c = cards[cardIndex];
    c.style.zIndex = n - pos;
    c.style.top = `${(n - 1 - pos) * GAP}px`;
    c.style.left = `${pos * 10}px`;
    c.style.width = `calc(100% - ${pos * 20}px)`;
    c.classList.toggle("front", pos === 0);
    c.setAttribute("aria-label", messages[cardIndex]);
  });
  [...counter.children].forEach((d, i) => d.classList.toggle("on", i === order[0]));
}

function bringToFront(cardIndex) {
  const pos = order.indexOf(cardIndex);
  // الضغط على الأمامية ينقلها للتالية، والضغط على خلفية يجلبها للأمام
  const shift = pos === 0 ? 1 : pos;
  order = order.slice(shift).concat(order.slice(0, shift));
  layout();
  const front = cards[order[0]];
  front.classList.remove("pop");
  void front.offsetWidth;
  front.classList.add("pop");
  hint.style.visibility = "hidden";
}

layout();
