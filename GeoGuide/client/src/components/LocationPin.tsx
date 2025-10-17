import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export interface LocationPinProps {
  category: string;
  onClick: () => void;
  delay?: number;
}

const categoryColors = {
  dining: "hsl(15 85% 60%)",
  attractions: "hsl(185 70% 35%)",
  experiences: "hsl(35 90% 50%)",
  default: "hsl(25 95% 55%)",
};

export default function LocationPin({ category, onClick, delay = 0 }: LocationPinProps) {
  const color = categoryColors[category as keyof typeof categoryColors] || categoryColors.default;

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay, duration: 0.3, type: "spring" }}
      whileHover={{ scale: 1.2 }}
      className="cursor-pointer relative"
      onClick={onClick}
      data-testid={`pin-${category}`}
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute inset-0 rounded-full opacity-30"
        style={{ backgroundColor: color }}
      />
      <div
        className="relative p-2 rounded-full shadow-lg"
        style={{ backgroundColor: color }}
      >
        <MapPin className="h-5 w-5 text-white" />
      </div>
    </motion.div>
  );
}
