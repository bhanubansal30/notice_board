import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { ClipboardList, PlusCircle, LayoutDashboard } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 flex flex-col font-sans transition-colors duration-200">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-rose-600 text-white rounded-lg group-hover:bg-rose-700 transition-colors shadow-md shadow-rose-600/20">
                <ClipboardList className="size-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-tight tracking-tight text-zinc-950 dark:text-white">
                  Reno Board
                </span>
                <span className="text-[10px] text-zinc-500 font-semibold tracking-wider uppercase">
                  Platforms
                </span>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              <Link
                href="/"
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  router.pathname === "/"
                    ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                }`}
              >
                <LayoutDashboard className="size-4" />
                All Notices
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/add">
              <button className="inline-flex items-center gap-2 bg-rose-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-rose-700 active:scale-95 transition-all shadow-lg shadow-rose-600/20 cursor-pointer">
                <PlusCircle className="size-4" />
                Publish Notice
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-zinc-900 dark:text-white">
              Reno Platforms
            </span>
            <span className="text-xs text-zinc-400">© 2026. All rights reserved.</span>
          </div>
          <div className="text-xs text-zinc-400 font-medium">
            Next.js Pages Router • Prisma ORM • PostgreSQL
          </div>
        </div>
      </footer>
    </div>
  );
}