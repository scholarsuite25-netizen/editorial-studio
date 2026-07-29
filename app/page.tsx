'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Settings, Printer, Download, Columns, FileText, Image as ImageIcon, 
  LayoutTemplate, Palette, Type, Droplet, LayoutGrid, Layers, CheckCircle2,
  Upload, Plus, GripVertical, Trash2, Pencil, Maximize2, ZoomIn, ZoomOut, ChevronRight, Crown, Bold, Italic, Strikethrough, List, ListOrdered, Heading1, Heading2, Quote, Undo, Redo
} from 'lucide-react';
import Image from 'next/image';
import { RichTextEditor } from '@/components/RichTextEditor';
import { ColorPicker } from '@/components/ColorPicker';
import { ImageEditorModal } from '@/components/ImageEditorModal';

// Types
interface Article {
  id: string;
  title: string;
  subtitle?: string;
  content: string;
  imageUrl?: string;
  caption?: string;
}

const DEFAULT_ARTICLES: Article[] = [
  {
    id: '1',
    title: 'The Future of Digital Publishing in the AI Era',
    subtitle: 'How machine learning is transforming editorial design and content creation.',
    content: 'The landscape of publishing is shifting rapidly. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    imageUrl: 'https://picsum.photos/seed/editorial1/800/600',
    caption: 'AI generation in action.'
  },
  {
    id: '2',
    title: 'Minimalism: A Timeless Aesthetic',
    content: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est.',
  }
];

