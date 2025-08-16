#!/bin/bash

echo "🚀 Preparing Admin Dashboard for Render Deployment..."

# Check if we're in the admin directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the admin directory"
    exit 1
fi

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📁 Initializing git repository..."
    git init
fi

# Add all files
echo "📝 Adding files to git..."
git add .

# Commit changes
echo "💾 Committing changes..."
git commit -m "Prepare for Render deployment - $(date)"

# Check if remote exists
if ! git remote get-url origin > /dev/null 2>&1; then
    echo "🔗 Please add your GitHub repository as remote origin:"
    echo "   git remote add origin https://github.com/yourusername/admin-dashboard.git"
    echo "   git push -u origin main"
else
    echo "📤 Pushing to GitHub..."
    git push origin main
fi

echo "✅ Preparation complete!"
echo ""
echo "📋 Next steps:"
echo "1. Go to https://render.com"
echo "2. Create new Web Service"
echo "3. Connect your GitHub repository"
echo "4. Set build command: npm install && npm run build"
echo "5. Set start command: npm start"
echo "6. Add environment variables:"
echo "   - NODE_ENV=production"
echo "   - REACT_APP_API_BASE_URL=https://apiserverjoin-production.up.railway.app"
echo "7. Deploy!" 