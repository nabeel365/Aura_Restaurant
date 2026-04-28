"use client";

import Link from "next/link";
import { useState } from "react";
import { MapPin, Phone, Mail, CheckCircle2 } from "lucide-react";

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer id="contact" className="bg-background pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          <div className="space-y-6">
            <h2 className="text-3xl font-serif text-primary tracking-widest uppercase">Aura</h2>
            <p className="text-text-muted text-sm leading-relaxed">
              Elevating dining into an art form. An experience curated to touch all senses.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-text-muted hover:text-primary hover:border-primary transition-colors text-xs font-medium">
                IG
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-text-muted hover:text-primary hover:border-primary transition-colors text-xs font-medium">
                FB
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-text-muted hover:text-primary hover:border-primary transition-colors text-xs font-medium">
                X
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-text-main uppercase tracking-widest text-sm mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-text-muted">
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 mt-0.5 text-primary" />
                <span>123 Luxury Avenue<br />Culinary District, NY 10001</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-primary" />
                <span>+1 (212) 555-0199</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-primary" />
                <span>reservations@auradining.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-text-main uppercase tracking-widest text-sm mb-6">Hours</h4>
            <ul className="space-y-4 text-sm text-text-muted">
              <li className="flex justify-between">
                <span>Mon - Thu</span>
                <span>17:00 - 23:00</span>
              </li>
              <li className="flex justify-between">
                <span>Fri - Sat</span>
                <span>17:00 - 00:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span>16:00 - 22:00</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-text-main uppercase tracking-widest text-sm mb-6">Newsletter</h4>
            <p className="text-sm text-text-muted mb-4">Subscribe for exclusive invites and culinary news.</p>
            {subscribed ? (
              <div className="flex items-center space-x-2 text-primary bg-surface border border-white/10 px-4 py-3 rounded-lg text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <span>You're on the list!</span>
              </div>
            ) : (
              <form className="flex" onSubmit={handleSubscribe}>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address" 
                  required
                  className="bg-surface border border-white/10 px-4 py-2 rounded-l-lg text-sm text-text-main focus:outline-none focus:border-primary w-full"
                />
                <button 
                  type="submit"
                  className="bg-primary text-background px-4 py-2 rounded-r-lg text-sm font-medium uppercase tracking-wider hover:bg-primary-dark transition-colors"
                >
                  Join
                </button>
              </form>
            )}
          </div>

        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-text-muted uppercase tracking-wider">
          <p>&copy; {new Date().getFullYear()} Aura Dining. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
