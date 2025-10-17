import { motion } from "framer-motion";

export interface EarthSceneProps {
  scrollProgress: number;
}

export default function EarthScene({ scrollProgress }: EarthSceneProps) {
  // Calculate zoom scale - exponential for smooth Google Earth-like zoom
  const zoomScale = Math.pow(100, scrollProgress);
  
  // Calculate position shift to focus on India/Bangalore
  const positionX = scrollProgress * 15; // Move right to India
  const positionY = scrollProgress * -8; // Move up slightly
  
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-black">
      {/* Stars background */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 30% 40%, transparent 0%, black 100%), 
                      radial-gradient(2px 2px at 20% 30%, white, transparent),
                      radial-gradient(2px 2px at 60% 70%, white, transparent),
                      radial-gradient(1px 1px at 50% 50%, white, transparent),
                      radial-gradient(1px 1px at 80% 10%, white, transparent),
                      radial-gradient(2px 2px at 90% 60%, white, transparent),
                      radial-gradient(1px 1px at 40% 80%, white, transparent),
                      radial-gradient(1px 1px at 15% 90%, white, transparent),
                      radial-gradient(2px 2px at 70% 20%, white, transparent),
                      black`,
          backgroundSize: "200% 200%, 200px 200px, 250px 250px, 300px 300px, 350px 350px, 180px 180px, 220px 220px, 280px 280px, 150px 150px",
          backgroundPosition: "center center",
          opacity: 1 - scrollProgress * 1.2,
        }}
      />

      {/* Earth container */}
      <motion.div
        className="absolute top-1/2 left-1/2"
        style={{
          transform: `translate(-50%, -50%) scale(${zoomScale}) translate(${positionX}%, ${positionY}%)`,
          transformOrigin: "center center",
        }}
      >
        {/* Earth with SVG continents */}
        <div className="relative w-96 h-96">
          {/* Atmosphere glow */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: "radial-gradient(circle at 35% 35%, rgba(135, 206, 250, 0.4), transparent 60%)",
              filter: "blur(20px)",
              transform: "scale(1.2)",
            }}
          />
          
          {/* Ocean base */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: "radial-gradient(circle at 35% 35%, #5eb3ff 0%, #1e88e5 50%, #0d47a1 100%)",
              boxShadow: "inset -20px -20px 60px rgba(0, 0, 0, 0.4)",
            }}
          />

          {/* SVG Continents */}
          <svg
            viewBox="0 0 400 400"
            className="absolute inset-0 w-full h-full"
            style={{ overflow: "visible" }}
          >
            <defs>
              <clipPath id="earth-clip">
                <circle cx="200" cy="200" r="200" />
              </clipPath>
            </defs>
            
            <g clipPath="url(#earth-clip)">
              {/* Africa & Europe */}
              <ellipse
                cx="220"
                cy="160"
                rx="80"
                ry="110"
                fill="#2d5016"
                opacity="0.9"
                transform="rotate(15 220 160)"
              />
              
              {/* Asia (highlighted - our target) */}
              <ellipse
                cx="280"
                cy="150"
                rx="90"
                ry="75"
                fill="#3d6b1f"
                opacity="0.95"
                transform="rotate(-10 280 150)"
              />
              
              {/* India subcontinent - more visible */}
              <ellipse
                cx="270"
                cy="180"
                rx="35"
                ry="50"
                fill="#4a7c25"
                opacity="1"
                transform="rotate(20 270 180)"
              />
              
              {/* Americas */}
              <ellipse
                cx="100"
                cy="180"
                rx="50"
                ry="120"
                fill="#2d5016"
                opacity="0.9"
                transform="rotate(5 100 180)"
              />
              
              {/* South America */}
              <ellipse
                cx="120"
                cy="250"
                rx="35"
                ry="70"
                fill="#3d6b1f"
                opacity="0.85"
                transform="rotate(-10 120 250)"
              />
              
              {/* Australia */}
              <ellipse
                cx="320"
                cy="280"
                rx="35"
                ry="30"
                fill="#4a7c25"
                opacity="0.9"
              />
              
              {/* Greenland */}
              <ellipse
                cx="150"
                cy="80"
                rx="30"
                ry="40"
                fill="#2d5016"
                opacity="0.8"
                transform="rotate(-20 150 80)"
              />
            </g>
          </svg>

          {/* Clouds layer */}
          <svg
            viewBox="0 0 400 400"
            className="absolute inset-0 w-full h-full"
            style={{ overflow: "visible" }}
          >
            <defs>
              <clipPath id="cloud-clip">
                <circle cx="200" cy="200" r="200" />
              </clipPath>
            </defs>
            
            <g clipPath="url(#cloud-clip)">
              <ellipse cx="250" cy="120" rx="70" ry="25" fill="white" opacity="0.3" />
              <ellipse cx="120" cy="180" rx="60" ry="20" fill="white" opacity="0.25" />
              <ellipse cx="200" cy="270" rx="50" ry="18" fill="white" opacity="0.3" />
              <ellipse cx="320" cy="220" rx="45" ry="15" fill="white" opacity="0.28" />
            </g>
          </svg>

          {/* Highlight ring on India as we zoom */}
          {scrollProgress > 0.3 && (
            <motion.div
              className="absolute rounded-full border-2 border-primary"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ 
                opacity: scrollProgress > 0.5 ? 0.6 : 0.3,
                scale: 1,
              }}
              style={{
                width: "80px",
                height: "80px",
                left: "67%",
                top: "42%",
                transform: "translate(-50%, -50%)",
                boxShadow: `0 0 20px hsl(var(--primary))`,
              }}
            />
          )}
        </div>
      </motion.div>

      {/* Fade to white as we get close */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-white via-white to-background"
        initial={{ opacity: 0 }}
        animate={{ opacity: scrollProgress > 0.75 ? (scrollProgress - 0.75) * 4 : 0 }}
      />
    </div>
  );
}
