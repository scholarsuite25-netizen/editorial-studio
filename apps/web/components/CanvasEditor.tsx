"use client";

import { useEffect, useRef } from "react";
import { fabric } from "fabric";
import { useEditorStore } from "../store/editorStore";

interface CanvasEditorProps {
  setGlobalCanvas: (canvas: fabric.Canvas) => void;
}

export default function CanvasEditor({ setGlobalCanvas }: CanvasEditorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { addElement, setSelected, updateElement } = useEditorStore();
  const fabricCanvasRef = useRef<fabric.Canvas | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Initialize Fabric Canvas
    const canvas = new fabric.Canvas(canvasRef.current, {
      width: 794, // A4 width px
      height: 1123, // A4 height px
      backgroundColor: "#ffffff",
      preserveObjectStacking: true, // keeps objects layered correctly when selected
    });
    fabricCanvasRef.current = canvas;
    setGlobalCanvas(canvas);

    // SNAP GRID FEATURE
    const grid = 10;
    canvas.on("object:moving", (e) => {
      const obj = e.target;
      if (!obj) return;
      obj.set({
        left: Math.round((obj.left || 0) / grid) * grid,
        top: Math.round((obj.top || 0) / grid) * grid,
      });
    });

    // Handle Selection
    canvas.on("selection:created", (e) => {
      const selectedObj = e.selected?.[0] as any;
      if (selectedObj?.id) {
        setSelected(selectedObj.id);
      }
    });

    canvas.on("selection:updated", (e) => {
      const selectedObj = e.selected?.[0] as any;
      if (selectedObj?.id) {
        setSelected(selectedObj.id);
      }
    });

    canvas.on("selection:cleared", () => {
      setSelected(null);
    });

    // Listen to changes inside the store to update canvas
    const unsubscribe = useEditorStore.subscribe((state, prevState) => {
      if (state.elements !== prevState.elements && canvas) {
        // Sync modified attributes back to the active object if needed
        const activeObj = canvas.getActiveObject() as any;
        if (activeObj && activeObj.id) {
          const storeEl = state.elements.find(el => el.id === activeObj.id);
          if (storeEl) {
            // Update active object with store styles
            if (storeEl.fill) activeObj.set("fill", storeEl.fill);
            if (storeEl.fontSize) activeObj.set("fontSize", storeEl.fontSize);
            canvas.renderAll();
          }
        }
      }
    });

    return () => {
      unsubscribe();
      canvas.dispose();
    };
  }, [setGlobalCanvas, setSelected]);

  return (
    <div className="flex-1 bg-neutral-900 overflow-auto flex items-center justify-center p-8">
      <div className="shadow-2xl shadow-black ring-1 ring-neutral-700">
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}
