#!/bin/bash

# ==========================================
# PREPARED BY TEAM LEADER NOOR HAFOW BARE
# WASTE2WEALTH BACKEND SETUP SCRIPT
# ==========================================
# This script sets up the backend environment for new developers
# Run this after cloning the repository

echo "🚀 Setting up Waste2Wealth Backend..."

# Check if Python 3.12+ is available
echo "📋 Checking Python version..."
if ! command -v python3.12 &> /dev/null; then
    if ! command -v python3 &> /dev/null; then
        echo "❌ Error: Python 3.12+ is required but not found."
        echo "   Please install Python 3.12+ first."
        exit 1
    else
        PYTHON_CMD="python3"
    fi
else
    PYTHON_CMD="python3.12"
fi

echo "✅ Using Python: $($PYTHON_CMD --version)"

# Create virtual environment
echo "📦 Creating virtual environment..."
if [ ! -d ".venv" ]; then
    $PYTHON_CMD -m venv .venv
    echo "✅ Virtual environment created"
else
    echo "⚠️  Virtual environment already exists"
fi

# Activate virtual environment
echo "🔄 Activating virtual environment..."
source .venv/bin/activate

# Upgrade pip
echo "⬆️  Upgrading pip..."
pip install --upgrade pip

# Install requirements
echo "📥 Installing Python packages..."
if [ -f "requirements.txt" ]; then
    pip install -r requirements.txt
    echo "✅ Core packages installed successfully"
else
    echo "❌ Error: requirements.txt not found"
    exit 1
fi

# Install chat-specific dependencies
echo "📥 Installing chat dependencies..."
pip install python-socketio python-magic pillow
echo "✅ Chat dependencies installed successfully"

# Create necessary directories
echo "📁 Creating necessary directories..."
directories=("instance" "uploads" "uploads/chat" "uploads/images" "uploads/documents" "uploads/audio" "uploads/video")

for dir in "${directories[@]}"; do
    if [ ! -d "$dir" ]; then
        mkdir -p "$dir"
        echo "✅ Directory created: $dir"
    else
        echo "⚠️  Directory already exists: $dir"
    fi
done

# Create .env file if it doesn't exist
echo "⚙️  Setting up environment variables..."
if [ ! -f ".env" ]; then
    cat > .env << 'EOL'
# ==========================================
# WASTE2WEALTH BACKEND ENVIRONMENT
# ==========================================
# IMPORTANT: Fill in these values for your environment
# ==========================================

# ===== FLASK CONFIGURATION =====
FLASK_APP=app.py
FLASK_DEBUG=True
FLASK_ENV=development
SECRET_KEY=your-super-secret-key-change-this-in-production

# ===== DATABASE CONFIGURATION =====
DATABASE_URL=sqlite:///instance/waste2wealth.db
SQLALCHEMY_DATABASE_URI=sqlite:///instance/waste2wealth.db

# ===== JWT CONFIGURATION =====
JWT_SECRET_KEY=your-jwt-secret-key-change-this
JWT_ACCESS_TOKEN_EXPIRES=3600

# ===== EMAIL CONFIGURATION =====
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USE_TLS=True
MAIL_USE_SSL=False
MAIL_USERNAME=noreply.waste2wealth@gmail.com
MAIL_PASSWORD=reus kgqy veoz punv
MAIL_DEFAULT_SENDER=noreply.waste2wealth@gmail.com

# ===== ADMIN USER =====
ADMIN_EMAIL=wastecontrolsystem@gmail.com
ADMIN_PASSWORD=waste@2018

# ===== API CONFIGURATION =====
API_RATE_LIMIT=100 per hour
CORS_ORIGINS=http://127.0.0.1:5173,http://localhost:5173
API_PREFIX=/api/v1

# ===== CHAT CONFIGURATION =====
CHAT_MAX_FILE_SIZE=10485760
CHAT_ALLOWED_EXTENSIONS=jpg,jpeg,png,gif,pdf,doc,docx,mp3,mp4,avi,mov
CHAT_UPLOAD_FOLDER=uploads/chat

# ===== AFRICAN CONTEXT =====
DEFAULT_TIMEZONE=Africa/Lagos
DEFAULT_CURRENCY=NGN
SUPPORTED_COUNTRIES=Nigeria,Kenya,Ghana,South Africa

# ===== DEVELOPMENT =====
DEBUG=True
TESTING=False
EOL
    echo "✅ .env file created with default values"
    echo "⚠️  IMPORTANT: Update the .env file with your actual values!"
else
    echo "⚠️  .env file already exists"
fi

# Run database migration
echo "🗄️  Running database migration..."
python migrate_chat.py
if [ $? -eq 0 ]; then
    echo "✅ Database migration completed successfully"
else
    echo "❌ Error: Database migration failed"
    exit 1
fi

# Test Flask installation
echo "🧪 Testing Flask installation..."
if python -c "import flask; print('Flask version:', flask.__version__)" 2>/dev/null; then
    echo "✅ Flask is working correctly"
else
    echo "❌ Error: Flask installation failed"
    exit 1
fi

# Test Socket.IO installation
echo "🧪 Testing Socket.IO installation..."
if python -c "import socketio; print('Socket.IO version:', socketio.__version__)" 2>/dev/null; then
    echo "✅ Socket.IO is working correctly"
else
    echo "❌ Error: Socket.IO installation failed"
    exit 1
fi

echo ""
echo "🎉 Backend setup completed successfully!"
echo ""
echo "📋 Next steps:"
echo "   1. Update .env file with your actual values"
echo "   2. Run: source .venv/bin/activate"
echo "   3. Run: python app.py"
echo "   4. Open: http://127.0.0.1:5000"
echo ""
echo "🔧 Useful commands:"
echo "   • Activate environment: source .venv/bin/activate"
echo "   • Install new package: pip install package-name"
echo "   • Update requirements: pip freeze > requirements.txt"
echo "   • Run server: python app.py"
echo "   • Run chat migration: python migrate_chat.py"
echo ""
echo "💬 Chat features included:"
echo "   • Real-time messaging with WebSocket"
echo "   • File upload support (images, documents, audio, video)"
echo "   • Message read receipts and typing indicators"
echo "   • Chat rooms for pickup requests"
echo ""
echo "🚀 Ready for development!"
echo ""
