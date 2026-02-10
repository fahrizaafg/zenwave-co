'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Instagram, ShoppingBag, ArrowRight } from 'lucide-react';

// --- Constants ---
const QUOTES = [
  "Minimal Vibes, Maximum Impact.",
  "Stay in the Wave.",
  "Elevate Your Daily Ritual.",
  "Simplicity is the Ultimate Sophistication.",
  "Designed for the Modern Soul."
];

const SHOP_LINKS = [
  { label: "All Products", href: "/shop" },
  { label: "New Arrivals", href: "/shop?category=new" },
  { label: "Accessories", href: "/shop?category=accessories" },
  { label: "Collections", href: "/collections" },
];

const HELP_LINKS = [
  { label: "Shipping & Returns", href: "/shipping" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
  { label: "Terms of Service", href: "/terms" },
];

const SOCIAL_LINKS = [
  { label: "Shopee", href: "https://shopee.co.id/zenwave.co", icon: ShoppingBag },
  { label: "Instagram", href: "https://instagram.com/zenwave._co", icon: Instagram },
];

// --- Components ---

const GrainTexture = () => (
  <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay z-0"
       style={{
         backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
       }}
  />
);

const WaveSeparator = () => (
  <div className="w-full h-16 md:h-24 overflow-hidden relative text-[#1A1A1A] -mt-1 bg-background">
    <svg viewBox="0 0 1440 320" className="w-full h-full absolute bottom-0 transform scale-[2] origin-bottom" preserveAspectRatio="none">
        <motion.path
            fill="currentColor"
            d="M0,160L48,170.7C96,181,192,203,288,197.3C384,192,480,160,576,149.3C672,139,768,149,864,170.7C960,192,1056,224,1152,218.7C1248,213,1344,171,1392,149.3L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            animate={{
                d: [
                    "M0,160L48,170.7C96,181,192,203,288,197.3C384,192,480,160,576,149.3C672,139,768,149,864,170.7C960,192,1056,224,1152,218.7C1248,213,1344,171,1392,149.3L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                    "M0,160L48,149.3C96,139,192,117,288,128C384,139,480,181,576,192C672,203,768,181,864,160C960,139,1056,117,1152,128C1248,139,1344,181,1392,202.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                    "M0,160L48,170.7C96,181,192,203,288,197.3C384,192,480,160,576,149.3C672,139,768,149,864,170.7C960,192,1056,224,1152,218.7C1248,213,1344,171,1392,149.3L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                ]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
    </svg>
  </div>
);

const RotatingQuotes = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % QUOTES.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="h-8 md:h-10 overflow-hidden relative mt-2">
            <AnimatePresence mode="wait">
                <motion.p
                    key={index}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-gray-400 font-sans text-sm md:text-base italic absolute top-0 left-0"
                >
                    "{QUOTES[index]}"
                </motion.p>
            </AnimatePresence>
        </div>
    );
};

const AnimatedLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <Link href={href} className="group relative inline-block text-gray-400 hover:text-white transition-colors duration-300 w-fit">
        {children}
        <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-zen-teal transition-all duration-300 ease-out group-hover:w-full" />
    </Link>
);

const SocialItem = ({ href, icon: Icon, label }: { href: string; icon: any; label: string }) => (
    <a href={href} target="_blank" rel="noreferrer" className="group flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
        <div className="p-2 rounded-full border border-gray-800 group-hover:border-zen-teal/50 group-hover:bg-zen-teal/10 transition-all duration-300">
            <Icon className="w-5 h-5 group-hover:text-zen-teal transition-colors" />
        </div>
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-[100px] transition-all duration-500 ease-in-out text-sm font-medium">
            {label}
        </span>
    </a>
);

const NewsletterForm = () => {
    const [focused, setFocused] = useState(false);

    return (
        <form className="mt-4 relative group" onSubmit={(e) => e.preventDefault()}>
            <div className={`
                relative flex items-center bg-gray-900/50 rounded-lg overflow-hidden border transition-all duration-300
                ${focused ? 'border-zen-teal shadow-[0_0_15px_-3px_rgba(45,212,191,0.2)]' : 'border-gray-800 hover:border-gray-700'}
            `}>
                <input
                    type="email"
                    placeholder="Enter your email"
                    className="bg-transparent border-none text-white px-4 py-3 w-full focus:outline-none placeholder:text-gray-600 text-sm"
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                />
                <button
                    type="submit"
                    className="px-4 py-3 text-gray-400 hover:text-zen-teal transition-colors flex items-center justify-center relative overflow-hidden"
                >
                    <motion.div
                        whileHover={{ x: 3 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                        <ArrowRight className="w-5 h-5" />
                    </motion.div>
                </button>
            </div>
            <p className="text-xs text-gray-600 mt-2">
                Join the wave. No spam, just vibes.
            </p>
        </form>
    );
};

export function Footer() {
  return (
    <footer className="relative bg-[#1A1A1A] text-white overflow-hidden">
      <GrainTexture />
      <WaveSeparator />
      
      <div className="container mx-auto px-6 pt-12 pb-8 relative z-10">
        
        {/* Asymmetrical Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Brand Section - Spans 5 columns */}
          <div className="md:col-span-5 flex flex-col justify-between h-full">
            <div>
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tighter leading-[0.9] mb-4 text-white">
                ZEN<br/>WAVE
              </h2>
              <RotatingQuotes />
            </div>
          </div>

          {/* Links Section - Spans 3 columns */}
          <div className="md:col-span-3 space-y-10">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">Shop</h3>
              <ul className="space-y-3 flex flex-col">
                {SHOP_LINKS.map((link) => (
                  <li key={link.href}>
                    <AnimatedLink href={link.href}>{link.label}</AnimatedLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">Support</h3>
              <ul className="space-y-3 flex flex-col">
                {HELP_LINKS.map((link) => (
                  <li key={link.href}>
                    <AnimatedLink href={link.href}>{link.label}</AnimatedLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter & Social - Spans 4 columns */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div className="mb-12">
              <h3 className="text-2xl font-display font-medium mb-2">Stay Connected</h3>
              <p className="text-gray-400 text-sm mb-4">
                Sign up for exclusive drops and early access.
              </p>
              <NewsletterForm />
            </div>
            
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">Follow Us</h3>
              <div className="flex flex-col gap-4">
                {SOCIAL_LINKS.map((social) => (
                  <SocialItem key={social.label} {...social} />
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="mt-20 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-end gap-4">
          <div className="hidden md:block">
            {/* Empty or secondary logo could go here */}
          </div>
          <div className="text-right">
             <p className="text-[10px] md:text-xs font-medium tracking-widest text-gray-600 uppercase font-display">
                &copy; {new Date().getFullYear()} Zenwave Co. <br className="md:hidden"/> All Rights Reserved.
             </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
