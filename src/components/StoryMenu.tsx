"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const dishes = [
  {
    id: "filet-mignon",
    name: "Truffle-Glazed Filet Mignon",
    category: "Chef's Signature",
    price: 120,
    image: "/images/premium_dish.png",
    description: "Sourced from the finest local pastures, this exquisite cut is aged for 45 days to achieve unparalleled tenderness. The truffle glaze is a secret recipe passed down through three generations of the Chef's family.",
    ingredients: "A5 Wagyu, Black Périgord Truffle, Gold Leaf, reduction of aged balsamic.",
    pairing: "2016 Château Margaux or a robust Cabernet Sauvignon."
  },
  {
    id: "seared-scallops",
    name: "Pan-Seared Hokkaido Scallops",
    category: "Ocean's Bounty",
    price: 85,
    image: "/images/seafood_dish.png",
    description: "Hand-dived scallops from the icy waters of Hokkaido, seared to a perfect golden brown. Nestled on a bed of rich saffron foam and topped with Imperial Beluga caviar.",
    ingredients: "Hokkaido Scallops, Beluga Caviar, Saffron Foam, Micro-herbs.",
    pairing: "Crisp Chablis Grand Cru or Vintage Champagne."
  },
  {
    id: "lobster-thermidor",
    name: "Butter-Poached Lobster",
    category: "Ocean's Bounty",
    price: 145,
    image: "/images/lobster_dish.png",
    description: "A reimagined classic. Delicate Maine lobster tail slowly poached in grass-fed butter, resting on a bed of citrus beurre blanc that cuts through the richness with bright, elegant acidity.",
    ingredients: "Maine Lobster Tail, Cultured Butter, Meyer Lemon, Micro-sorrel.",
    pairing: "A buttery Meursault or an elegant White Burgundy."
  },
  {
    id: "duck-confit",
    name: "Crispy Duck Confit",
    category: "Heritage Collection",
    price: 95,
    image: "/images/duck_dish.png",
    description: "Cured for 24 hours and slow-cooked in its own fat, this duck leg falls off the bone while retaining a perfectly crisp skin. Served with a tart cherry reduction to balance the savory depth.",
    ingredients: "Moulard Duck Leg, Amarena Cherries, Parsnip Purée, Star Anise.",
    pairing: "A vibrant Pinot Noir from Oregon's Willamette Valley."
  },
  {
    id: "mushroom-risotto",
    name: "Wild Mushroom Risotto",
    category: "Earth's Essence",
    price: 75,
    image: "/images/risotto_dish.png",
    description: "A comforting embrace of the forest floor. Carnaroli rice slowly coaxed into a creamy submission with porcini broth, finished with freshly shaved truffles and a delicate parmesan tuile.",
    ingredients: "Carnaroli Rice, Porcini, Black Truffle, Parmigiano-Reggiano.",
    pairing: "An earthy Barolo or a mature Nebbiolo."
  },
  {
    id: "golden-lava-cake",
    name: "24k Golden Lava Cake",
    category: "Sweet Indulgence",
    price: 45,
    image: "/images/dessert_dish.png",
    description: "A decadent climax to your evening. Made with single-origin Madagascar cacao, this molten cake flows with warm dark chocolate and is adorned with delicate 24-karat edible gold leaf.",
    ingredients: "Madagascar 72% Cacao, Madagascan Vanilla Bean Gelato, 24k Gold Leaf.",
    pairing: "Aged Tawny Port or an Espresso Martini."
  }
];

export default function StoryMenu() {
  const { addToCart } = useCart();
  const [addedItems, setAddedItems] = useState<{ [key: string]: boolean }>({});
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleAddToCart = (dish: typeof dishes[0]) => {
    addToCart({ id: dish.id, name: dish.name, price: dish.price, quantity: 1 });
    setAddedItems(prev => ({ ...prev, [dish.id]: true }));
    setTimeout(() => {
      setAddedItems(prev => ({ ...prev, [dish.id]: false }));
    }, 2000);
  };

  const nextDish = () => {
    setCurrentIndex((prev) => (prev + 1) % dishes.length);
  };

  const prevDish = () => {
    setCurrentIndex((prev) => (prev - 1 + dishes.length) % dishes.length);
  };

  const currentDish = dishes[currentIndex];

  return (
    <section id="menu" className="py-32 bg-surface overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-text-main mb-4">Culinary Narratives</h2>
          <div className="w-16 h-[1px] bg-primary mx-auto mb-6"></div>
          <p className="text-text-muted max-w-2xl mx-auto tracking-wide">
            Every dish tells a story. We believe in honoring ingredients and the heritage behind every recipe.
          </p>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
            >
              {/* Image Showcase */}
              <div className="relative h-[500px] w-full rounded-2xl overflow-hidden group">
                <Image 
                  src={currentDish.image} 
                  alt={currentDish.name} 
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60"></div>
                
                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                  <div className="flex space-x-2">
                    {dishes.map((_, idx) => (
                      <button 
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentIndex ? "w-8 bg-primary" : "w-2 bg-white/30 hover:bg-white/50"}`}
                      />
                    ))}
                  </div>
                  <div className="flex space-x-3">
                    <button onClick={prevDish} className="w-10 h-10 rounded-full border border-white/20 glass flex items-center justify-center text-white hover:text-primary hover:border-primary transition-all">
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button onClick={nextDish} className="w-10 h-10 rounded-full border border-white/20 glass flex items-center justify-center text-white hover:text-primary hover:border-primary transition-all">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Story Content */}
              <div className="flex flex-col space-y-6">
                <span className="text-primary tracking-[0.2em] uppercase text-sm">{currentDish.category}</span>
                <h3 className="text-3xl md:text-4xl font-serif text-text-main">{currentDish.name}</h3>
                
                <p className="text-text-muted leading-relaxed">
                  {currentDish.description}
                </p>
                
                <div className="space-y-4 pt-4 border-t border-white/10">
                  <div>
                    <h4 className="text-text-main font-serif italic mb-1">Key Ingredients</h4>
                    <p className="text-sm text-text-muted">{currentDish.ingredients}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-text-main font-serif italic mb-1">Pairing Suggestion</h4>
                    <p className="text-sm text-text-muted">{currentDish.pairing}</p>
                  </div>
                </div>

                <div className="pt-8">
                  <button 
                    onClick={() => handleAddToCart(currentDish)}
                    className={`px-8 py-3 border border-primary transition-colors duration-300 tracking-widest uppercase text-sm flex items-center justify-center space-x-2 w-full sm:w-auto ${addedItems[currentDish.id] ? "bg-primary text-background" : "text-primary hover:bg-primary hover:text-background"}`}
                  >
                    <span>{addedItems[currentDish.id] ? "Added to Cart" : `Add to Cart - $${currentDish.price}`}</span>
                    {addedItems[currentDish.id] && <Check className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
