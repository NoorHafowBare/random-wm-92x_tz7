#!/usr/bin/env python3
"""
==========================================
WASTE2WEALTH BACKEND - TOKEN ROUTES
==========================================
Token management endpoints
==========================================
"""

from flask import request, jsonify
from auth import login_required, refresh_access_token, AuthError

@login_required
def logout():
    """Logout current user"""
    try:
        return jsonify({
            'message': 'Logged out successfully'
        }), 200
    except Exception as e:
        return jsonify({'error': f'Logout failed: {str(e)}'}), 500

def refresh_token():
    """Refresh access token using refresh token"""
    try:
        data = request.get_json()
        refresh_token = data.get('refresh_token')
        
        if not refresh_token:
            return jsonify({'error': 'Refresh token required'}), 400
        
        new_access_token = refresh_access_token(refresh_token)
        
        return jsonify({
            'access_token': new_access_token,
            'token_type': 'Bearer'
        }), 200
        
    except AuthError as e:
        return jsonify({'error': e.message}), e.status_code
    except Exception as e:
        return jsonify({'error': f'Token refresh failed: {str(e)}'}), 500

