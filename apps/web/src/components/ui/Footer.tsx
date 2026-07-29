import Link from "next/link";
import { PenTool, Twitter, Github, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-gray-800 bg-black text-gray-300">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 text-white mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-black">
                <PenTool size={18} />
              </div>
              <span className="text-xl font-semibold tracking-tight">Editorial Studio</span>
            </Link>
            <p className="max-w-xs text-sm text-gray-400">
              The world's most powerful, intelligent, and beautiful newsletter design platform. Built for creators.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Product</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/templates" className="hover:text-white transition-colors">Templates</Link></li>
              <li><Link href="/newsletters" className="hover:text-white transition-colors">Editor</Link></li>
              <li><Link href="/analytics" className="hover:text-white transition-colors">Analytics</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Legal</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Editorial Studio. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <span>Crafted with precision.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
