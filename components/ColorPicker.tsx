import React from 'react';

const presetColors = [
  '#0f172a', '#475569', '#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#14b8a6', '#64748b'
];

export const ColorPicker = ({ value, onChange, label }: { value: string, onChange: (color: string) => void, label: string }) => {
  return (
    <div>
      <div className="h-10 rounded-lg border border-slate-200 shadow-sm overflow-hidden mb-2 relative">
        <input type="color" className="absolute top-1/2 left-1/2 w-[150%] h-[150%] -translate-x-1/2 -translate-y-1/2 cursor-pointer" value={value} onChange={(e) => onChange(e.target.value)} />
      </div>
      <p className="text-[10px] text-center text-slate-500 mb-2 font-medium">{label}</p>
      <div className="flex flex-wrap gap-1 justify-center">
        {presetColors.map(color => (
          <button
            key={color}
            type="button"
            className="w-4 h-4 rounded-full border border-slate-200 cursor-pointer shadow-sm hover:scale-110 transition-transform"
            style={{ backgroundColor: color }}
            onClick={() => onChange(color)}
            title={color}
          />
        ))}
      </div>
    </div>
  );
};
