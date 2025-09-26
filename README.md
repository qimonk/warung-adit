# 🛒 Warung Adit - E-commerce Sembako

Warung Adit adalah website e-commerce modern untuk jualan sembako dengan desain kartun yang menarik dan fitur lengkap.

## 🎨 Teknologi

- **⚡ Next.js 15** - React framework dengan App Router
- **📘 TypeScript 5** - Type-safe JavaScript
- **🎨 Tailwind CSS 4** - Utility-first CSS framework
- **🎯 Framer Motion** - Animasi dan transisi yang halus
- **🧩 shadcn/ui** - Komponen UI yang accessible dan modern
- **🌈 Lucide React** - Icon library yang cantik

## 🚀 Fitur Utama

- **🎥 Hero Section** - Background image dengan tema warung sembako
- **🛍️ Product Grid** - Tampilan produk dengan search, filter, dan sort
- **📱 Product Detail** - Modal detail produk dengan quantity selector
- **🛒 Shopping Cart** - Keranjang belanja dengan localStorage dan pajak 5%
- **📦 Checkout** - Form alamat dan konfirmasi order
- **🔔 Toast Notifications** - Notifikasi untuk aksi cart
- **🎭 Animasi** - Framer Motion untuk interaksi yang smooth
- **📱 WhatsApp Popup** - Floating button dengan modal chat yang menarik
- **📞 Contact Integration** - WhatsApp, Call, dan Email di multiple locations
- **♿ Accessibility** - ARIA attributes, alt text, dan keyboard navigation
- **🔍 SEO** - Meta tags dan JSON-LD structured data

## 📁 Struktur Project

```
src/
├── app/                 # Next.js App Router
│   ├── globals.css      # Global styles dengan tema hijau (#2FBF71) dan merah (#FF4D4F)
│   ├── layout.tsx       # Root layout dengan SEO meta tags
│   └── page.tsx         # Halaman utama
├── components/          # React components
│   ├── ui/             # shadcn/ui components
│   ├── ProductGrid.tsx # Grid produk dengan search/filter
│   ├── CartDrawer.tsx  # Drawer keranjang belanja
│   ├── ProductModal.tsx # Modal detail produk
│   ├── WhatsAppPopup.tsx # WhatsApp floating button & modal
│   ├── HeroSection.tsx # Hero section dengan video background
│   ├── VideoBackground.tsx # Basic video background component
│   └── AdvancedVideoBackground.tsx # Advanced video background system
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
├── styles/             # Custom CSS styles
│   └── video-background.css # Video background animations
└── data/
    └── products.json   # Data 50 produk sembako
public/
├── assets/
│   ├── images/
│   │   ├── products/ # Gambar produk
│   │   ├── warung-modern-1.jpg # Gambar warung modern
│   │   ├── warung-traditional-1.jpg # Gambar warung tradisional
│   │   ├── sembako-collection-1.jpg # Koleksi sembako
│   │   ├── packaging-process-1.jpg # Proses pengemasan
│   │   ├── customers-shopping-1.jpg # Pelanggan berbelanja
│   │   └── warung-placeholder.jpg # Gambar placeholder
│   └── videos/
│       └── warung-bg.mp4 # Background video hero
└── logo.svg
```

## 🛠️ Instalasi & Running

### Prasyarat
- Node.js 18+ 
- npm atau yarn

### Instalasi Dependencies
```bash
npm install
```

### Development Server
```bash
npm run dev
```

