"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { initNameCursor, initPage, initScrollUI } from "@/lib/behaviors";

export function Behaviors() {
  const pathname = usePathname();

  useEffect(() => {
    const a = initScrollUI();
    const b = initNameCursor();
    return () => {
      a();
      b();
    };
  }, []);

  useEffect(() => {
    // Wait a frame so the new route's DOM is in place.
    let cleanup: (() => void) | undefined;
    const id = requestAnimationFrame(() => {
      cleanup = initPage(document);
    });
    return () => {
      cancelAnimationFrame(id);
      cleanup?.();
    };
  }, [pathname]);

  return null;
}
