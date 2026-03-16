import { useState } from "react";
import { Layout } from "@/components/layout";
import { useAIStylist, useUserProfile } from "@/hooks/use-shop";
import { ProductCard } from "@/components/product-card";
import { Sparkles, ArrowRight, Loader2 } from "lucide-react";
import { getSessionId } from "@/lib/session";
import { motion, AnimatePresence } from "framer-motion";

export default function AIStylist() {
  const { data: profile } = useUserProfile();
  const { mutate: getRecommendations, data: recommendations, isPending } = useAIStylist();

  const [form, setForm] = useState({
    occasion: "",
    weather: "",
    mood: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Use profile preferences if available, else defaults
    const prefs = {
      styles: profile?.preferredStyles?.length ? profile.preferredStyles : ["classic"],
      colors: profile?.preferredColors?.length ? profile.preferredColors : ["neutrals"],
      gender: profile?.gender || "women",
      budget: profile?.budget || "premium"
    };

    getRecommendations({
      data: {
        sessionId: getSessionId(),
        occasion: form.occasion,
        weather: form.weather,
        mood: form.mood,
        preferences: prefs
      }
    });
  };

  return (
    <Layout>
      <div className="relative min-h-[90vh] flex flex-col items-center py-12 md:py-20 px-4">
        {/* Background texture */}
        <div className="absolute inset-0 z-0 opacity-20 dark:opacity-40 pointer-events-none mix-blend-multiply dark:mix-blend-screen">
          <img src={`${import.meta.env.BASE_URL}images/ai-texture.png`} className="w-full h-full object-cover" alt="" />
        </div>

        <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
          
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-secondary/10 text-secondary px-4 py-1.5 rounded-full text-xs uppercase tracking-widest font-semibold mb-6">
              <Sparkles className="w-3 h-3" />
              <span>Aura Intelligence</span>
            </div>
            <h1 className="font-serif text-5xl md:text-7xl mb-6 tracking-tight">Digital Atelier</h1>
            <p className="text-lg text-muted-foreground font-light max-w-2xl mx-auto">
              Our AI analyzes the house's latest collections to curate a bespoke ensemble perfectly attuned to your occasion, climate, and personal aesthetic.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {!recommendations && !isPending && (
              <motion.form 
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                onSubmit={handleSubmit} 
                className="w-full max-w-xl bg-card border border-border/50 p-8 md:p-12 shadow-2xl"
              >
                <div className="space-y-8">
                  <div>
                    <label className="block text-sm uppercase tracking-widest mb-3 text-foreground font-medium">The Occasion</label>
                    <input 
                      required
                      type="text"
                      placeholder="e.g. Gallery opening, Gala dinner, Casual weekend"
                      value={form.occasion}
                      onChange={(e) => setForm(prev => ({ ...prev, occasion: e.target.value }))}
                      className="w-full border-b-2 border-border bg-transparent px-0 py-3 text-lg focus:outline-none focus:border-secondary transition-colors placeholder:text-muted-foreground/50" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm uppercase tracking-widest mb-3 text-foreground font-medium">The Climate</label>
                    <input 
                      required
                      type="text"
                      placeholder="e.g. Crisp autumn evening, Humid summer day"
                      value={form.weather}
                      onChange={(e) => setForm(prev => ({ ...prev, weather: e.target.value }))}
                      className="w-full border-b-2 border-border bg-transparent px-0 py-3 text-lg focus:outline-none focus:border-secondary transition-colors placeholder:text-muted-foreground/50" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm uppercase tracking-widest mb-3 text-foreground font-medium">The Mood</label>
                    <input 
                      required
                      type="text"
                      placeholder="e.g. Understated elegance, Bold and avant-garde"
                      value={form.mood}
                      onChange={(e) => setForm(prev => ({ ...prev, mood: e.target.value }))}
                      className="w-full border-b-2 border-border bg-transparent px-0 py-3 text-lg focus:outline-none focus:border-secondary transition-colors placeholder:text-muted-foreground/50" 
                    />
                  </div>
                  
                  <div className="pt-6">
                    <button 
                      type="submit" 
                      className="w-full group bg-foreground text-background py-5 text-sm uppercase tracking-widest font-bold flex justify-center items-center space-x-3 hover:bg-secondary hover:text-white transition-all duration-300"
                    >
                      <span>Curate My Look</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.form>
            )}

            {isPending && (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-20 flex flex-col items-center text-center"
              >
                <Loader2 className="w-12 h-12 text-secondary animate-spin mb-6" />
                <h3 className="font-serif text-2xl mb-2">Analyzing Collections...</h3>
                <p className="text-muted-foreground font-light italic">Designing an ensemble for your {form.occasion.toLowerCase() || 'occasion'}.</p>
              </motion.div>
            )}

            {recommendations && !isPending && (
              <motion.div 
                key="results"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="w-full"
              >
                <div className="bg-card border border-secondary/30 p-8 md:p-12 mb-16 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                     <Sparkles className="w-48 h-48" />
                  </div>
                  
                  <h2 className="font-serif text-3xl mb-6 relative z-10">{recommendations.outfit}</h2>
                  <p className="text-lg font-light leading-relaxed text-muted-foreground mb-8 relative z-10 max-w-3xl">
                    {recommendations.reasoning}
                  </p>
                  
                  <div className="border-t border-border/50 pt-8 mt-8 relative z-10">
                    <h4 className="text-xs uppercase tracking-widest font-semibold mb-4 text-secondary">Styling Notes</h4>
                    <ul className="space-y-2">
                      {recommendations.tips.map((tip, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-secondary mr-3 mt-1 text-xs">◆</span>
                          <span className="text-sm font-light">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <h3 className="font-serif text-3xl mb-8 text-center">The Curated Pieces</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {recommendations.products.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                
                <div className="mt-20 text-center">
                  <button 
                    onClick={() => {
                      // We can't clear the mutation data directly easily, so we just force a re-render or reset state
                      // Assuming a simple hack for demo:
                      window.location.reload();
                    }}
                    className="text-sm uppercase tracking-widest font-semibold border-b border-foreground pb-1 hover:text-secondary hover:border-secondary transition-colors"
                  >
                    Start Over
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </Layout>
  );
}
