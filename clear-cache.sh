#!/bin/bash

echo "🧹 Clearing build cache and rebuilding..."

# Remove build directory
if [ -d "build" ]; then
    echo "🗑️ Removing build directory..."
    rm -rf build
fi

# Remove node_modules (optional, uncomment if needed)
# echo "🗑️ Removing node_modules..."
# rm -rf node_modules

# Clear npm cache
echo "🧹 Clearing npm cache..."
npm cache clean --force

# Reinstall dependencies
echo "📦 Reinstalling dependencies..."
npm install

# Build the project
echo "🔨 Building project..."
npm run build

echo "✅ Cache cleared and project rebuilt!"
echo "🚀 You can now run: npm start" 