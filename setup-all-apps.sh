#!/bin/bash

# Setup script for all three apps: Aigameria, Drvetify, and Adventurease
# This script will install dependencies, set up databases, and seed data for all apps

set -e  # Exit on any error

echo "🚀 Setting up all three apps: Aigameria, Drvetify, and Adventurease"
echo "=================================================================="

# Function to setup a single app
setup_app() {
    local app_name=$1
    local app_dir=$2
    
    echo ""
    echo "📦 Setting up $app_name..."
    echo "================================"
    
    if [ ! -d "$app_dir" ]; then
        echo "❌ Directory $app_dir does not exist!"
        return 1
    fi
    
    cd "$app_dir"
    
    # Install dependencies
    echo "📥 Installing dependencies..."
    npm install
    
    # Generate Prisma client
    echo "🔧 Generating Prisma client..."
    npm run db:generate
    
    # Push database schema (creates database if it doesn't exist)
    echo "🗄️  Setting up database schema..."
    npm run db:push
    
    # Seed database with sample data
    echo "🌱 Seeding database with sample data..."
    npm run db:seed
    
    echo "✅ $app_name setup complete!"
    
    cd ..
}

# Check if we're in the right directory
if [ ! -f "APP_CONFIG.txt" ]; then
    echo "❌ APP_CONFIG.txt not found! Please run this script from the petrosapp root directory."
    exit 1
fi

# Setup each app
setup_app "Aigameria" "aigameria"
setup_app "Drvetify" "drvetify" 
setup_app "Adventurease" "adventurease"

echo ""
echo "🎉 All apps setup complete!"
echo "================================"
echo ""
echo "📋 Next steps:"
echo "1. Update APP_CONFIG.txt with your actual configuration values"
echo "2. Copy env.example to .env.local in each app directory"
echo "3. Update .env.local files with your secrets"
echo "4. Start development servers:"
echo "   - Aigameria: cd aigameria && npm run dev"
echo "   - Drvetify: cd drvetify && npm run dev"
echo "   - Adventurease: cd adventurease && npm run dev"
echo ""
echo "📚 API Documentation:"
echo "   - Aigameria: aigameria/API_DOCUMENTATION.md"
echo "   - Drvetify: drvetify/API_DOCUMENTATION.md"
echo "   - Adventurease: adventurease/API_DOCUMENTATION.md"
echo ""
echo "🔧 Database Management:"
echo "   - View data: npm run db:studio (in each app directory)"
echo "   - Reset data: npm run db:reset (in each app directory)"
echo "   - Run migrations: npm run db:migrate (in each app directory)"
echo ""
echo "Happy coding! 🚀"
