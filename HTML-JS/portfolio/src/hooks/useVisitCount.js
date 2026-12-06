import { useEffect, useRef, useState } from "react";
import { recordPageVisit } from "@services/apiRequests";

const CACHE_KEY = "portfolio.visitCount";

function readCachedVisitCount() {
  try {
    const stored = window.localStorage.getItem(CACHE_KEY);
    const count = stored ? Number(stored) : null;
    return Number.isSafeInteger(count) && count >= 0 ? count : null;
  } catch {
    return null;
  }
}

export default function useVisitCount() {
  const [count, setCount] = useState(readCachedVisitCount);
  const [isLoading, setIsLoading] = useState(true);
  const request = useRef(null);

  useEffect(() => {
    // React Strict Mode reruns setup in development. A mounted page counts once.
    request.current ??= recordPageVisit().then((updatedCount) => {
      try {
        window.localStorage.setItem(CACHE_KEY, String(updatedCount));
      } catch {
        // The count is still usable when local storage is unavailable.
      }
      return updatedCount;
    }).catch((error) => {
      console.error("Failed to record page visit", error);
      return null;
    });

    let active = true;
    request.current.then((updatedCount) => {
      if (!active) return;

      if (updatedCount !== null) setCount(updatedCount);
      setIsLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  return { count, isLoading };
}
