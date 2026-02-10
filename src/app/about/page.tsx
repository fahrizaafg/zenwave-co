import { philosophy } from "@/app/(data)/philosophy";

export const metadata = {
  title: "About Us | Zenwave Co",
  description: "Learn more about our philosophy and mission.",
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-bold font-display tracking-tighter md:text-5xl mb-6">
          About Zenwave Co.
        </h1>
        <p className="text-xl text-gray-500 leading-relaxed">
          {philosophy.description}
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3 mb-16">
        {philosophy.values.map((value, index) => (
          <div key={index} className="bg-white p-8 border border-charcoal/5 rounded-lg text-center">
            <h3 className="text-xl font-bold font-display mb-4 text-charcoal">
              {value.title}
            </h3>
            <p className="text-gray-500">
              {value.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
