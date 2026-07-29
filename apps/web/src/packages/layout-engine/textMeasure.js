import { createCanvas } from "canvas";

const canvas = createCanvas(800, 1200);
const ctx = canvas.getContext("2d");

export function measureTextBlock(text, fontSize) {
  if (!text) return 0;
  ctx.font = `${fontSize}px Arial`;

  const words = text.split(" ");
  let lines = 1;
  let lineWidth = 0;

  words.forEach(word => {
    const width = ctx.measureText(word + " ").width;

    if (lineWidth + width > 700) {
      lines++;
      lineWidth = 0;
    }

    lineWidth += width;
  });

  return lines * fontSize * 1.4;
}
