import { useState } from "react";
import {
  Layers,
  CheckCircle2,
  Database,
  GitBranch,
  Flame,
  Cpu,
  Bookmark,
  Sparkles,
  ArrowRight,
  Terminal,
  Settings
} from "lucide-react";

interface Dependency {
  name: string;
  version: string;
  description: string;
}

interface Category {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  dependencies: Dependency[];
}

export default function App() {
  const [copied, setCopied] = useState<string | null>(null);

  const categories: Category[] = [
    {
      title: "TanStack Ecosystem",
      icon: Flame,
      color: "text-amber-500 bg-amber-50",
      dependencies: [
        { name: "@tanstack/react-query", version: "^5.100.14", description: "Powerful asynchronous state management & data fetching" },
        { name: "@tanstack/react-router", version: "^1.170.8", description: "Fully typed modern routing library for React" },
        { name: "@tanstack/react-table", version: "^8.21.3", description: "Headless UI for building powerful tables & datagrids" },
        { name: "@tanstack/react-form", version: "^1.32.1", description: "First-class type-safe form state & validation" },
        { name: "@tanstack/react-virtual", version: "^3.13.26", description: "High-performance virtual scroll for massive lists" },
        { name: "@tanstack/zod-form-adapter", version: "^0.42.1", description: "Zod adapter for TanStack Form integration" }
      ]
    },
    {
      title: "Local Database & Cloud Sync",
      icon: Database,
      color: "text-blue-500 bg-blue-50",
      dependencies: [
        { name: "@electric-sql/client", version: "^1.5.19", description: "Active-active local-first sync network client" },
        { name: "@electric-sql/react", version: "^1.0.48", description: "React bindings and hooks for Electric SQL sync" },
        { name: "@supabase/supabase-js", version: "^2.106.2", description: "Auth, database, real-time sync & storage adapter" },
        { name: "@tanstack/db", version: "^0.6.7", description: "TanStack framework-agnostic relational database engine" },
        { name: "@tanstack/electric-db-collection", version: "^0.3.5", description: "Electric SQL database collections for TanStack" }
      ]
    },
    {
      title: "State & Data Validation",
      icon: Cpu,
      color: "text-purple-500 bg-purple-50",
      dependencies: [
        { name: "zustand", version: "^5.0.13", description: "Minimalist, fast, and scalable bare metal state management" },
        { name: "zod", version: "^4.4.3", description: "TypeScript-first schema declaration with static type inference" },
        { name: "uuid", version: "^14.0.0", description: "Secure, cryptographically sound unique ID generation" },
        { name: "date-fns", version: "^4.3.0", description: "Modern, lightweight, modular date utility functions" }
      ]
    },
    {
      title: "Design & Infrastructure",
      icon: Layers,
      color: "text-emerald-500 bg-emerald-50",
      dependencies: [
        { name: "@tailwindcss/vite", version: "^4.1.14", description: "Native Tailwind CSS pipeline for Vite compilation" },
        { name: "motion", version: "^12.23.24", description: "Production-ready declarative layout animations" },
        { name: "lucide-react", version: "^0.546.0", description: "Clean, consistent, and beautiful pixel-perfect utility icons" },
        { name: "clsx & tailwind-merge", version: "Latest", description: "Efficiently merge tailwind dynamic class collisions" }
      ]
    }
  ];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
      {/* Top Banner */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Workspace Ready</span>
            </div>
            <div className="text-xs text-slate-400 font-mono">
              Port: 3000
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header Hero Section */}
        <div className="text-center md:text-left md:flex md:items-center md:justify-between border-b border-slate-200 pb-10 mb-12">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl font-sans">
              React & TanStack Workspace
            </h1>
            <p className="mt-4 text-base text-slate-500 leading-relaxed font-sans">
              A clean initial sandbox ready for development. Any parent files are pre-built, components are fully wired, and the dependencies requested have been declared and bound correctly.
            </p>
          </div>
          <div className="mt-6 md:mt-0 flex flex-wrap gap-2 justify-center">
            <div className="rounded-lg bg-indigo-50 px-4 py-2 border border-indigo-100 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-600" />
              <span className="text-xs font-semibold text-indigo-700 font-sans">Premium Starter Active</span>
            </div>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div 
                key={idx} 
                className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between hover:border-slate-300 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`p-2 rounded-lg ${cat.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="font-semibold text-slate-800 text-lg font-sans">{cat.title}</h2>
                  </div>
                  <div className="space-y-4">
                    {cat.dependencies.map((dep, dIdx) => (
                      <div 
                        key={dIdx}
                        onClick={() => handleCopy(`npm i ${dep.name}`)}
                        className="group relative cursor-pointer rounded-lg p-3 hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all duration-150"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-semibold text-indigo-600 group-hover:text-indigo-700">
                            {dep.name}
                          </span>
                          <span className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">
                            {dep.version}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-400 group-hover:text-slate-600 transition-colors duration-150">
                          {dep.description}
                        </p>
                        <span className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 text-[10px] font-semibold text-indigo-500 bg-white px-2 py-1 shadow-sm border border-slate-100 rounded transition-all duration-150">
                          {copied === `npm i ${dep.name}` ? "Copied Command!" : "Copy Install Command"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Developer Sandbox Guidance */}
        <div className="mt-12 bg-slate-900 text-slate-100 rounded-xl p-6 md:p-8 shadow-md border border-slate-800">
          <div className="flex items-start gap-4">
            <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Terminal className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <h3 className="text-base font-semibold text-white font-sans">Ready for your custom logic</h3>
              <p className="mt-2 text-sm text-slate-300 leading-normal font-sans">
                The workspace is blank and unopinionated. To begin constructing your layout, delete this placeholder visualizer inside <code className="text-indigo-300 font-mono text-xs bg-slate-800 px-1 py-0.5 rounded">src/App.tsx</code> and replace it with your custom views, routers, and stores.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>React 19 & Vite Active</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>Tailwind 4 Configured</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>TypeScript Strict Mode</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
