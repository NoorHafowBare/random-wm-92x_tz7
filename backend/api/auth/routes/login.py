#!/usr/bin/env python3
"""
==========================================
WASTE2WEALTH BACKEND - LOGIN ROUTES
==========================================
User authentication and login endpoints
==========================================
"""

from flask import request, jsonify
from models import db, User, Role, UserRole
from auth import jwt_manager, create_user_response
from datetime import datetime
import os

def login():
    """Universal login endpoint for all user types"""
    try:
        data = request.get_json()
        
        # Validate required fields
        if not data.get('identifier') or not data.get('password'):
            return jsonify({
                'error': 'Missing credentials',
                'message': 'Email/phone and password are required'
            }), 400
        
        identifier = data['identifier'].strip().lower()
        password = data['password']
        user_type = data.get('user_type')  # Optional: specify user type for login
        
        # Special handling for admin login
        admin_email = os.getenv('ADMIN_EMAIL', 'wastecontrolsystem@gmail.com')
        admin_password = os.getenv('ADMIN_PASSWORD', 'waste@2018')
        
        if identifier == admin_email.lower() and password == admin_password:
            # Find or create admin user
            user = User.query.filter_by(
                email=admin_email.lower(),
                user_type=UserRole.ADMIN
            ).first()
            
            if not user:
                # Create admin user if doesn't exist
                user = User(
                    email=admin_email.lower(),
                    phone='admin_phone',
                    full_name='System Administrator',
                    country='Kenya',
                    city='Nairobi',
                    user_type=UserRole.ADMIN,
                    is_verified=True,
                    is_active=True
                )
                user.set_password(admin_password)
                
                # Add admin role
                admin_role = Role.query.filter_by(name='admin').first()
                if admin_role:
                    user.roles.append(admin_role)
                
                db.session.add(user)
                db.session.commit()
            
            # Update last login
            user.last_login = datetime.utcnow()
            db.session.commit()
            
            # Generate tokens
            tokens = jwt_manager.generate_tokens(user)
            
            return jsonify(create_user_response(
                user, 
                include_tokens=True, 
                tokens=tokens
            )), 200
        
        # Find user by email or phone
        query = User.query.filter(
            (User.email == identifier) | (User.phone == identifier)
        )
        
        # If user type is specified, filter by it
        if user_type:
            try:
                user_type_enum = UserRole(user_type)
                query = query.filter(User.user_type == user_type_enum)
            except ValueError:
                pass
        
        user = query.first()
        
        if not user or not user.check_password(password):
            return jsonify({
                'error': 'Invalid credentials',
                'message': 'Incorrect email/phone or password'
            }), 401
        
        if not user.is_active:
            return jsonify({
                'error': 'Account disabled',
                'message': 'Your account has been disabled. Contact support.'
            }), 401
        
        # Check if email is verified
        if not user.is_verified:
            return jsonify({
                'error': 'Email not verified',
                'message': 'Please verify your email address before logging in. Check your email for the OTP code.'
            }), 403
        
        # Update last login
        user.last_login = datetime.utcnow()
        db.session.commit()
        
        # Generate tokens
        tokens = jwt_manager.generate_tokens(user)
        
        return jsonify(create_user_response(
            user, 
            include_tokens=True, 
            tokens=tokens
        )), 200
        
    except Exception as e:
        return jsonify({'error': f'Login failed: {str(e)}'}), 500

