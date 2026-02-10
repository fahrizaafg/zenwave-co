export default function TermsPage() {
  return (
    <div className="bg-off-white min-h-screen pt-20 pb-32">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <header className="mb-16 border-b border-gray-200 pb-12">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-charcoal mb-4">
            Terms of Service
          </h1>
          <p className="text-gray-500">
            Last Updated: February 11, 2026
          </p>
        </header>

        <div className="space-y-8 text-gray-600 leading-relaxed">
          <p className="text-lg">
            Welcome to Zenwave Co. By accessing our website and purchasing our products, you agree to be bound by the following terms and conditions.
          </p>

          <section>
            <h3 className="text-xl font-bold font-display text-charcoal mb-3">1. General Conditions</h3>
            <p>
              We reserve the right to refuse service to anyone for any reason at any time. You understand that your content (not including credit card information), may be transferred unencrypted and involve transmissions over various networks.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold font-display text-charcoal mb-3">2. Products & Services</h3>
            <p className="mb-4">
              Certain products or services may be available exclusively online through the website. These products or services may have limited quantities and are subject to return or exchange only according to our Return Policy.
            </p>
            <p>
              We have made every effort to display as accurately as possible the colors and images of our products that appear at the store. We cannot guarantee that your computer monitor's display of any color will be accurate.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold font-display text-charcoal mb-3">3. Accuracy of Billing</h3>
            <p>
              We reserve the right to refuse any order you place with us. We may, in our sole discretion, limit or cancel quantities purchased per person, per household or per order.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold font-display text-charcoal mb-3">4. User Comments & Feedback</h3>
            <p>
              If, at our request, you send certain specific submissions or without a request from us you send creative ideas, suggestions, proposals, plans, or other materials, you agree that we may, at any time, without restriction, edit, copy, publish, distribute, translate and otherwise use in any medium any comments that you forward to us.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold font-display text-charcoal mb-3">5. Personal Information</h3>
            <p>
              Your submission of personal information through the store is governed by our Privacy Policy.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold font-display text-charcoal mb-3">6. Governing Law</h3>
            <p>
              These Terms of Service and any separate agreements whereby we provide you Services shall be governed by and construed in accordance with the laws of Indonesia.
            </p>
          </section>

          <div className="mt-12 pt-12 border-t border-gray-200 text-sm text-gray-500">
            <p>
              Questions about the Terms of Service should be sent to us at support@zenwave.co.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
