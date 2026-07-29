const pdf2img = require("pdf-img-convert");
const fs = require("fs");
const path = require("path");

async function convert() {
  const pdfPath = "C:\\Users\\USER\\Downloads\\2024. UI RESEARCH REPORT BY R M O.-edited as at 16th December, 2025_compressed (4) (1).pdf";
  const outputPath = path.join(__dirname, "assets", "background.png");
  
  if (!fs.existsSync(path.dirname(outputPath))) {
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  }

  console.log("Converting PDF to Image...");
  try {
    const pdfArray = await pdf2img.convert(pdfPath, { page_numbers: [1] });
    fs.writeFileSync(outputPath, pdfArray[0]);
    console.log("Conversion successful! Saved to:", outputPath);
  } catch (err) {
    console.error("Failed to convert PDF:", err);
  }
}

convert();
