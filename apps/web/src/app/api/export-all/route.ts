import { NextResponse } from "next/server";
import { paginate } from "../../../packages/layout-engine/paginate";
import { exportDOCX } from "../../../packages/export-engine/docxExport";
import { exportPDF } from "../../../packages/export-engine/pdfExport";
import path from "path";

export async function POST(req: Request) {
  try {
    const design = await req.json();

    let exportOptions: any = {};
    if (design.template === "UI Research Report 2025") {
      exportOptions.backgroundPdfPath = path.resolve("./assets/background.pdf");
    }

    const pages = paginate(design);

    const docx = await exportDOCX(pages, exportOptions);
    const pdf = await exportPDF(pages, exportOptions);

    return NextResponse.json({ docx, pdf });
  } catch (error) {
    console.error("Export Error:", error);
    return NextResponse.json({ error: "Failed to export document" }, { status: 500 });
  }
}
