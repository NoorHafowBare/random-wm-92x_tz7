#!/bin/bash
# ==========================================
# PREPARED BY TEAM LEADER NOOR HAFOW BARE
# WASTE2WEALTH BACKEND ACTIVATION SCRIPT
# ==========================================
# Quick setup script for development
# Usage: source activate.sh
# ==========================================

echo "🚀 WASTE2WEALTH Backend Environment Setup"
echo "==========================================="

# Activate virtual environment
echo "📦 Activating Python virtual environment..."
source .venv/bin/activate

# Check Python version
echo "🐍 Python version: $(python --version)"

# Show project info
echo "📂 Project: Smart Waste Collection & Recycling Platform"
echo "🌍 Target: African Market - Hackathon MVP"
echo "💾 Database: SQLite (instance/waste2wealth.db)"
echo "🔑 Admin: wastecontrolsystem@gmail.com"

# Set environment variables
export FLASK_APP=app.py
export FLASK_ENV=development
export FLASK_DEBUG=1

echo "✅ Environment ready! You can now run:"
echo "   flask run              # Start development server"
echo "   flask db init          # Initialize database"
echo "   flask db migrate       # Create migrations"
echo "   flask db upgrade       # Apply migrations"
echo "   python app.py          # Run with SocketIO support"
echo "==========================================="
