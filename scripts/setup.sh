#!/bin/bash

# Setup script for Knowledge & Ritual Index

set -e

echo "🚀 Setting up Knowledge & Ritual Index..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
  echo "❌ Docker is not running. Please start Docker and try again."
  exit 1
fi

# Copy environment file if it doesn't exist
if [ ! -f .env ]; then
  echo "📝 Creating .env file..."
  cp .env.example .env
  echo "✅ .env file created"
fi

# Start PostgreSQL with Docker Compose
echo "🐘 Starting PostgreSQL..."
docker-compose up -d

# Wait for PostgreSQL to be ready
echo "⏳ Waiting for PostgreSQL to be ready..."
sleep 5

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Generate Prisma client
echo "🔧 Generating Prisma client..."
npm run db:generate

# Push database schema
echo "📊 Pushing database schema..."
npm run db:push

# Seed the database
echo "🌱 Seeding database..."
npm run db:seed

echo ""
echo "✨ Setup complete! You can now run:"
echo "   npm run dev"
echo ""
echo "📖 The application will be available at http://localhost:3000"
echo "🗄️  Prisma Studio will be available via: npm run db:studio"