export default function NewsletterStudio() {
  const [activeStep, setActiveStep] = useState('basic');
  
  // State: Basic Info
  const [basicInfo, setBasicInfo] = useState({
    name: '',
    issue: '',
    date: '',
    organization: ''
  });

  // State: Content
  const [inputMode, setInputMode] = useState<'docx' | 'manual'>('manual');
  const [articles, setArticles] = useState<Article[]>(DEFAULT_ARTICLES);
  const [assets, setAssets] = useState<{id: string, url: string, caption: string, autoEnhance?: boolean}[]>([]);

  // State: Branding
  const [branding, setBranding] = useState({
    primary: '#0f172a',
    secondary: '#475569',
    accent: '#3b82f6',
    font: 'modern' // modern, editorial, corporate, classic
  });

  // State: Watermark
  const [watermark, setWatermark] = useState({
    show: true,
    opacity: 0.05,
    type: 'text',
    text: 'LUMINA',
    imageUrl: ''
  });

  // State: Layout
  const [layout, setLayout] = useState({
    style: 'magazine',
    columns: 'auto',
    wrap: true,
    enhance: true
  });

  // State: Output
  const [output, setOutput] = useState({
    docx: true,
    pdf: true,
    template: false,
    styleGuide: false
  });

  // UI State
  const [previewZoom, setPreviewZoom] = useState(100);
  const [showPricing, setShowPricing] = useState(false);

  // Steps definition
  const steps = [
    { id: 'basic', label: 'Basic Info', icon: FileText },
    { id: 'content', label: 'Content', icon: Type },
    { id: 'media', label: 'Media', icon: ImageIcon },
    { id: 'branding', label: 'Branding', icon: Palette },
    { id: 'watermark', label: 'Watermark', icon: Droplet },
    { id: 'layout', label: 'Layout', icon: LayoutGrid },
    { id: 'output', label: 'Export', icon: Settings },
  ];

  return (
    <div className="h-screen flex bg-slate-100 overflow-hidden text-slate-900 font-sans">
      
      {/* Primary Sidebar - Step Navigation */}
      <aside className="w-20 bg-white border-r border-slate-200 flex flex-col items-center py-6 z-20">
        <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white mb-8 shadow-sm cursor-pointer">
          <LayoutTemplate size={20} />
        </div>
        
        <div className="flex-1 flex flex-col gap-2 w-full px-2">
          {steps.map(step => {
            const Icon = step.icon;
            const isActive = activeStep === step.id;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                className={`group relative flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-200 ${
                  isActive ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
                }`}
                title={step.label}
              >
                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-[10px] font-medium mt-1.5 opacity-0 group-hover:opacity-100 absolute -bottom-1 translate-y-full bg-slate-800 text-white px-2 py-0.5 rounded shadow-sm whitespace-nowrap z-50">
                  {step.label}
                </span>
              </button>
            )
          })}
        </div>

        <button 
          onClick={() => setShowPricing(true)}
          className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 hover:bg-amber-100 flex items-center justify-center transition-colors mb-4"
        >
          <Crown size={20} />
        </button>
      </aside>

      {/* Secondary Sidebar - Step Content */}
      <aside className="w-80 bg-white border-r border-slate-200 flex flex-col h-full z-10 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-bold text-lg text-slate-800 flex items-center gap-2">
            {steps.find(s => s.id === activeStep)?.label}
          </h2>
        </div>
        
        <div className="flex-1 overflow-y-auto p-5 scrollbar-thin">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.15 }}
            >
              {/* STEP: BASIC INFO */}
              {activeStep === 'basic' && (
                <div className="space-y-5">
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Newsletter Name</label>
                      <span className="text-[10px] text-slate-400">Optional</span>
                    </div>
                    <input 
                      type="text" 
                      placeholder="THE CHRONICLE"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                      value={basicInfo.name}
                      onChange={(e) => setBasicInfo({...basicInfo, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Issue Title</label>
                      <span className="text-[10px] text-slate-400">Optional</span>
                    </div>
                    <input 
                      type="text" 
                      placeholder="Vol. 42 - Innovation Issue"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                      value={basicInfo.issue}
                      onChange={(e) => setBasicInfo({...basicInfo, issue: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Publication Date</label>
                      <span className="text-[10px] text-slate-400">Optional</span>
                    </div>
                    <input 
                      type="date" 
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-slate-500"
                      value={basicInfo.date}
                      onChange={(e) => setBasicInfo({...basicInfo, date: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Organization Name</label>
                      <span className="text-[10px] text-slate-400">Optional</span>
                    </div>
                    <input 
                      type="text" 
                      placeholder="Lumina Media"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                      value={basicInfo.organization}
                      onChange={(e) => setBasicInfo({...basicInfo, organization: e.target.value})}
                    />
                  </div>
                </div>
              )}

              {/* STEP: CONTENT */}
              {activeStep === 'content' && (
                <div className="space-y-6">
                  <div className="flex bg-slate-100 p-1 rounded-lg">
                    <button 
                      onClick={() => setInputMode('manual')}
                      className={`flex-1 text-xs py-2 rounded-md font-medium transition-colors ${inputMode === 'manual' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                      Manual Input
                    </button>
                    <button 
                      onClick={() => setInputMode('docx')}
                      className={`flex-1 text-xs py-2 rounded-md font-medium transition-colors ${inputMode === 'docx' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                      Upload DOCX
                    </button>
                  </div>

                  {inputMode === 'docx' ? (
                    <label className="border-2 border-dashed border-slate-200 rounded-xl p-8 flex flex-col items-center justify-center text-center bg-slate-50 hover:bg-slate-100/50 transition-colors cursor-pointer group">
                      <input 
                        type="file" 
                        accept=".docx"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          try {
                            const mammothModule = await import('mammoth');
                            const mammoth = mammothModule.default || mammothModule;
                            const arrayBuffer = await file.arrayBuffer();
                            const result = await mammoth.convertToHtml({ arrayBuffer });
                            
                            setArticles([...articles, {
                              id: Math.random().toString(36).substr(2, 9),
                              title: file.name.replace('.docx', ''),
                              content: result.value || 'No text extracted.',
                            }]);
                            setInputMode('manual');
                          } catch (err) {
                            console.error('Error parsing DOCX:', err);
                            alert('Failed to parse DOCX file.');
                          }
                        }}
                      />
                      <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                        <Upload className="text-indigo-500" size={20} />
                      </div>
                      <p className="text-sm font-semibold text-slate-700">Drag & drop your DOCX</p>
                      <p className="text-xs text-slate-500 mt-1">or click to browse</p>
                    </label>
                  ) : (
                    <div className="space-y-4">
                      {articles.map((article, idx) => (
                        <div 
                          key={article.id} 
                          draggable
                          onDragStart={(e) => {
                            e.dataTransfer.setData('text/plain', idx.toString());
                          }}
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={(e) => {
                            e.preventDefault();
                            const dragIdx = parseInt(e.dataTransfer.getData('text/plain'), 10);
                            if (isNaN(dragIdx) || dragIdx === idx) return;
                            const newArticles = [...articles];
                            const [dragged] = newArticles.splice(dragIdx, 1);
                            newArticles.splice(idx, 0, dragged);
                            setArticles(newArticles);
                          }}
                          className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm group"
                        >
                          <div className="bg-slate-50 px-3 py-2 border-b border-slate-100 flex items-center justify-between">
                            <div className="flex items-center gap-2 text-slate-500 cursor-grab active:cursor-grabbing">
                              <GripVertical size={14} />
                              <span className="text-xs font-semibold">Article {idx + 1}</span>
                            </div>
                            <button 
                              onClick={() => setArticles(articles.filter(a => a.id !== article.id))}
                              className="text-slate-400 hover:text-red-500 transition-colors p-1"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                          <div className="p-3 space-y-3">
                            <input 
                              type="text" 
                              placeholder="Headline"
                              className="w-full px-2 py-1.5 text-sm font-semibold focus:outline-none border-b border-transparent focus:border-indigo-500/30 bg-transparent transition-colors placeholder:font-normal"
                              value={article.title}
                              onChange={(e) => {
                                const newArticles = [...articles];
                                newArticles[idx].title = e.target.value;
                                setArticles(newArticles);
                              }}
                            />
                            <RichTextEditor
                              content={article.content}
                              onChange={(html) => {
                                const newArticles = [...articles];
                                newArticles[idx].content = html;
                                setArticles(newArticles);
                              }}
                            />
                          </div>
                        </div>
                      ))}
                      
                      <button 
                        onClick={() => {
                          setArticles([...articles, {
                            id: Math.random().toString(36).substr(2, 9),
                            title: '',
                            content: ''
                          }]);
                        }}
                        className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50/50 transition-all flex items-center justify-center gap-2"
                      >
                        <Plus size={16} /> Add Article
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* STEP: MEDIA */}
              {activeStep === 'media' && (
                <div className="space-y-6">
                  <div className="space-y-3">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Asset Library</label>
                    <label className="border-2 border-dashed border-slate-200 rounded-xl p-8 flex flex-col items-center justify-center text-center bg-slate-50 hover:bg-slate-100/50 transition-colors cursor-pointer group w-full">
                      <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                        <Upload className="text-indigo-500" size={20} />
                      </div>
                      <p className="text-sm font-semibold text-slate-700">Upload Images</p>
                      <p className="text-xs text-slate-500 mt-1">Click to browse or drag and drop</p>
                      <input 
                        type="file" 
                        className="hidden" 
                        accept="image/*" 
                        multiple 
                        onChange={(e) => {
                          if (e.target.files) {
                            Array.from(e.target.files).forEach(f => {
                              const url = URL.createObjectURL(f);
                              const img = new window.Image();
                              img.onload = () => {
                                const isLowRes = img.width < 1000 || img.height < 1000;
                                setAssets(prev => [...prev, {
                                  id: Math.random().toString(36).substr(2, 9),
                                  url,
                                  caption: '',
                                  autoEnhance: isLowRes
                                }]);
                              };
                              img.src = url;
                            });
                          }
                        }} 
                      />
                    </label>
                  </div>
                  
                  {assets.length > 0 && (
                    <div className="space-y-3">
                      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Uploaded Assets</label>
                      <div className="grid grid-cols-2 gap-3">
                        {assets.map((asset, idx) => (
                          <div key={asset.id} className="bg-slate-50 rounded-lg border border-slate-200 overflow-hidden flex flex-col group">
                            <div className="relative aspect-square">
                              <img src={asset.url} alt="" className="absolute inset-0 w-full h-full object-cover" style={{ filter: asset.autoEnhance ? 'url(#sharpen) contrast(1.05) saturate(1.1)' : 'none' }} />
                              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button 
                                  onClick={() => setEditingAsset(asset.id)}
                                  className="p-1.5 bg-white/80 hover:bg-indigo-50 text-indigo-500 rounded shadow-sm"
                                >
                                  <Pencil size={14} />
                                </button>
                                <button 
                                  onClick={() => setAssets(assets.filter(a => a.id !== asset.id))}
                                  className="p-1.5 bg-white/80 hover:bg-red-50 text-red-500 rounded shadow-sm"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </div>
                            <div className="p-2 border-t border-slate-200">
                              <input 
                                type="text"
                                placeholder="Add caption..."
                                className="w-full text-[10px] bg-transparent focus:outline-none placeholder:text-slate-400"
                                value={asset.caption}
                                onChange={(e) => {
                                  const newAssets = [...assets];
                                  newAssets[idx].caption = e.target.value;
                                  setAssets(newAssets);
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* STEP: BRANDING */}
              {activeStep === 'branding' && (
                <div className="space-y-6">
                  <div className="space-y-3">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Brand Colors</label>
                    <div className="grid grid-cols-3 gap-3">
                      <ColorPicker 
                        label="Primary" 
                        value={branding.primary} 
                        onChange={(val) => setBranding({...branding, primary: val})} 
                      />
                      <ColorPicker 
                        label="Secondary" 
                        value={branding.secondary} 
                        onChange={(val) => setBranding({...branding, secondary: val})} 
                      />
                      <ColorPicker 
                        label="Accent" 
                        value={branding.accent} 
                        onChange={(val) => setBranding({...branding, accent: val})} 
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Typography System</label>
                    <div className="grid gap-2">
                      {['modern', 'editorial', 'corporate', 'classic'].map(font => (
                        <button 
                          key={font}
                          onClick={() => setBranding({...branding, font})}
                          className={`px-4 py-3 rounded-xl border text-left flex items-center justify-between transition-all ${branding.font === font ? 'border-indigo-600 ring-1 ring-indigo-600 bg-indigo-50/30' : 'border-slate-200 hover:border-slate-300 bg-white'}`}
                        >
                          <span className="text-sm font-medium capitalize">{font}</span>
                          {branding.font === font && <CheckCircle2 size={16} className="text-indigo-600" />}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP: WATERMARK */}
              {activeStep === 'watermark' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-3 border border-slate-200 rounded-xl bg-slate-50">
                    <span className="text-sm font-medium text-slate-700">Show Watermark</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer" 
                        checked={watermark.show}
                        onChange={(e) => setWatermark({...watermark, show: e.target.checked})}
                      />
                      <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                  </div>
                  
                  <div className={`space-y-5 transition-opacity ${!watermark.show ? 'opacity-50 pointer-events-none' : ''}`}>
                    <div className="flex bg-slate-100 p-1 rounded-lg">
                      <button 
                        onClick={() => setWatermark({...watermark, type: 'text'})}
                        className={`flex-1 text-xs py-2 rounded-md font-medium transition-colors ${watermark.type === 'text' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
                      >
                        Text
                      </button>
                      <button 
                        onClick={() => setWatermark({...watermark, type: 'image'})}
                        className={`flex-1 text-xs py-2 rounded-md font-medium transition-colors ${watermark.type === 'image' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
                      >
                        Image
                      </button>
                    </div>

                    {watermark.type === 'text' ? (
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Watermark Text</label>
                        <input 
                          type="text" 
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all uppercase"
                          value={watermark.text}
                          onChange={(e) => setWatermark({...watermark, text: e.target.value.toUpperCase()})}
                        />
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Upload Watermark</label>
                        <label className="border-2 border-dashed border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center text-center bg-slate-50 hover:bg-slate-100/50 transition-colors cursor-pointer group w-full">
                          {watermark.imageUrl ? (
                            <img src={watermark.imageUrl} className="max-h-16 object-contain mb-2 opacity-50" alt="Watermark preview" />
                          ) : (
                            <Upload className="text-indigo-400 mb-2 group-hover:scale-110 transition-transform" size={20} />
                          )}
                          <p className="text-xs font-semibold text-slate-700">{watermark.imageUrl ? 'Change Image' : 'Click to browse'}</p>
                          <input type="file" className="hidden" accept="image/*" onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              const url = URL.createObjectURL(e.target.files[0]);
                              setWatermark({...watermark, imageUrl: url});
                            }
                          }} />
                        </label>
                      </div>
                    )}
                    
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center mb-1">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Opacity</label>
                        <span className="text-xs text-slate-500 font-medium">{Math.round(watermark.opacity * 100)}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="0" max="0.3" step="0.01"
                        className="w-full accent-indigo-600"
                        value={watermark.opacity}
                        onChange={(e) => setWatermark({...watermark, opacity: parseFloat(e.target.value)})}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP: LAYOUT */}
              {activeStep === 'layout' && (
                <div className="space-y-6">
                  <div className="space-y-3">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Layout Style</label>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { id: 'minimal', label: 'Minimal', icon: <div className="w-full h-8 bg-slate-100 rounded border border-slate-200" /> },
                        { id: 'magazine', label: 'Magazine', icon: <div className="w-full h-8 flex gap-1"><div className="w-1/3 bg-slate-100 rounded border border-slate-200"/><div className="flex-1 bg-slate-100 rounded border border-slate-200"/></div> },
                        { id: 'corporate', label: 'Corporate', icon: <div className="w-full h-8 flex flex-col gap-1"><div className="w-full h-3 bg-slate-100 rounded border border-slate-200"/><div className="w-full flex-1 bg-slate-100 rounded border border-slate-200"/></div> },
                        { id: 'creative', label: 'Creative', icon: <div className="w-full h-8 flex gap-1"><div className="flex-1 bg-indigo-100 rounded border border-indigo-200"/><div className="flex-1 bg-amber-100 rounded border border-amber-200"/></div> },
                      ].map(style => (
                        <button 
                          key={style.id}
                          onClick={() => setLayout({...layout, style: style.id})}
                          className={`p-3 rounded-xl border text-left transition-all flex flex-col gap-2 ${layout.style === style.id ? 'border-indigo-600 ring-1 ring-indigo-600 bg-indigo-50/30' : 'border-slate-200 hover:border-slate-300 bg-white'}`}
                        >
                          {style.icon}
                          <span className="text-xs font-medium text-slate-700 block text-center mt-1">{style.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Columns</label>
                    <select 
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                      value={layout.columns}
                      onChange={(e) => setLayout({...layout, columns: e.target.value})}
                    >
                      <option value="auto">Auto (Smart Flow)</option>
                      <option value="1-col">Force 1 Column</option>
                      <option value="2-col">Force 2 Columns</option>
                      <option value="3-col">Force 3 Columns</option>
                    </select>
                  </div>
                  
                  {/* AI Hints */}
                  <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 flex gap-3">
                    <div className="mt-0.5"><Layers className="text-blue-500" size={16} /></div>
                    <div>
                      <p className="text-xs font-semibold text-blue-900">AI Layout Assistant Active</p>
                      <p className="text-[11px] text-blue-700 mt-1 leading-relaxed">Auto-balancing articles across pages to minimize orphans. Large images will span columns automatically.</p>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Add placeholders for Media, Watermark, Output if needed for brevity, but I will flesh out Output */}
              {activeStep === 'output' && (
                <div className="space-y-6">
                  <div className="space-y-3">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Included Assets</label>
                    <div className="space-y-2">
                      {[
                        { id: 'docx', label: 'Editable DOCX', desc: 'Preserves all text styles and margins' },
                        { id: 'pdf', label: 'Print-Ready PDF', desc: 'CMYK compatible, flattened fonts' },
                        { id: 'template', label: 'Reusable Template', desc: 'Save as a Lumina preset' },
                        { id: 'styleGuide', label: 'Style Guide PDF', desc: 'Colors, fonts, and specs' },
                      ].map(opt => (
                        <label key={opt.id} className="flex items-start gap-3 p-3 border border-slate-200 rounded-xl bg-white cursor-pointer hover:border-slate-300 transition-colors">
                          <input 
                            type="checkbox" 
                            className="mt-1 w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500" 
                            checked={(output as any)[opt.id]}
                            onChange={(e) => setOutput({...output, [opt.id]: e.target.checked})}
                          />
                          <div>
                            <p className="text-sm font-medium text-slate-800">{opt.label}</p>
                            <p className="text-[11px] text-slate-500 mt-0.5">{opt.desc}</p>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

      </aside>

      {/* Main Preview Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-slate-100/50 relative">
        
        {/* Top Toolbar */}
        <header className="h-16 px-6 border-b border-slate-200 bg-white flex items-center justify-between z-10 shrink-0 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center bg-slate-100 rounded-lg p-1">
              <button 
                onClick={() => setPreviewZoom(Math.max(50, previewZoom - 10))}
                className="p-1.5 text-slate-500 hover:bg-white hover:shadow-sm rounded transition-all"
              >
                <ZoomOut size={16} />
              </button>
              <span className="text-xs font-medium w-12 text-center text-slate-700">{previewZoom}%</span>
              <button 
                onClick={() => setPreviewZoom(Math.min(200, previewZoom + 10))}
                className="p-1.5 text-slate-500 hover:bg-white hover:shadow-sm rounded transition-all"
              >
                <ZoomIn size={16} />
              </button>
            </div>
            <div className="h-4 w-px bg-slate-200"></div>
            <button className="text-xs font-medium text-slate-600 hover:text-slate-900 flex items-center gap-2">
              <Maximize2 size={14} /> View Mode
            </button>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400 mr-2 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Auto-saved
            </span>
            <button onClick={() => window.print()} className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 active:scale-95 text-white text-sm font-medium rounded-xl shadow-sm transition-all flex items-center gap-2">
              Generate Newsletter <ChevronRight size={16} />
            </button>
          </div>
        </header>

        {/* Canvas Area */}
        <div className="flex-1 overflow-auto p-8 flex items-start justify-center relative">
          
          {/* A4 Page Simulation */}
          <motion.div 
            className="bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] transition-transform origin-top relative overflow-hidden"
            style={{ 
              width: '210mm', 
              minHeight: '297mm',
              scale: previewZoom / 100,
              fontFamily: branding.font === 'modern' ? 'var(--font-sans)' : 
                          branding.font === 'editorial' ? 'var(--font-serif)' : 'var(--font-sans)'
            }}
          >
            {/* Watermark Layer */}
            {watermark.show && (
              <div 
                className="absolute inset-0 pointer-events-none flex items-center justify-center z-0 overflow-hidden mix-blend-multiply"
                style={{ opacity: watermark.opacity }}
              >
                {watermark.type === 'image' && watermark.imageUrl ? (
                  <img src={watermark.imageUrl} alt="" className="max-w-[80%] max-h-[80%] object-contain" />
                ) : (
                  <div className="text-[150px] font-black tracking-tighter text-slate-900 -rotate-45 select-none whitespace-nowrap">
                    {watermark.text}
                  </div>
                )}
              </div>
            )}

            {/* Newsletter Content */}
            <div className="relative z-10 pl-[30mm] pr-[20mm] pt-[20mm] pb-[30mm] flex flex-col h-full min-h-[297mm] bg-white/90">
              
              {/* Header / Masthead */}
              {(basicInfo.name || basicInfo.organization || basicInfo.date || basicInfo.issue) && (
                <header className="border-b-[3px] pb-6 mb-8" style={{ borderColor: branding.primary }}>
                  <div className="flex justify-between items-end mb-4">
                    <h1 className="text-5xl font-black tracking-tighter" style={{ color: branding.primary }}>
                      {basicInfo.name}
                    </h1>
                    <div className="text-right">
                      {basicInfo.organization && (
                        <p className="text-sm font-bold uppercase tracking-widest" style={{ color: branding.secondary }}>{basicInfo.organization}</p>
                      )}
                      {basicInfo.date && (
                        <p className="text-xs mt-1" style={{ color: branding.accent }}>{new Date(basicInfo.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                      )}
                    </div>
                  </div>
                  {basicInfo.issue && (
                    <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest py-2 border-t border-slate-200" style={{ color: branding.secondary }}>
                      <span>{basicInfo.issue}</span>
                      <span>Premium Edition</span>
                    </div>
                  )}
                </header>
              )}

              {/* Dynamic Columns Layout */}
              <div className={`flex-1 ${
                layout.columns === '1-col' ? 'columns-1' :
                layout.columns === '3-col' ? 'columns-3 gap-8' :
                layout.columns === 'auto' ? 'columns-1 md:columns-2 gap-8' :
                'columns-2 gap-8'
              }`}>
                {articles.map((article, idx) => (
                  <article key={article.id} className="break-inside-avoid mb-8">
                    {article.imageUrl && (
                      <div className="mb-4 relative w-full aspect-video rounded overflow-hidden">
                        <img src={article.imageUrl} alt="" className="absolute inset-0 w-full h-full object-cover" />
                      </div>
                    )}
                    <h2 className="text-2xl font-bold leading-tight mb-2" style={{ color: branding.primary }}>
                      {article.title}
                    </h2>
                    {article.subtitle && (
                      <h3 className="text-sm font-semibold italic mb-3" style={{ color: branding.secondary }}>
                        {article.subtitle}
                      </h3>
                    )}
                    <div 
                      className="text-[13px] leading-relaxed text-slate-800 text-justify prose prose-sm prose-slate max-w-none prose-p:my-1 prose-headings:my-2 prose-headings:text-inherit prose-a:text-indigo-600 prose-ul:my-1 prose-ol:my-1" 
                      dangerouslySetInnerHTML={{ __html: article.content }} 
                    />
                  </article>
                ))}
                {assets.length > 0 && (
                  <div className="break-inside-avoid mb-8">
                    <h2 className="text-xl font-bold leading-tight mb-4" style={{ color: branding.primary }}>
                      Gallery
                    </h2>
                    <div className="grid grid-cols-2 gap-4">
                      {assets.map((asset) => (
                        <div key={asset.id} className="flex flex-col gap-2">
                          <div className="relative w-full aspect-[4/3] rounded overflow-hidden">
                            <img src={asset.url} alt={asset.caption || ''} className="absolute inset-0 w-full h-full object-cover" style={{ filter: asset.autoEnhance ? 'url(#sharpen) contrast(1.05) saturate(1.1)' : 'none' }} />
                          </div>
                          {asset.caption && (
                            <p className="text-[10px] italic text-slate-500 leading-tight">
                              {asset.caption}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              {/* Footer Pagination */}
              <footer className="mt-auto pt-8 flex justify-between items-center text-[10px] text-slate-400 font-medium uppercase tracking-wider border-t border-slate-100">
                <span>{basicInfo.name || ''}</span>
                <span>Page 1</span>
              </footer>

            </div>
          </motion.div>
        </div>
      </main>

      {/* Monetization Modal / Drawer */}
      <AnimatePresence>
        {showPricing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
              onClick={() => setShowPricing(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-white rounded-2xl shadow-2xl relative z-10 w-full max-w-4xl overflow-hidden flex"
            >
              <div className="p-8 w-1/2 flex flex-col justify-center">
                <Crown size={32} className="text-amber-500 mb-4" />
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Upgrade to Pro</h2>
                <p className="text-slate-600 mb-8">Unlock unlimited exports, white-label branding, and advanced AI layout features.</p>
                <div className="space-y-4 mb-8">
                  {['Export to editable DOCX & PDF', 'Remove Lumina watermarks', 'Advanced multi-page layout engine', 'Save custom brand templates'].map(feature => (
                    <div key={feature} className="flex items-center gap-3 text-sm text-slate-700">
                      <CheckCircle2 size={18} className="text-emerald-500 shrink-0" /> {feature}
                    </div>
                  ))}
                </div>
                <button className="py-3 px-6 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition-colors w-full">
                  Upgrade for $15/mo
                </button>
              </div>
              <div className="w-1/2 bg-slate-50 border-l border-slate-100 p-8 flex flex-col justify-center items-center text-center">
                <div className="w-48 h-64 bg-white rounded-lg shadow-lg border border-slate-200 p-4 transform rotate-3">
                  <div className="w-full h-4 bg-slate-200 rounded mb-2"></div>
                  <div className="w-2/3 h-4 bg-slate-200 rounded mb-4"></div>
                  <div className="w-full h-24 bg-slate-100 rounded mb-2"></div>
                  <div className="w-full h-2 bg-slate-100 rounded mb-1"></div>
                  <div className="w-4/5 h-2 bg-slate-100 rounded"></div>
                </div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-8">Agency Plans Available</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <svg width="0" height="0" className="absolute pointer-events-none">
        <filter id="sharpen">
          <feConvolveMatrix order="3 3" preserveAlpha="true" kernelMatrix="0 -1 0 -1 5 -1 0 -1 0" />
        </filter>
      </svg>
    </div>
  );
}
