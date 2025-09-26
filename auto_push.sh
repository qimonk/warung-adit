#!/bin/bash

# 🚀 Warung Adit Auto Push Script
# ⚠️  Run this script manually with your GitHub credentials

echo "🛒 Warung Adit - Auto Push to GitHub"
echo "===================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}📋 Instructions:${NC}"
echo "1. Make sure you have a GitHub account"
echo "2. Create a new repository at https://github.com"
echo "3. Repository name: warung-adit"
echo "4. Set it to Public or Private as you prefer"
echo ""
echo -e "${YELLOW}🔧 After creating the repository, you'll need:${NC}"
echo "- Your GitHub username"
echo "- Your GitHub password or Personal Access Token"
echo ""

# Get GitHub username
read -p "Enter your GitHub username: " GITHUB_USERNAME

# Get repository name (default: warung-adit)
read -p "Enter repository name [warung-adit]: " REPO_NAME
REPO_NAME=${REPO_NAME:-warung-adit}

# Get visibility preference
read -p "Is repository public? [Y/n]: " IS_PUBLIC
IS_PUBLIC=${IS_PUBLIC:-Y}

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo -e "${GREEN}📝 Initializing git repository...${NC}"
    git init
fi

# Add all files
echo -e "${GREEN}📦 Adding files to git...${NC}"
git add .

# Commit changes
echo -e "${GREEN}💾 Committing changes...${NC}"
git commit -m "feat: Add 3D animations and promo text to Warung Adit homepage

- Replace walking child with animated promo text
- Add yellow 3D styling to Warung Adit title
- Implement 3D rotation jump animation for each letter
- Enhance user experience with modern animations"

# Add remote
echo -e "${GREEN}🔗 Adding remote repository...${NC}"
git remote add origin https://github.com/$GITHUB_USERNAME/$REPO_NAME.git

# Push to GitHub
echo -e "${GREEN}🚀 Pushing to GitHub...${NC}"
echo -e "${YELLOW}🔐 You will be asked for your GitHub username and password/token${NC}"
echo ""

if git push -u origin master; then
    echo -e "${GREEN}✅ Success! Warung Adit has been pushed to GitHub!${NC}"
    echo ""
    echo -e "${GREEN}🔗 Repository URL: https://github.com/$GITHUB_USERNAME/$REPO_NAME${NC}"
    echo ""
    echo -e "${YELLOW}🎉 Next steps:${NC}"
    echo "1. Visit your repository on GitHub"
    echo "2. Deploy to Netlify or Vercel"
    echo "3. Share your awesome Warung Adit website!"
else
    echo -e "${RED}❌ Push failed!${NC}"
    echo ""
    echo -e "${YELLOW}🔧 Troubleshooting:${NC}"
    echo "1. Check your GitHub username and password/token"
    echo "2. Make sure the repository exists on GitHub"
    echo "3. Check your internet connection"
    echo "4. If using 2FA, use a Personal Access Token instead of password"
    echo ""
    echo -e "${YELLOW}📖 To create a Personal Access Token:${NC}"
    echo "1. Go to GitHub > Settings > Developer settings > Personal access tokens"
    echo "2. Click 'Generate new token'"
    echo "3. Select 'repo' scope"
    echo "4. Generate and copy the token"
    echo "5. Use the token as password when prompted"
fi