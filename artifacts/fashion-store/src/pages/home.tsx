import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { ProductCard } from "@/components/product-card";
import { useProducts } from "@/hooks/use-shop";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Home() {
  const { data: products, isLoading } = useProducts({ maxPrice: 1000 }); // Just fetch some to feature

  const featuredProducts = products?.slice(0, 4) || [];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* landing page hero elegant fashion model */}
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2070" 
            alt="New Collection" 
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto flex flex-col items-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xs uppercase tracking-[0.3em] mb-4 block"
          >
            Autumn / Winter 2025
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6 tracking-tight"
          >
            The Art of <br className="hidden md:block" />
            <span className="italic font-light">Refinement</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light mb-10"
          >
            Discover pieces that transcend seasons. Crafted with precision, designed for longevity.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link 
              href="/shop" 
              className="bg-white text-black px-10 py-4 uppercase text-sm tracking-widest font-semibold hover:bg-white/90 transition-colors"
            >
              Explore Collection
            </Link>
          </motion.div>
        </div>
      </section>

      {/* AI Stylist Banner */}
      <section className="bg-foreground text-background py-20 px-4 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-30 pointer-events-none mix-blend-screen">
            <img src={`${import.meta.env.BASE_URL}images/ai-texture.png`} className="w-full h-full object-cover" alt="" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-2xl">
            <div className="flex items-center space-x-3 mb-6">
              <Sparkles className="w-6 h-6 text-secondary" />
              <span className="uppercase tracking-[0.2em] text-sm text-secondary">Aura Intelligence</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl mb-6">Your Personal Digital Stylist</h2>
            <p className="text-background/70 text-lg font-light leading-relaxed mb-8">
              Tell us your occasion, mood, and preferences. Our advanced AI will curate the perfect ensemble from our collection, tailored exclusively for you.
            </p>
            <Link 
              href="/ai-stylist" 
              className="inline-flex items-center space-x-3 border-b border-secondary pb-1 text-secondary hover:text-white hover:border-white transition-colors uppercase tracking-widest text-sm font-medium"
            >
              <span>Get Styled Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl">Curated Edits</h2>
            <p className="text-muted-foreground mt-2">The pieces defining this season.</p>
          </div>
          <Link href="/shop" className="hidden sm:inline-flex items-center space-x-2 text-sm uppercase tracking-widest font-semibold hover:text-secondary transition-colors">
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-muted aspect-[3/4] mb-4"></div>
                <div className="h-4 bg-muted w-3/4 mb-2"></div>
                <div className="h-4 bg-muted w-1/4"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
        
        <div className="mt-12 text-center sm:hidden">
           <Link href="/shop" className="inline-flex items-center space-x-2 text-sm uppercase tracking-widest font-semibold hover:text-secondary transition-colors">
            <span>View All Collection</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Editorial Image Block */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 max-w-[100rem] mx-auto mb-24">
        <div className="relative aspect-[4/5] md:aspect-auto overflow-hidden group">
          {/* editorial fashion shot men */}
          <img src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&q=80&w=1000" alt="Menswear" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute bottom-10 left-10">
            <h3 className="text-white font-serif text-4xl mb-4">Menswear</h3>
            <Link href="/shop?gender=men" className="text-white uppercase tracking-widest text-sm font-semibold border-b border-white pb-1 hover:text-secondary hover:border-secondary transition-colors">Shop Men</Link>
          </div>
        </div>
        <div className="relative aspect-[4/5] md:aspect-auto overflow-hidden group">
          {/* editorial fashion shot women */}
          <img src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1000" alt="Womenswear" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute bottom-10 left-10">
            <h3 className="text-white font-serif text-4xl mb-4">Womenswear</h3>
            <Link href="/shop?gender=women" className="text-white uppercase tracking-widest text-sm font-semibold border-b border-white pb-1 hover:text-secondary hover:border-secondary transition-colors">Shop Women</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
