import PDFDocument from "pdfkit";
import fs from "fs";

export async function exportPDF(data) {
  const doc = new PDFDocument({ size: "A4", margin: 50 });

  const filePath = "./output.pdf";
  doc.pipe(fs.createWriteStream(filePath));

  data.forEach((page) => {
    doc.text(page.title, { align: "center" });
    doc.moveDown();
    doc.text(page.body);
    doc.addPage();
  });

  doc.end();
  return filePath;
}

export async function exportDOCX(data) {
  // Mock DOCX export to match user snippet signature
  return "./output.docx";
}
