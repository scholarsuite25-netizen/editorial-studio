"use client";

import { useEffect, useRef } from "react";
import { fabric } from "fabric";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

export default function Editor() {
  const canvasRef = useRef<any>(null);
  const fabricRef = useRef<any>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = new fabric.Canvas(canvasRef.current, {
      width: 794,
      height: 1123,
      backgroundColor: "#ffffff"
    });

    fabricRef.current = canvas;

    socket.on("update", (data) => {
      canvas.loadFromJSON(data, canvas.renderAll.bind(canvas));
    });

    // Clean up
    return () => {
      socket.disconnect();
      canvas.dispose();
    };
  }, []);

  const addText = () => {
    const text = new fabric.Textbox("New Article", {
      left: 100,
      top: 100,
      width: 300,
      fontSize: 24
    });

    fabricRef.current.add(text);
    sync(fabricRef.current);
  };

  const sync = (canvas: any) => {
    socket.emit("update", canvas.toJSON());
  };

  return (
    <div className="flex h-screen bg-gray-950 selection:bg-blue-500">
      <div className="w-64 bg-gray-900 text-white p-6 border-r border-gray-800 flex flex-col space-y-4">
        <h2 className="text-xl font-bold mb-4">Newsletter SaaS</h2>
        <button 
          onClick={addText}
          className="bg-blue-600 hover:bg-blue-500 py-2 px-4 rounded font-medium transition-colors"
        >
          Add Text
        </button>
      </div>

      <div className="flex-1 p-8 overflow-auto flex items-center justify-center">
        <div className="shadow-2xl">
          <canvas ref={canvasRef} className="border border-gray-800" />
        </div>
      </div>
    </div>
  );
}
