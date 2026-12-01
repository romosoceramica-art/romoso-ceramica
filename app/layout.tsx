"use client"; // 👈 REQUIRED: Allows using useState and useEffect

import { ReactNode, useEffect, useState } from "react";
import React from "react";
import Header from "./resources/header";
import Footer from "./resources/footer";
import "./globals.css";
import Preloader from "./resources/preloader";

interface RootLayoutProps {
  children: ReactNode;
}

// Flip to false to bring the normal site back
const MAINTENANCE_MODE = true;

// Builds a Vercel-style request ID, e.g. "bom1::k9x2a-1764577440123-7f3c9e1b2d4a"
function makeRequestId() {
  const rand = (len: number) =>
    Array.from({ length: len }, () =>
      "abcdefghijklmnopqrstuvwxyz0123456789"[Math.floor(Math.random() * 36)]
    ).join("");
  return `bom1::${rand(5)}-${Date.now()}-${rand(12)}`;
}

export default function RootLayout({ children }: RootLayoutProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [requestId, setRequestId] = useState("");

  // Generated on the client only, so server and client HTML match (no hydration error)
  useEffect(() => {
    setRequestId(makeRequestId());
  }, []);

  return (
    <html lang="en">
      <body>
        {isLoading && <Preloader onLoadingComplete={() => setIsLoading(false)} />}

        <div
          className={`transition-opacity duration-500 ${
            isLoading ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <Header />

          <main className="pt-[10px]">
            {MAINTENANCE_MODE ? (
              /* ===== 503 Maintenance Page ===== */
              <section className="flex min-h-[70vh] w-full items-center justify-center bg-white px-4 py-16 text-[#111] dark:bg-black dark:text-[#ededed]">
                <div className="w-full max-w-xl font-sans">
                  <h1 className="mb-6 text-2xl font-semibold tracking-tight sm:text-3xl">
                    503: SERVICE_UNAVAILABLE
                  </h1>

                  <ul className="mb-8 space-y-3 text-sm sm:text-base">
                    <li className="flex flex-wrap items-center gap-2">
                      <span className="text-neutral-500">Code:</span>
                      <code className="rounded-md bg-neutral-100 px-2 py-0.5 font-mono text-[13px] dark:bg-neutral-900">
                        SERVICE_UNAVAILABLE
                      </code>
                    </li>
                    <li className="flex flex-wrap items-center gap-2">
                      <span className="text-neutral-500">ID:</span>
                      <code className="break-all rounded-md bg-neutral-100 px-2 py-0.5 font-mono text-[13px] dark:bg-neutral-900">
                        {requestId || "bom1::…"}
                      </code>
                    </li>
                  </ul>

                  <div className="border-t border-neutral-200 pt-6 text-sm leading-relaxed text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
                    <p className="mb-2">
                      This site is temporarily unavailable due to scheduled maintenance.
                    </p>
                    <p>We&apos;ll be back shortly. Please try again in a few minutes.</p>
                  </div>

                  <button
                    onClick={() => window.location.reload()}
                    className="mt-8 rounded-md bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
                  >
                    Retry
                  </button>
                </div>
              </section>
            ) : (
              children
            )}
          </main>

          <Footer />
        </div>
      </body>
    </html>
  );
}