import dynamic from 'next/dynamic';

const EditorPageClient = dynamic(() => import('./EditorPageClient'), {
  ssr: false,
});

export default function Page() {
  return <EditorPageClient />;
}
