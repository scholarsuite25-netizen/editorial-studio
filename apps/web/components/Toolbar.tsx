"use client";
import { fabric } from "fabric";
import { v4 as uuidv4 } from "uuid";
import { autoLayout } from "../lib/autoLayout";
import { exportPDF } from "../lib/export";

export default function Toolbar({ canvas }: { canvas: fabric.Canvas | null }) {
  const addText = () => {
    if (!canvas) return;
    const text = new fabric.Textbox("New Text", {
      left: 100,
      top: 100,
      fontSize: 24,
      fontFamily: "Arial",
      fill: "#000000"
    });
    // @ts-ignore
    text.id = uuidv4();
    canvas.add(text);
    canvas.setActiveObject(text);
  };

  const addImage = () => {
    if (!canvas) return;
    // For demo, we add a solid color rect as placeholder instead of an image URL
    // since we don't have a placeholder.png guaranteed
    const rect = new fabric.Rect({
      left: 100,
      top: 200,
      fill: '#cccccc',
      width: 200,
      height: 150
    });
    // @ts-ignore
    rect.id = uuidv4();
    canvas.add(rect);
    canvas.setActiveObject(rect);
  };

  const runAutoLayout = () => {
    if (!canvas) return;
    const sampleArticles = [
      { headline: "The Future of AI", body: "AI is transforming how we build..." },
      { headline: "Design Tools in 2026", body: "Canvas-based editors are taking over..." }
    ];
    autoLayout(canvas, sampleArticles);
  };

  const handleExport = () => {
    if (!canvas) return;
    exportPDF(canvas);
  };

  return (
    <div className="w-64 bg-neutral-800 border-r border-neutral-700 p-6 flex flex-col space-y-4">
      <h2 className="text-sm font-bold text-neutral-400 uppercase tracking-wider mb-2">Tools</h2>
      
      <button onClick={addText} className="bg-neutral-700 hover:bg-neutral-600 text-white font-medium py-3 px-4 rounded-lg flex items-center transition-colors">
        <span className="mr-2">📝</span> Add Text
      </button>
      
      <button onClick={addImage} className="bg-neutral-700 hover:bg-neutral-600 text-white font-medium py-3 px-4 rounded-lg flex items-center transition-colors">
        <span className="mr-2">🖼</span> Add Image block
      </button>

      <div className="pt-6 border-t border-neutral-700 mt-6">
        <h2 className="text-sm font-bold text-neutral-400 uppercase tracking-wider mb-4">Smart Layout</h2>
        <button onClick={runAutoLayout} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center transition-colors shadow-lg shadow-blue-500/20">
          ✨ Auto-Layout AI
        </button>
      </div>

      <div className="pt-6 border-t border-neutral-700 mt-auto">
        <button onClick={handleExport} className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center transition-colors shadow-lg shadow-emerald-500/20">
          📥 Export PDF
        </button>
      </div>
    </div>
  );
}
