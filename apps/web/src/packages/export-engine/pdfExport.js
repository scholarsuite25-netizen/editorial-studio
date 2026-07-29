import PDFDocument from "pdfkit";
import { PDFDocument as PDFLib } from "pdf-lib";
import fs from "fs";

export async function exportPDF(pages, options = {}) {
  const { backgroundPdfPath } = options;

  // 1. Generate text-only PDF in memory using pdfkit
  const textPdfBuffer = await new Promise((resolve) => {
    const doc = new PDFDocument({
      size: "A4",
      margins: { top: 150, bottom: 150, left: 100, right: 100 },
      autoFirstPage: false
    });
    const chunks = [];
    doc.on("data", chunk => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));

    pages.forEach((page, i) => {
      doc.addPage();
      page.content.forEach(block => {
        doc.fontSize(20).text(block.title);
        doc.moveDown();
        doc.fontSize(12).text(block.body);
        doc.moveDown();
      });
    });
    doc.end();
  });

  const path = "./newsletter.pdf";

  // 2. If background exists, merge it using pdf-lib
  if (backgroundPdfPath && fs.existsSync(backgroundPdfPath)) {
    const bgPdfBytes = fs.readFileSync(backgroundPdfPath);
    const bgPdfDoc = await PDFLib.load(bgPdfBytes);
    const bgPage = bgPdfDoc.getPages()[0]; // Use first page as template
    const { width, height } = bgPage.getSize();

    const outputPdfDoc = await PDFLib.create();
    const textPdfDoc = await PDFLib.load(textPdfBuffer);
    const textPages = textPdfDoc.getPages();
    
    // Embed the background template
    const [embeddedBgPage] = await outputPdfDoc.embedPdf(bgPdfDoc, [0]);
    
    for (let i = 0; i < textPages.length; i++) {
      const page = outputPdfDoc.addPage([width, height]);
      
      // Draw exact original background
      page.drawPage(embeddedBgPage, { x: 0, y: 0, width, height });

      // Embed and draw text page on top
      const [embeddedTextPage] = await outputPdfDoc.embedPdf(textPdfDoc, [i]);
      page.drawPage(embeddedTextPage, { x: 0, y: 0, width, height });
    }

    const finalPdfBytes = await outputPdfDoc.save();
    fs.writeFileSync(path, finalPdfBytes);
    return path;
  } else {
    // No background, just write text pdf
    fs.writeFileSync(path, textPdfBuffer);
    return path;
  }
}
