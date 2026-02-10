import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ArrowRight, Star, Clock, Shield } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-primary/10 to-transparent py-24 lg:py-32">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-display font-extrabold text-foreground mb-6 leading-tight"
            >
              Because your pet <br/>
              <span className="text-primary">deserves the best.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed"
            >
              Premium food, toys, and grooming services for the furry members of your family.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/products">
                <Button size="lg" className="rounded-full text-lg px-8 py-6 shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-1 transition-all">
                  Shop Products
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="outline" size="lg" className="rounded-full text-lg px-8 py-6 bg-white/50 backdrop-blur hover:bg-white hover:-translate-y-1 transition-all">
                  Book Service
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
        
        {/* Abstract shapes/bg */}
        <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block pointer-events-none">
          {/* Using a placeholder for hero image illustration */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl opacity-50" />
           {/* Unsplash image - Dog running happy */}
           <img 
            src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1200&q=80" 
            alt="Happy Dog"
            className="absolute top-10 right-10 w-[600px] object-cover rounded-[3rem] shadow-2xl rotate-3 mask-image-gradient"
            style={{ borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%" }}
          />
        </div>
      </section>

      {/* Highlights */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Clock, title: "Fast Delivery", desc: "Same day delivery for local orders placed before 2PM." },
            { icon: Shield, title: "Premium Quality", desc: "We stock only the healthiest, top-rated products." },
            { icon: Star, title: "Expert Care", desc: "Our grooming specialists treat your pet like royalty." },
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="border-none shadow-lg bg-card/50 hover:bg-card transition-colors">
                <CardContent className="p-8 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                    <item.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Categories */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-display font-bold mb-4">Shop by Category</h2>
            <p className="text-muted-foreground text-lg">Everything you need for a happy pet.</p>
          </div>
          <Link href="/products" className="hidden md:flex items-center text-primary font-medium hover:underline">
            View all <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: "Food", img: "https://images.unsplash.com/photo-1589924691195-41432c84c161?w=400", link: "/products?category=Ração" },
            { name: "Toys", img: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=400", link: "/products?category=Brinquedos" },
            { name: "Accessories", img: "https://images.unsplash.com/photo-1517423568366-0283b59fad99?w=400", link: "/products?category=Acessórios" },
            { name: "Hygiene", img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400", link: "/products?category=Higiene" },
          ].map((cat, i) => (
            <Link key={i} href={cat.link}>
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer shadow-lg"
              >
                <img 
                  src={cat.img} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8">
                  <h3 className="text-2xl font-bold text-white">{cat.name}</h3>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
