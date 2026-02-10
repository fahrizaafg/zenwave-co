'use client';

import { motion } from 'framer-motion';
import { Truck, RefreshCw, Globe, Clock } from 'lucide-react';

export default function ShippingPage() {
  return (
    <div className="bg-off-white min-h-screen pt-20 pb-32">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-display font-bold text-charcoal mb-4">
            Shipping & Returns
          </h1>
          <p className="text-gray-500 text-lg">
            Everything you need to know about getting your gear.
          </p>
        </motion.div>

        <div className="grid gap-12">
          {/* Shipping Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-8 md:p-12 rounded-2xl border border-charcoal/5 shadow-sm"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-zen-teal/10 rounded-full text-zen-teal">
                <Truck className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-display font-bold text-charcoal">Shipping Policy</h2>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="font-bold text-charcoal mb-2 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-gray-400" /> Domestic (Indonesia)
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  We offer free shipping on all orders over IDR 1.000.000. For orders under that amount, a flat rate of IDR 50.000 applies.
                </p>
                <ul className="text-sm text-gray-500 space-y-2">
                  <li>• JNE Regular (2-3 business days)</li>
                  <li>• JNE YES (1 business day)</li>
                  <li>• GoSend / GrabExpress (Same day for Jakarta)</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-charcoal mb-2 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-gray-400" /> International
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  We ship worldwide via DHL Express. Shipping rates are calculated at checkout based on destination and weight.
                </p>
                <ul className="text-sm text-gray-500 space-y-2">
                  <li>• ASEAN: 3-5 business days</li>
                  <li>• Rest of World: 5-10 business days</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-100">
               <div className="flex items-start gap-3">
                 <Clock className="w-5 h-5 text-electric-orange mt-1" />
                 <div>
                   <h4 className="font-bold text-charcoal text-sm">Order Processing</h4>
                   <p className="text-gray-500 text-sm mt-1">
                     Orders placed before 2 PM WIB are processed the same day. Orders placed after 2 PM or on weekends will be processed the next business day.
                   </p>
                 </div>
               </div>
            </div>
          </motion.section>

          {/* Returns Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white p-8 md:p-12 rounded-2xl border border-charcoal/5 shadow-sm"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-electric-orange/10 rounded-full text-electric-orange">
                <RefreshCw className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-display font-bold text-charcoal">Returns & Exchanges</h2>
            </div>

            <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
              <p>
                We want you to be completely stoked with your gear. If something doesn't fit right or isn't what you expected, we've got you covered.
              </p>
              
              <div>
                <h4 className="text-charcoal font-bold mt-4 mb-2">The Rules</h4>
                <ul className="space-y-2 list-disc pl-5">
                  <li>You have <strong className="text-charcoal">30 days</strong> from the delivery date to return your item.</li>
                  <li>Items must be <strong className="text-charcoal">unworn, unwashed, and with original tags attached</strong>.</li>
                  <li>Sale items are final sale and cannot be returned unless defective.</li>
                </ul>
              </div>

              <div>
                <h4 className="text-charcoal font-bold mt-4 mb-2">How to Return</h4>
                <ol className="space-y-2 list-decimal pl-5">
                  <li>Visit our <a href="#" className="text-zen-teal hover:underline font-medium">Returns Center</a> to start your request.</li>
                  <li>Print the prepaid shipping label we provide.</li>
                  <li>Pack your items and drop them off at the nearest courier point.</li>
                  <li>Once we receive your return, we'll process your refund within 5-7 business days.</li>
                </ol>
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}
