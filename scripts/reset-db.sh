#!/bin/bash

# Reset database script

set -e

echo "⚠️  WARNING: This will delete all data in the database!"
read -p "Are you sure you want to continue? (y/N): " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]
then
  echo "Cancelled."
  exit 1
fi

echo "🗑️  Resetting database..."

# Stop and remove PostgreSQL container
echo "Stopping PostgreSQL..."
docker-compose down -v

# Start PostgreSQL again
echo "Starting PostgreSQL..."
docker-compose up -d

# Wait for PostgreSQL to be ready
echo "Waiting for PostgreSQL..."
sleep 5

# Push schema and seed
echo "Pushing schema..."
npm run db:push

echo "Seeding database..."
npm run db:seed

echo "✅ Database reset complete!"
