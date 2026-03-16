import { Link, useLocation } from "wouter";
import { Layout } from "@/components/layout";
import { useCart, useUpdateCartQuantity, useRemoveFromCart } from "@/hooks/use-shop";
import { Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Cart() {
  const [, setLocation] = useLocation();
  const { data: cartItems, isLoading } = useCart();
  const { mutate: updateQuantity } = useUpdateCartQuantity();
  const { mutate: removeItem } = useRemoveFromCart();

  const subtotal = cartItems?.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) || 0;
  const shipping = subtotal > 200 ? 0 : 25;
  const total = subtotal + shipping;

  const handleUpdateQuantity = (id: number, current: number, delta: number) => {
    const next = current + delta;
    if (next < 1) return;
    updateQuantity({ id, data: { quantity: next } });
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-20 flex justify-center">
          <div className="w-8 h-8 border-4 border-secondary border-t-transparent rounded-full animate-spin"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <h1 className="font-serif text-4xl md:text-5xl mb-12">Shopping Bag</h1>

        {!cartItems || cartItems.length === 0 ? (
          <div className="text-center py-20 border border-border/50 bg-muted/20">
            <p className="text-lg text-muted-foreground mb-6">Your bag is currently empty.</p>
            <Link 
              href="/shop"
              className="inline-flex items-center space-x-2 bg-primary text-primary-foreground px-8 py-4 text-sm uppercase tracking-widest font-semibold hover:bg-primary/90 transition-colors"
            >
              <span>Continue Shopping</span>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Items List */}
            <div className="w-full lg:w-2/3">
              <div className="hidden sm:grid grid-cols-12 gap-4 pb-4 border-b border-border/50 text-xs uppercase tracking-widest text-muted-foreground font-medium">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-right">Total</div>
              </div>
              
              <div className="divide-y divide-border/50">
                {cartItems.map((item) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    key={item.id} 
                    className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center"
                  >
                    {/* Mobile layout is stacked, desktop is grid */}
                    <div className="col-span-1 sm:col-span-6 flex gap-6">
                      <Link href={`/product/${item.productId}`} className="w-24 aspect-[3/4] shrink-0 bg-muted overflow-hidden">
                        <img src={item.product.imageUrl} alt={item.product.name} className="w-full h-full object-cover" />
                      </Link>
                      <div className="flex flex-col justify-center">
                        <Link href={`/product/${item.productId}`} className="font-serif text-lg hover:text-secondary transition-colors line-clamp-1">
                          {item.product.name}
                        </Link>
                        <p className="text-sm text-muted-foreground mt-1 capitalize">Color: {item.color} | Size: {item.size}</p>
                        <button 
                          onClick={() => removeItem({ id: item.id })}
                          className="text-xs text-muted-foreground hover:text-destructive flex items-center space-x-1 mt-4 transition-colors w-fit"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                    
                    <div className="col-span-1 sm:col-span-2 text-left sm:text-center font-medium">
                      <span className="sm:hidden text-xs text-muted-foreground uppercase mr-2">Price:</span>
                      ${item.product.price.toFixed(2)}
                    </div>
                    
                    <div className="col-span-1 sm:col-span-2 flex justify-start sm:justify-center">
                      <div className="flex items-center border border-border/50 w-fit">
                        <button onClick={() => handleUpdateQuantity(item.id, item.quantity, -1)} className="p-2 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"><Minus className="w-3 h-3" /></button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <button onClick={() => handleUpdateQuantity(item.id, item.quantity, 1)} className="p-2 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"><Plus className="w-3 h-3" /></button>
                      </div>
                    </div>
                    
                    <div className="col-span-1 sm:col-span-2 text-left sm:text-right font-medium">
                      <span className="sm:hidden text-xs text-muted-foreground uppercase mr-2">Total:</span>
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="w-full lg:w-1/3">
              <div className="bg-muted/10 border border-border/50 p-8 sticky top-32">
                <h2 className="font-serif text-2xl mb-6 border-b border-border/50 pb-4">Order Summary</h2>
                
                <div className="space-y-4 mb-6 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>{shipping === 0 ? "Complimentary" : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  {shipping > 0 && (
                    <div className="text-xs text-secondary/80 italic">
                      Spend ${(200 - subtotal).toFixed(2)} more for complimentary shipping.
                    </div>
                  )}
                </div>
                
                <div className="border-t border-border/50 pt-6 mb-8">
                  <div className="flex justify-between items-end">
                    <span className="font-medium uppercase tracking-widest text-sm">Total</span>
                    <span className="font-serif text-2xl">${total.toFixed(2)}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 text-right">Duties & taxes included.</p>
                </div>
                
                <button 
                  onClick={() => setLocation("/checkout")}
                  className="w-full bg-primary text-primary-foreground py-4 text-sm uppercase tracking-widest font-semibold flex justify-center items-center space-x-2 hover:bg-primary/90 transition-all hover:shadow-lg"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                
                <div className="mt-6 flex justify-center items-center space-x-4 grayscale opacity-50">
                  {/* Fake payment icons for visual detail */}
                  <div className="h-6 w-10 border border-current rounded flex items-center justify-center text-[10px]">VISA</div>
                  <div className="h-6 w-10 border border-current rounded flex items-center justify-center text-[10px]">MC</div>
                  <div className="h-6 w-10 border border-current rounded flex items-center justify-center text-[10px]">AMEX</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
