import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Activity, History } from "lucide-react";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import "./globals.css";

export const metadata: Metadata = {
  title: "Digital Energy Footprint Calculator",
  description:
    "Estimate daily electricity use, cost, carbon emissions, and real-world equivalencies for digital activities."
};

export default function RootLayout({
  children
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <div className="min-h-screen">
            <header className="border-b border-black/10 bg-white/76 backdrop-blur dark:border-white/10 dark:bg-zinc-950/70">
              <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
                <Link
                  href="/"
                  className="flex min-w-0 items-center gap-3 rounded-md focus:outline-none focus:ring-2 focus:ring-ocean focus:ring-offset-2 dark:focus:ring-offset-zinc-950"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-ocean text-white">
                    <Activity aria-hidden="true" size={22} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-base font-semibold sm:text-lg">
                      Digital Energy Footprint
                    </span>
                    <span className="hidden text-sm text-zinc-600 dark:text-zinc-400 sm:block">
                      Daily energy, cost, and carbon estimator
                    </span>
                  </span>
                </Link>
                <nav aria-label="Primary" className="flex items-center gap-2">
                  <Link
                    href="/history"
                    className="inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm font-medium text-zinc-700 hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-ocean dark:text-zinc-200 dark:hover:bg-zinc-800"
                  >
                    <History aria-hidden="true" size={18} />
                    <span className="hidden sm:inline">History</span>
                  </Link>
                  <ThemeToggle />
                </nav>
              </div>
            </header>
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
