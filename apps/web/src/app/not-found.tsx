import Link from "next/link";
import { FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center bg-gray-50 px-6 text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-gray-400 shadow-sm border border-gray-100">
        <FileQuestion size={32} />
      </div>
      <h1 className="mb-3 text-3xl font-bold tracking-tight text-gray-900">Page Not Found</h1>
      <p className="mb-8 max-w-md text-gray-500">
        We couldn't find the page you were looking for. It may have been moved or deleted.
      </p>
      
      <Link 
        href="/"
        className="rounded-lg bg-black px-6 py-3 font-medium text-white transition-colors hover:bg-gray-800"
      >
        Return to Dashboard
      </Link>
    </div>
  );
}
