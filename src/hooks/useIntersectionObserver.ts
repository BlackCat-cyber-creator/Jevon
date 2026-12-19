import { useEffect, useState, type RefObject } from "react";

export function useIntersectionObserver(
  ref: RefObject<Element | null>,
  initialState = false,
  threshold = 0.05
): boolean {
  const [isIntersecting, setIsIntersecting] = useState(() =>
    typeof IntersectionObserver === "undefined" ? true : initialState
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return isIntersecting;
}
