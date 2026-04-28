"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag, Trash2, ArrowRight, CheckCircle2, CreditCard, MapPin } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartItems, isCartOpen, setIsCartOpen, totalItems, totalPrice, removeFromCart, clearCart } = useCart();
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "details" | "success">("cart");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Reset checkout step when cart closes
  useEffect(() => {
    if (!isCartOpen) {
      setTimeout(() => setCheckoutStep("cart"), 300);
    }
  }, [isCartOpen]);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep("success");
    setTimeout(() => {
      clearCart();
    }, 500);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed w-full z-40 transition-all duration-500 ${
          isScrolled ? "glass py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Link href="/" className="text-2xl font-serif text-primary tracking-widest uppercase">
            Aura
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8 text-sm uppercase tracking-widest text-text-main">
            <Link href="#menu" className="hover:text-primary transition-colors">Menu</Link>
            <Link href="#experience" className="hover:text-primary transition-colors">Experience</Link>
            <Link href="#reservations" className="hover:text-primary transition-colors">Reservations</Link>
            <Link href="#contact" className="hover:text-primary transition-colors">Contact</Link>
            
            <button 
              onClick={() => setIsCartOpen(true)}
              className="flex items-center space-x-2 text-primary hover:text-primary-dark transition-colors relative"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-3 bg-primary text-background text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center space-x-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="text-primary relative"
            >
              <ShoppingBag className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-background text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </button>
            <button 
              className="text-primary"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden glass absolute top-full left-0 w-full flex flex-col items-center py-8 space-y-6 text-sm uppercase tracking-widest text-text-main border-t border-white/10"
          >
            <Link href="#menu" onClick={() => setIsMobileMenuOpen(false)}>Menu</Link>
            <Link href="#experience" onClick={() => setIsMobileMenuOpen(false)}>Experience</Link>
            <Link href="#reservations" onClick={() => setIsMobileMenuOpen(false)}>Reservations</Link>
            <Link href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
          </motion.div>
        )}
      </motion.nav>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-surface z-50 border-l border-white/10 shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="flex justify-between items-center p-6 border-b border-white/10 bg-background/50">
                <h2 className="font-serif text-2xl text-text-main">
                  {checkoutStep === "cart" && "Your Order"}
                  {checkoutStep === "details" && "Checkout Details"}
                  {checkoutStep === "success" && "Order Confirmed"}
                </h2>
                <button onClick={() => setIsCartOpen(false)} className="text-text-muted hover:text-primary transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto overflow-x-hidden relative">
                <AnimatePresence mode="wait">
                  {/* STEP 1: CART */}
                  {checkoutStep === "cart" && (
                    <motion.div 
                      key="cart"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="absolute inset-0 p-6 flex flex-col"
                    >
                      {cartItems.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-text-muted space-y-4">
                          <ShoppingBag className="w-12 h-12 opacity-50" />
                          <p>Your cart is empty.</p>
                        </div>
                      ) : (
                        <ul className="space-y-6 flex-1">
                          {cartItems.map((item) => (
                            <li key={item.id} className="flex justify-between items-center bg-background/50 p-4 rounded-xl border border-white/5">
                              <div>
                                <h4 className="text-text-main font-medium">{item.name}</h4>
                                <div className="flex space-x-4 mt-1 text-sm text-text-muted">
                                  <span>Qty: {item.quantity}</span>
                                  <span>${item.price.toFixed(2)}</span>
                                </div>
                              </div>
                              <div className="flex items-center space-x-4">
                                <span className="font-medium text-primary">${(item.price * item.quantity).toFixed(2)}</span>
                                <button onClick={() => removeFromCart(item.id)} className="text-text-muted hover:text-red-400 transition-colors">
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.div>
                  )}

                  {/* STEP 2: CHECKOUT DETAILS */}
                  {checkoutStep === "details" && (
                    <motion.div 
                      key="details"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="absolute inset-0 p-6 flex flex-col"
                    >
                      <form id="checkout-form" onSubmit={handleCheckout} className="space-y-8 pb-20">
                        {/* Contact info */}
                        <div className="space-y-4">
                          <h3 className="text-sm uppercase tracking-widest text-primary flex items-center space-x-2">
                            <MapPin className="w-4 h-4" />
                            <span>Delivery Info</span>
                          </h3>
                          <input type="text" placeholder="Full Name" required className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-text-main focus:border-primary focus:outline-none transition-colors" />
                          <input type="text" placeholder="Delivery Address" required className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-text-main focus:border-primary focus:outline-none transition-colors" />
                          <input type="tel" placeholder="Phone Number" required className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-text-main focus:border-primary focus:outline-none transition-colors" />
                        </div>

                        {/* Payment info */}
                        <div className="space-y-4">
                          <h3 className="text-sm uppercase tracking-widest text-primary flex items-center space-x-2">
                            <CreditCard className="w-4 h-4" />
                            <span>Payment Details</span>
                          </h3>
                          <input type="text" placeholder="Card Number" required className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-text-main focus:border-primary focus:outline-none transition-colors" />
                          <div className="flex space-x-4">
                            <input type="text" placeholder="MM/YY" required className="w-1/2 bg-background border border-white/10 rounded-xl px-4 py-3 text-text-main focus:border-primary focus:outline-none transition-colors" />
                            <input type="text" placeholder="CVC" required className="w-1/2 bg-background border border-white/10 rounded-xl px-4 py-3 text-text-main focus:border-primary focus:outline-none transition-colors" />
                          </div>
                        </div>
                      </form>
                    </motion.div>
                  )}

                  {/* STEP 3: SUCCESS */}
                  {checkoutStep === "success" && (
                    <motion.div 
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute inset-0 p-6 flex flex-col items-center justify-center text-center space-y-6"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                      >
                        <CheckCircle2 className="w-20 h-20 text-primary" />
                      </motion.div>
                      <h3 className="text-3xl font-serif text-text-main">Order Placed</h3>
                      <p className="text-text-muted">
                        Your premium dining experience is being prepared. 
                        You will receive an SMS tracking link shortly.
                      </p>
                      <button 
                        onClick={() => setIsCartOpen(false)}
                        className="px-8 py-3 border border-primary text-primary hover:bg-primary hover:text-background transition-colors duration-300 tracking-widest uppercase text-sm mt-8"
                      >
                        Return to Menu
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* FOOTER ACTIONS */}
              {checkoutStep !== "success" && cartItems.length > 0 && (
                <div className="p-6 border-t border-white/10 bg-background z-10">
                  <div className="flex justify-between items-center mb-6 text-text-main">
                    <span className="uppercase tracking-widest text-sm text-text-muted">Total</span>
                    <span className="text-2xl font-serif text-primary">${totalPrice.toFixed(2)}</span>
                  </div>
                  
                  {checkoutStep === "cart" ? (
                    <button 
                      onClick={() => setCheckoutStep("details")}
                      className="w-full py-4 bg-primary text-background font-medium tracking-widest uppercase text-sm hover:bg-primary-dark transition-colors rounded-xl flex justify-center items-center space-x-2"
                    >
                      <span>Proceed to Checkout</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <div className="flex space-x-4">
                      <button 
                        onClick={() => setCheckoutStep("cart")}
                        className="px-6 py-4 border border-white/10 text-text-main hover:bg-white/5 transition-colors rounded-xl text-sm uppercase tracking-widest font-medium"
                      >
                        Back
                      </button>
                      <button 
                        form="checkout-form"
                        type="submit"
                        className="flex-1 py-4 bg-primary text-background font-medium tracking-widest uppercase text-sm hover:bg-primary-dark transition-colors rounded-xl flex justify-center items-center space-x-2"
                      >
                        <span>Confirm Order</span>
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
