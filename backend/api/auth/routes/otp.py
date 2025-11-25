#!/usr/bin/env python3
"""
==========================================
WASTE2WEALTH BACKEND - OTP ROUTES
==========================================
OTP verification endpoints
==========================================
"""

from flask import request, jsonify
from models import db, User
from services.email_service import generate_otp, send_otp_email
from datetime import datetime, timedelta

def verify_otp():
    """Verify OTP code for email verification"""
    try:
        data = request.get_json()
        
        if not data.get('email') or not data.get('otp_code'):
            return jsonify({
                'error': 'Missing required fields',
                'message': 'Email and OTP code are required'
            }), 400
        
        email = data['email'].lower().strip()
        otp_code = data['otp_code'].strip()
        
        # Find user by email
        user = User.query.filter_by(email=email).first()
        
        if not user:
            return jsonify({
                'error': 'User not found',
                'message': 'No account found with this email'
            }), 404
        
        # Check if OTP exists and matches
        if not user.otp_code or user.otp_code != otp_code:
            return jsonify({
                'error': 'Invalid OTP',
                'message': 'The OTP code you entered is incorrect'
            }), 400
        
        # Check if OTP has expired
        if user.otp_expires and datetime.utcnow() > user.otp_expires:
            return jsonify({
                'error': 'OTP expired',
                'message': 'The OTP code has expired. Please request a new one.'
            }), 400
        
        # Verify user email
        user.is_verified = True
        user.otp_code = None
        user.otp_expires = None
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Email verified successfully! You can now login.',
            'email': user.email
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'OTP verification failed: {str(e)}'}), 500

def resend_otp():
    """Resend OTP code to user's email"""
    try:
        data = request.get_json()
        
        if not data.get('email'):
            return jsonify({
                'error': 'Missing required fields',
                'message': 'Email is required'
            }), 400
        
        email = data['email'].lower().strip()
        
        # Find user by email
        user = User.query.filter_by(email=email).first()
        
        if not user:
            return jsonify({
                'error': 'User not found',
                'message': 'No account found with this email'
            }), 404
        
        if user.is_verified:
            return jsonify({
                'error': 'Already verified',
                'message': 'This email is already verified'
            }), 400
        
        # Generate new OTP
        otp_code = generate_otp()
        otp_expires = datetime.utcnow() + timedelta(minutes=10)
        
        user.otp_code = otp_code
        user.otp_expires = otp_expires
        db.session.commit()
        
        # Send OTP email
        send_otp_email(user.email, otp_code, user.full_name)
        
        return jsonify({
            'success': True,
            'message': 'OTP code has been resent to your email'
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'Failed to resend OTP: {str(e)}'}), 500

