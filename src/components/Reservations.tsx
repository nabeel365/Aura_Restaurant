"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function Reservations() {
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("2");
  const [time, setTime] = useState("19:00");
  const [isReserved, setIsReserved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsReserved(true);
  };

  return (
    <section id="reservations" className="py-32 bg-surface-light border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif text-text-main mb-6">Reserve Your Experience</h2>
          <p className="text-text-muted mb-8 leading-relaxed">
            Secure your table at Aura and prepare for an unforgettable evening. For parties larger than 6 or private dining requests, please contact us directly.
          </p>
          <div className="p-6 border border-white/5 bg-background rounded-2xl flex items-center justify-between">
            <div>
              <span className="block text-sm text-text-muted">Tonight's Availability</span>
              <span className="block text-primary font-medium mt-1">Only 2 tables left</span>
            </div>
            <div className="w-3 h-3 rounded-full bg-primary animate-pulse shadow-[0_0_10px_#D4AF37]"></div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass p-8 md:p-10 rounded-3xl min-h-[400px] flex flex-col justify-center"
        >
          {isReserved ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-6"
            >
              <CheckCircle2 className="w-16 h-16 text-primary mx-auto" />
              <h3 className="text-3xl font-serif text-text-main">Table Confirmed</h3>
              <p className="text-text-muted">
                Your reservation for {guests} {guests === "1" ? "guest" : "guests"} on {date || "today"} at {time} has been secured. We look forward to hosting you.
              </p>
              <button 
                onClick={() => setIsReserved(false)}
                className="mt-6 text-sm uppercase tracking-widest text-primary hover:text-primary-dark transition-colors"
              >
                Make Another Reservation
              </button>
            </motion.div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-text-muted">Date</label>
                  <input 
                    type="date" 
                    value={date}
                    required
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-text-main focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-text-muted">Time</label>
                  <select 
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-text-main focus:outline-none focus:border-primary transition-colors appearance-none"
                  >
                    <option value="18:00">18:00</option>
                    <option value="18:30">18:30</option>
                    <option value="19:00">19:00</option>
                    <option value="19:30">19:30</option>
                    <option value="20:00">20:00</option>
                    <option value="20:30">20:30</option>
                    <option value="21:00">21:00</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-text-muted">Guests</label>
                <select 
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-text-main focus:outline-none focus:border-primary transition-colors appearance-none"
                >
                  {[1, 2, 3, 4, 5, 6].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-text-muted">Table Preference</label>
                <div className="grid grid-cols-3 gap-4">
                  {["Standard", "Window", "Private"].map((type) => (
                    <button 
                      key={type}
                      type="button"
                      className="py-3 border border-white/10 rounded-xl text-sm hover:border-primary hover:text-primary transition-colors focus:border-primary focus:text-primary"
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-primary text-background font-medium tracking-widest uppercase text-sm mt-4 hover:bg-primary-dark transition-colors duration-300 rounded-xl"
              >
                Confirm Reservation
              </button>
            </form>
          )}
        </motion.div>

      </div>
    </section>
  );
}
