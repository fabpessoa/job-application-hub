#!/bin/bash

# Job Application Hub - GitHub Setup Script
# Run this script to initialize the Git repository and push to GitHub

echo "🚀 Setting up Job Application Hub for GitHub deployment..."

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📦 Initializing Git repository..."
    git init
fi

# Create .gitignore
cat > .gitignore << 'EOF'
# Dependencies
node_modules/
.pnp
.pnp.js

# Build outputs
.next/
out/
build/
dist/

# Testing
coverage/

# Misc
.DS_Store
*.pem
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Debug logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# IDE
.idea/
.vscode/
*.swp
*.swo

# Vercel
.vercel

# TypeScript
*.tsbuildinfo
next-env.d.ts
EOF

echo "✅ Created .gitignore"

# Stage all files
git add .

# Create initial commit
git commit -m "🚀 Initial commit: Job Application Hub

Features:
- Job analysis with compatibility scoring
- Artifact generation (CV, Cover Letter, Analysis)
- Multiple output formats (MD, HTML, PDF)
- Application tracking with status management
- Interview preparation and debrief tools
- Review & Learn system with memory patterns
- Form filler with profile data
- GitHub Pages deployment workflow"

echo ""
echo "✅ Git repository initialized with initial commit!"
echo ""
echo "📌 Next steps:"
echo ""
echo "1. Create a new repository on GitHub:"
echo "   https://github.com/new"
echo ""
echo "2. Connect and push to GitHub:"
echo "   git remote add origin https://github.com/YOUR_USERNAME/cv-maker.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "3. Enable GitHub Pages:"
echo "   - Go to Settings → Pages"
echo "   - Source: GitHub Actions"
echo ""
echo "4. Your app will be live at:"
echo "   https://YOUR_USERNAME.github.io/cv-maker/"
echo ""
echo "🎉 Setup complete!"
