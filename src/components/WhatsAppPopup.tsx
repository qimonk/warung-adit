'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function WhatsAppPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show popup after 3 seconds
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const phoneNumber = '6285150690994'; // Format international tanpa +
  const message = encodeURIComponent('Halo Warung Adit, saya mau bertanya tentang produk yang tersedia.');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  const handleWhatsAppClick = () => {
    window.open(whatsappUrl, '_blank');
    setIsOpen(false);
  };

  const handleCallClick = () => {
    window.open(`tel:085150690994`, '_self');
  };

  const handleEmailClick = () => {
    window.open('mailto:qimonk1989@gmail.com?subject=Inquiry Warung Adit', '_self');
  };

  if (!isVisible) return null;

  return (
    <>
      {/* WhatsApp Floating Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-white"
          size="lg"
          aria-label="Buka WhatsApp chat"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </motion.div>

      {/* Popup Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 z-40"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed bottom-24 right-6 z-50 w-80 bg-white rounded-2xl shadow-2xl border border-green-100 overflow-hidden"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-green-500 to-green-600 p-4 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Warung Adit</h3>
                      <p className="text-xs text-green-100">Online • Biasa merespon cepat</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsOpen(false)}
                    className="text-white hover:bg-white/20 rounded-full h-8 w-8 p-0"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 space-y-4">
                <div className="text-center">
                  <p className="text-gray-600 text-sm mb-3">
                    Halo! Kami siap membantu Anda menemukan sembako berkualitas dengan harga terjangkau.
                  </p>
                  
                  {/* Quick Actions */}
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex flex-col items-center gap-1 h-auto py-3 text-xs"
                      onClick={handleWhatsAppClick}
                    >
                      <MessageCircle className="h-4 w-4 text-green-600" />
                      <span>Chat</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex flex-col items-center gap-1 h-auto py-3 text-xs"
                      onClick={handleCallClick}
                    >
                      <Phone className="h-4 w-4 text-blue-600" />
                      <span>Call</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex flex-col items-center gap-1 h-auto py-3 text-xs"
                      onClick={handleEmailClick}
                    >
                      <Mail className="h-4 w-4 text-red-600" />
                      <span>Email</span>
                    </Button>
                  </div>
                </div>

                {/* WhatsApp Button */}
                <Button
                  onClick={handleWhatsAppClick}
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl transition-all duration-300 flex items-center gap-2"
                >
                  <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                    <MessageCircle className="h-3 w-3 text-green-500" />
                  </div>
                  Chat via WhatsApp
                </Button>

                {/* Contact Info */}
                <div className="bg-gray-50 rounded-lg p-3 space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gray-500" />
                    <span className="font-medium">0851-5069-0994</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-gray-500" />
                    <span className="font-medium">qimonk1989@gmail.com</span>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="text-center">
                  <p className="text-xs text-gray-500">
                    🕐 Buka setiap hari: 08:00 - 22:00 WIB
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}