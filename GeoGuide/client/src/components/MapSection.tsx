import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LocationPin from "./LocationPin";
import AttractionCard from "./AttractionCard";
import CategoryFilter from "./CategoryFilter";
import SearchBar from "./SearchBar";
import bangalorePalaceImg from "@assets/stock_images/bangalore_palace_his_d6730925.jpg";
import dosaImg from "@assets/stock_images/indian_street_food_d_688cf9b2.jpg";
import lalbaghImg from "@assets/stock_images/lalbagh_botanical_ga_a5d5f78b.jpg";
import cubbonParkImg from "@assets/stock_images/cubbon_park_bangalor_5eea9492.jpg";
import rooftopImg from "@assets/stock_images/rooftop_restaurant_d_4a1255ee.jpg";
import yogaImg from "@assets/stock_images/yoga_meditation_well_2c276606.jpg";

const attractions = [
  {
    id: "1",
    name: "Bangalore Palace",
    category: "attractions",
    description: "A stunning example of Tudor-style architecture built in 1878, featuring elegant wood carvings and beautiful sprawling grounds.",
    image: bangalorePalaceImg,
    latitude: 12.9984,
    longitude: 77.5916,
    rating: 4.6,
    priceLevel: 2,
  },
  {
    id: "2",
    name: "MTR Restaurant",
    category: "dining",
    description: "Iconic South Indian restaurant serving authentic dosas, idlis, and filter coffee since 1924.",
    image: dosaImg,
    latitude: 12.9716,
    longitude: 77.5946,
    rating: 4.8,
    priceLevel: 1,
  },
  {
    id: "3",
    name: "Lalbagh Botanical Garden",
    category: "attractions",
    description: "Historic 240-acre garden featuring rare tropical plants, a stunning glasshouse, and peaceful walking paths.",
    image: lalbaghImg,
    latitude: 12.9507,
    longitude: 77.5848,
    rating: 4.7,
    priceLevel: 1,
  },
  {
    id: "4",
    name: "Cubbon Park",
    category: "attractions",
    description: "Green oasis in the city center with walking trails, historic buildings, and vibrant flora.",
    image: cubbonParkImg,
    latitude: 12.9763,
    longitude: 77.5928,
    rating: 4.5,
    priceLevel: 0,
  },
  {
    id: "5",
    name: "Skyye Rooftop Lounge",
    category: "dining",
    description: "Upscale rooftop dining experience with panoramic city views and innovative fusion cuisine.",
    image: rooftopImg,
    latitude: 12.9698,
    longitude: 77.6155,
    rating: 4.4,
    priceLevel: 3,
  },
  {
    id: "6",
    name: "Yoga Retreat",
    category: "experiences",
    description: "Authentic wellness experience combining traditional yoga, meditation, and Ayurvedic treatments.",
    image: yogaImg,
    latitude: 12.9352,
    longitude: 77.6245,
    rating: 4.9,
    priceLevel: 2,
  },
];

export default function MapSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAttraction, setSelectedAttraction] = useState<typeof attractions[0] | null>(null);

  const filteredAttractions = attractions.filter((attraction) => {
    const matchesCategory = activeCategory === "all" || attraction.category === activeCategory;
    const matchesSearch = attraction.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         attraction.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-6xl font-display font-bold text-primary">
              Discover Bangalore
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore the Garden City's best attractions, dining, and experiences
            </p>
          </div>

          <div className="flex flex-col items-center gap-6">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <CategoryFilter activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
          </div>

          <div className="relative bg-muted rounded-lg overflow-hidden" style={{ height: "500px" }}>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-green-100 dark:from-blue-950 dark:to-green-950" />
            
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-border/30" />
                </pattern>
              </defs>
              <rect width="800" height="500" fill="url(#grid)" />
              
              <path
                d="M 100 200 Q 200 150, 300 180 T 500 200 T 700 220"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                className="text-primary/30"
              />
            </svg>

            {filteredAttractions.map((attraction, index) => {
              const x = ((attraction.longitude - 77.55) * 3000) + 400;
              const y = ((12.99 - attraction.latitude) * 3000) + 250;
              
              return (
                <div
                  key={attraction.id}
                  className="absolute"
                  style={{ left: `${x}px`, top: `${y}px`, transform: 'translate(-50%, -50%)' }}
                >
                  <LocationPin
                    category={attraction.category}
                    onClick={() => setSelectedAttraction(attraction)}
                    delay={index * 0.1}
                  />
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {filteredAttractions.map((attraction) => (
              <motion.div
                key={attraction.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="cursor-pointer hover-elevate active-elevate-2 rounded-lg overflow-hidden bg-card border border-card-border"
                onClick={() => setSelectedAttraction(attraction)}
                data-testid={`card-attraction-${attraction.id}`}
              >
                <img src={attraction.image} alt={attraction.name} className="w-full h-40 object-cover" />
                <div className="p-4">
                  <h3 className="font-semibold mb-1">{attraction.name}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{attraction.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedAttraction && (
          <AttractionCard
            {...selectedAttraction}
            onClose={() => setSelectedAttraction(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
