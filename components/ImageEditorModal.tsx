import React, { useState, useCallback } from 'react';
import Cropper from 'react-easy-crop';
import { X, Check, RotateCw } from 'lucide-react';

export const ImageEditorModal = ({ 
  imageUrl, 
  onSave, 
  onClose 
}: { 
  imageUrl: string, 
  onSave: (editedUrl: string) => void, 
  onClose: () => void 
}) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  
  // Filters
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [grayscale, setGrayscale] = useState(0);

  const onCropComplete = useCallback((croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleSave = async () => {
    try {
      const croppedImage = await getEditedImage(
        imageUrl,
        croppedAreaPixels,
        rotation,
        { brightness, contrast, grayscale }
      );
      onSave(croppedImage);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row">
        
        {/* Editor Area */}
        <div className="relative flex-1 h-[50vh] md:h-auto bg-slate-900 min-h-[400px]">
          <Cropper
            image={imageUrl}
            crop={crop}
            zoom={zoom}
            rotation={rotation}
            aspect={undefined} // free aspect ratio
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onRotationChange={setRotation}
            onCropComplete={onCropComplete}
            style={{
              containerStyle: { background: '#0f172a' },
              mediaStyle: {
                filter: `brightness(${brightness}%) contrast(${contrast}%) grayscale(${grayscale}%)`
              }
            }}
          />
        </div>

        {/* Controls */}
        <div className="w-full md:w-80 bg-white p-6 overflow-y-auto flex flex-col gap-6">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-slate-900">Edit Image</h3>
            <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="space-y-4">
            {/* Zoom */}
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <label className="text-xs font-semibold text-slate-500 uppercase">Zoom</label>
                <span className="text-xs text-slate-400">{zoom.toFixed(1)}x</span>
              </div>
              <input type="range" min={1} max={3} step={0.1} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} className="w-full accent-indigo-600" />
            </div>

            {/* Rotation */}
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <label className="text-xs font-semibold text-slate-500 uppercase">Rotation</label>
                <button onClick={() => setRotation((r) => (r + 90) % 360)} className="text-xs flex items-center gap-1 text-indigo-600 hover:text-indigo-700">
                  <RotateCw size={12} /> +90°
                </button>
              </div>
              <input type="range" min={0} max={360} step={1} value={rotation} onChange={(e) => setRotation(Number(e.target.value))} className="w-full accent-indigo-600" />
            </div>

            <div className="h-px bg-slate-200 my-2" />

            {/* Brightness */}
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <label className="text-xs font-semibold text-slate-500 uppercase">Brightness</label>
                <span className="text-xs text-slate-400">{brightness}%</span>
              </div>
              <input type="range" min={0} max={200} step={1} value={brightness} onChange={(e) => setBrightness(Number(e.target.value))} className="w-full accent-indigo-600" />
            </div>

            {/* Contrast */}
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <label className="text-xs font-semibold text-slate-500 uppercase">Contrast</label>
                <span className="text-xs text-slate-400">{contrast}%</span>
              </div>
              <input type="range" min={0} max={200} step={1} value={contrast} onChange={(e) => setContrast(Number(e.target.value))} className="w-full accent-indigo-600" />
            </div>

            {/* Grayscale */}
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <label className="text-xs font-semibold text-slate-500 uppercase">Grayscale</label>
                <span className="text-xs text-slate-400">{grayscale}%</span>
              </div>
              <input type="range" min={0} max={100} step={1} value={grayscale} onChange={(e) => setGrayscale(Number(e.target.value))} className="w-full accent-indigo-600" />
            </div>
          </div>

          <div className="mt-auto pt-4 flex gap-3">
            <button onClick={onClose} className="flex-1 py-2.5 border border-slate-200 text-slate-600 font-medium rounded-xl hover:bg-slate-50 transition-colors">
              Cancel
            </button>
            <button onClick={handleSave} className="flex-1 py-2.5 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors flex justify-center items-center gap-2">
              <Check size={18} /> Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Canvas utilities for cropping and filtering
const createImage = (url: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.addEventListener('load', () => resolve(image));
    image.addEventListener('error', (error) => reject(error));
    image.setAttribute('crossOrigin', 'anonymous');
    image.src = url;
  });

function getRadianAngle(degreeValue: number) {
  return (degreeValue * Math.PI) / 180;
}

export async function getEditedImage(
  imageSrc: string,
  pixelCrop: any,
  rotation = 0,
  filters = { brightness: 100, contrast: 100, grayscale: 0 }
): Promise<string> {
  const image = await createImage(imageSrc);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    throw new Error('No 2d context');
  }

  const maxSize = Math.max(image.width, image.height);
  const safeArea = 2 * ((maxSize / 2) * Math.sqrt(2));

  canvas.width = safeArea;
  canvas.height = safeArea;

  ctx.translate(safeArea / 2, safeArea / 2);
  ctx.rotate(getRadianAngle(rotation));
  ctx.translate(-safeArea / 2, -safeArea / 2);

  // Apply filters before drawing the image
  ctx.filter = `brightness(${filters.brightness}%) contrast(${filters.contrast}%) grayscale(${filters.grayscale}%)`;

  ctx.drawImage(
    image,
    safeArea / 2 - image.width / 2,
    safeArea / 2 - image.height / 2
  );

  const data = ctx.getImageData(0, 0, safeArea, safeArea);

  canvas.width = pixelCrop.width;
  canvas.height = pixelCrop.height;

  ctx.putImageData(
    data,
    Math.round(0 - safeArea / 2 + image.width / 2 - pixelCrop.x),
    Math.round(0 - safeArea / 2 + image.height / 2 - pixelCrop.y)
  );

  return new Promise((resolve) => {
    canvas.toBlob((file) => {
      if (file) {
        resolve(URL.createObjectURL(file));
      }
    }, 'image/jpeg');
  });
}
