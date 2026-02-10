import { useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useLocation } from "wouter";
import { motion } from "framer-motion";

export default function Products() {
  const [location, setLocation] = useLocation();
  
  // Extract category from URL search params
  const searchParams = new URLSearchParams(window.location.search);
  const activeCategory = searchParams.get("category") || undefined;

  const { data: products, isLoading } = useProducts(activeCategory);

  const categories = ["All", "Ração", "Brinquedos", "Higiene", "Acessórios"];

  const setCategory = (cat: string) => {
    if (cat === "All") {
      setLocation("/products");
    } else {
      setLocation(`/products?category=${cat}`);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-display font-bold mb-2">Our Products</h1>
          <p className="text-muted-foreground">Handpicked quality items for your beloved pets.</p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-3 mb-12">
        {categories.map((cat) => (
          <Button
            key={cat}
            variant={
              (cat === "All" && !activeCategory) || cat === activeCategory
                ? "default"
                : "outline"
            }
            onClick={() => setCategory(cat)}
            className="rounded-full px-6"
          >
            {cat}
          </Button>
        ))}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="space-y-4">
              <Skeleton className="aspect-square rounded-xl" />
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/3" />
            </div>
          ))}
        </div>
      ) : (
        <>
          {products?.length === 0 ? (
            <div className="text-center py-20 bg-muted/30 rounded-3xl">
              <h3 className="text-xl font-medium text-muted-foreground">No products found in this category.</h3>
              <Button variant="link" onClick={() => setCategory("All")} className="mt-4">
                View all products
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {products?.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
