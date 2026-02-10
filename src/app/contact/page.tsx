'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Instagram, Twitter } from 'lucide-react';
import { Button } from '@/app/(components)/ui/Button';

export default function ContactPage() {
  return (
    <div className="bg-charcoal min-h-screen pt-20 pb-32 text-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid lg:grid-cols-2 gap-16 md:gap-24"
        >
          {/* Left: Info */}
          <div>
            <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-8">
              Let's<br />Connect
            </h1>
            <p className="text-gray-400 text-lg mb-12 max-w-md">
              Have a question about an order, a collaboration idea, or just want to say hi? Drop us a line.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                  <Mail className="w-6 h-6 text-zen-teal" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Email Us</h3>
                  <p className="text-gray-400">support@zenwave.co</p>
                  <p className="text-gray-400">press@zenwave.co</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                  <MapPin className="w-6 h-6 text-electric-orange" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">HQ</h3>
                  <p className="text-gray-400">
                    Jl. Dago Asri No. 12<br />
                    Bandung, West Java<br />
                    Indonesia 40135
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-16 border-t border-white/10">
              <h4 className="font-bold mb-6">Follow the Wave</h4>
              <div className="flex gap-4">
                <a href="#" className="p-3 bg-white text-black rounded-full hover:bg-zen-teal transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="p-3 bg-white text-black rounded-full hover:bg-zen-teal transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 backdrop-blur-sm">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-gray-400">Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-zen-teal outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-gray-400">Email</label>
                  <input 
                    type="email" 
                    className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-zen-teal outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-gray-400">Subject</label>
                <select className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-zen-teal outline-none transition-colors appearance-none">
                  <option>Order Inquiry</option>
                  <option>Product Question</option>
                  <option>Collaboration</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-gray-400">Message</label>
                <textarea 
                  rows={6}
                  className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-zen-teal outline-none transition-colors resize-none"
                  placeholder="How can we help?"
                />
              </div>

              <Button className="w-full py-6 text-lg bg-white text-black hover:bg-zen-teal hover:text-white border-none">
                Send Message
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
