import { ReactNode, useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ShoppingBag, User, Sparkles, Menu, X, Search } from "lucide-react";
import { useCart } from "@/hooks/use-shop";
import { motion, AnimatePresence } from "framer-motion";

export function Layout({ children }: { children: ReactNode }) {
  const [location, setLocation] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { data: cartItems } = useCart();
  
  const cartCount = cartItems?.reduce((acc, item) => acc + item.quantity, 0) || 0;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Shop All", href: "/shop" },
    { name: "Women", href: "/shop?gender=women" },
    { name: "Men", href: "/shop?gender=men" },
    { name: "AI Stylist", href: "/ai-stylist", icon: <Sparkles className="w-4 h-4 ml-1.5 inline text-secondary" /> },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-secondary/30 selection:text-foreground">
      {/* Top Banner */}
      <div className="bg-primary text-primary-foreground text-xs py-2 text-center tracking-widest font-medium uppercase">
        Complimentary Shipping on Orders Over $200
      </div>

      {/* Navigation */}
      <header 
        className={`sticky top-0 z-50 transition-all duration-500 ${
          isScrolled ? "bg-background/90 backdrop-blur-md border-b border-border/50 py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 -ml-2 text-foreground"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Logo */}
            <Link href="/" className="font-serif text-2xl tracking-tighter font-bold z-10 relative text-foreground">
              StyleSense<span className="text-secondary italic">.</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-8 items-center absolute left-1/2 -translate-x-1/2">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className={`text-sm font-medium tracking-wide hover:text-secondary transition-colors ${
                    location === link.href ? "text-secondary" : "text-muted-foreground"
                  }`}
                >
                  {link.name}
                  {link.icon}
                </Link>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex items-center space-x-4 sm:space-x-6 z-10 relative">
              <button className="hidden sm:block text-foreground hover:text-secondary transition-colors">
                <Search className="w-5 h-5" strokeWidth={1.5} />
              </button>
              <Link href="/profile" className="text-foreground hover:text-secondary transition-colors">
                <User className="w-5 h-5" strokeWidth={1.5} />
              </Link>
              <Link href="/cart" className="text-foreground hover:text-secondary transition-colors relative group">
                <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-secondary text-primary-foreground text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full group-hover:scale-110 transition-transform">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] md:hidden"
            />
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-4/5 max-w-sm bg-background z-[70] p-6 shadow-2xl flex flex-col md:hidden border-r border-border"
            >
              <div className="flex justify-between items-center mb-12">
                <span className="font-serif text-2xl font-bold tracking-tighter">StyleSense.</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 -mr-2 text-muted-foreground hover:text-foreground">
                  <X className="w-6 h-6" strokeWidth={1.5} />
                </button>
              </div>
              <div className="flex flex-col space-y-6 flex-grow">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-2xl font-serif tracking-tight text-foreground hover:text-secondary transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow flex flex-col">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground pt-20 pb-10 mt-auto border-t border-border/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <span className="font-serif text-3xl font-bold tracking-tighter mb-6 block">StyleSense.</span>
              <p className="text-muted text-sm leading-relaxed max-w-sm">
                Elevating personal style through artificial intelligence. Curated collections, personalized recommendations, and uncompromising quality.
              </p>
            </div>
            <div>
              <h4 className="font-serif text-lg mb-6 text-white">Client Services</h4>
              <ul className="space-y-4 text-sm text-muted">
                <li><a href="#" className="hover:text-secondary transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Shipping & Returns</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Track Order</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Size Guide</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif text-lg mb-6 text-white">The House</h4>
              <ul className="space-y-4 text-sm text-muted">
                <li><a href="#" className="hover:text-secondary transition-colors">About Aura</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Sustainability</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Legal</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/50">
            <p>&copy; {new Date().getFullYear()} Aura Fashion. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">Pinterest</a>
              <a href="#" className="hover:text-white transition-colors">TikTok</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
