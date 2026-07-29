import { Document, Packer, Paragraph, TextRun } from "docx";
import PDFDocument from "pdfkit";
import fs from "fs";
import { LayoutResult } from "./types";

export async function generateDocx(layout: any, branding: any, filePath: string) {
  const doc = new Document({
    sections: []
  });

  layout.pages.forEach((page: any) => {
    const children: any[] = [];

    page.blocks.forEach((block: any) => {
      const article = block.content;

      children.push(
        new Paragraph({
          children: [
            new TextRun({
              text: article.headline,
              bold: true,
              size: 32,
              color: branding?.primaryColor?.replace("#", "") || "000000",
            }),
          ],
        })
      );

      children.push(new Paragraph(article.body));
    });

    doc.addSection({ children });
  });

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(filePath, buffer);
}

export function generatePDF(layout: any, branding: any, filePath: string) {
  const doc = new PDFDocument({ size: "A4", margin: 50 });

  doc.pipe(fs.createWriteStream(filePath));

  layout.pages.forEach((page: any) => {
    doc.addPage();

    page.blocks.forEach((block: any) => {
      const article = block.content;

      doc
        .fontSize(18)
        .fillColor(branding?.primaryColor || "black")
        .text(article.headline);

      doc.moveDown();
      doc.fillColor("black").fontSize(12).text(article.body);
    });
  });

  doc.end();
}
