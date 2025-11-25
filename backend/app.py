#!/usr/bin/env python3
"""
==========================================
WASTE2WEALTH BACKEND - SIMPLIFIED
==========================================
Simple Flask application with authentication
and 4 user roles only
==========================================
"""

from flask import Flask, jsonify
from flask_cors import CORS
from flask_migrate import Migrate
from datetime import datetime
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Import models and auth
from models import db, init_db
from auth import jwt_manager, register_auth_error_handlers
from api import register_blueprints
from services.email_service import init_mail

def create_app():
    """Application factory"""
    app = Flask(__name__)

    # ===== CONFIGURATION =====
    
    # Basic Flask config
    app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'waste2wealth_super_secure_secret_key_2024_hackathon_africa')
    app.config['DEBUG'] = os.getenv('FLASK_DEBUG', 'True').lower() == 'true'
    
    # Database configuration
    database_url = os.getenv('DATABASE_URL', 'sqlite:///instance/waste2wealth.db')
    
    # Ensure absolute path for SQLite
    if database_url.startswith('sqlite:///'):
        if not database_url.startswith('sqlite:////'):  # Not already absolute
            # Convert relative path to absolute
            db_path = database_url.replace('sqlite:///', '')
            absolute_db_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), db_path)
            database_url = f'sqlite:///{absolute_db_path}'
    
    app.config['SQLALCHEMY_DATABASE_URI'] = database_url
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = os.getenv('SQLALCHEMY_TRACK_MODIFICATIONS', 'False').lower() == 'true'
    
    # JWT configuration
    app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY', app.config['SECRET_KEY'])
    app.config['JWT_ACCESS_TOKEN_EXPIRES_HOURS'] = int(os.getenv('JWT_ACCESS_TOKEN_EXPIRES_HOURS', 24))
    app.config['JWT_REFRESH_TOKEN_EXPIRES_DAYS'] = int(os.getenv('JWT_REFRESH_TOKEN_EXPIRES_DAYS', 30))
    
    # API configuration
    app.config['API_PREFIX'] = os.getenv('API_PREFIX', '/api/v1')
    
    # CORS configuration
    cors_origins = os.getenv('CORS_ORIGINS', 'http://localhost:5173,http://127.0.0.1:5173').split(',')
    
    # ===== INITIALIZE EXTENSIONS =====
    
    # Database
    db.init_app(app)
    
    # Migrations
    migrate = Migrate(app, db)
    
    # JWT Manager
    jwt_manager.init_app(app)
    
    # Email Service
    init_mail(app)
    
    # CORS
    CORS(app, origins=cors_origins, supports_credentials=True)
    
    # ===== REGISTER BLUEPRINTS =====
    register_blueprints(app)

    # ===== ERROR HANDLERS =====
    register_auth_error_handlers(app)

    @app.errorhandler(404)
    def not_found(error):
        return jsonify({'error': 'Endpoint not found'}), 404

    @app.errorhandler(500)
    def internal_error(error):
        return jsonify({'error': 'Internal server error'}), 500
    
    # ===== ROOT ROUTES =====
    
    @app.route('/')
    def index():
        """API root endpoint"""
        return jsonify({
            'message': '🌍 Waste2Wealth Backend - Simplified',
            'status': 'success',
            'version': '3.0.0',
            'timestamp': datetime.utcnow().isoformat(),
            'description': 'Smart Waste Collection & Recycling Platform for Africa',
            'features': [
                'JWT Authentication',
                'User Role Management (4 roles)'
            ],
            'api_prefix': app.config['API_PREFIX'],
            'available_endpoints': {
                'auth': f"{app.config['API_PREFIX']}/auth/*"
            }
        })
    
    @app.route('/health')
    def health():
        """Health check endpoint"""
        try:
            # Test database connection
            db.session.execute('SELECT 1')
            db_status = 'healthy'
        except Exception:
            db_status = 'unhealthy'
        
        return jsonify({
            'status': 'healthy' if db_status == 'healthy' else 'degraded',
            'message': 'Backend server is running',
            'timestamp': datetime.utcnow().isoformat(),
            'components': {
                'database': db_status,
                'auth': 'healthy',
                'api': 'healthy'
            }
        })
    
    @app.route('/api/info')
    def api_info():
        """API information endpoint"""
        return jsonify({
            'api_version': 'v1',
            'app_version': '3.0.0',
            'supported_user_types': ['household', 'recycler', 'city_council', 'driver'],
            'features': {
                'authentication': True,
                'role_based_access': True
            }
        })
    
    # ===== DATABASE INITIALIZATION =====
    
    with app.app_context():
        # Create tables and initialize roles
        init_db()
        
        # Admin user will be created automatically on first login
        # No need to create it here - handled in auth.py login endpoint
    
    return app

# Create app instance
app = create_app()

# ===== MAIN EXECUTION =====

if __name__ == '__main__':
    print("🚀 Starting Waste2Wealth Backend - Simplified")
    print("=" * 60)
    print("🌍 Target: African Market")
    print("📍 Server: http://127.0.0.1:5000")
    print("📊 Database: SQLite (development)")
    print("🔐 Authentication: JWT")
    print("👥 Roles: Household, Recycler, City Council, Driver")
    print("=" * 60)
    
    # Start the server
    app.run(
        host='127.0.0.1',
        port=5000,
        debug=app.config['DEBUG']
    )
