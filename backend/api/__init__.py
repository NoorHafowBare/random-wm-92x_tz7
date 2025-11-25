#!/usr/bin/env python3
"""
==========================================
WASTE2WEALTH BACKEND - API PACKAGE
==========================================
API Blueprint registration - Professional Structure
Modular API organization
==========================================
"""

def register_blueprints(app):
    """Register all API blueprints"""
    
    # Import blueprints from modular structure
    from .auth import auth_bp
    from .users import users_bp
    from .admin import admin_bp
    
    # Register with API prefix
    api_prefix = app.config.get('API_PREFIX', '/api/v1')
    
    app.register_blueprint(auth_bp, url_prefix=f'{api_prefix}/auth')
    app.register_blueprint(users_bp, url_prefix=f'{api_prefix}/users')
    app.register_blueprint(admin_bp, url_prefix=f'{api_prefix}/admin')
    
    print(f"✅ API blueprints registered with prefix: {api_prefix}")
    print("   📦 Auth module: registration, login, OTP, tokens")
    print("   📦 Users module: profile management")
    print("   📦 Admin module: city council, users, drivers, recyclers")
