import { Hero } from "./(components)/sections/Hero";
import { FeaturedProducts } from "./(components)/sections/FeaturedProducts";
import { PhilosophySection } from "./(components)/sections/PhilosophySection";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <PhilosophySection />
    </>
  );
}
