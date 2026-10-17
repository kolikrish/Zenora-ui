"use client";

import { useEffect, useState, useCallback, Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Loader from "@/components/landing/layout/Loader";

function NavigationTracker({ onPageLoaded }: { onPageLoaded: () => void }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    onPageLoaded();
  }, [pathname, searchParams, onPageLoaded]);

  return null;
}

export default function PageLoadingProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(false);

  const stopLoading = useCallback(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    const handleLinkClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a");
      if (!target) return;

      const href = target.getAttribute("href");
      if (!href) return;

      // Ignore external, target blank, modified clicks (ctrl/cmd), or hash anchors
      if (
        target.target === "_blank" ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        e.altKey ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("javascript:")
      ) {
        return;
      }

      try {
        const url = new URL(href, window.location.href);
        if (url.origin !== window.location.origin) return;

        // If clicking link pointing to the same page and params, ignore
        if (url.pathname === window.location.pathname && url.search === window.location.search) {
          return;
        }

        // Show page transition loader
        setIsLoading(true);
      } catch {
        // ignore invalid URL
      }
    };

    const handlePopState = () => {
      setIsLoading(true);
    };

    document.addEventListener("click", handleLinkClick, { capture: true });
    window.addEventListener("popstate", handlePopState);

    return () => {
      document.removeEventListener("click", handleLinkClick, { capture: true });
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  // Safety fallback: auto-clear after 3.5s so loader never gets stuck
  useEffect(() => {
    if (!isLoading) return;
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3500);
    return () => clearTimeout(timer);
  }, [isLoading]);

  return (
    <>
      <Suspense fallback={null}>
        <NavigationTracker onPageLoaded={stopLoading} />
      </Suspense>

      {isLoading && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#050507]/85 backdrop-blur-md transition-opacity duration-200 pointer-events-auto select-none"
        >
          <div className="dark">
            <Loader />
          </div>
        </div>
      )}

      {children}
    </>
  );
}
