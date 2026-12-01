/* Original AAC sticker illustrations. Each subject is drawn inside a 100 × 100 frame. */
(() => {
  "use strict";

  const ink = "#694c63";
  const rabbitInk = "#55413b";
  const rabbitFur = "#f7ecdc";
  const rabbitEdge = "#c9b59f";
  const rabbitLight = "#fff8ea";
  const rabbitShade = "#e8d7c4";
  const rabbitSeam = "#9d8470";
  const rabbitPink = "#edb5b5";
  const honey = "#efd0aa";
  const honeyDark = "#da9c7c";
  const cream = "#fff1da";
  const rose = "#ffabc2";
  const berry = "#e7678b";
  const violet = "#c5b0ec";
  const mint = "#a5dfc8";
  const green = "#5dbaa3";
  const yellow = "#ffda8b";
  const sky = "#a4dcea";
  const white = "#fffdfa";

  const outline = (color = ink, width = 2.5) => `stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"`;
  const path = (d, fill, color, width) => `<path d="${d}" fill="${fill || "none"}" ${outline(color, width)}/>`;
  const cut = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
  const circle = (x, y, r, fill, edge = false) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${edge ? outline() : ""}/>`;
  const oval = (x, y, rx, ry, fill, edge = false) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${edge ? outline() : ""}/>`;
  const rect = (x, y, w, h, r, fill, edge = true) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${edge ? outline() : ""}/>`;
  const group = (transform, content) => `<g transform="${transform}">${content}</g>`;

  const shadow = '<ellipse cx="50" cy="91" rx="32" ry="4.5" fill="#906679" opacity=".15"/>';
  const tint = (fill) => `<path d="M11 56c0-22 18-42 40-41 19 1 39 16 40 38 1 21-16 33-39 33-21 0-41-12-41-30Z" fill="${fill}" opacity=".66"/>`;
  const wrap = (content, background) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">${background ? tint(background) : ""}${shadow}${content}</svg>`;
  const spark = (x, y, fill = yellow) => group(`translate(${x} ${y})`, path("M0-10 2-4 8-5 5 0 9 4 3 4 1 10-2 5-8 6-5 1-9-3-3-4Z", fill, undefined, 1.7));
  const check = (x, y, fill = mint) => group(`translate(${x} ${y})`, circle(0, 0, 10, fill, true) + path("m-4 0 3 3 5-6", null, ink, 2.1));
  const cross = (x, y, r = 10) => circle(x, y, r, rose, true) + path(`m${x - 3} ${y - 3} 6 6m0-6-6 6`, null, ink, 2.2);
  const heart = (x, y, scale = 1, fill = rose) => group(`translate(${x} ${y}) scale(${scale})`, path("M0 10C-4 7-13 2-13-5c0-6 8-8 13-2 4-6 13-4 13 2 0 7-9 12-13 15Z", fill));
  const drop = (x, y, scale = 1) => group(`translate(${x} ${y}) scale(${scale})`, path("M0-10C4-3 8 1 8 5a8 8 0 0 1-16 0c0-4 4-8 8-15Z", sky) + path("M-4 5c0 2 1 3 3 4", null, white, 1.7));
  const question = (x, y, fill = violet) => group(`translate(${x} ${y})`, circle(0, 0, 13, fill, true) + path("M-4-4c0-5 9-5 9 0 0 4-5 4-5 7", null, ink, 2.2) + circle(0, 7, 1.4, ink));
  const chat = (x, y, w, h, fill, marks = true) => group(`translate(${x} ${y})`,
    path(`M7 0h${w - 14}a7 7 0 0 1 7 7v${h - 14}a7 7 0 0 1-7 7H17l-9 6 1-6H7a7 7 0 0 1-7-7V7a7 7 0 0 1 7-7Z`, fill)
    + (marks ? path(`M8 ${h / 2 - 2}h${w - 16}m-${w - 16} 5h${w - 21}`, null, ink, 1.8) : "")
  );
  const arrows = (x, y, scale = 1) => group(`translate(${x} ${y}) scale(${scale})`,
    path("M-15-1c2-10 14-14 23-7l4 4m0-8v8l-8 1M15 1C13 11 1 15-8 8l-4-4m0 8V4l8-1", null, green, 3.9)
  );
  const clock = (x, y, size = 1) => group(`translate(${x} ${y}) scale(${size})`,
    circle(0, 0, 20, yellow, true) + circle(0, 0, 15.3, white, true)
    + path("M0-9v9l7 4M0-12v1m12 11h-1M0 12v-1M-12 0h1", null, ink, 1.9)
    + circle(0, 0, 2.1, berry)
  );

  const glossyEye = (x, y) => circle(x, y, 2.45, rabbitInk) + circle(x - .65, y - .7, .66, white);
  const startledEye = (x, y) => circle(x, y, 4, rabbitInk) + circle(x, y, 2.85, white) + circle(x, y, 1.35, rabbitInk);
  const eyes = {
    open: glossyEye(41, 42) + glossyEye(59, 42),
    down: path("M39 43c2 2 4 2 6 0m10 0c2 2 4 2 6 0", null, rabbitInk, 1.8),
    closed: path("M38 43c2-3 5-3 7 0m10 0c2-3 5-3 7 0", null, rabbitInk, 1.8),
    wide: startledEye(41, 42) + startledEye(59, 42),
    angry: path("m38 37 7 3m17-3-7 3", null, rabbitInk, 1.8) + glossyEye(41, 44) + glossyEye(59, 44),
    sad: path("m38 39 6-3m12 0 6 3", null, rabbitInk, 1.65) + glossyEye(41, 44) + glossyEye(59, 44),
    side: glossyEye(44, 42) + glossyEye(61, 42),
    squeezed: path("m37 40 7 3-7 2m26-5-7 3 7 2", null, rabbitInk, 1.7),
  };
  const mouths = {
    smile: path("M45 49c2 4 8 4 10 0", null, rabbitInk, 1.7),
    flat: path("M47 52h6", null, rabbitInk, 1.7),
    frown: path("M46 53c1-3 7-3 8 0", null, rabbitInk, 1.7),
    gap: oval(50, 53, 3, 2.8, rabbitInk),
    wavy: path("M45 52c3-3 4 2 7 0l3-1", null, rabbitInk, 1.7),
  };

  function rabbitHead(emotion = "open", mouth = "smile") {
    const ears = path("M35 36C28 31 23 12 27 5c4-6 11-3 15 3 4 7 6 17 4 24Z", rabbitFur, rabbitEdge, 1.1)
      + cut("M36 31c-4-5-8-18-6-23 2-4 6-2 9 3 3 5 5 14 4 19Z", rabbitPink)
      + path("M55 33c0-10 4-21 10-25 5-4 11-3 15 2 3 3 5 8 2 11-3 3-8 0-11-2-3 5-4 11-7 16Z", rabbitFur, rabbitEdge, 1.1)
      + cut("M58 30c1-7 4-14 8-17 2-2 4-3 7-3l1 6c-3 1-5 3-7 6l-4 9Z", rabbitPink)
      + cut("M72 8c4-2 7 0 10 3 3 4 4 8 1 10-3 2-7 0-10-3-3-2-3-7-1-10Z", rabbitLight)
      + path("M73 11c0 3 1 6 4 7", null, rabbitShade, 1.35);
    const features = path("M75 42c2 9-2 15-11 18-8 3-20 3-28 0-9-3-13-9-11-18 2-12 12-20 25-20s23 8 25 20Z", rabbitFur, rabbitEdge, 1.15)
      + cut("M29 47c-1-12 7-23 21-23 12 0 20 7 22 17-3-4-8-8-15-9-14-4-23 1-28 15Z", rabbitLight)
      + cut("M29 50c4 6 13 9 21 9s17-3 21-9c-2 7-9 11-21 11s-19-4-21-11Z", rabbitShade)
      + oval(34.7, 49, 5, 3.75, "#f3cdca") + oval(65.3, 49, 5, 3.75, "#f3cdca")
      + oval(34.7, 49.1, 3.4, 2.45, rabbitPink) + oval(65.3, 49.1, 3.4, 2.45, rabbitPink)
      + eyes[emotion] + mouths[mouth];
    return ears + group("translate(0 5)", features);
  }

  function rabbit(emotion, mouth, outfit = violet) {
    return path("M32 74c0-11 7-21 18-21s18 10 18 21c0 8-6 13-18 13s-18-5-18-13Z", rabbitShade, rabbitEdge, 1.15)
      + oval(50, 72, 13, 12, rabbitFur)
      + path("M39 76c-5-2-9 1-9 6 0 5 4 7 9 6 5 0 7-3 7-6 0-3-3-5-7-6Zm22 0c5-2 9 1 9 6 0 5-4 7-9 6-5 0-7-3-7-6 0-3 3-5 7-6Z", rabbitFur, rabbitEdge, 1.1)
      + oval(37, 81, 4.5, 2.7, rabbitLight) + oval(63, 81, 4.5, 2.7, rabbitLight)
      + cut("M35 65c1-3 2-4 3-5 7 4 17 4 24 0 1 1 2 2 3 5-7 5-23 5-30 0Z", outfit)
      + path("M34 64c-4 0-8 6-7 10 1 4 5 4 8 1l3-6c1-3-1-5-4-5Zm32 0c4 0 8 6 7 10-1 4-5 4-8 1l-3-6c-1-3 1-5 4-5Z", rabbitFur, rabbitEdge, 1.1)
      + rabbitHead(emotion, mouth);
  }

  const smallRabbit = (x, y, scale, emotion, mouth, color) => group(`translate(${x} ${y}) scale(${scale})`, rabbit(emotion, mouth, color));
  const face = (emotion, mouth) => group("translate(-16 4) scale(1.32)", rabbitHead(emotion, mouth));
  const stool = (color = violet) => rect(24, 74, 52, 8, 4, color) + path("m31 81-3 10m41-10 3 10", null, ink, 3);
  const block = (x, y, fill = rose) => group(`translate(${x} ${y})`, rect(0, 6, 20, 19, 3, fill) + path("m0 7 7-6h18v17l-5 7V7Z", fill) + path("m20 7 5-6", null, white, 1.6));
  const lightning = "M15 0 2 19h11l-4 15 18-21H16l5-13z";

  const symbols = {
    unwell: wrap(
      face("down", "flat")
      + path("M72 71c5 0 8 2 12 0m-10 7c5 0 8 2 12 0", null, green, 2.2),
      "#e7f4ee"
    ),

    hungry: wrap(
      oval(49, 56, 25, 23, violet, true) + oval(49, 55, 18, 16, white, true)
      + path("M35 56c5-9 22-8 27 1-4 8-21 9-27-1Z", yellow)
      + path("M41 55c5-3 9-3 14-1", null, cream, 2)
      + path("M15 33v14c0 4 8 4 8 0V33m-4 0v41m64-40c-5 8-5 17-1 19h4V34Zm3 19v22", null, ink, 2.7),
      "#fce9cb"
    ),

    tired: wrap(
      stool(mint) + group("translate(2 6) scale(.94) rotate(-9 50 60)", rabbit("down", "gap", violet))
      + group("translate(74 22)", path("M0-8c-9 3-10 14 0 17 5 2 10-1 12-5C5 5-1-1 0-8Z", yellow)),
      "#efe7fb"
    ),

    hot: wrap(
      path("M41 24a8 8 0 0 1 16 0v36a15 15 0 1 1-16 0Z", white)
      + path("M49 28v42", null, berry, 6) + circle(49, 73, 9, berry)
      + path("M58 36h7m-7 9h5m-5 9h7", null, ink, 2)
      + circle(75, 25, 8, yellow, true) + path("M75 12v3m0 20v3M62 25h3m20 0h3M66 16l2 2m14 14 2 2m0-18-2 2M68 32l-2 2", null, berry, 2)
      + drop(22, 50, .7),
      "#ffefd7"
    ),

    cold: wrap(
      path("M39 28 46 24h8l7 4 13 6 11 27-13 5-6-12 2 28H32l2-28-6 12-13-6 11-25Z", sky)
      + path("M39 28c1 9 5 15 11 15 7 0 10-7 11-15m-11 15v39m-12-11 7-5m17 5-7-5", null, ink, 2)
      + path("M41 27c-1-8 3-12 9-12s10 4 9 12", cream)
      + path("M21 15v15m-7-11 14 7m0-7-14 7", null, green, 2.2),
      "#e8f6fb"
    ),

    bright: wrap(
      oval(42, 63, 30, 19, "#f7e8f5")
      + path("M15 61c8-11 18-15 29-15 12 0 22 4 29 15-7 10-17 15-29 15-11 0-21-5-29-15Z", white)
      + circle(44, 61, 10, violet, true) + circle(44, 61, 4.6, ink) + circle(47, 58, 2.1, white)
      + circle(70, 27, 12, yellow, true)
      + path("M70 8v4m0 30v4M51 27h4m30 0h4M57 14l3 3m20 20 3 3m0-26-3 3M60 37l-3 3", null, berry, 2.4),
      "#fff2d9"
    ),

    crowded: wrap(
      smallRabbit(-11, 6, .75, "open", "flat", mint)
      + smallRabbit(36, 6, .75, "open", "flat", rose)
      + smallRabbit(2, -1, .95, "sad", "frown", violet),
      "#f3eafa"
    ),

    close: wrap(
      smallRabbit(-9, 23, .82, "side", "flat", mint)
      + smallRabbit(28, 23, .82, "sad", "frown", rose)
      + path("M24 17h17m-5-5 5 5-5 5m41-5H60m5-5-5 5 5 5", null, berry, 2.8),
      "#fff0eb"
    ),

    touch: wrap(
      path("M40 79c-7-6-13-13-17-19-2-4 2-8 6-6l8 5-4-26c-1-6 6-7 8-2l5 17-1-29c0-6 8-6 9 0l2 28 3-24c1-5 8-4 8 1l-1 25 5-17c1-5 8-4 7 2l-1 25c-3 16-9 24-16 29H48Z", honey)
      + oval(52, 52, 34, 34, "none", true)
      + path("M28 76 76 28", null, white, 6) + path("M28 76 76 28", null, berry, 4),
      "#ffe9ed"
    ),

    smell: wrap(
      path("M40 20c-1 11-7 24-14 34-4 5-1 10 5 11h5c3 6 14 9 20 2 5 2 10-1 11-5 2-6-2-11-6-14l-8-4", honey)
      + path("M36 65c-1-3 2-6 5-5m13 4c1-2 4-3 6-2", null, ink, 2)
      + path("M72 37c12-8-9-11-1-22m12 31c13-8-9-14 0-24m1 39c9-2 7-8 4-10", null, green, 2.8),
      "#e7f5eb"
    ),

    angry: wrap(
      face("angry", "frown")
      + group("translate(76 12) scale(.64)", path(lightning, yellow, berry))
      + path("m18 35-5-4m6-6-2-6m63 21 6-4", null, berry, 2.5),
      "#ffe7ed"
    ),

    sad: wrap(
      face("sad", "frown") + drop(29, 57, .65) + drop(68, 64, .76),
      "#eaf2ff"
    ),

    scared: wrap(
      group("rotate(-10 50 58)", face("wide", "gap"))
      + path("m18 56-6-6m7-2-2-5m66 11 5-6m-7 16 8-3", null, berry, 2.4)
      + group("translate(67 12) scale(.55)", path(lightning, yellow, berry)),
      "#f3e9fc"
    ),

    nervous: wrap(
      smallRabbit(0, 1, 1, "sad", "wavy", violet)
      + path("M33 70c4-6 10-5 14-2l7 4c5 4 1 8-3 8l-11-2c-4 0-7-4-7-8Z", rabbitFur, rabbitSeam, 1.6)
      + path("M65 70c-4-6-10-5-14-2l-6 4c-4 4 0 8 4 8l11-2c4 0 6-4 5-8Z", rabbitFur, rabbitSeam, 1.6)
      + drop(76, 35, .55) + path("m22 64-5-4m7 12-7-1m59-8 5-4", null, violet, 2.5),
      "#f5e6f3"
    ),

    annoyed: wrap(
      face("side", "flat")
      + path("m38 44 6 2m13 0 6-2", null, berry, 2.3)
      + group("translate(9 4)", path("M71 24c-5 0-9-3-7-7 2-6 13-6 18-1 5 6-3 11-9 10-4-1-5-6-1-7 3-1 5 1 4 3", null, berry, 2.3)),
      "#ffe8ed"
    ),

    okay: wrap(
      face("closed", "smile") + check(73, 72)
      + path("m20 65-6 3m7 3-2 5M80 21l4-3", null, green, 2),
      "#e7f7ee"
    ),

    hard: wrap(
      smallRabbit(-4, 4, .89, "sad", "wavy", violet)
      + rect(29, 63, 47, 22, 4, cream)
      + path("M34 68h11c-1 4-1 6 2 6s4-2 3-6h9v5c5-1 7 0 7 2s-2 3-7 2v4H34Z", mint, undefined, 1.8)
      + question(77, 31, yellow),
      "#f6eafd"
    ),

    cannot: wrap(
      path("M20 28h22v10c0 5 8 5 8 0V28h20v18h-8c-7 0-7 9 0 9h8v19H49v-8c0-6-9-6-9 0v8H20V56h8c7 0 7-10 0-10h-8Z", mint)
      + path("M69 18h13v10h-4c-4 0-4 5 0 5h4v11H69v-4c-4 1-5-3-3-4l3-1v-9c-3 1-6 1-6-2 0-2 3-3 6-2Z", yellow, undefined, 1.7)
      + cross(76, 72, 12),
      "#ecf6ed"
    ),

    asked: wrap(
      group("translate(81 5) scale(-.88 .91)", rabbit("side", "flat", mint))
      + rect(66, 47, 25, 33, 4, yellow) + rect(70, 53, 17, 22, 2, white, false)
      + rect(73, 44, 11, 6, 2, cream)
      + path("m72 60 2 2 3-4m-5 10 2 2 3-4m3-4h4m-4 8h4", null, green, 1.5)
      + path("M45 73c4-5 7-10 7-15l-2-6c-.8-2.6 2-4 3.6-1.7l2.4 3.8-.5-10.6c-.1-2.5 3.3-2.9 3.8-.4l1 6.6.9-5.8c.4-2.4 3.5-1.8 3.3.6l-.4 7.9c4-1.3 5 1 3.7 4.8l-2.9 7.8c-1.5 4.1-4.7 5.9-8.6 5.4l-4.2 5.7c-3.4 3.4-8 1-6.1-3.1Z", rabbitFur, rabbitSeam, 1.65)
      + path("m60 34 1-5m6 7 4-4", null, berry, 2.4),
      "#fff0d8"
    ),

    interrupted: wrap(
      smallRabbit(-8, 7, .94, "squeezed", "frown", violet)
      + path("M24 70c-4-5-8-13-9-23-1-6 5-9 8-5 3 4 2 9 4 15l5 10c2 5-5 8-8 3Z", rabbitFur, rabbitSeam, 1.6)
      + path("M52 68c4-5 7-14 8-24 1-6-5-9-8-5-2 3-2 9-3 15l-5 10c-2 5 4 9 8 4Z", rabbitFur, rabbitSeam, 1.6)
      + path("M70 44h5l10-8v29l-10-8h-5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z", violet, ink, 2.2)
      + path("M89 44c4 3 4 10 0 13m4-17c6 5 6 16 0 21", null, berry, 2.3),
      "#ffeaf0"
    ),

    waiting: wrap(
      smallRabbit(-6, 9, .87, "down", "flat", violet) + stool(mint)
      + clock(73, 38, .87)
      + path("M32 67c4 7 10 8 16 5m7 0 9-6", null, rabbitInk, 1.8),
      "#fff1d6"
    ),

    changed: wrap(
      rect(16, 26, 31, 42, 5, rose) + rect(22, 36, 19, 25, 3, white, false)
      + rect(53, 38, 31, 42, 5, sky) + rect(59, 48, 19, 24, 3, white, false)
      + path("M23 22v8m15-8v8m21 4v8m15-8v8", null, ink, 2.4)
      + path("M47 22c9-4 20-3 27 2m-6-10 6 10-10 2M55 81c-9 4-21 4-28-3m6 1-6-1 2 8", null, green, 2.6)
      + heart(32, 49, .51) + circle(69, 60, 7, yellow, true),
      "#f7e9f3"
    ),

    unsafe: wrap(
      smallRabbit(-11, 4, 1, "wide", "frown", yellow)
      + path("M72 39c5 5 11 8 17 10v13c0 13-8 19-17 24-10-5-18-11-18-24V49c7-2 12-5 18-10Z", rose)
      + path("M72 53v13m0 6v.3", null, ink, 3.3),
      "#ffe9ee"
    ),

    later: wrap(
      clock(43, 54, 1.4) + circle(72, 68, 15, violet, true)
      + rect(66, 61, 4, 14, 1.1, white, false) + rect(74, 61, 4, 14, 1.1, white, false)
      + path("m71 27 6-4m5 11 7-1", null, berry, 2.7),
      "#fff0d9"
    ),

    alone: wrap(
      `<ellipse cx="50" cy="52" rx="36" ry="37" fill="none" stroke-dasharray="3 5" ${outline()}/>`
      + oval(51, 80, 25, 9, violet, true)
      + smallRabbit(12, 17, .77, "closed", "smile", mint)
      + path("M20 71c-1-3-3-6-5-8m66 8c1-3 3-6 5-8", null, green, 2.5),
      "#e8f7f0"
    ),

    company: wrap(
      rect(14, 49, 72, 30, 11, violet) + rect(14, 67, 72, 14, 5, violet)
      + smallRabbit(-1, 12, .68, "closed", "smile", mint)
      + smallRabbit(34, 12, .68, "closed", "smile", rose)
      + path("M19 81v5m61-5v5", null, ink, 2.5) + heart(51, 28, .57)
      + path("M40 72h20", null, ink, 1.6),
      "#f7e9f7"
    ),

    again: wrap(
      chat(19, 30, 49, 31, rose) + circle(66, 66, 22, white, true)
      + arrows(66, 66)
      + path("m76 30 6-4m-3 12 7-1", null, berry, 2.3),
      "#f4e7fa"
    ),

    show: wrap(
      smallRabbit(-6, 1, .84, "open", "smile", mint)
      + smallRabbit(33, 17, .64, "side", "smile", violet)
      + block(33, 62, yellow) + block(52, 62, rose)
      + path("M42 59c3-5 8-7 14-7m-5-5 5 5-5 4", null, green, 2.5),
      "#f0f6e5"
    ),

    finished: wrap(
      rect(24, 24, 46, 59, 7, violet) + rect(29, 29, 36, 48, 5, white, false)
      + rect(37, 17, 20, 12, 4, yellow)
      + path("m36 43 3 3 6-7m-9 17 3 3 6-7m-9 16 3 3 6-7m4-21h10m-10 14h9m-9 12h9", null, green, 2.3)
      + check(72, 71, mint),
      "#efeafa"
    ),

    like: wrap(
      smallRabbit(-3, 4, 1, "closed", "smile", violet)
      + heart(64, 64, 1.17, rose)
      + path("m78 43 6-4m-2 11h7", null, berry, 2.2),
      "#ffe8ef"
    ),

    dislike: wrap(
      smallRabbit(-5, 4, .98, "down", "frown", sky)
      + heart(68, 66, .91, rose) + cross(76, 75, 9)
      + path("m21 38-5-3m9-4-3-4m57 17 7-1", null, berry, 2.2),
      "#f7e7ef"
    ),

    play: wrap(
      rect(29, 49, 38, 30, 5, mint)
      + block(19, 49, sky) + block(62, 48, yellow)
      + path("M30 49c-3-17 6-28 20-28s24 11 21 28Z", rose)
      + path("M38 42c2-6 6-10 11-11", null, white, 2.6)
      + spark(76, 26, yellow),
      "#e7f6ec"
    ),

    music: wrap(
      path("M24 55v-9a27 27 0 0 1 54 0v9H67v-8a16 16 0 1 0-32 0v8Z", violet)
      + rect(20, 50, 18, 26, 7, rose) + rect(65, 50, 18, 26, 7, rose)
      + path("M50 63V43l10-3v16", null, green, 2.4)
      + oval(46, 64, 5, 3.8, mint, true) + oval(56, 57, 5, 3.8, mint, true)
      + path("M25 58v9m54-9v9", null, white, 2.1),
      "#eee8fb"
    ),

    go: wrap(
      path("M10 78c22-9 55-9 80 2", null, green, 2.5)
      + rect(69, 54, 5, 23, 2, honeyDark)
      + circle(72, 42, 15, mint, true) + circle(82, 26, 8, yellow, true)
      + group("translate(-14 6) rotate(8 50 62)", rabbit("open", "smile", violet))
      + path("M55 66h13m-5-5 5 5-5 5", null, berry, 2.4),
      "#e9f7e9"
    ),

    talk: wrap(
      smallRabbit(-1, 34, .66, "side", "smile", mint)
      + smallRabbit(34, 34, .66, "open", "smile", violet)
      + chat(11, 8, 35, 18, sky) + group("translate(89 0) scale(-1 1)", chat(0, 4, 34, 19, rose)),
      "#e9f7f3"
    ),

    board: wrap(
      group("rotate(-9 44 53)", rect(21, 24, 49, 52, 8, rose) + heart(46, 49, 1.05))
      + group("rotate(11 57 57)", rect(45, 36, 36, 42, 7, violet) + chat(52, 45, 22, 17, white, false)),
      "#fbe8ec"
    ),

    explore: wrap(
      path("M56 68 73 86c4 4 12-4 8-8L63 61Z", violet)
      + circle(46, 45, 25, sky, true) + circle(46, 45, 18, white, true)
      + group("translate(19.5 27) scale(.53)", rabbitHead("side", "smile")),
      "#e8f6f0"
    ),

    practice: wrap(
      group("rotate(-9 49 54)", rect(21, 25, 44, 48, 7, yellow) + chat(28, 38, 30, 19, white))
      + block(48, 59, rose) + block(65, 45, mint),
      "#fff2d9"
    ),

    caregiver: wrap(
      group("rotate(6 50 52)", rect(25, 19, 50, 62, 7, mint)
        + path("M32 26h36v49H32Z", white)
        + heart(50, 42, .8) + path("M40 57h20m-20 7h16", null, green, 2.1)),
      "#e9f7ee"
    ),

    mix: wrap(
      path("M22 50h55c0 20-13 32-28 32S23 70 22 50Z", violet)
      + oval(49, 50, 27.5, 9, rose, true)
      + path("M35 51c4-4 17-4 22 0 3 3-7 4-10 2", null, berry, 2)
      + path("m54 43 20-25 5 4-19 25Z", yellow)
      + path("M54 42c-8-2-12 3-9 7 2 4 8 2 15-2m-6-5c-6 0-8 6-7 7m12-3c-3 1-6 4-9 5", null, ink, 1.6)
      + path("M30 62c3 6 5 8 10 10", null, white, 2.6),
      "#f7e9fa"
    ),

    yogurt: wrap(
      path("M29 34h39l-5 42c0 6-6 10-14 10s-13-4-14-10Z", white)
      + cut("M33 54c9-5 22-5 32 0l-2 9c-8-5-21-5-29 0Z", rose)
      + cut("M35 70c8-5 18-6 28 0l-1 5c-8-3-17-3-26 1Z", rose)
      + oval(49, 35, 20, 5.5, cream, true)
      + path("M59 29c4-6 12-8 15-15 2-3 5-2 6 1 1 6-8 17-16 18Z", sky)
      + path("M37 47v9", null, white, 2.2),
      "#ffe8ed"
    ),

    fruit: wrap(
      circle(64, 64, 13, violet, true) + circle(72, 52, 12, sky, true)
      + path("M28 44c9-7 24-9 34 3 8 10-6 31-21 37-9-1-18-11-22-24-2-7 1-13 9-16Z", berry)
      + path("m28 44-8-7 12 1 4-9 6 9 11-1-5 8 6 3-14 1-5 5-3-6-7 1Z", mint)
      + path("m31 57 1 1m11-2 1 1m8-4 1 1m-17 10 1 1m10 1 1 1m-8 8 1 1", null, cream, 2.1)
      + path("m65 58 4-2m2-7 4 2m-5 1 3-4", null, ink, 1.6),
      "#fce8ef"
    ),
  };

  window.AAC_SYMBOLS = Object.freeze(symbols);
})();
