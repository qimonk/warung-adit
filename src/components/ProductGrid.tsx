'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import productsData from '@/data/products.json';

interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  short_description: string;
  long_description: string;
  price: number;
  currency: string;
  stock: number;
  image_url: string;
}

interface ProductGridProps {
  searchQuery: string;
  selectedCategory: string;
  sortBy: string;
  onProductClick: (product: Product) => void;
  onAddToCart: () => void;
}

export default function ProductGrid({ 
  searchQuery, 
  selectedCategory, 
  sortBy, 
  onProductClick, 
  onAddToCart 
}: ProductGridProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

  useEffect(() => {
    setProducts(productsData);
  }, []);

  useEffect(() => {
    let filtered = products;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.short_description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'Semua') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Sort products
    switch (sortBy) {
      case 'harga-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'harga-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'nama':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'populer':
      default:
        // For popularity, we'll sort by stock (higher stock = more popular)
        filtered.sort((a, b) => b.stock - a.stock);
        break;
    }

    setFilteredProducts(filtered);
  }, [products, searchQuery, selectedCategory, sortBy]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = (product: Product) => {
    // Get existing cart from localStorage
    const existingCart = JSON.parse(localStorage.getItem('warung-adit-cart') || '[]');
    
    // Check if product already exists in cart
    const existingItem = existingCart.find((item: any) => item.id === product.id);
    
    if (existingItem) {
      // Update quantity if product exists
      existingItem.quantity += 1;
    } else {
      // Add new product to cart
      existingCart.push({
        ...product,
        quantity: 1,
      });
    }
    
    // Save to localStorage
    localStorage.setItem('warung-adit-cart', JSON.stringify(existingCart));
    
    // Trigger toast notification
    onAddToCart();
  };

  return (
    <div 
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
      role="region"
      aria-label="Daftar Produk"
    >
      {filteredProducts.map((product, index) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ y: -5 }}
          className="group"
          role="article"
          aria-labelledby={`product-title-${product.id}`}
        >
          <Card className="overflow-hidden border-2 border-border hover:border-primary/50 transition-all duration-300 h-full flex flex-col focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2">
            <div className="relative overflow-hidden bg-muted">
              <img
                src={`/${product.image_url}`}
                alt={product.name}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
              {product.stock < 10 && (
                <Badge 
                  className="absolute top-2 right-2 bg-destructive text-white"
                  aria-label={`Stok tersisa ${product.stock} unit`}
                >
                  Stok Habis {product.stock}
                </Badge>
              )}
            </div>
            
            <CardContent className="flex-1 p-4 flex flex-col">
              <div className="mb-2">
                <Badge 
                  variant="secondary" 
                  className="text-xs"
                  aria-label={`Kategori: ${product.category}`}
                >
                  {product.category}
                </Badge>
              </div>
              
              <h3 
                id={`product-title-${product.id}`}
                className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors"
              >
                {product.name}
              </h3>
              
              <p className="text-muted-foreground text-sm mb-3 line-clamp-2 flex-1">
                {product.short_description}
              </p>
              
              <div className="flex items-center justify-between mb-3">
                <span 
                  className="text-2xl font-bold text-primary"
                  aria-label={`Harga: ${formatPrice(product.price)}`}
                >
                  {formatPrice(product.price)}
                </span>
                <span className="text-sm text-muted-foreground">
                  Stok: {product.stock}
                </span>
              </div>
              
              <div className="flex gap-2 mt-auto" role="group" aria-label="Aksi produk">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => onProductClick(product)}
                  disabled={product.stock === 0}
                  aria-label={`Lihat detail ${product.name}`}
                  aria-disabled={product.stock === 0}
                >
                  <Eye className="h-4 w-4 mr-1" />
                  Detail
                </Button>
                <Button
                  size="sm"
                  className="flex-1 bg-primary hover:bg-primary/90"
                  onClick={() => handleAddToCart(product)}
                  disabled={product.stock === 0}
                  aria-label={`Tambah ${product.name} ke keranjang`}
                  aria-disabled={product.stock === 0}
                >
                  <ShoppingCart className="h-4 w-4 mr-1" />
                  + Keranjang
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
      
      {filteredProducts.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="col-span-full text-center py-12"
          role="status"
          aria-live="polite"
        >
          <div className="text-muted-foreground">
            <p className="text-lg mb-2">Tidak ada produk yang ditemukan</p>
            <p>Coba ubah kata kunci pencarian atau filter kategori</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}