"use client";

import { useState } from "react";
import CanvasEditor from "../../../../components/CanvasEditor";
import { LayersPanel } from "../../components/ui/LayersPanel";
import { useEditorStore } from "../../store/editorStore";
import { Undo2, Redo2, Plus, Type, Image as ImageIcon, BoxSelect } from "lucide-react";
import { fabric } from "fabric";
import { useAuthStore } from "../../store/authStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function EditorPage() {
  const [globalCanvas, setGlobalCanvas] = useState<fabric.Canvas | null>(null);
  const { undo, redo, past, future, addElement } = useEditorStore();
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  const handleAddText = () => {
    if (!globalCanvas) return;
    const id = crypto.randomUUID();
    const text = new fabric.Textbox("New Text Block", {
      left: 100,
      top: 100,
      width: 300,
      fontSize: 24,
      fontFamily: "Helvetica",
    });
    
    // Attach ID to Fabric object for selection handling
    (text as any).id = id;
    
    globalCanvas.add(text);
    globalCanvas.setActiveObject(text);
    globalCanvas.renderAll();

    addElement({ id, type: "text", text: "New Text Block", fontSize: 24 });
  };

  if (!isAuthenticated) return null;

  return (
    <div className="flex h-[calc(100vh-64px)] w-full overflow-hidden bg-zinc-50 relative">
      {/* LEFT SIDEBAR - TOOLBAR */}
      <div className="w-16 border-r border-gray-200 bg-white flex flex-col items-center py-4 gap-4 z-10 shadow-sm">
        <button 
          onClick={handleAddText}
          className="p-3 text-gray-500 hover:text-black hover:bg-gray-100 rounded-xl transition-all"
          title="Add Text"
        >
          <Type size={20} />
        </button>
        <button className="p-3 text-gray-500 hover:text-black hover:bg-gray-100 rounded-xl transition-all" title="Add Image">
          <ImageIcon size={20} />
        </button>
        <button className="p-3 text-gray-500 hover:text-black hover:bg-gray-100 rounded-xl transition-all" title="Add Shape">
          <BoxSelect size={20} />
        </button>
      </div>

      {/* TOP TOOLBAR - UNDO/REDO */}
      <div className="absolute top-4 left-24 flex items-center gap-2 bg-white rounded-lg shadow-sm border border-gray-200 px-2 py-1 z-10">
        <button 
          onClick={undo}
          disabled={past.length === 0}
          className={`p-2 rounded transition-all ${past.length > 0 ? "text-gray-700 hover:bg-gray-100" : "text-gray-300"}`}
          title="Undo"
        >
          <Undo2 size={18} />
        </button>
        <div className="w-px h-4 bg-gray-200" />
        <button 
          onClick={redo}
          disabled={future.length === 0}
          className={`p-2 rounded transition-all ${future.length > 0 ? "text-gray-700 hover:bg-gray-100" : "text-gray-300"}`}
          title="Redo"
        >
          <Redo2 size={18} />
        </button>
      </div>

      {/* CANVAS EDITOR */}
      <CanvasEditor setGlobalCanvas={setGlobalCanvas} />

      {/* RIGHT SIDEBAR - LAYERS & PROPERTIES */}
      <LayersPanel />
    </div>
  );
}
