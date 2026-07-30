"use client";

import { useEditorStore } from "../store/editorStore";

export default function StylePanel() {
  const { selectedId, elements, updateElement } = useEditorStore();

  const selectedElement = elements.find((el) => el.id === selectedId);

  if (!selectedId) {
    return (
      <div className="w-72 bg-neutral-800 border-l border-neutral-700 p-6 text-neutral-500 text-center flex items-center justify-center">
        Select an element on the canvas to edit its style.
      </div>
    );
  }

  return (
    <div className="w-72 bg-neutral-800 border-l border-neutral-700 p-6 flex flex-col space-y-6">
      <h3 className="text-sm font-bold text-neutral-400 uppercase tracking-wider mb-2">Style Properties</h3>

      <div className="space-y-4">
        <div>
          <label className="block text-xs text-neutral-400 mb-1">Color</label>
          <div className="flex items-center space-x-3">
            <input
              type="color"
              className="w-10 h-10 rounded border-0 bg-transparent cursor-pointer"
              value={selectedElement?.fill || "#000000"}
              onChange={(e) => {
                // Ensure element exists in store before updating
                if (!selectedElement) {
                   useEditorStore.getState().addElement({ id: selectedId, fill: e.target.value });
                }
                updateElement(selectedId, { fill: e.target.value });
              }}
            />
            <span className="text-sm text-white font-mono">{selectedElement?.fill || "#000000"}</span>
          </div>
        </div>

        <div>
          <label className="block text-xs text-neutral-400 mb-1">Font Size (px)</label>
          <input
            type="number"
            placeholder="e.g. 24"
            className="w-full bg-neutral-900 border border-neutral-700 rounded p-2 text-white text-sm focus:outline-none focus:border-blue-500"
            value={selectedElement?.fontSize || ""}
            onChange={(e) => {
              const val = parseInt(e.target.value);
              if (!isNaN(val)) {
                if (!selectedElement) {
                  useEditorStore.getState().addElement({ id: selectedId, fontSize: val });
                }
                updateElement(selectedId, { fontSize: val });
              }
            }}
          />
        </div>
      </div>
      
      <div className="pt-6 border-t border-neutral-700 mt-auto">
         <div className="bg-blue-900/30 text-blue-300 p-4 rounded-lg text-xs border border-blue-800">
           <p className="font-bold mb-1">Canva-Level Engine</p>
           <p>Elements easily drag, drop, and snap to the 10px grid. High-res exporting unlocked.</p>
         </div>
      </div>
    </div>
  );
}
