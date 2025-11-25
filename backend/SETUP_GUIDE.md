# Waste2Wealth Backend Setup Guide

## Quick Start for New Developers

### Prerequisites
- Python 3.12+ installed
- Git installed
- Terminal/Command line access

### One-Command Setup

```bash
# Clone the repository
git clone <repository-url>
cd waste22wealth/backend

# Run the setup script
chmod +x setup_backend.sh
./setup_backend.sh
```

### Manual Setup (if script fails)

1. **Create Virtual Environment**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   ```

2. **Install Dependencies**
   ```bash
   pip install --upgrade pip
   pip install -r requirements.txt
   ```

3. **Create Directories**
   ```bash
   mkdir -p instance uploads/chat uploads/images uploads/documents uploads/audio uploads/video
   ```

4. **Setup Environment**
   ```bash
   cp .env.example .env  # Edit with your values
   ```

5. **Run Database Migration**
   ```bash
   python migrate_chat.py
   ```

6. **Start Server**
   ```bash
   python app.py
   ```

### Features Included

#### Core Features
- ✅ User authentication (JWT)
- ✅ Role-based access control
- ✅ Pickup request management
- ✅ Driver assignment system
- ✅ Email notifications

#### Chat Features (Phase 1 Complete)
- ✅ Real-time messaging with WebSocket
- ✅ Chat rooms for pickup requests
- ✅ Message read receipts
- ✅ Typing indicators
- ✅ File upload support (ready for Phase 2)

#### File Upload (Phase 2 Ready)
- ✅ Upload directory structure
- ✅ File type validation
- ✅ Size limits configuration
- ✅ MIME type detection

### API Endpoints

#### Authentication
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/register/household` - Register household
- `POST /api/v1/auth/register/recycler` - Register recycler
- `POST /api/v1/auth/register/driver` - Register driver

#### Chat (New)
- `GET /api/v1/chat/rooms` - Get user's chat rooms
- `GET /api/v1/chat/room/{id}/messages` - Get messages
- `POST /api/v1/chat/room/{id}/messages` - Send message
- `POST /api/v1/chat/message/{id}/read` - Mark as read

#### Pickups
- `GET /api/v1/pickups` - Get pickups
- `POST /api/v1/pickups` - Create pickup request
- `PUT /api/v1/pickups/{id}` - Update pickup
- `DELETE /api/v1/pickups/{id}` - Delete pickup

### Database Schema

#### Chat Tables
- `chat_rooms` - Chat rooms between users
- `messages` - Individual messages
- `message_reads` - Read receipts

#### Core Tables
- `users` - User accounts
- `pickup_requests` - Waste pickup requests
- `schedules` - Pickup schedules
- `notifications` - System notifications

### Development Commands

```bash
# Activate environment
source .venv/bin/activate

# Run server
python app.py

# Run tests
python -m pytest

# Run migration
python migrate_chat.py

# Install new package
pip install package-name
pip freeze > requirements.txt
```

### Troubleshooting

#### Common Issues

1. **Port 5000 already in use**
   ```bash
   sudo lsof -i :5000
   sudo kill -9 <PID>
   ```

2. **Database locked**
   ```bash
   rm instance/waste2wealth.db
   python migrate_chat.py
   ```

3. **Module not found**
   ```bash
   source .venv/bin/activate
   pip install -r requirements.txt
   ```

4. **Socket.IO connection failed**
   - Check if backend is running on port 5000
   - Verify CORS settings in .env
   - Check browser console for errors

### Environment Variables

Key variables in `.env`:

```env
# Flask
FLASK_DEBUG=True
SECRET_KEY=your-secret-key

# Database
DATABASE_URL=sqlite:///instance/waste2wealth.db

# JWT
JWT_SECRET_KEY=your-jwt-secret

# Email
MAIL_SERVER=smtp.gmail.com
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password

# Chat
CHAT_MAX_FILE_SIZE=10485760
CHAT_ALLOWED_EXTENSIONS=jpg,jpeg,png,gif,pdf,doc,docx,mp3,mp4

# CORS
CORS_ORIGINS=http://127.0.0.1:5173,http://localhost:5173
```

### Next Steps

1. **Phase 2: File Upload System**
   - Implement file upload endpoints
   - Add image/document processing
   - Create upload UI components

2. **Phase 3: Media Processing**
   - Audio recording and playback
   - Video recording and playback
   - Image compression and optimization

3. **Phase 4: Advanced Features**
   - Location sharing
   - Message reactions
   - Search functionality

### Support

For issues or questions:
1. Check this guide first
2. Review the troubleshooting section
3. Check the GitHub issues
4. Contact the development team

### Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

---

**Happy coding! 🚀**
