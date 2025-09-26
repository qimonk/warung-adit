#!/bin/bash

# 🚀 Script untuk push Warung Adit ke GitHub
# ⚠️  Jangan edit file ini untuk menyimpan kredensial!

echo "🛒 Warung Adit - GitHub Push Script"
echo "=================================="

# Cek apakah git sudah diinitialize
if [ ! -d ".git" ]; then
    echo "📝 Initializing git repository..."
    git init
fi

# Add semua file
echo "📦 Adding files to git..."
git add .

# Commit dengan message yang deskriptif
echo "💾 Committing changes..."
git commit -m "feat: Add 3D animations and promo text to Warung Adit homepage

- Replace walking child with animated promo text
- Add yellow 3D styling to Warung Adit title
- Implement 3D rotation jump animation for each letter
- Enhance user experience with modern animations"

# Cek apakah remote sudah ada
if ! git remote get-url origin &> /dev/null; then
    echo "🔗 Remote repository not found!"
    echo ""
    echo "Silakan pilih metode setup:"
    echo ""
    echo "1. GitHub Desktop (Rekomendasi untuk pemula)"
    echo "   - Download: https://desktop.github.com/"
    echo "   - Add local repository dan publish"
    echo ""
    echo "2. GitHub CLI"
    echo "   - Install: sudo apt install gh (Ubuntu) atau brew install gh (macOS)"
    echo "   - Login: gh auth login"
    echo "   - Create repo: gh repo create warung-adit --public --source=. --remote=origin --push"
    echo ""
    echo "3. Manual Setup"
    echo "   - Buat repository di https://github.com"
    echo "   - Run: git remote add origin https://github.com/USERNAME/warung-adit.git"
    echo "   - Run: git push -u origin master"
    echo ""
    echo "📖 Lihat GITHUB_SETUP.md untuk instruksi lengkap!"
    exit 1
fi

# Push ke GitHub
echo "🚀 Pushing to GitHub..."
if git push -u origin master; then
    echo "✅ Success! Warung Adit sudah di-push ke GitHub!"
    echo ""
    echo "🔗 Repository URL:"
    git remote get-url origin
    echo ""
    echo "🎉 Next steps:"
    echo "1. Buka repository di GitHub"
    echo "2. Deploy ke Netlify atau Vercel"
    echo "3. Share website Warung Adit Anda!"
else
    echo "❌ Push failed!"
    echo ""
    echo "🔧 Troubleshooting:"
    echo "1. Cek koneksi internet"
    echo "2. Pastikan kredensial GitHub benar"
    echo "3. Cek permission repository"
    echo ""
    echo "📖 Lihat GITHUB_SETUP.md untuk bantuan lebih lanjut"
    exit 1
fi