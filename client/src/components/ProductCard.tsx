import { Product } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { useCart } from "@/hooks/use-cart";
import { ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="h-full"
    >
      <Card className="h-full flex flex-col overflow-hidden border-none shadow-md hover:shadow-xl transition-shadow duration-300 group">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold text-primary">
            {product.category}
          </div>
        </div>
        <CardContent className="flex-1 p-5">
          <h3 className="font-display font-bold text-lg mb-2">{product.name}</h3>
          <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
            {product.description}
          </p>
          <div className="text-2xl font-bold text-primary">
            ${Number(product.price).toFixed(2)}
          </div>
        </CardContent>
        <CardFooter className="p-5 pt-0">
          <Button 
            onClick={() => addToCart(product)} 
            className="w-full gap-2 rounded-xl group-hover:bg-primary/90"
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
