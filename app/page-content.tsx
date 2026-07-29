'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Settings, Printer, Download, Columns, FileText, Image as ImageIcon, LayoutTemplate, Palette, Type, Save, LogIn, LogOut, Cloud, FileStack } from 'lucide-react';
import Image from 'next/image';
import { useAuth } from '@/lib/auth-context';
import { db } from '@/lib/firebase';
import { collection, addDoc, getDocs, doc, setDoc, query, where, serverTimestamp } from 'firebase/firestore';

type ColumnLayout = '1-col' | '2-col' | '3-col';

interface Article {
  id: string;
  title: string;
  subtitle?: string;
  content: string;
  imageUrl?: string;
}

const DEFAULT_ARTICLES: Article[] = [
  {
    id: '1',
    title: 'The Future of Digital Publishing in the AI Era',
    subtitle: 'How machine learning is transforming editorial design and content creation.',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.\n\nExcepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
    imageUrl: 'https://picsum.photos/seed/editorial1/800/600',
  },
  {
    id: '2',
    title: 'Minimalism: A Timeless Aesthetic',
    content: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.\n\nUt enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?',
  },
  {
    id: '3',
    title: 'Sustainable Design Practices',
    content: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio.',
    imageUrl: 'https://picsum.photos/seed/editorial2/600/800',
  }
];

