import { useState } from "react";
import { useLocation } from "wouter";
import { Layout } from "@/components/layout";
import { ProductCard } from "@/components/product-card";
import { useProducts } from "@/hooks/use-shop";
import { Filter, SlidersHorizontal, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Shop() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  
  const [genderFilter, setGenderFilter] = useState(searchParams.get("gender") || "");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const { data: products, isLoading } = useProducts({
    gender: genderFilter || undefined,
    category: categoryFilter || undefined,
  });

  const categories = ["Outerwear", "Dresses", "Tops", "Bottoms", "Accessories"];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="font-serif text-4xl md:text-6xl mb-4 capitalize">
            {genderFilter ? `${genderFilter}'s Collection` : 'The Collection'}
          </h1>
          <p className="text-muted-foreground font-light">
            Explore our meticulously crafted pieces designed to elevate your everyday wardrobe.
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 border-y border-border/60 mb-12 gap-4">
          <div className="flex space-x-6">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center space-x-2 text-sm uppercase tracking-widest font-medium hover:text-secondary transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters {isFilterOpen ? '−' : '+'}</span>
            </button>
          </div>
          <div className="text-sm text-muted-foreground">
            {products?.length || 0} Results
          </div>
        </div>

        {/* Filter Panel */}
        <AnimatePresence>
          {isFilterOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-b border-border/60 mb-12"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pb-12">
                {/* Gender */}
                <div>
                  <h4 className="font-serif text-lg mb-4">Department</h4>
                  <ul className="space-y-3">
                    {["", "women", "men"].map((g) => (
                      <li key={g}>
                        <button
                          onClick={() => setGenderFilter(g)}
                          className={`text-sm ${genderFilter === g ? "font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                        >
                          {g === "" ? "All Departments" : g.charAt(0).toUpperCase() + g.slice(1)}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Category */}
                <div>
                  <h4 className="font-serif text-lg mb-4">Category</h4>
                  <ul className="space-y-3">
                    <li>
                      <button
                        onClick={() => setCategoryFilter("")}
                        className={`text-sm ${categoryFilter === "" ? "font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                      >
                        All Categories
                      </button>
                    </li>
                    {categories.map((c) => (
                      <li key={c}>
                        <button
                          onClick={() => setCategoryFilter(c.toLowerCase())}
                          className={`text-sm ${categoryFilter === c.toLowerCase() ? "font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                        >
                          {c}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 gap-y-16">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-muted aspect-[3/4] mb-4"></div>
                <div className="h-4 bg-muted w-3/4 mb-2"></div>
                <div className="h-4 bg-muted w-1/4"></div>
              </div>
            ))}
          </div>
        ) : products?.length === 0 ? (
          <div className="text-center py-32">
            <h3 className="font-serif text-2xl mb-2">No products found</h3>
            <p className="text-muted-foreground">Try adjusting your filters to discover more pieces.</p>
            <button 
              onClick={() => { setGenderFilter(""); setCategoryFilter(""); }}
              className="mt-6 border-b border-foreground pb-1 text-sm uppercase tracking-widest font-semibold"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 gap-y-16">
            {products?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
