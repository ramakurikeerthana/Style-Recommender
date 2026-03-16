import { useState } from "react";
import { useRoute } from "wouter";
import { Layout } from "@/components/layout";
import { useProductDetail, useAddCartItem, useReviews, useSubmitReview } from "@/hooks/use-shop";
import { Star, Truck, ShieldCheck, ChevronRight, Check } from "lucide-react";
import { getSessionId } from "@/lib/session";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const productId = parseInt(params?.id || "0");
  const { toast } = useToast();

  const { data: product, isLoading } = useProductDetail(productId);
  const { data: reviews } = useReviews(productId);
  
  const { mutate: addToCart, isPending: isAdding } = useAddCartItem();
  const { mutate: submitReview, isPending: isSubmittingReview } = useSubmitReview();

  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [activeImage, setActiveImage] = useState<string>("");

  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "", name: "" });

  if (isLoading) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row gap-12 animate-pulse">
          <div className="w-full md:w-1/2 aspect-[3/4] bg-muted"></div>
          <div className="w-full md:w-1/2 space-y-6">
            <div className="h-10 bg-muted w-3/4"></div>
            <div className="h-6 bg-muted w-1/4"></div>
            <div className="h-24 bg-muted w-full"></div>
            <div className="h-12 bg-muted w-full"></div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <div className="text-center py-40">
          <h2 className="font-serif text-3xl">Product not found.</h2>
        </div>
      </Layout>
    );
  }

  const images = product.images?.length > 0 ? product.images : [product.imageUrl];
  const currentImage = activeImage || images[0] || `https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800`;

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      toast({
        title: "Please select options",
        description: "Choose a size and color before adding to bag.",
        variant: "destructive"
      });
      return;
    }

    addToCart({
      data: {
        sessionId: getSessionId(),
        productId: product.id,
        quantity: 1,
        size: selectedSize,
        color: selectedColor
      }
    }, {
      onSuccess: () => {
        toast({
          title: "Added to Bag",
          description: `${product.name} has been added to your shopping bag.`,
        });
      }
    });
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitReview({
      data: {
        productId: product.id,
        sessionId: getSessionId(),
        reviewerName: reviewForm.name || "Anonymous",
        rating: reviewForm.rating,
        comment: reviewForm.comment
      }
    }, {
      onSuccess: () => {
        setReviewForm({ rating: 5, comment: "", name: "" });
        toast({ title: "Review Submitted", description: "Thank you for your feedback." });
      }
    });
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-xs text-muted-foreground uppercase tracking-widest mb-10">
          <a href="/" className="hover:text-foreground">Home</a>
          <ChevronRight className="w-3 h-3" />
          <a href="/shop" className="hover:text-foreground">Shop</a>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground">{product.category}</span>
        </div>

        <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
          {/* Images */}
          <div className="w-full md:w-1/2 flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-4 overflow-x-auto md:w-24 shrink-0 no-scrollbar">
              {images.map((img, i) => (
                <button 
                  key={i} 
                  onClick={() => setActiveImage(img)}
                  className={`w-20 md:w-full aspect-[3/4] shrink-0 border-2 transition-all ${currentImage === img ? 'border-primary opacity-100' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            {/* Main Image */}
            <div className="flex-grow aspect-[3/4] bg-muted relative overflow-hidden group">
              <motion.img 
                key={currentImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                src={currentImage} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Details */}
          <div className="w-full md:w-1/2 md:py-8 flex flex-col">
            <h1 className="font-serif text-4xl lg:text-5xl mb-4">{product.name}</h1>
            <p className="text-2xl font-medium mb-6">${product.price.toFixed(2)}</p>
            
            {product.reviewCount > 0 && (
              <div className="flex items-center space-x-2 mb-8">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.round(product.averageRating) ? 'fill-secondary text-secondary' : 'text-muted'}`} />
                  ))}
                </div>
                <a href="#reviews" className="text-sm text-muted-foreground hover:text-foreground underline underline-offset-4">
                  Read {product.reviewCount} Reviews
                </a>
              </div>
            )}

            <p className="text-muted-foreground font-light leading-relaxed mb-10">
              {product.description}
            </p>

            {/* Colors */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium uppercase tracking-widest">Color</span>
                <span className="text-sm text-muted-foreground capitalize">{selectedColor || "Select"}</span>
              </div>
              <div className="flex space-x-3">
                {product.colors?.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-full border border-border/50 flex items-center justify-center transition-all ${selectedColor === color ? 'ring-2 ring-offset-2 ring-primary scale-110' : 'hover:scale-110'}`}
                    style={{ backgroundColor: color.toLowerCase().replace(" ", "") }}
                    title={color}
                  >
                    {selectedColor === color && (
                      <Check className={`w-4 h-4 ${['white', 'ivory', 'cream'].includes(color.toLowerCase()) ? 'text-black' : 'text-white'}`} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="mb-10">
               <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium uppercase tracking-widest">Size</span>
                <a href="#" className="text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground">Size Guide</a>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {product.sizes?.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 border text-sm font-medium transition-colors ${
                      selectedSize === size 
                        ? 'border-primary bg-primary text-primary-foreground' 
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <button
              onClick={handleAddToCart}
              disabled={isAdding || !product.inStock}
              className={`w-full py-5 text-sm uppercase tracking-widest font-semibold transition-all duration-300 ${
                product.inStock 
                  ? 'bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg' 
                  : 'bg-muted text-muted-foreground cursor-not-allowed'
              }`}
            >
              {isAdding ? "Adding..." : !product.inStock ? "Sold Out" : "Add to Bag"}
            </button>

            {/* Guarantees */}
            <div className="mt-12 space-y-4 pt-8 border-t border-border/50">
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <Truck className="w-5 h-5 text-foreground" strokeWidth={1.5} />
                <span>Complimentary express shipping worldwide</span>
              </div>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <ShieldCheck className="w-5 h-5 text-foreground" strokeWidth={1.5} />
                <span>Authenticity guaranteed. 30-day returns.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div id="reviews" className="mt-32 pt-16 border-t border-border/50">
          <h2 className="font-serif text-3xl mb-12">Client Reviews</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-1">
              <h3 className="text-xl font-serif mb-6">Write a Review</h3>
              <form onSubmit={handleReviewSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm uppercase tracking-widest mb-2 text-muted-foreground">Rating</label>
                  <div className="flex space-x-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button 
                        key={star} 
                        type="button"
                        onClick={() => setReviewForm(prev => ({ ...prev, rating: star }))}
                        className="focus:outline-none"
                      >
                        <Star className={`w-6 h-6 ${star <= reviewForm.rating ? 'fill-secondary text-secondary' : 'text-muted'}`} />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm uppercase tracking-widest mb-2 text-muted-foreground">Name</label>
                  <input 
                    type="text" 
                    required
                    value={reviewForm.name}
                    onChange={(e) => setReviewForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full border border-border/50 bg-background px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm uppercase tracking-widest mb-2 text-muted-foreground">Comment</label>
                  <textarea 
                    required
                    rows={4}
                    value={reviewForm.comment}
                    onChange={(e) => setReviewForm(prev => ({ ...prev, comment: e.target.value }))}
                    className="w-full border border-border/50 bg-background px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmittingReview}
                  className="bg-secondary text-primary-foreground px-8 py-3 text-sm uppercase tracking-widest font-semibold hover:bg-secondary/90 transition-colors w-full sm:w-auto"
                >
                  {isSubmittingReview ? "Submitting..." : "Submit Review"}
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 space-y-8">
              {reviews?.length === 0 ? (
                <p className="text-muted-foreground italic">No reviews yet. Be the first to share your thoughts.</p>
              ) : (
                reviews?.map((review) => (
                  <div key={review.id} className="border-b border-border/30 pb-8 last:border-0">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="font-semibold">{review.reviewerName}</p>
                        <p className="text-xs text-muted-foreground">{new Date(review.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-secondary text-secondary' : 'text-muted'}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-muted-foreground font-light">{review.comment}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

      </div>
    </Layout>
  );
}
