"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cookieNotice } from "@/lib/content";

const STORAGE_KEY = "isr-cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) !== "accepted") {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  function accept() {
    try {
      localStorage.setItem(STORAGE_KEY, "accepted");
    } catch {
      // ignore storage failures (private mode) — just hide for this session
    }
    setVisible(false);
  }

  if (!visible) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 px-3 pb-3 sm:px-6 sm:pb-5">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 rounded-2xl border border-brand-100 bg-brand-50 p-5 shadow-soft sm:flex-row sm:justify-between">
        <p className="text-sm leading-6 text-ink-700">
          {cookieNotice.text.replace(/Privacy Policy\.?$/, "")}
          <Link className="font-semibold text-brand-600 underline underline-offset-2" href="/about">
            Privacy Policy
          </Link>
          .
        </p>
        <Button className="shrink-0" onClick={accept} variant="amber">
          {cookieNotice.acceptLabel}
        </Button>
      </div>
    </div>
  );
}
