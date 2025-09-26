# 🚀 Quick Push Guide - Warung Adit

## 📋 Copy-Paste Instructions (Cara Paling Cepat)

### Langkah 1: Buat Repository di GitHub
1. Buka https://github.com
2. Login ke akun Anda
3. Klik "+" > "New repository"
4. Isi:
   - **Repository name**: `warung-adit`
   - **Description**: `Warung Adit - E-commerce Sembako dengan Animasi 3D`
   - Pilih **Public** atau **Private**
5. Klik "Create repository"

### Langkah 2: Copy-Paste Commands di Terminal

Buka terminal di folder project ini (`/home/z/my-project`) dan jalankan:

```bash
# Initialize git (jika belum)
git init

# Add semua file
git add .

# Commit dengan message yang deskriptif
git commit -m "feat: Add 3D animations and promo text to Warung Adit homepage

- Replace walking child with animated promo text
- Add yellow 3D styling to Warung Adit title
- Implement 3D rotation jump animation for each letter
- Enhance user experience with modern animations"

# Tambahkan remote (GANTI USERNAME dengan username GitHub Anda)
git remote add origin https://github.com/USERNAME/warung-adit.git

# Push ke GitHub (akan diminta username dan password/token)
git push -u origin master
```

### Langkah 3: Masukkan Kredensial
Saat diminta:
- **Username**: Username GitHub Anda
- **Password**: 
  - Jika tidak pakai 2FA: password GitHub Anda
  - Jika pakai 2FA: Personal Access Token (bukan password!)

## 🔑 Cara Membuat Personal Access Token (Jika perlu)

1. Buka GitHub > Settings > Developer settings > Personal access tokens
2. Klik "Generate new token" > "Generate new token (classic)"
3. Isi:
   - **Note**: `Warung Adit Push`
   - **Expiration**: Pilih expiry date
   - **Scopes**: Centang `repo`
4. Klik "Generate token"
5. **Copy token** (token hanya muncul sekali!)

## 🐍 Cara Menggunakan Python Script (Otomatis)

Jika ingin lebih otomatis, jalankan:

```bash
python3 create_github_repo.py
```

Ikuti instruksi dan masukkan Personal Access Token Anda.

## 📱 Cara Menggunakan Script Bash

```bash
# Jalankan script interaktif
bash auto_push.sh

# Atau langsung eksekusi
./auto_push.sh
```

## ✅ Verifikasi

Setelah selesai, buka:
```
https://github.com/USERNAME/warung-adit
```

Anda seharusnya melihat semua file project Warung Adit di sana!

## 🎉 Next Steps

Setelah berhasil push ke GitHub:

1. **Deploy ke Netlify**:
   - Buka app.netlify.com
   - Klik "New site from Git"
   - Pilih repository warung-adit
   - Build command: `npm run build`
   - Publish directory: `.next`

2. **Deploy ke Vercel**:
   - Buka vercel.com
   - Import repository warung-adit
   - Auto-deploy akan berjalan

3. **Share Website**:
   - Website Anda siap dibagikan ke publik!

---

**🔐 Ingat: Jangan pernah share kredensial GitHub Anda di tempat publik!**