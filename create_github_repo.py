#!/usr/bin/env python3
"""
🚀 Warung Adit - GitHub Repository Creator
⚠️  Requires GitHub Personal Access Token with 'repo' scope
"""

import requests
import json
import subprocess
import os

def create_github_repo(token, repo_name="warung-adit", description="Warung Adit - E-commerce Sembako dengan Animasi 3D", private=False):
    """
    Create GitHub repository using API
    """
    headers = {
        "Authorization": f"token {token}",
        "Accept": "application/vnd.github.v3+json"
    }
    
    data = {
        "name": repo_name,
        "description": description,
        "private": private,
        "auto_init": False
    }
    
    try:
        response = requests.post("https://api.github.com/user/repos", 
                               headers=headers, 
                               json=data)
        
        if response.status_code == 201:
            repo_data = response.json()
            print(f"✅ Repository created successfully!")
            print(f"🔗 URL: {repo_data['html_url']}")
            print(f"📝 Clone URL: {repo_data['clone_url']}")
            return repo_data
        else:
            print(f"❌ Failed to create repository: {response.status_code}")
            print(f"Error: {response.text}")
            return None
            
    except Exception as e:
        print(f"❌ Error: {e}")
        return None

def setup_git_and_push(repo_data):
    """
    Setup git remote and push code
    """
    if not repo_data:
        return False
        
    clone_url = repo_data['clone_url']
    
    # Initialize git if not already initialized
    if not os.path.exists(".git"):
        subprocess.run(["git", "init"], check=True)
    
    # Add files
    subprocess.run(["git", "add", "."], check=True)
    
    # Commit changes
    commit_msg = """feat: Add 3D animations and promo text to Warung Adit homepage

- Replace walking child with animated promo text
- Add yellow 3D styling to Warung Adit title
- Implement 3D rotation jump animation for each letter
- Enhance user experience with modern animations"""
    
    subprocess.run(["git", "commit", "-m", commit_msg], check=True)
    
    # Add remote
    subprocess.run(["git", "remote", "add", "origin", clone_url], check=True)
    
    # Push to GitHub
    try:
        subprocess.run(["git", "push", "-u", "origin", "master"], check=True)
        print("✅ Code pushed successfully!")
        return True
    except subprocess.CalledProcessError:
        print("❌ Failed to push code")
        return False

def main():
    print("🛒 Warung Adit - GitHub Repository Creator")
    print("=" * 50)
    print()
    
    # Get GitHub token
    token = input("🔑 Enter your GitHub Personal Access Token: ").strip()
    
    if not token:
        print("❌ Token is required!")
        return
    
    # Get repo details
    repo_name = input("📁 Repository name [warung-adit]: ").strip() or "warung-adit"
    description = input("📝 Description [Warung Adit - E-commerce Sembako dengan Animasi 3D]: ").strip() or "Warung Adit - E-commerce Sembako dengan Animasi 3D"
    private_input = input("🔒 Private repository? [y/N]: ").strip().lower()
    private = private_input in ['y', 'yes']
    
    print()
    print("🚀 Creating repository...")
    
    # Create repository
    repo_data = create_github_repo(token, repo_name, description, private)
    
    if repo_data:
        print()
        print("📦 Setting up git and pushing code...")
        if setup_git_and_push(repo_data):
            print()
            print("🎉 All done! Your Warung Adit project is now on GitHub!")
            print(f"🔗 Visit: {repo_data['html_url']}")
        else:
            print("❌ Failed to push code, but repository was created")
            print(f"🔗 You can manually push to: {repo_data['html_url']}")
    else:
        print("❌ Failed to create repository")

if __name__ == "__main__":
    main()