Akses aplikasi di [http://localhost:3000](http://localhost:3000)

### Build untuk Production
```bash
npm run build
```

### Production Server
```bash
npm start
```

### Linting Code
```bash
npm run lint
```

## 🚀 Deploy ke Netlify

### Metode 1: Netlify CLI (Rekomendasi)

1. **Install Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **Login ke Netlify**
```bash
netlify login
```

3. **Build Project**
```bash
npm run build
```

4. **Deploy ke Netlify**
```bash
netlify deploy --prod
```

### Metode 2: GitHub Integration

1. **Push ke GitHub**
```bash
git init
git add .
git commit -m "Initial commit: Warung Adit e-commerce"
git branch -M main
git remote add origin https://github.com/qimonk/warung-adit.git
git push -u origin main
```

2. **Setup di Netlify Dashboard**
   - Login ke [Netlify](https://app.netlify.com)
   - Klik "New site from Git"
   - Pilih repository GitHub
   - Konfigurasi build settings:
     - Build command: `npm run build`
     - Publish directory: `.next`
   - Klik "Deploy site"

### Environment Variables (Opsional)
Jika menggunakan fitur backend, tambahkan environment variables di Netlify:
```
NEXT_PUBLIC_API_URL=https://api.warung-adit.com
DATABASE_URL=your_database_url
```

## 🎨 Tema & Desain

### Color Scheme
- **Primary**: `#2FBF71` (Hijau kartun)
- **Accent**: `#FF4D4F` (Merah)
- **Background**: White dengan dark mode support
- **Text**: Dark gray dengan proper contrast

### Typography
- **Font Family**: Poppins dan Inter
- **Font Weights**: 300, 400, 500, 600, 700
- **Responsive**: Mobile-first approach

### Animasi
- **Framer Motion**: Smooth transitions dan micro-interactions
- **Hover Effects**: Product cards, buttons, dan interactive elements
- **Modal Animations**: Slide-in dan fade effects

### WhatsApp Integration

#### 📱 WhatsApp Popup Features
- **Floating Button**: Muncul di pojok kanan bawah setelah 3 detik
- **Modal Chat**: Desain menarik dengan informasi kontak lengkap
- **Quick Actions**: Tombol Chat, Call, dan Email dalam satu modal
- **Auto Message**: Pesan otomatis saat buka WhatsApp
- **Business Hours**: Menampilkan jam operasional toko
- **Theme Integration**: Mengikuti tema hijau Warung Adit

#### 📍 WhatsApp Button Locations
1. **Hero Section**: Button WhatsApp di samping "Belanja Sekarang" dan "Keranjang"
2. **Cart Drawer**: Button "WA Admin" untuk bantuan saat checkout
3. **Floating Button**: Selalu terlihat di semua halaman

#### 🔗 WhatsApp Links
- **General Inquiry**: `wa.me/6285150690994?text=Halo%20Warung%20Adit,%20saya%20mau%20bertanya%20tentang%20produk%20yang%20tersedia.`
- **Order Support**: `wa.me/6285150690994?text=Halo%20Warung%20Adit,%20saya%20mau%20bertanya%20tentang%20pesanan%20saya.`

## 🎥 Video Background System

### 🎬 Fitur Video Background

Warung Adit dilengkapi dengan sistem video background yang hidup dan interaktif menggunakan kombinasi gambar berkualitas tinggi dan animasi CSS yang halus.

#### 🎨 Tipe Animasi Tersedia:

1. **Slideshow**
   - Transisi halus antar gambar setiap 6 detik
   - Efek fade in/out yang elegan
   - Cocok untuk menampilkan berbagai suasana warung

2. **Parallax**
   - Efek gerakan mendalam dengan multiple layers
   - Memberikan kesan 3D yang menarik
   - Animasi continuous yang smooth

3. **Ken Burns**
   - Efek zoom dan pan klasik seperti di film dokumenter
   - Memberikan kesan cinematic yang profesional
   - Durasi animasi 20 detik per gambar

4. **Multi Layer**
   - Beberapa lapisan gambar dengan kecepatan berbeda
   - Efek depth yang sangat menarik
   - Kombinasi gerakan yang kompleks

#### 🖼️ Koleksi Gambar:

- **Warung Modern 1**: Toko sembako modern dengan rak-rak kayu terorganisir
- **Warung Traditional 1**: Toko kelontong tradisional dengan suasana ramai
- **Sembako Collection 1**: Koleksi produk sembako Indonesia yang lengkap
- **Packaging Process 1**: Proses pengemasan di gudang yang produktif
- **Customers Shopping 1**: Suasana pelanggan berbelanja yang nyaman

#### 🎛️ Interactive Controls:

- **Video Type Selector**: Button untuk mengganti tipe animasi
- **Real-time Switching**: Bisa ganti animasi tanpa reload
- **Description Display**: Menampilkan deskripsi tipe animasi aktif
- **Performance Optimized**: Animasi yang smooth tanpa mengorbankan performance

#### ✨ Efek Visual Tambahan:

- **Floating Elements**: Partikel bergerak untuk menambah kesan hidup
- **Enhanced Overlay**: Gradient overlay untuk keterbacaan teks yang optimal
- **Loading States**: Preloading gambar dengan loading animation
- **Hover Effects**: Interaksi mouse yang meningkatkan user engagement

### 📱 Performance & Optimizations:

- **Image Preloading**: Memastikan semua gambar dimuat sebelum ditampilkan
- **CSS Hardware Acceleration**: Menggunakan GPU untuk animasi yang smooth
- **Responsive Design**: Optimized untuk mobile dan desktop
- **Will-change Property**: Optimize browser rendering performance

## 📱 Responsif & Accessibility

### Breakpoints
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: 1024px+

### Accessibility Features
- **ARIA Labels**: Proper labeling untuk screen readers
- **Keyboard Navigation**: Full keyboard accessibility
- **Alt Text**: Descriptive alt text untuk semua images
- **Focus Management**: Proper focus states dan indicators
- **Color Contrast**: AA compliant contrast ratios
- **Semantic HTML**: Proper HTML5 structure

## 🛒 Fitur E-commerce

### Product Management
- **50 Products**: Data sembako lengkap di `src/data/products.json`
- **Categories**: Beras, Gula, Minyak, Kopi, Teh, Susu, Mie, Roti, Bumbu, Sabun, Pasta Gigi, Shampo, Telur
- **Price Range**: Rp5.000 - Rp150.000
- **Stock Management**: Real-time stock tracking

### Shopping Cart
- **LocalStorage**: Persistent cart data
- **Quantity Control**: Add/remove items dengan quantity selector
- **Tax Calculation**: Automatic 5% tax calculation
- **Price Formatting**: IDR currency formatting

### Checkout Flow
- **Address Form**: Complete address collection
- **Order Summary**: Detailed order breakdown
- **Form Validation**: Client-side validation
- **Order Confirmation**: Success confirmation modal

## 🔍 SEO Optimization

### Meta Tags
- **Title**: Dynamic title tags
- **Description**: Compelling meta descriptions
- **Open Graph**: Social sharing optimization
- **Twitter Cards**: Twitter optimization

### Structured Data
- **JSON-LD**: LocalBusiness schema
- **Product Schema**: Individual product markup
- **Breadcrumb Schema**: Navigation structure

### Performance
- **Image Optimization**: Next.js Image component
- **Lazy Loading**: Optimized loading strategies
- **Code Splitting**: Automatic code splitting

## 📝 Data Produk

Format JSON untuk produk:
```json
{
  "id": "prd-0001",
  "sku": "BRS-5KG-001",
  "name": "Beras Adit Premium 5kg",
  "category": "Beras",
  "short_description": "Beras pulen kualitas premium.",
  "long_description": "Beras Adit kualitas premium, butiran pulen dan bersih. Dikemas 5kg, cocok untuk kebutuhan rumah tangga.",
  "price": 65000,
  "currency": "IDR",
  "stock": 120,
  "image_url": "assets/images/products/beras-5kg.jpg"
}
```

## 🤝 Kontribusi

1. Fork repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

Project ini dilisensikan under the MIT License - lihat file [LICENSE](LICENSE) untuk details.

## 🙏 Credits

- **Next.js Team** - React framework yang amazing
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful component library
- **Framer Motion** - Production-ready motion library
- **Lucide** - Beautiful icons

## 🚀 Dibuat dengan ❤️ untuk Warung Adit

Website e-commerce modern untuk jualan sembako dengan teknologi terkini dan desain yang menarik.

---

**Built with Next.js 15 + TypeScript + Tailwind CSS + Framer Motion**