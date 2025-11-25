#!/usr/bin/env python3
"""
==========================================
WASTE2WEALTH BACKEND - USERS MODULE
==========================================
User management blueprint registration
==========================================
"""

from flask import Blueprint

users_bp = Blueprint('users', __name__)

# Import and register routes
from .routes import profile

# Register routes with blueprint
users_bp.add_url_rule('/me', 'get_current_user_profile', profile.get_current_user_profile, methods=['GET'])
users_bp.add_url_rule('/me', 'update_current_user_profile', profile.update_current_user_profile, methods=['PUT'])

