import { NextResponse } from "next/server";
import mammoth from "mammoth";
import { generateLayout } from "../../../packages/ai-layout/layoutEngine";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    
    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // Convert File to Buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    let images: any[] = [];
    
    // Configure mammoth to extract images
    const options = {
      convertImage: mammoth.images.imgElement((image) => {
        return image.read("base64").then((imageBuffer) => {
          const src = `data:${image.contentType};base64,${imageBuffer}`;
          images.push({ src, contentType: image.contentType });
          return { src };
        });
      })
    };

    const result = await mammoth.convertToHtml({ buffer }, options);
    const text = result.value; // convertToHtml returns HTML string as value

    const layout = await generateLayout([text], { images });

    return NextResponse.json({ layout });
  } catch (error) {
    console.error("Upload Error:", error);
    return NextResponse.json({ error: "Failed to process document" }, { status: 500 });
  }
}
