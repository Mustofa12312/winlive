import { useEffect } from 'react';
import { useBoardStore } from '@/stores/useBoardStore';

export function useViewportSync(): void {
  const setViewport = useBoardStore((s) => s.setViewport);

  useEffect(() => {
    let rafId = 0;
    const handleResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setViewport(window.innerWidth, window.innerHeight);
      });
    };

    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [setViewport]);
}
