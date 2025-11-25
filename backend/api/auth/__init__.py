#!/usr/bin/env python3
"""
==========================================
WASTE2WEALTH BACKEND - AUTH MODULE
==========================================
Authentication blueprint registration
==========================================
"""

from flask import Blueprint

auth_bp = Blueprint('auth', __name__)

# Import and register all routes
from .routes import registration, login, otp, tokens

# Register routes with blueprint
auth_bp.add_url_rule('/register/household', 'register_household', registration.register_household, methods=['POST'])
auth_bp.add_url_rule('/register/recycler', 'register_recycler', registration.register_recycler, methods=['POST'])
auth_bp.add_url_rule('/register/driver', 'register_driver', registration.register_driver, methods=['POST'])
auth_bp.add_url_rule('/login', 'login', login.login, methods=['POST'])
auth_bp.add_url_rule('/verify-otp', 'verify_otp', otp.verify_otp, methods=['POST'])
auth_bp.add_url_rule('/resend-otp', 'resend_otp', otp.resend_otp, methods=['POST'])
auth_bp.add_url_rule('/refresh', 'refresh_token', tokens.refresh_token, methods=['POST'])
auth_bp.add_url_rule('/logout', 'logout', tokens.logout, methods=['POST'])

