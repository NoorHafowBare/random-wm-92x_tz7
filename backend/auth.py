#!/usr/bin/env python3
"""
==========================================
WASTE2WEALTH BACKEND - AUTHENTICATION
==========================================
JWT Authentication system without Flask-JWT-Extended
Custom implementation for user authentication and authorization
==========================================
"""

import jwt
import os
from datetime import datetime, timedelta, timezone
from functools import wraps
from flask import request, jsonify, current_app
from models import User, UserRole
import uuid

# Import validators from utils (for backward compatibility)
try:
    from utils.validators import validate_password, validate_email, validate_phone
except ImportError:
    # Fallback if utils not available (shouldn't happen in production)
    def validate_password(password):
        if len(password) < 8:
            return False, "Password must be at least 8 characters long"
        if not any(c.isdigit() for c in password):
            return False, "Password must contain at least one digit"
        if not any(c.isalpha() for c in password):
            return False, "Password must contain at least one letter"
        return True, "Password is valid"
    
    def validate_email(email):
        import re
        pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
        return re.match(pattern, email) is not None
    
    def validate_phone(phone):
        import re
        cleaned = re.sub(r'[\s\-\(\)]', '', phone)
        return cleaned.isdigit() and 7 <= len(cleaned) <= 15

class JWTManager:
    """Custom JWT token manager"""
    
    def __init__(self, app=None):
        self.app = app
        if app is not None:
            self.init_app(app)
    
    def init_app(self, app):
        """Initialize JWT manager with Flask app"""
        self.secret_key = app.config.get('JWT_SECRET_KEY', app.config['SECRET_KEY'])
        self.access_token_expires = timedelta(
            hours=int(app.config.get('JWT_ACCESS_TOKEN_EXPIRES_HOURS', 24))
        )
        self.refresh_token_expires = timedelta(
            days=int(app.config.get('JWT_REFRESH_TOKEN_EXPIRES_DAYS', 30))
        )
        self.algorithm = 'HS256'
    
    def generate_tokens(self, user):
        """Generate access and refresh tokens for user"""
        now = datetime.now(timezone.utc)
        
        # Access token payload
        access_payload = {
            'user_id': user.id,
            'email': user.email,
            'user_type': user.user_type.value,
            'roles': [role.name for role in user.roles],
            'iat': now,
            'exp': now + self.access_token_expires,
            'type': 'access'
        }
        
        # Refresh token payload
        refresh_payload = {
            'user_id': user.id,
            'jti': str(uuid.uuid4()),  # JWT ID for refresh token tracking
            'iat': now,
            'exp': now + self.refresh_token_expires,
            'type': 'refresh'
        }
        
        access_token = jwt.encode(access_payload, self.secret_key, algorithm=self.algorithm)
        refresh_token = jwt.encode(refresh_payload, self.secret_key, algorithm=self.algorithm)
        
        return {
            'access_token': access_token,
            'refresh_token': refresh_token,
            'expires_in': int(self.access_token_expires.total_seconds()),
            'token_type': 'Bearer'
        }
    
    def decode_token(self, token):
        """Decode and validate JWT token"""
        try:
            payload = jwt.decode(
                token,
                self.secret_key,
                algorithms=[self.algorithm],
                options={'verify_exp': True}
            )
            return payload
        except jwt.ExpiredSignatureError:
            raise AuthError('Token has expired', 401)
        except jwt.InvalidTokenError:
            raise AuthError('Invalid token', 401)
    
    def get_current_user(self, token):
        """Get current user from token"""
        try:
            payload = self.decode_token(token)
            user = User.query.get(payload['user_id'])
            
            if not user or not user.is_active:
                raise AuthError('User not found or inactive', 401)
            
            return user
        except Exception as e:
            raise AuthError(str(e), 401)

# Global JWT manager instance
jwt_manager = JWTManager()

class AuthError(Exception):
    """Custom authentication error"""
    def __init__(self, message, status_code):
        self.message = message
        self.status_code = status_code
        super().__init__(self.message)

