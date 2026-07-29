"use client";

import { useEditorStore } from "../../store/editorStore";
import { motion, Reorder } from "framer-motion";
import { Layers, ArrowUp, ArrowDown, Type, Image as ImageIcon, BoxSelect } from "lucide-react";

export function LayersPanel() {
  const { elements, selectedId, setSelected, reorderElement } = useEditorStore();

  if (elements.length === 0) return null;

  return (
    <div className="absolute right-6 top-24 w-64 rounded-xl border border-gray-200 bg-white shadow-xl flex flex-col max-h-[60vh] overflow-hidden">
      <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50 px-4 py-3">
        <Layers size={18} className="text-gray-500" />
        <h3 className="text-sm font-semibold text-gray-700">Layers</h3>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2">
        <div className="flex flex-col gap-1">
          {/* Elements are listed in reverse order (top layer first) */}
          {[...elements].reverse().map((el) => (
            <motion.div
              key={el.id}
              onClick={() => setSelected(el.id)}
              className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm cursor-pointer transition-colors ${
                selectedId === el.id ? "bg-black text-white" : "hover:bg-gray-100 text-gray-700"
              }`}
            >
              <div className="flex items-center gap-3 overflow-hidden">
                {el.type === "text" ? <Type size={16} /> : el.type === "image" ? <ImageIcon size={16} /> : <BoxSelect size={16} />}
                <span className="truncate max-w-[120px]">
                  {el.type === "text" ? el.text || "Text Block" : "Image Layer"}
                </span>
              </div>
              
              {selectedId === el.id && (
                <div className="flex items-center gap-1">
                  <button 
                    onClick={(e) => { e.stopPropagation(); reorderElement(el.id, "up"); }}
                    className="p-1 hover:bg-gray-800 rounded transition-colors"
                    title="Bring Forward"
                  >
                    <ArrowUp size={14} />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); reorderElement(el.id, "down"); }}
                    className="p-1 hover:bg-gray-800 rounded transition-colors"
                    title="Send Backward"
                  >
                    <ArrowDown size={14} />
                  </button>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
