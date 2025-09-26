'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Plus, Minus, Eye, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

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

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: () => void;
}

export default function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = () => {
    // Get existing cart from localStorage
    const existingCart = JSON.parse(localStorage.getItem('warung-adit-cart') || '[]');
    
    // Check if product already exists in cart
    const existingItem = existingCart.find((item: any) => item.id === product.id);
    
    if (existingItem) {
      // Update quantity if product exists
      existingItem.quantity += quantity;
    } else {
      // Add new product to cart
      existingCart.push({
        ...product,
        quantity: quantity,
      });
    }
    
    // Save to localStorage
    localStorage.setItem('warung-adit-cart', JSON.stringify(existingCart));
    
    // Trigger toast notification and close modal
    onAddToCart();
    onClose();
    setQuantity(1);
  };

  const updateQuantity = (newQuantity: number) => {
    if (newQuantity < 1) return;
    if (newQuantity > product.stock) return;
    setQuantity(newQuantity);
  };

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:transform md:-translate-x-1/2 md:-translate-y-1/2 bg-background border border-border rounded-lg shadow-xl z-50 max-w-2xl w-full max-h-[90vh] overflow-hidden"
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-border">
                <h2 className="text-xl font-semibold">Detail Produk</h2>
                <Button variant="ghost" size="sm" onClick={onClose}>
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto">
                <div className="grid md:grid-cols-2 gap-6 p-6">
                  {/* Product Image */}
                  <div className="space-y-4">
                    <div className="relative overflow-hidden rounded-lg bg-muted">
                      <img
                        src={`/${product.image_url}`}
                        alt={product.name}
                        className="w-full h-64 md:h-80 object-cover"
                      />
                      {product.stock < 10 && (
                        <Badge className="absolute top-2 right-2 bg-destructive text-white">
                          Stok Habis {product.stock}
                        </Badge>
                      )}
                    </div>
                    
                    {/* Product Info */}
                    <div className="space-y-3">
                      <div>
                        <Badge variant="secondary" className="text-xs">
                          {product.category}
                        </Badge>
                      </div>
                      <div>
                        <span className="text-sm text-muted-foreground">SKU:</span>
                        <span className="ml-2 font-mono text-sm">{product.sku}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Package className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          Stok: {product.stock} unit
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="space-y-6">
                    <div>
                      <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
                      <p className="text-muted-foreground mb-4">{product.short_description}</p>
                      
                      <div className="mb-6">
                        <span className="text-3xl font-bold text-primary">
                          {formatPrice(product.price)}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-2">Deskripsi Produk</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {product.long_description}
                      </p>
                    </div>

                    <Separator />

                    {/* Quantity Selector */}
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Jumlah</label>
                        <div className="flex items-center gap-3">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(quantity - 1)}
                            disabled={quantity <= 1}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-16 text-center font-semibold text-lg">
                            {quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(quantity + 1)}
                            disabled={quantity >= product.stock}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          Maksimal {product.stock} unit
                        </p>
                      </div>

                      <div className="bg-muted p-4 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">Total Harga:</span>
                          <span className="text-xl font-bold text-primary">
                            {formatPrice(product.price * quantity)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={onClose}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        Lihat Lagi
                      </Button>
                      <Button
                        className="flex-1 bg-primary hover:bg-primary/90"
                        onClick={handleAddToCart}
                        disabled={product.stock === 0}
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Tambah ke Keranjang
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}