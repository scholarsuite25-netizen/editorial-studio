import jsPDF from "jspdf";
import { fabric } from "fabric";

export function exportPDF(canvas: fabric.Canvas) {
  const dataURL = canvas.toDataURL({
    format: "png",
    multiplier: 2, // High resolution
  });

  const pdf = new jsPDF("p", "mm", "a4");
  
  // A4 size in mm is 210 x 297
  pdf.addImage(dataURL, "PNG", 0, 0, 210, 297);
  pdf.save("newsletter.pdf");
}
