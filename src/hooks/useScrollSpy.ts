import { useEffect, useRef, useState } from 'react';

export function useScrollSpy(sectionIds: string[]): string {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] ?? 'home');
  const activeRef = useRef(activeSection);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      // Update CSS custom property directly to avoid React re-renders on scroll
      document.documentElement.style.setProperty(
        '--scroll-progress',
        progress.toFixed(4),
      );

      const triggerPoint = scrollTop + window.innerHeight * 0.36;
      let current = sectionIds[0] ?? 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= triggerPoint) {
          current = id;
        }
      }

      if (current !== activeRef.current) {
        activeRef.current = current;
        setActiveSection(current);
      }
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [sectionIds]);

  return activeSection;
}
