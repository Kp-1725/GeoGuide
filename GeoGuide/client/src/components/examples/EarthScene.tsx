import { useEffect, useState } from 'react';
import EarthScene from '../EarthScene';

export default function EarthSceneExample() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = window.scrollY / scrollHeight;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="h-[300vh]">
      <EarthScene scrollProgress={scrollProgress} />
      <div className="relative z-10 flex items-center justify-center h-screen">
        <p className="text-white text-2xl font-bold">Scroll to see Earth zoom</p>
      </div>
    </div>
  );
}
