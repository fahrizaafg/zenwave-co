'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Search } from 'lucide-react';

const faqs = [
  {
    category: "Product",
    items: [
      {
        q: "How do I find the right size?",
        a: "Check our detailed Size Guide on each product page. Our fits are generally true to size, but we recommend sizing up for an oversized aesthetic."
      },
      {
        q: "Where are your products made?",
        a: "We proudly manufacture our core collection in Bandung, Indonesia, working with ethical factories that pay fair wages."
      },
      {
        q: "How do I care for my Zenwave gear?",
        a: "Wash cold, hang dry. Avoid bleach and high heat to preserve the fabric quality and prints."
      }
    ]
  },
  {
    category: "Orders & Shipping",
    items: [
      {
        q: "Can I change my order after placing it?",
        a: "We process orders quickly. If you need to make a change, please email support@zenwave.co within 1 hour of placing your order."
      },
      {
        q: "Do you ship internationally?",
        a: "Yes, we ship worldwide via DHL Express. Shipping costs and times vary by location."
      },
      {
        q: "Where is my order confirmation?",
        a: "Check your spam folder. If you still can't find it, contact us and we'll resend it."
      }
    ]
  }
];

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="bg-off-white min-h-screen pt-20 pb-32">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-display font-bold text-charcoal mb-6">
            Frequently Asked Questions
          </h1>
          
          <div className="relative max-w-md mx-auto">
            <input 
              type="text"
              placeholder="Search for answers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-200 focus:border-zen-teal focus:ring-1 focus:ring-zen-teal outline-none transition-all"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          </div>
        </motion.div>

        <div className="space-y-12">
          {faqs.map((section, idx) => (
            <motion.div 
              key={section.category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <h2 className="text-xl font-bold font-display text-charcoal mb-6 border-b border-gray-200 pb-2">
                {section.category}
              </h2>
              <div className="space-y-4">
                {section.items.map((item, itemIdx) => (
                  <FAQItem key={itemIdx} question={item.q} answer={item.a} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-medium text-charcoal">{question}</span>
        {isOpen ? (
          <Minus className="w-5 h-5 text-zen-teal flex-shrink-0" />
        ) : (
          <Plus className="w-5 h-5 text-gray-400 flex-shrink-0" />
        )}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 pb-6 text-gray-600 text-sm leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
