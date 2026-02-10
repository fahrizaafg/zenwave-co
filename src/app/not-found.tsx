import Link from "next/link";
import { Button } from "./(components)/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center bg-off-white px-4 text-center">
      <h1 className="text-9xl font-display font-bold text-charcoal opacity-10">404</h1>
      <div className="-mt-12 space-y-6 relative z-10">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal">
          Off The Grid
        </h2>
        <p className="text-gray-500 max-w-md mx-auto">
          The page you're looking for has drifted away. Let's get you back to the wave.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/">
            <Button>Back to Home</Button>
          </Link>
          <Link href="/shop">
            <Button variant="outline">Browse Shop</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
