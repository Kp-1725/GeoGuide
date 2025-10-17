import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      setProgress(latest);
    });
  }, [scrollYProgress]);

  const milestones = [
    { label: "Deep Space", progress: 0 },
    { label: "Orbital", progress: 0.25 },
    { label: "Continental", progress: 0.5 },
    { label: "City", progress: 0.75 },
    { label: "Explore", progress: 1 },
  ];

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden md:block">
      <div className="relative h-64 w-1">
        <div className="absolute inset-0 bg-white/20 rounded-full" />
        <motion.div
          className="absolute top-0 left-0 w-full bg-primary rounded-full"
          style={{ height: `${progress * 100}%` }}
        />
        {milestones.map((milestone, i) => (
          <div
            key={i}
            className="absolute -left-2 w-5 h-5 rounded-full border-2 transition-colors duration-300"
            style={{
              top: `${milestone.progress * 100}%`,
              borderColor: progress >= milestone.progress ? "hsl(var(--primary))" : "rgba(255,255,255,0.3)",
              backgroundColor: progress >= milestone.progress ? "hsl(var(--primary))" : "transparent",
            }}
          >
            <span className="absolute right-8 top-1/2 -translate-y-1/2 text-xs font-medium whitespace-nowrap text-white/80">
              {milestone.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
