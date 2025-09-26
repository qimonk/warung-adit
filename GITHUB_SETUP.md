# 🚀 GitHub Setup Guide - Warung Adit

**⚠️ PERINGATAN KEAMANAN: JANGAN PERNAH SHARE KREDENSIAL GITHUB DI CHAT ATAU TEMPAT PUBLIK!**

## 📋 Prasyarat

Sebelum memulai, pastikan Anda memiliki:
- Akun GitHub yang aktif
- Project Warung Adit sudah siap di local
- Git sudah terinstall di komputer Anda

## 🔐 Metode Push yang Aman

### Metode 1: GitHub Desktop (Paling Mudah & Aman)

**Untuk pemula - tidak perlu command line**

1. **Download GitHub Desktop**
   - Kunjungi: https://desktop.github.com/
   - Download dan install sesuai OS Anda

2. **Login ke GitHub**
   - Buka GitHub Desktop
   - Klik "File" > "Options" (Windows) atau "GitHub Desktop" > "Preferences" (Mac)
   - Login dengan akun GitHub Anda

3. **Tambahkan Repository**
   - Klik "File" > "Add Local Repository"
   - Browse dan pilih folder project Warung Adit Anda
   - Klik "Add Repository"

4. **Commit Changes**
   - Di bagian bawah, tulis commit message: "feat: Add 3D animations and promo text to Warung Adit homepage"
   - Klik "Commit to master"

5. **Publish ke GitHub**
   - Klik "Publish repository"
   - Isi repository name: "warung-adit"
   - Pilih "Public" atau "Private"
   - Klik "Publish repository"

### Metode 2: GitHub CLI (Cepat & Modern)

**Untuk pengguna yang familiar dengan command line**

1. **Install GitHub CLI**
```bash
# Ubuntu/Debian
sudo apt update && sudo apt install gh

# macOS dengan Homebrew
brew install gh

# Windows dengan Winget
winget install --id GitHub.cli

# Atau download manual dari: https://github.com/cli/cli/releases
```

2. **Login ke GitHub**
```bash
gh auth login
```
- Pilih "GitHub.com"
- Pilih "HTTPS" atau "SSH" (SSH lebih aman)
- Ikuti instruksi untuk authenticate di browser

3. **Buat Repository Baru**
```bash
# Dari folder project Warung Adit
gh repo create warung-adit --public --source=. --remote=origin --push
```

### Metode 3: Manual HTTPS (Tanpa menyimpan kredensial)

1. **Buat Repository di GitHub**
   - Buka https://github.com
   - Login ke akun Anda
   - Klik "+" > "New repository"
   - Repository name: "warung-adit"
   - Pilih Public/Private
   - Klik "Create repository"

2. **Initialize Git di Local**
```bash
# Pastikan Anda di folder project Warung Adit
cd /path/to/warung-adit

# Initialize git repository
git init

# Add semua file
git add .

# Commit changes
git commit -m "feat: Add 3D animations and promo text to Warung Adit homepage

- Replace walking child with animated promo text
- Add yellow 3D styling to Warung Adit title
- Implement 3D rotation jump animation for each letter
- Enhance user experience with modern animations"
```

3. **Tambahkan Remote & Push**
```bash
# Tambahkan remote repository (ganti USERNAME dengan username GitHub Anda)
git remote add origin https://github.com/USERNAME/warung-adit.git

# Push ke GitHub (akan diminta username dan password/token)
git push -u origin master
```

### Metode 4: SSH Key (Paling Aman untuk penggunaan jangka panjang)

1. **Generate SSH Key**
```bash
# Cek apakah sudah ada SSH key
ls -al ~/.ssh/id_ed25519.pub

# Jika belum ada, generate baru
ssh-keygen -t ed25519 -C "email@example.com"
# Tekan Enter untuk semua default options
```

2. **Add SSH Key ke ssh-agent**
```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

3. **Tambahkan SSH Key ke GitHub**
```bash
# Copy public key
cat ~/.ssh/id_ed25519.pub
```
- Buka GitHub.com > Settings > SSH and GPG keys
- Klik "New SSH key"
- Beri nama (misal: "My Laptop")
- Paste key yang sudah di-copy
- Klik "Add SSH key"

4. **Test Connection**
```bash
ssh -T git@github.com
```
- Jika berhasil, akan muncul pesan: "Hi username! You've successfully authenticated..."

5. **Push dengan SSH**
```bash
# Set remote URL ke SSH
git remote set-url origin git@github.com:USERNAME/warung-adit.git

# Push (tidak akan diminta password lagi)
git push -u origin master
```

## 🔧 Troubleshooting

### Error: "Permission denied (publickey)"
- SSH key belum ditambahkan ke GitHub
- SSH agent tidak running
- Key permissions salah

### Error: "Authentication failed"
- Username/password salah
- Menggunakan password bukan Personal Access Token
- Token sudah expired

### Error: "Repository not found"
- Repository belum dibuat di GitHub
- URL remote salah
- Tidak memiliki akses ke repository

## 🎯 Best Practices

1. **Gunakan SSH Key** untuk penggunaan jangka panjang
2. **Jangan share kredensial** di chat atau tempat publik
3. **Gunakan commit message yang deskriptif**
4. **Regular push** untuk backup code
5. **Gunakan branches** untuk development features

## 📞 Bantuan

Jika mengalami kesulitan:
- GitHub Docs: https://docs.github.com
- GitHub Support: https://support.github.com
- Atau tanya di GitHub Community Forum

---

**🔐 Ingat: Keamanan akun GitHub adalah tanggung jawab Anda!**