<div align="center">
  <img width="1200" height="475" alt="Editorial Studio Banner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

<h1 align="center">Editorial Studio</h1>

<p align="center">
  <strong>The world's most powerful newsletter design platform.</strong><br/>
  Build, layout, and export stunning editorial newsletters with an advanced Canva-like canvas engine.
</p>

## ✨ Features

- **Advanced Canvas Engine**: Drag, drop, and resize text and image layers natively in the browser using `fabric.js`.
- **Intelligent Pagination**: Automatically flows long-form text across multiple A4 pages while respecting complex margins.
- **DOCX & PDF Export**: Export pixel-perfect print-ready PDFs and editable Microsoft Word documents using `pdfkit` and `docx`.
- **First-Class UI**: Built with Next.js App Router, TailwindCSS, and Framer Motion for a stunning glassmorphic experience.
- **Analytics & History**: Track template usage, undo/redo mistakes safely, and manage document layers natively.

## 🚀 Quick Start (Local Development)

This project uses a monorepo-style structure configured for easy Vercel deployment.

1. **Install Dependencies**
   ```bash
   npm install
   ```
2. **Start the Development Servers**
   To run both the Next.js frontend and the Express layout engine:
   ```bash
   # Terminal 1: Start Next.js App
   cd apps/web
   npm run dev

   # Terminal 2: Start Express API
   cd apps/api
   node server.js
   ```

## ☁️ Deployment (Vercel)

This repository is optimized for a seamless Vercel deployment using the root `vercel.json` configuration. 

1. Push this repository to GitHub.
2. Import the project in your Vercel Dashboard.
3. Vercel will automatically detect the configuration and build both the Next.js app and deploy the Express API as a Serverless function.
4. Set your `NEXT_PUBLIC_API_URL` to your Vercel domain in the Environment Variables tab.

## 🛠 Tech Stack

- **Frontend**: Next.js 14, React 18, Zustand, TailwindCSS, Framer Motion, Recharts
- **Canvas Engine**: Fabric.js
- **Backend**: Node.js, Express
- **Export Engines**: PDFKit, DOCX
- **Icons**: Lucide React
