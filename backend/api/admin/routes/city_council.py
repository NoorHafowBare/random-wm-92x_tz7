#!/usr/bin/env python3
"""
==========================================
WASTE2WEALTH BACKEND - CITY COUNCIL ROUTES
==========================================
City council user management endpoints
==========================================
"""

from flask import request, jsonify
from models import db, User, Role, UserRole
from auth import user_type_required, get_current_user

@user_type_required('admin')
def create_city_council():
    """Create a new city council user"""
    try:
        data = request.get_json()
        current_user = get_current_user()
        
        # Validate required fields
        required_fields = ['email', 'full_name', 'phone', 'password', 'country']
        missing_fields = [field for field in required_fields if not data.get(field)]
        
        if missing_fields:
            return jsonify({
                'error': 'Missing required fields',
                'missing_fields': missing_fields
            }), 400
        
        # Check if city council already exists with this email
        existing_user = User.query.filter_by(
            email=data['email'].lower().strip(),
            user_type=UserRole.CITY_COUNCIL
        ).first()
        
        if existing_user:
            return jsonify({'error': 'City council user already exists with this email'}), 409
        
        # Create city council user
        city_council = User(
            email=data['email'].lower().strip(),
            phone=data['phone'].strip(),
            full_name=data['full_name'].strip(),
            country=data.get('country', 'Kenya').strip(),
            city=data.get('city', 'Nairobi').strip(),
            user_type=UserRole.CITY_COUNCIL,
            is_verified=True,
            is_active=True,
            verification_status='approved'
        )
        
        city_council.set_password(data['password'])
        
        # Add city council role
        city_council_role = Role.query.filter_by(name='city_council').first()
        if city_council_role:
            city_council.roles.append(city_council_role)
        
        db.session.add(city_council)
        db.session.commit()
        
        return jsonify({
            'message': 'City council user created successfully',
            'user': city_council.to_dict()
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'Failed to create city council: {str(e)}'}), 500

