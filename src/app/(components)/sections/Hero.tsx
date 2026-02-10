"use client";

import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Button } from "../ui/Button";
import { ArrowRight, Play } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { cn } from "@/app/(lib)/utils";

const TypewriterText = ({ text }: { text: string }) => {
  const [displayText, setDisplayText] = useState("");
  
  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= text.length) {
        setDisplayText(text.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 100);
    
    return () => clearInterval(interval);
  }, [text]);

  return (
    <span className="inline-block min-h-[1.5em]">
      {displayText}
      <motion.span
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        className="ml-1 inline-block w-[2px] h-[1em] bg-zen-teal align-middle"
      />
    </span>
  );
};

const FloatingCard = ({ 
  src, 
  alt, 
  className, 
  delay = 0 
}: { 
  src: string; 
  alt: string; 
  className?: string;
  delay?: number;
}) => {
  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: [-10, 10, -10] }}
      transition={{ 
        duration: 4, 
        repeat: Infinity, 
        ease: "easeInOut",
        delay: delay 
      }}
      whileHover={{ 
        scale: 1.05,
        rotateY: 10,
        rotateX: -10,
        z: 50,
        transition: { duration: 0.3 }
      }}
      className={cn(
        "absolute rounded-lg overflow-hidden shadow-2xl border border-white/10 backdrop-blur-sm perspective-1000 cursor-pointer",
        className
      )}
    >
      <div className="relative w-32 h-40 md:w-40 md:h-52">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 128px, 160px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>
    </motion.div>
  );
};

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section 
      ref={ref}
      className="relative min-h-[90vh] flex items-center overflow-hidden bg-charcoal text-off-white"
    >
      {/* Background Texture & Gradient */}
      <div 
        className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }} 
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-charcoal via-charcoal/95 to-charcoal/40 md:to-transparent" />
      
      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12 items-center h-full pt-20 pb-20">
        
        {/* Left: Typography & CTA */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 backdrop-blur-md mb-6">
              <span className="flex h-2 w-2 rounded-full bg-electric-orange animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-gray-300">
                Limited Edition Drop
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-display tracking-widest text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-500 mb-2">
              ZENWAVE<br/>CO
            </h1>
            
            <h2 className="text-xl md:text-2xl text-gray-400 font-light tracking-wide mb-4">
              Minimalist Streetwear, Maximum Impact
            </h2>
            
            <div className="text-lg md:text-xl font-mono h-8">
            <motion.span 
              className="bg-clip-text text-transparent bg-gradient-to-r from-zen-teal via-white to-zen-teal bg-[length:200%_auto]"
              animate={{ backgroundPosition: ["0% 50%", "200% 50%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <TypewriterText text="Minimal Vibes, Maximum Impact. Stay in the Wave." />
            </motion.span>
          </div>
        </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/shop">
              <Button size="lg" className="group w-full sm:w-auto bg-white text-charcoal hover:bg-gray-100">
                Explore Collection
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/collections">
              <Button variant="outline" size="lg" className="group w-full sm:w-auto text-white border-white/20 hover:bg-white/10 hover:text-white">
                Lookbook '24
                <Play className="ml-2 h-4 w-4 fill-current transition-transform group-hover:scale-110" />
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Right: Visuals */}
        <div className="relative h-[500px] md:h-[700px] w-full hidden md:block">
          <motion.div 
            style={{ y, opacity }}
            className="absolute inset-0 z-0"
          >
            <Image
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1888&auto=format&fit=crop"
              alt="Urban Zen Model"
              fill
              sizes="100vw"
              className="object-cover object-center rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-60" />
          </motion.div>

          {/* Floating Items */}
          <FloatingCard 
            src="https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1780&auto=format&fit=crop"
            alt="Oversized Tee"
            className="top-20 -left-10 z-20 border-zen-teal/30"
            delay={0}
          />
          <FloatingCard 
            src="https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1936&auto=format&fit=crop"
            alt="Cargo Pants"
            className="bottom-32 -right-4 z-20 border-electric-orange/30"
            delay={1.5}
          />
        </div>
      </div>
    </section>
  );
}
