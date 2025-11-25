#!/bin/bash

# Script to ensure frontend always runs on port 5173
echo "🧹 Cleaning up any processes on port 5173..."

# Kill any process using port 5173
lsof -ti:5173 | xargs -r kill -9

# Kill any npm dev processes
pkill -f "npm run dev" 2>/dev/null || true

# Wait a moment for cleanup
sleep 1

echo "✅ Port 5173 is now free"
echo "🚀 Starting frontend on http://127.0.0.1:5173"

# Start the development server
npm run dev
