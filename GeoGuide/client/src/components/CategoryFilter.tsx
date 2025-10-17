import { MapPin, Utensils, Camera, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface CategoryFilterProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = [
  { id: "all", label: "All", icon: MapPin },
  { id: "dining", label: "Dining", icon: Utensils },
  { id: "attractions", label: "Attractions", icon: Camera },
  { id: "experiences", label: "Experiences", icon: Moon },
];

export default function CategoryFilter({ activeCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="flex gap-2 flex-wrap">
      {categories.map((category) => {
        const Icon = category.icon;
        const isActive = activeCategory === category.id;
        return (
          <Button
            key={category.id}
            variant={isActive ? "default" : "outline"}
            size="sm"
            onClick={() => onCategoryChange(category.id)}
            className="gap-2"
            data-testid={`button-category-${category.id}`}
          >
            <Icon className="h-4 w-4" />
            {category.label}
          </Button>
        );
      })}
    </div>
  );
}
