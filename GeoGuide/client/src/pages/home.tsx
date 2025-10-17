import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import EarthScene from "@/components/EarthScene";
import ScrollProgress from "@/components/ScrollProgress";
import MapSection from "@/components/MapSection";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      setScrollProgress(latest);
    });
  }, [scrollYProgress]);

  const getTextOpacity = (start: number, end: number) => {
    if (scrollProgress < start) return 0;
    if (scrollProgress > end) return 0;
    const range = end - start;
    const progress = (scrollProgress - start) / range;
    return progress < 0.5 ? progress * 2 : (1 - progress) * 2;
  };

  return (
    <div className="relative">
      <EarthScene scrollProgress={scrollProgress} />
      <ScrollProgress />
      
      <div className="relative z-10">
        <section className="h-screen flex items-center justify-center">
          <motion.div
            className="text-center space-y-4 px-4"
            style={{ opacity: getTextOpacity(0, 0.2) }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-black text-white">
              Explore the World
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
              Journey from the cosmos to discover local treasures
            </p>
          </motion.div>
        </section>

        <section className="h-screen flex items-center justify-center">
          <motion.div
            className="text-center space-y-4 px-4"
            style={{ opacity: getTextOpacity(0.2, 0.4) }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white">
              Descending to Earth
            </h2>
            <p className="text-lg md:text-xl text-white/80 max-w-xl mx-auto">
              Watch as we navigate through space toward our destination
            </p>
          </motion.div>
        </section>

        <section className="h-screen flex items-center justify-center">
          <motion.div
            className="text-center space-y-4 px-4"
            style={{ opacity: getTextOpacity(0.4, 0.6) }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white">
              Approaching India
            </h2>
            <p className="text-lg md:text-xl text-white/80 max-w-xl mx-auto">
              The subcontinent comes into view
            </p>
          </motion.div>
        </section>

        <section className="h-screen flex items-center justify-center">
          <motion.div
            className="text-center space-y-4 px-4"
            style={{ opacity: getTextOpacity(0.6, 0.8) }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold" 
                style={{ color: scrollProgress > 0.75 ? 'hsl(var(--primary))' : 'white' }}>
              Welcome to Bangalore
            </h2>
            <p className="text-lg md:text-xl max-w-xl mx-auto"
               style={{ color: scrollProgress > 0.75 ? 'hsl(var(--muted-foreground))' : 'rgba(255,255,255,0.8)' }}>
              The Garden City of India awaits your exploration
            </p>
          </motion.div>
        </section>

        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: scrollProgress > 0.8 ? 1 : 0 }}
          className="min-h-screen"
        >
          <MapSection />
        </motion.section>
      </div>
    </div>
  );
}
