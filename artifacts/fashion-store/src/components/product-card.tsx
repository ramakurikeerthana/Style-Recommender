import { Link } from "wouter";
import { Star } from "lucide-react";
import { type Product } from "@workspace/api-client-react/src/generated/api.schemas";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`} className="group block outline-none">
      <div className="relative aspect-[3/4] overflow-hidden bg-muted mb-4">
        {/* Placeholder logic for undefined imageUrl */}
        <img
          src={product.imageUrl || `https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800`}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 group-focus:scale-105"
          loading="lazy"
        />
        
        {/* Hover overlay with Add to Bag quick action could go here */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <div className="w-full bg-white text-black py-3 text-center text-sm font-semibold tracking-wide uppercase translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            View Details
          </div>
        </div>

        {!product.inStock && (
          <div className="absolute top-4 right-4 bg-background text-foreground text-xs uppercase tracking-widest px-3 py-1 font-medium">
            Sold Out
          </div>
        )}
      </div>

      <div className="space-y-1">
        <div className="flex justify-between items-start gap-4">
          <h3 className="font-serif text-lg leading-tight text-foreground group-hover:text-secondary transition-colors">
            {product.name}
          </h3>
          <span className="font-medium text-foreground">${product.price.toFixed(2)}</span>
        </div>
        
        <p className="text-sm text-muted-foreground capitalize tracking-wide">{product.category}</p>
        
        {product.reviewCount > 0 && (
          <div className="flex items-center space-x-1 pt-1">
            <Star className="w-3 h-3 fill-secondary text-secondary" />
            <span className="text-xs text-muted-foreground">
              {product.averageRating.toFixed(1)} ({product.reviewCount})
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}
