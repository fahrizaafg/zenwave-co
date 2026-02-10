import { collections } from "@/app/(data)/collections";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/app/(components)/ui/Button";
import { PlaceholderImage } from "@/app/(components)/ui/PlaceholderImage";

export const metadata = {
  title: "Collections | Zenwave Co",
  description: "Explore our curated collections.",
};

export default function CollectionsPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
      <div className="mb-8 md:mb-12">
        <h1 className="text-4xl font-bold font-display tracking-tighter md:text-5xl">Collections</h1>
        <p className="mt-4 text-gray-500 max-w-2xl">
          Curated drops for every vibe.
        </p>
      </div>

      <div className="space-y-12">
        {collections.map((collection, index) => (
          <div key={collection.id} className={`flex flex-col gap-8 md:items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
            <div className="flex-1 relative aspect-[16/9] md:aspect-[4/3] overflow-hidden rounded-lg bg-gray-100">
              {collection.image === '/placeholder' ? (
                <PlaceholderImage icon="layers" className="w-full h-full" />
              ) : (
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              )}
            </div>
            <div className="flex-1 space-y-4">
              <h2 className="text-3xl font-bold font-display">{collection.name}</h2>
              <p className="text-gray-500 text-lg">{collection.description}</p>
              <Link href="/shop">
                <Button variant="outline">Explore Collection</Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
