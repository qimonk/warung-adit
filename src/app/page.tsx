'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Search, Filter, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import ProductGrid from '@/components/ProductGrid';
import CartDrawer from '@/components/CartDrawer';
import ProductModal from '@/components/ProductModal';
import HeroSection from '@/components/HeroSection';
import WhatsAppPopup from '@/components/WhatsAppPopup';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [sortBy, setSortBy] = useState('populer');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { toast } = useToast();

  const categories = ['Semua', 'Beras', 'Gula', 'Minyak', 'Kopi', 'Teh', 'Susu', 'Mie', 'Roti', 'Bumbu', 'Sabun', 'Pasta Gigi', 'Shampo', 'Telur'];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Video Background */}
      <HeroSection onCartOpen={() => setIsCartOpen(true)} />

      {/* Products Section */}
      <section id="products" className="py-16 px-4" aria-labelledby="products-heading">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 
              id="products-heading"
              className="text-4xl font-bold text-foreground mb-4"
            >
              Produk Kami
            </h2>
            <p className="text-lg text-muted-foreground">
              Temukan berbagai sembako berkualitas dengan harga terbaik
            </p>
          </motion.div>

          {/* Search and Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8 space-y-4"
            role="search"
            aria-label="Pencarian dan filter produk"
          >
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Cari produk..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 rounded-full border-2 border-border focus:border-primary"
                  aria-label="Cari produk berdasarkan nama atau deskripsi"
                />
              </div>
              <div className="flex gap-2">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 rounded-full border-2 border-border focus:border-primary bg-background text-foreground"
                  aria-label="Filter berdasarkan kategori"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 rounded-full border-2 border-border focus:border-primary bg-background text-foreground"
                  aria-label="Urutkan produk"
                >
                  <option value="populer">Populer</option>
                  <option value="harga-asc">Harga Terendah</option>
                  <option value="harga-desc">Harga Tertinggi</option>
                  <option value="nama">Nama A-Z</option>
                </select>
              </div>
            </div>
          </motion.div>

          {/* Product Grid */}
          <ProductGrid
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            sortBy={sortBy}
            onProductClick={setSelectedProduct}
            onAddToCart={() => {
              toast({
                title: "Produk ditambahkan!",
                description: "Produk berhasil ditambahkan ke keranjang.",
                variant: "default",
              });
            }}
          />
        </div>
      </section>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />

      {/* Product Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={() => {
          toast({
            title: "Produk ditambahkan!",
            description: "Produk berhasil ditambahkan ke keranjang.",
            variant: "default",
          });
        }}
      />

      {/* WhatsApp Popup */}
      <WhatsAppPopup />
    </div>
  );
}