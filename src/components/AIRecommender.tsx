"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Check } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function AIRecommender() {
  const [step, setStep] = useState(0);
  const [mood, setMood] = useState("");
  const [diet, setDiet] = useState("");
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleNext = (value: string, type: "mood" | "diet") => {
    if (type === "mood") setMood(value);
    if (type === "diet") setDiet(value);
    setStep(step + 1);
  };

  const reset = () => {
    setStep(0);
    setMood("");
    setDiet("");
    setAdded(false);
  };

  const handleOrder = () => {
    const itemName = mood === "Indulgent" ? "Truffle-Glazed Filet Mignon" : "Wild Mushroom Risotto";
    const itemPrice = mood === "Indulgent" ? 120 : 45;
    const itemId = mood === "Indulgent" ? "filet-mignon" : "mushroom-risotto";
    
    addToCart({ id: itemId, name: itemName, price: itemPrice, quantity: 1 });
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      reset();
    }, 2000);
  };

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <div className="inline-flex items-center justify-center space-x-2 bg-surface-light/50 border border-white/5 rounded-full px-4 py-2 mb-8">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-xs uppercase tracking-widest text-text-muted">Digital Sommelier</span>
        </div>
        
        <h2 className="text-3xl md:text-5xl font-serif text-text-main mb-12">Discover Your Perfect Dish</h2>

        <div className="glass p-8 md:p-12 rounded-3xl max-w-2xl mx-auto relative min-h-[300px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <h3 className="text-xl text-text-main font-light">How are you feeling tonight?</h3>
                <div className="flex flex-wrap justify-center gap-4">
                  {["Adventurous", "Comforting", "Light & Fresh", "Indulgent"].map((m) => (
                    <button 
                      key={m}
                      onClick={() => handleNext(m, "mood")}
                      className="px-6 py-3 rounded-full border border-white/10 hover:border-primary hover:text-primary transition-colors duration-300"
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <h3 className="text-xl text-text-main font-light">Any dietary preferences?</h3>
                <div className="flex flex-wrap justify-center gap-4">
                  {["None", "Vegetarian", "Vegan", "Gluten-Free"].map((d) => (
                    <button 
                      key={d}
                      onClick={() => handleNext(d, "diet")}
                      className="px-6 py-3 rounded-full border border-white/10 hover:border-primary hover:text-primary transition-colors duration-300"
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <span className="text-primary text-sm uppercase tracking-widest">Our Recommendation</span>
                <h3 className="text-3xl font-serif text-text-main">
                  {mood === "Indulgent" ? "Truffle-Glazed Filet Mignon" : "Wild Mushroom Risotto"}
                </h3>
                <p className="text-text-muted">
                  Based on your desire for something {mood.toLowerCase()} with {diet === "None" ? "no dietary restrictions" : `${diet.toLowerCase()} preferences`}.
                </p>
                <div className="flex justify-center gap-4 pt-6">
                  <button onClick={reset} className="px-6 py-3 text-sm text-text-muted hover:text-text-main transition-colors">
                    Start Over
                  </button>
                  <button 
                    onClick={handleOrder}
                    className="px-6 py-3 bg-primary text-background flex items-center space-x-2 text-sm uppercase tracking-wider font-medium hover:bg-primary-dark transition-colors"
                  >
                    <span>{added ? "Added!" : "Order Now"}</span>
                    {added ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
