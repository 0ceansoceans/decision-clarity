import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mirror",
  description: "Use Mirror for a calm reflection on how you make decisions."
};

export default function RootLayout({
  children
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <div className="flex min-h-screen flex-col">
          <header className="px-4 py-6">
            <div className="mx-auto flex w-full max-w-6xl items-center">
              {/* Mirror wordmark header without logo image per latest request */}
              <Link
                href="/"
                className="text-lg font-semibold text-slate-900 transition hover:text-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                aria-label="Mirror home"
              >
                Mirror
              </Link>
            </div>
          </header>
          <div className="flex-1">{children}</div>
        </div>
      </body>
    </html>
  );
}
