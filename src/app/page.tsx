import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <Image
          src="/hero.png"
          alt="Premium Collection"
          fill
          className="object-cover object-center scale-105"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />

        <Container className="relative z-10 text-white">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight">
              Refined <br /> Essentials
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-lg">
              Discover our latest collection of premium hand-crafted pieces designed for the modern individual.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="group">
                Shop Collection
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="outline" size="lg" className="bg-white/10 text-white border-white/20 hover:bg-white/20 backdrop-blur-sm">
                About Us
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Categories Section */}
      <Container>
        <div className="flex flex-col gap-10">
          <div className="flex items-end justify-between border-b border-border pb-6">
            <h2 className="text-3xl font-bold tracking-tight">Shop by Category</h2>
            <Link href="/collections" className="text-sm font-medium hover:underline flex items-center gap-1">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['Apparel', 'Accessories', 'Living'].map((category) => (
              <Link
                key={category}
                href={`/collections/${category.toLowerCase()}`}
                className="group relative h-96 overflow-hidden rounded-2xl bg-muted"
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10" />
                <div className="absolute bottom-6 left-6 z-20 text-white">
                  <h3 className="text-2xl font-bold">{category}</h3>
                  <p className="text-sm text-white/80 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Explore <ArrowRight className="h-4 w-4" />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
