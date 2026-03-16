import { useState } from "react";
import { useLocation } from "wouter";
import { Layout } from "@/components/layout";
import { useCart, useCheckout } from "@/hooks/use-shop";
import { useToast } from "@/hooks/use-toast";
import { getSessionId } from "@/lib/session";
import { ShieldCheck, Lock } from "lucide-react";

export default function Checkout() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { data: cartItems, isLoading } = useCart();
  const { mutate: createOrder, isPending } = useCheckout();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    country: "",
    zipCode: ""
  });

  const subtotal = cartItems?.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) || 0;
  const shipping = subtotal > 200 ? 0 : 25;
  const total = subtotal + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!cartItems || cartItems.length === 0) {
      toast({ title: "Bag is empty", variant: "destructive" });
      return;
    }

    createOrder({
      data: {
        sessionId: getSessionId(),
        ...formData
      }
    }, {
      onSuccess: () => {
        setLocation("/order-confirmation");
      },
      onError: () => {
        toast({ title: "Checkout failed", description: "There was an error processing your order. Please try again.", variant: "destructive" });
      }
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  if (isLoading) return <Layout><div className="flex-grow flex items-center justify-center"><div className="w-8 h-8 border-4 border-secondary border-t-transparent rounded-full animate-spin"></div></div></Layout>;

  if (!cartItems || cartItems.length === 0) {
    setLocation("/cart");
    return null;
  }

  const InputField = ({ label, name, type="text", required=true }: any) => (
    <div className="mb-4">
      <label className="block text-xs uppercase tracking-widest mb-2 text-muted-foreground">{label}</label>
      <input 
        type={type} 
        name={name}
        required={required}
        value={(formData as any)[name]}
        onChange={handleChange}
        className="w-full border-b border-border/60 bg-transparent px-0 py-2 focus:outline-none focus:border-foreground transition-colors"
      />
    </div>
  );

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <h1 className="font-serif text-4xl mb-12">Secure Checkout</h1>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Form */}
          <div className="w-full lg:w-3/5">
            <form id="checkout-form" onSubmit={handleSubmit}>
              <div className="mb-12">
                <h2 className="font-serif text-2xl mb-6 flex items-center">
                  <span className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center text-sm mr-3 font-sans">1</span>
                  Contact Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                  <InputField label="Full Name" name="name" />
                  <InputField label="Email Address" name="email" type="email" />
                </div>
              </div>

              <div className="mb-12">
                <h2 className="font-serif text-2xl mb-6 flex items-center">
                  <span className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center text-sm mr-3 font-sans">2</span>
                  Shipping Address
                </h2>
                <div className="grid grid-cols-1 gap-x-8">
                  <InputField label="Street Address" name="address" />
                  <div className="grid grid-cols-2 gap-x-8">
                    <InputField label="City" name="city" />
                    <InputField label="Postal / Zip Code" name="zipCode" />
                  </div>
                  <InputField label="Country" name="country" />
                </div>
              </div>

              <div className="mb-8">
                 <h2 className="font-serif text-2xl mb-6 flex items-center">
                  <span className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center text-sm mr-3 font-sans">3</span>
                  Payment
                </h2>
                <div className="p-6 border border-border/50 bg-muted/10 text-center text-muted-foreground flex flex-col items-center justify-center h-32">
                  <Lock className="w-5 h-5 mb-2 opacity-50" />
                  <p className="text-sm">Payment processing is simulated for this demo.</p>
                </div>
              </div>
            </form>
          </div>

          {/* Summary Sidebar */}
          <div className="w-full lg:w-2/5">
            <div className="bg-muted/5 border border-border/50 p-8 sticky top-32">
              <h3 className="font-serif text-xl mb-6 border-b border-border/50 pb-4">In Your Bag</h3>
              
              <div className="space-y-6 mb-8 max-h-[40vh] overflow-y-auto pr-2 no-scrollbar">
                {cartItems.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 aspect-[3/4] bg-muted shrink-0 relative">
                      <img src={item.product.imageUrl} className="w-full h-full object-cover" alt="" />
                      <span className="absolute -top-2 -right-2 bg-foreground text-background w-5 h-5 rounded-full text-[10px] flex items-center justify-center font-medium">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-grow">
                      <p className="font-medium text-sm line-clamp-1">{item.product.name}</p>
                      <p className="text-xs text-muted-foreground capitalize mt-1">{item.color} / {item.size}</p>
                    </div>
                    <div className="text-sm font-medium">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 mb-6 text-sm border-t border-border/50 pt-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "Complimentary" : `$${shipping.toFixed(2)}`}</span>
                </div>
              </div>
              
              <div className="border-t border-foreground/10 pt-4 mb-8">
                <div className="flex justify-between items-end">
                  <span className="font-medium uppercase tracking-widest text-sm">Total</span>
                  <span className="font-serif text-2xl">${total.toFixed(2)}</span>
                </div>
              </div>

              <button 
                type="submit"
                form="checkout-form"
                disabled={isPending}
                className="w-full bg-primary text-primary-foreground py-4 text-sm uppercase tracking-widest font-semibold hover:bg-primary/90 transition-all hover:shadow-lg disabled:opacity-50 flex justify-center items-center"
              >
                {isPending ? (
                  <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></div>
                ) : (
                  "Place Order"
                )}
              </button>

              <div className="mt-6 flex items-center justify-center space-x-2 text-xs text-muted-foreground">
                <ShieldCheck className="w-4 h-4" />
                <span>Encrypted & Secure Checkout</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