def get_token_from_header():
    """Extract token from Authorization header"""
    auth_header = request.headers.get('Authorization')
    
    if not auth_header:
        return None
    
    try:
        # Expected format: "Bearer <token>"
        token_type, token = auth_header.split(' ', 1)
        if token_type.lower() != 'bearer':
            return None
        return token
    except ValueError:
        return None

def login_required(f):
    """Decorator to require authentication"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        token = get_token_from_header()
        
        if not token:
            return jsonify({
                'error': 'Authentication required',
                'message': 'Missing or invalid token'
            }), 401
        
        try:
            current_user = jwt_manager.get_current_user(token)
            request.current_user = current_user
            return f(*args, **kwargs)
        except AuthError as e:
            return jsonify({
                'error': 'Authentication failed',
                'message': e.message
            }), e.status_code
        except Exception as e:
            return jsonify({
                'error': 'Authentication error',
                'message': str(e)
            }), 401
    
    return decorated_function

def role_required(*allowed_roles):
    """Decorator to require specific user roles"""
    def decorator(f):
        @wraps(f)
        @login_required
        def decorated_function(*args, **kwargs):
            user = request.current_user
            
            # Check if user has any of the allowed roles
            user_roles = [role.name for role in user.roles]
            if not any(role in user_roles for role in allowed_roles):
                return jsonify({
                    'error': 'Insufficient permissions',
                    'message': f'Required roles: {", ".join(allowed_roles)}'
                }), 403
            
            return f(*args, **kwargs)
        return decorated_function
    return decorator

def user_type_required(*allowed_types):
    """Decorator to require specific user types"""
    def decorator(f):
        @wraps(f)
        @login_required
        def decorated_function(*args, **kwargs):
            user = request.current_user
            
            # Convert string types to UserRole enums if needed
            allowed_user_types = []
            for user_type in allowed_types:
                if isinstance(user_type, str):
                    try:
                        allowed_user_types.append(UserRole(user_type))
                    except ValueError:
                        allowed_user_types.append(user_type)
                else:
                    allowed_user_types.append(user_type)
            
            if user.user_type not in allowed_user_types:
                return jsonify({
                    'error': 'Insufficient permissions',
                    'message': f'Required user types: {", ".join([t.value if hasattr(t, "value") else str(t) for t in allowed_user_types])}'
                }), 403
            
            return f(*args, **kwargs)
        return decorated_function
    return decorator

def admin_required(f):
    """Decorator to require admin role"""
    return role_required('admin')(f)

def get_current_user():
    """Get current authenticated user"""
    return getattr(request, 'current_user', None)


def create_user_response(user, include_tokens=False, tokens=None):
    """Create standardized user response"""
    response = {
        'user': user.to_dict(),
        'message': 'Success'
    }
    
    if include_tokens and tokens:
        response['tokens'] = tokens
    
    return response

# ===== ERROR HANDLERS =====

def register_auth_error_handlers(app):
    """Register authentication error handlers"""
    
    @app.errorhandler(AuthError)
    def handle_auth_error(error):
        return jsonify({
            'error': 'Authentication error',
            'message': error.message
        }), error.status_code
    
    @app.errorhandler(401)
    def handle_unauthorized(error):
        return jsonify({
            'error': 'Unauthorized',
            'message': 'Authentication required'
        }), 401
    
    @app.errorhandler(403)
    def handle_forbidden(error):
        return jsonify({
            'error': 'Forbidden',
            'message': 'Insufficient permissions'
        }), 403

# ===== UTILITY FUNCTIONS =====

def refresh_access_token(refresh_token):
    """Generate new access token from refresh token"""
    try:
        payload = jwt_manager.decode_token(refresh_token)
        
        if payload.get('type') != 'refresh':
            raise AuthError('Invalid token type', 401)
        
        user = User.query.get(payload['user_id'])
        if not user or not user.is_active:
            raise AuthError('User not found or inactive', 401)
        
        # Generate new access token
        tokens = jwt_manager.generate_tokens(user)
        return tokens['access_token']
        
    except Exception as e:
        raise AuthError('Invalid refresh token', 401)

def logout_user(token):
    """Logout user (in real implementation, you'd blacklist the token)"""
    # For now, just validate the token exists
    try:
        jwt_manager.decode_token(token)
        return True
    except:
        return False
