import { fabric } from "fabric";
import { v4 as uuidv4 } from "uuid";

export function autoLayout(canvas: fabric.Canvas, articles: any[]) {
  let y = 50;

  articles.forEach((article) => {
    const headlineId = uuidv4();
    const headline = new fabric.Textbox(article.headline || "Headline", {
      left: 50,
      top: y,
      fontSize: 24,
      fontWeight: "bold",
      width: 600,
    });
    // @ts-ignore custom id property
    headline.id = headlineId;

    canvas.add(headline);

    y += 40;

    const bodyId = uuidv4();
    const body = new fabric.Textbox(article.body || "Body text...", {
      left: 50,
      top: y,
      width: 600,
      fontSize: 14,
    });
    // @ts-ignore custom id property
    body.id = bodyId;

    canvas.add(body);

    y += Math.max(120, body.getScaledHeight() + 40);
  });
  
  canvas.renderAll();
}
