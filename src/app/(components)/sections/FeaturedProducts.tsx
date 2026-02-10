import { products } from "@/app/(data)/products";
import { ProductCard } from "../ui/ProductCard";
import { Button } from "../ui/Button";
import Link from "next/link";

export function FeaturedProducts() {
  const featured = products.slice(0, 4);

  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-end justify-between mb-8 md:mb-12">
          <div>
            <h2 className="text-3xl font-bold font-display tracking-tighter md:text-4xl">
              Latest Drops
            </h2>
            <p className="mt-2 text-gray-500">
              Fresh from the studio. Limited quantities.
            </p>
          </div>
          <Link href="/shop" className="hidden md:block">
            <Button variant="ghost">View All</Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-8 md:hidden text-center">
          <Link href="/shop">
            <Button variant="outline" className="w-full">
              View All Products
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
