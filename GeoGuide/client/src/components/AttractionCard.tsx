import { motion } from "framer-motion";
import { X, Star, DollarSign, MapPin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface AttractionCardProps {
  name: string;
  category: string;
  description: string;
  image: string;
  rating?: number;
  priceLevel?: number;
  onClose: () => void;
}

export default function AttractionCard({
  name,
  category,
  description,
  image,
  rating,
  priceLevel,
  onClose,
}: AttractionCardProps) {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4"
    >
      <Card className="overflow-hidden shadow-2xl">
        <div className="relative h-48">
          <img src={image} alt={name} className="w-full h-full object-cover" />
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white"
            onClick={onClose}
            data-testid="button-close-card"
          >
            <X className="h-5 w-5" />
          </Button>
          <Badge className="absolute top-2 left-2 capitalize">
            {category}
          </Badge>
        </div>
        <div className="p-6">
          <h3 className="text-2xl font-bold mb-2">{name}</h3>
          <div className="flex items-center gap-4 mb-3">
            {rating && (
              <div className="flex items-center gap-1 text-sm">
                <Star className="h-4 w-4 fill-primary text-primary" />
                <span className="font-semibold">{rating.toFixed(1)}</span>
              </div>
            )}
            {priceLevel && (
              <div className="flex items-center text-sm text-muted-foreground">
                {Array.from({ length: priceLevel }).map((_, i) => (
                  <DollarSign key={i} className="h-4 w-4" />
                ))}
              </div>
            )}
          </div>
          <p className="text-muted-foreground mb-4">{description}</p>
          <div className="flex gap-2">
            <Button className="flex-1 gap-2" data-testid="button-get-directions">
              <MapPin className="h-4 w-4" />
              Get Directions
            </Button>
            <Button variant="outline" className="gap-2" data-testid="button-learn-more">
              <ExternalLink className="h-4 w-4" />
              Learn More
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
