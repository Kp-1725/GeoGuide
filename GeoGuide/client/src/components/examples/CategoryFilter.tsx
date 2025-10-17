import { useState } from 'react';
import CategoryFilter from '../CategoryFilter';

export default function CategoryFilterExample() {
  const [activeCategory, setActiveCategory] = useState('all');
  
  return (
    <div className="p-8 bg-background">
      <CategoryFilter 
        activeCategory={activeCategory} 
        onCategoryChange={setActiveCategory} 
      />
      <p className="mt-4 text-muted-foreground">Selected: {activeCategory}</p>
    </div>
  );
}
