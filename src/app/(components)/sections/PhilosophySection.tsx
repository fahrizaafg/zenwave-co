'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { philosophy } from "@/app/(data)/philosophy";
import { ArrowUpRight, Zap, Eye, Hexagon } from 'lucide-react';

const icons = [Zap, Eye, Hexagon]; // Map icons to the 3 values

export function PhilosophySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.9, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="relative bg-charcoal py-32 md:py-48 overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] bg-zen-teal/5 rounded-full blur-[120px] mix-blend-screen animate-pulse duration-[10s]" />
        <div className="absolute -bottom-[20%] -left-[10%] w-[500px] h-[500px] bg-electric-orange/5 rounded-full blur-[100px] mix-blend-screen animate-pulse duration-[7s]" />
        <GrainTexture />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* Sticky Left Content */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h2 className="text-6xl md:text-8xl font-display font-bold tracking-tighter text-white mb-8 leading-[0.9]">
                CORE<br/>
                <span className="text-zen-teal">BELIEF</span>
              </h2>
              <div className="w-20 h-1 bg-white mb-8" />
              <p className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed">
                {philosophy.description}
              </p>
              
              <motion.div 
                className="mt-12 inline-flex items-center gap-2 text-zen-teal font-bold tracking-widest uppercase text-sm border-b border-zen-teal pb-1 cursor-pointer hover:text-white hover:border-white transition-colors"
                whileHover={{ x: 10 }}
              >
                Read The Manifesto <ArrowUpRight className="w-4 h-4" />
              </motion.div>
            </motion.div>
          </div>

          {/* Right Content: Interactive Cards */}
          <div className="lg:col-span-7 grid gap-6">
            {philosophy.values.map((value, index) => {
              const Icon = icons[index % icons.length];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="group relative bg-[#222] p-8 md:p-12 border border-white/5 overflow-hidden transition-all duration-500 hover:border-zen-teal/30"
                >
                  {/* Hover Gradient Background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-zen-teal/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative z-10 flex flex-col md:flex-row gap-6 md:items-start justify-between">
                    <div>
                      <div className="flex items-center gap-4 mb-4">
                        <span className="text-xs font-mono text-zen-teal border border-zen-teal/30 px-2 py-1 rounded-full">
                          0{index + 1}
                        </span>
                        <Icon className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" />
                      </div>
                      <h3 className="text-3xl font-display font-bold text-white mb-3 group-hover:text-zen-teal transition-colors">
                        {value.title}
                      </h3>
                      <p className="text-gray-400 max-w-md group-hover:text-gray-300 transition-colors">
                        {value.description}
                      </p>
                    </div>
                    
                    <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full border border-white/10 group-hover:border-zen-teal group-hover:bg-zen-teal text-white/20 group-hover:text-black transition-all duration-300 transform group-hover:rotate-45">
                       <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const GrainTexture = () => (
  <div className="absolute inset-0 pointer-events-none opacity-[0.05] mix-blend-overlay z-0"
       style={{
         backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
       }}
  />
);
