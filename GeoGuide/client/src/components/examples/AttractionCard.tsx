import { useState } from 'react';
import AttractionCard from '../AttractionCard';
import { Button } from '@/components/ui/button';

export default function AttractionCardExample() {
  const [isOpen, setIsOpen] = useState(true);
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-200 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      {!isOpen && (
        <Button onClick={() => setIsOpen(true)}>Show Card</Button>
      )}
      {isOpen && (
        <AttractionCard
          name="Bangalore Palace"
          category="attractions"
          description="A stunning example of Tudor-style architecture built in 1878, featuring elegant wood carvings and beautiful sprawling grounds."
          image="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&h=600&fit=crop"
          rating={4.6}
          priceLevel={2}
          onClose={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
