#!/usr/bin/env python3
"""
==========================================
WASTE2WEALTH BACKEND - REGISTRATION ROUTES
==========================================
User registration endpoints for all user types
==========================================
"""

from flask import request, jsonify
from models import db, User, Role, UserRole
from auth import jwt_manager, create_user_response
from utils.validators import validate_password, validate_email, validate_phone
from services.email_service import generate_otp, send_otp_email
from datetime import datetime, timedelta

def register_household():
    """Register new household user"""
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['full_name', 'email', 'phone', 'password', 'confirm_password', 'region', 'county']
        missing_fields = [field for field in required_fields if not data.get(field)]
        
        if missing_fields:
            return jsonify({
                'error': 'Missing required fields',
                'missing_fields': missing_fields
            }), 400
        
        # Validate password confirmation
        if data['password'] != data['confirm_password']:
            return jsonify({'error': 'Passwords do not match'}), 400
        
        # Validate password strength
        is_valid, message = validate_password(data['password'])
        if not is_valid:
            return jsonify({'error': message}), 400
        
        # Validate email format
        if not validate_email(data['email']):
            return jsonify({'error': 'Invalid email format'}), 400
        
        # Validate phone format
        if not validate_phone(data['phone']):
            return jsonify({'error': 'Invalid phone number format'}), 400
        
        # Check if user already exists with same email AND user_type
        existing_user = User.query.filter_by(
            email=data['email'].lower().strip(),
            user_type=UserRole.HOUSEHOLD
        ).first()
        if existing_user:
            return jsonify({
                'error': 'Email already registered as household'
            }), 409
        
        # Generate OTP
        otp_code = generate_otp()
        otp_expires = datetime.utcnow() + timedelta(minutes=10)
        
        # Create user
        # Store region in country field and county in city field
        user = User(
            email=data['email'].lower().strip(),
            phone=data['phone'].strip(),
            full_name=data['full_name'].strip(),
            country=data['region'].strip(),  # Store region in country field
            city=data['county'].strip(),  # Store county in city field
            user_type=UserRole.HOUSEHOLD,
            is_verified=False,  # Must verify email first
            is_active=True,
            otp_code=otp_code,
            otp_expires=otp_expires
        )
        
        user.set_password(data['password'])
        
        # Add household role
        household_role = Role.query.filter_by(name='household').first()
        if household_role:
            user.roles.append(household_role)
        
        db.session.add(user)
        db.session.commit()
        
        # Send OTP email
        send_otp_email(user.email, otp_code, user.full_name)
        
        return jsonify({
            'success': True,
            'message': 'Registration successful! Please check your email for OTP verification code.',
            'email': user.email
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'Registration failed: {str(e)}'}), 500

def register_recycler():
    """Register new Recycler user"""
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = [
            'contact_person_name', 'business_email', 
            'business_phone', 'region', 'county', 'password', 'confirm_password'
        ]
        missing_fields = [field for field in required_fields if not data.get(field)]
        
        if missing_fields:
            return jsonify({
                'error': 'Missing required fields',
                'missing_fields': missing_fields
            }), 400
        
        # Validate password confirmation
        if data['password'] != data['confirm_password']:
            return jsonify({'error': 'Passwords do not match'}), 400
        
        # Validate password strength
        is_valid, message = validate_password(data['password'])
        if not is_valid:
            return jsonify({'error': message}), 400
        
        # Validate email format
        if not validate_email(data['business_email']):
            return jsonify({'error': 'Invalid business email format'}), 400
        
        # Validate phone format
        if not validate_phone(data['business_phone']):
            return jsonify({'error': 'Invalid business phone number format'}), 400
        
        # Check if user already exists with same email AND user_type
        existing_user = User.query.filter_by(
            email=data['business_email'].lower().strip(),
            user_type=UserRole.RECYCLER
        ).first()
        if existing_user:
            return jsonify({
                'error': 'Email already registered as recycler'
            }), 409
        
        # Generate OTP
        otp_code = generate_otp()
        otp_expires = datetime.utcnow() + timedelta(minutes=10)
        
        # Create user
        # Store region in country field and county in city field
        user = User(
            email=data['business_email'].lower().strip(),
            phone=data['business_phone'].strip(),
            full_name=data['contact_person_name'].strip(),
            country=data['region'].strip(),  # Store region in country field
            city=data['county'].strip(),  # Store county in city field
            user_type=UserRole.RECYCLER,
            is_verified=False,  # Must verify email first, then admin verification
            is_active=True,
            verification_status='pending',
            otp_code=otp_code,
            otp_expires=otp_expires
        )
        
        user.set_password(data['password'])
        
        # Add recycler role
        recycler_role = Role.query.filter_by(name='recycler').first()
        if recycler_role:
            user.roles.append(recycler_role)
        
        db.session.add(user)
        db.session.commit()
        
        # Send OTP email
        send_otp_email(user.email, otp_code, user.full_name)
        
        return jsonify({
            'success': True,
            'message': 'Registration successful! Please check your email for OTP verification code.',
            'email': user.email
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'Registration failed: {str(e)}'}), 500

def register_driver():
    """Register new driver user"""
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = [
            'full_name', 'phone', 'email', 'region', 'county', 'password', 'confirm_password'
        ]
        missing_fields = [field for field in required_fields if not data.get(field)]
        
        if missing_fields:
            return jsonify({
                'error': 'Missing required fields',
                'missing_fields': missing_fields
            }), 400
        
        # Validate password confirmation
        if data['password'] != data['confirm_password']:
            return jsonify({'error': 'Passwords do not match'}), 400
        
        # Validate password strength
        is_valid, message = validate_password(data['password'])
        if not is_valid:
            return jsonify({'error': message}), 400
        
        # Validate email format
        if not validate_email(data['email']):
            return jsonify({'error': 'Invalid email format'}), 400
        
        # Validate phone format
        if not validate_phone(data['phone']):
            return jsonify({'error': 'Invalid phone number format'}), 400
        
        # Check if user already exists with same email AND user_type
        existing_user = User.query.filter_by(
            email=data['email'].lower().strip(),
            user_type=UserRole.DRIVER
        ).first()
        if existing_user:
            return jsonify({'error': 'Email already registered as driver'}), 409
        
        # Generate OTP
        otp_code = generate_otp()
        otp_expires = datetime.utcnow() + timedelta(minutes=10)
        
        # Create user
        # Store region in country field and county in city field
        user = User(
            email=data['email'].lower().strip(),
            phone=data['phone'].strip(),
            full_name=data['full_name'].strip(),
            country=data['region'].strip(),  # Store region in country field
            city=data['county'].strip(),  # Store county in city field
            user_type=UserRole.DRIVER,
            is_verified=False,  # Must verify email first, then admin verification
            is_active=True,
            verification_status='pending',
            otp_code=otp_code,
            otp_expires=otp_expires
        )
        
        user.set_password(data['password'])
        
        # Add driver role
        driver_role = Role.query.filter_by(name='driver').first()
        if driver_role:
            user.roles.append(driver_role)
        
        db.session.add(user)
        db.session.commit()
        
        # Send OTP email
        send_otp_email(user.email, otp_code, user.full_name)
        
        return jsonify({
            'success': True,
            'message': 'Registration successful! Please check your email for OTP verification code.',
            'email': user.email
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'Registration failed: {str(e)}'}), 500

