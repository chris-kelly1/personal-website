import { useEffect, useMemo, useState } from "react";

export default function useActiveSection(
  sectionIds: string[],
  options?: { threshold?: number }
) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const ids = useMemo(() => Array.from(new Set(sectionIds)), [sectionIds]);

  useEffect(() => {
    if (ids.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        threshold: options?.threshold ?? 0.5,
      }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [ids, options?.threshold]);

  return activeId;
}
