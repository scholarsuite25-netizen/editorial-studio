import { NextResponse } from "next/server";
import { generateLayout } from "../../../packages/ai-layout/layoutEngine";

export async function POST(req: Request) {
  try {
    const { content, images, branding } = await req.json();
    const layout = await generateLayout(content, { images, branding });

    return NextResponse.json(layout);
  } catch (error) {
    console.error("Generate Newsletter Error:", error);
    return NextResponse.json({ error: "Failed to generate newsletter layout" }, { status: 500 });
  }
}
