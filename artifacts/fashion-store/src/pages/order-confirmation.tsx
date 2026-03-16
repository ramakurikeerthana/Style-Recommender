import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function OrderConfirmation() {
  return (
    <Layout>
      <div className="flex-grow flex items-center justify-center py-20 px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-md w-full bg-card p-10 md:p-14 text-center border border-border/50 shadow-2xl"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-8"
          >
            <CheckCircle className="w-10 h-10 text-secondary" strokeWidth={1.5} />
          </motion.div>
          
          <h1 className="font-serif text-3xl mb-4">Order Confirmed</h1>
          <p className="text-muted-foreground font-light mb-8">
            Thank you for your purchase. We've received your order and will send a confirmation email with tracking details shortly.
          </p>
          
          <div className="text-sm bg-muted/30 p-4 mb-10 border border-border/30">
            <span className="text-muted-foreground uppercase tracking-widest text-xs block mb-1">Order Number</span>
            <span className="font-mono text-foreground font-medium tracking-wider">
              AUR-{Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}
            </span>
          </div>

          <Link 
            href="/shop"
            className="block w-full border border-foreground text-foreground py-4 text-sm uppercase tracking-widest font-semibold hover:bg-foreground hover:text-background transition-colors"
          >
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    </Layout>
  );
}