export default function NewsletterStudio() {
  const { user, signIn, logOut } = useAuth();
  const [layout, setLayout] = useState<ColumnLayout>('2-col');
  const [accentColor, setAccentColor] = useState('#0f172a'); // slate-900
  const [masthead, setMasthead] = useState('THE CHRONICLE');
  const [articles, setArticles] = useState<Article[]>(DEFAULT_ARTICLES);
  const [watermarkOpacity, setWatermarkOpacity] = useState(0.03);
  
  const [documents, setDocuments] = useState<any[]>([]);
  const [currentDocId, setCurrentDocId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const loadDocuments = useCallback(async () => {
    if (!user) return;
    const q = query(collection(db, 'documents'), where('userId', '==', user.uid));
    const querySnapshot = await getDocs(q);
    const docs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setDocuments(docs);
  }, [user]);

  useEffect(() => {
    if (user) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      loadDocuments().catch(console.error);
    } else {
      setDocuments([]);
      setCurrentDocId(null);
    }
  }, [user, loadDocuments]);

  const handleSave = async () => {
    if (!user) {
      alert("Please log in to save documents.");
      return;
    }
    setIsSaving(true);
    try {
      const docData: any = {
        userId: user.uid,
        title: masthead, // using masthead as title
        masthead,
        accentColor,
        layout,
        articles,
        updatedAt: serverTimestamp(),
      };
      
      if (currentDocId) {
        await setDoc(doc(db, 'documents', currentDocId), docData, { merge: true });
      } else {
        docData.createdAt = serverTimestamp() as any;
        const newDoc = await addDoc(collection(db, 'documents'), docData);
        setCurrentDocId(newDoc.id);
      }
      await loadDocuments();
      alert("Saved successfully!");
    } catch (error) {
      console.error("Error saving document:", error);
      alert("Error saving document. Check console.");
    } finally {
      setIsSaving(false);
    }
  };

  const loadDocument = (docData: any) => {
    setCurrentDocId(docData.id);
    setMasthead(docData.masthead || 'THE CHRONICLE');
    setAccentColor(docData.accentColor || '#0f172a');
    setLayout(docData.layout || '2-col');
    if (docData.articles && docData.articles.length > 0) {
      setArticles(docData.articles);
    }
  };

  const startNew = () => {
    setCurrentDocId(null);
    setMasthead('THE CHRONICLE');
    setArticles(DEFAULT_ARTICLES);
  };

  const handleArticleUpdate = (index: number, field: keyof Article, value: string) => {
    const updated = [...articles];
    updated[index] = { ...updated[index], [field]: value };
    setArticles(updated);
  };

  const handlePrint = () => {
    window.print();
  };

  const getColumnCount = () => {
    if (layout === '1-col') return 'columns-1';
    if (layout === '2-col') return 'columns-1 md:columns-2';
    if (layout === '3-col') return 'columns-1 md:columns-2 lg:columns-3';
    return 'columns-1 md:columns-2';
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 font-sans">
      {/* Sidebar - Settings (Hidden when printing) */}
      <aside className="no-print w-full md:w-80 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0 overflow-y-auto">
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-slate-900 flex items-center justify-center text-white">
            <LayoutTemplate size={18} />
          </div>
          <div>
            <h1 className="font-bold text-slate-900">Lumina Studio</h1>
            <p className="text-xs text-slate-500">Editorial Newsletter System</p>
          </div>
        </div>

        <div className="flex-1 p-6 space-y-8">
          {/* Quick Tip */}
          <section className="bg-slate-100 p-4 rounded-lg space-y-2">
            <h3 className="text-xs font-bold text-slate-800 uppercase flex items-center gap-2">
              <Type size={14} /> Editable Canvas
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Click any text on the newsletter preview to edit its content. Type directly onto the page to replace the placeholder text.
            </p>
          </section>

          <hr className="border-slate-100" />

          {/* Cloud Storage & Authentication */}
          <section className="space-y-4">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Cloud size={14} /> Cloud Workspace
            </h3>
            
            {!user ? (
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-center space-y-3">
                <p className="text-xs text-slate-600">Log in to save and manage your newsletter templates across devices.</p>
                <button 
                  onClick={signIn}
                  className="w-full py-2 px-4 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                >
                  <LogIn size={16} /> Sign In with Google
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <div className="truncate pr-2">
                    <p className="text-sm font-semibold text-slate-800 truncate">{user.displayName || 'Creator'}</p>
                    <p className="text-xs text-slate-500 truncate">{user.email}</p>
                  </div>
                  <button onClick={logOut} className="text-slate-400 hover:text-red-500 p-1" title="Sign Out">
                    <LogOut size={16} />
                  </button>
                </div>
                
                <div className="flex gap-2">
                  <button 
                    onClick={handleSave}
                    disabled={isSaving}
                    className={`flex-1 py-2 px-3 ${isSaving ? 'bg-slate-400' : 'bg-slate-900 hover:bg-slate-800'} text-white rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-medium`}
                  >
                    <Save size={16} /> {isSaving ? 'Saving...' : 'Save Layout'}
                  </button>
                  <button 
                    onClick={startNew}
                    className="py-2 px-3 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                    title="New Document"
                  >
                    <FileStack size={16} />
                  </button>
                </div>

                {documents.length > 0 && (
                  <div className="space-y-2 mt-4">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Your Documents</label>
                    <div className="max-h-40 overflow-y-auto space-y-1">
                      {documents.map(doc => (
                        <button
                          key={doc.id}
                          onClick={() => loadDocument(doc)}
                          className={`w-full text-left px-3 py-2 text-sm rounded ${currentDocId === doc.id ? 'bg-slate-100 font-semibold text-slate-900' : 'text-slate-600 hover:bg-slate-50'}`}
                        >
                          <span className="truncate block">{doc.title || 'Untitled'}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>

          <hr className="border-slate-100" />

          {/* Export Actions */}
          <section className="space-y-3">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Download size={14} /> Output
            </h3>
            <button 
              onClick={handlePrint}
              className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-medium"
            >
              <Printer size={16} /> Export to PDF / Print
            </button>
            <p className="text-xs text-slate-500 text-center">A4 size, portrait orientation.</p>
          </section>

          <hr className="border-slate-100" />

          {/* Layout Settings */}
          <section className="space-y-4">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Columns size={14} /> Column System
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {(['1-col', '2-col', '3-col'] as ColumnLayout[]).map((col) => (
                <button
                  key={col}
                  onClick={() => setLayout(col)}
                  className={`py-2 px-3 rounded text-sm font-medium transition-all ${
                    layout === col 
                      ? 'bg-slate-900 text-white shadow-md' 
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {col.charAt(0)} Col
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Intelligent flow applied. 1 column for features, 2-3 for dense news sections.
            </p>
          </section>

          <hr className="border-slate-100" />

          {/* Branding Settings */}
          <section className="space-y-4">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Palette size={14} /> Brand Identity
            </h3>
            
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-700">Masthead Title</label>
              <input 
                type="text" 
                value={masthead}
                onChange={(e) => setMasthead(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:ring-2 focus:ring-slate-900 outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-700">Accent Color</label>
              <div className="flex gap-2">
                {['#0f172a', '#b91c1c', '#0369a1', '#15803d', '#b45309'].map((color) => (
                  <button
                    key={color}
                    onClick={() => setAccentColor(color)}
                    className={`w-8 h-8 rounded-full border-2 transition-transform ${
                      accentColor === color ? 'border-slate-400 scale-110' : 'border-transparent hover:scale-105'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </section>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 p-4 md:p-12 overflow-y-auto">
        <div className="max-w-4xl mx-auto space-y-4 no-print mb-6">
          <h2 className="text-lg font-semibold text-slate-800">Print Preview</h2>
          <p className="text-sm text-slate-500">
            This workspace accurately simulates an A4 sheet. All margins and typography are precisely scaled for print and digital PDF distribution.
          </p>
        </div>

        {/* A4 Page Container */}
        <div className="a4-page relative overflow-hidden flex flex-col" style={{ padding: '30mm 20mm 25mm 30mm' }}>
          
          {/* Watermark */}
          <div 
            className="absolute inset-0 pointer-events-none flex items-center justify-center z-0"
            style={{ opacity: watermarkOpacity }}
          >
             <div className="w-[150%] h-[150%] rotate-[-45deg] flex items-center justify-center">
                <span className="font-serif font-black text-slate-900 text-[12rem] tracking-widest uppercase">
                  {masthead}
                </span>
             </div>
          </div>

          {/* Page Content (Z-10 to stay above watermark) */}
          <div className="relative z-10 flex-1 flex flex-col">
            
            {/* Header / Masthead */}
            <header className="mb-10 border-b-4 pb-6" style={{ borderColor: accentColor }}>
              <div className="flex justify-between items-end mb-4">
                <h1 
                  className="font-sans font-black text-6xl tracking-tighter uppercase"
                  style={{ color: accentColor }}
                >
                  {masthead}
                </h1>
                <div className="text-right">
                  <p className="font-sans text-xs font-bold tracking-widest text-slate-500 uppercase">Issue No. 12</p>
                  <p className="font-sans text-xs tracking-wider text-slate-400 uppercase">October 2026</p>
                </div>
              </div>
              <div className="flex justify-between items-center text-xs font-sans font-medium uppercase tracking-widest text-slate-600 border-t border-slate-200 pt-3 mt-3">
                <span>The Global Authority in Design</span>
                <span>lumina-studio.com</span>
                <span>Vol. IV</span>
              </div>
            </header>

            {/* Articles Flow */}
            <div className={`flex-1 gap-8 ${getColumnCount()}`}>
              {articles.map((article, index) => (
                <article key={article.id} className="break-inside-avoid mb-10">
                  {/* Image (if exists and on single column or top of article) */}
                  {article.imageUrl && (
                    <div className="mb-4 relative w-full h-48 md:h-64 rounded overflow-hidden">
                       <Image 
                         src={article.imageUrl} 
                         alt={article.title} 
                         fill
                         className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                         referrerPolicy="no-referrer"
                       />
                    </div>
                  )}
                  
                  <h2 
                    className="font-sans font-extrabold text-2xl leading-tight mb-2 tracking-tight outline-none focus:ring-2 focus:ring-slate-200 rounded"
                    style={{ color: accentColor }}
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleArticleUpdate(index, 'title', e.currentTarget.textContent || '')}
                  >
                    {article.title}
                  </h2>
                  
                  {article.subtitle && (
                    <h3 
                      className="font-sans font-semibold text-sm text-slate-500 mb-3 leading-snug outline-none focus:ring-2 focus:ring-slate-200 rounded"
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => handleArticleUpdate(index, 'subtitle', e.currentTarget.textContent || '')}
                    >
                      {article.subtitle}
                    </h3>
                  )}

                  <div 
                    className="font-serif text-sm leading-relaxed text-slate-800 space-y-4 text-justify hyphen-auto outline-none focus:ring-2 focus:ring-slate-200 rounded p-1 -m-1"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleArticleUpdate(index, 'content', e.currentTarget.innerText || '')}
                  >
                    {article.content.split('\n\n').map((paragraph, pIdx) => (
                      <p key={pIdx}>
                        {pIdx === 0 && index === 0 ? (
                          <span className="float-left text-5xl font-black mr-2 leading-none" style={{ color: accentColor }} contentEditable={false}>
                            {paragraph.charAt(0)}
                          </span>
                        ) : null}
                        {pIdx === 0 && index === 0 ? paragraph.substring(1) : paragraph}
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            
            {/* Footer / Pagination */}
            <footer className="mt-auto pt-6 border-t border-slate-200 flex justify-between items-center text-xs font-sans text-slate-400 uppercase tracking-widest">
              <span>{masthead} — Exclusive Edition</span>
              <span className="font-bold" style={{ color: accentColor }}>Page 1</span>
            </footer>
          </div>
        </div>

      </main>
    </div>
  );
}
