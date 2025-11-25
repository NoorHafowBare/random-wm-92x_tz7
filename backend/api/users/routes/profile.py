#!/usr/bin/env python3
"""
==========================================
WASTE2WEALTH BACKEND - PROFILE ROUTES
==========================================
User profile management endpoints
==========================================
"""

from flask import request, jsonify
from models import db, User, UserRole
from auth import login_required, get_current_user
from datetime import datetime

def get_current_user_profile():
    """Get current user profile"""
    try:
        user = get_current_user()
        return jsonify({
            'user': user.to_dict(),
            'message': 'Success'
        }), 200
    except Exception as e:
        return jsonify({'error': f'Failed to get profile: {str(e)}'}), 500

@login_required
def update_current_user_profile():
    """Update current user profile with verification details"""
    try:
        user = get_current_user()
        data = request.get_json()
        
        # Update basic fields
        updatable_fields = ['full_name', 'phone', 'country', 'city']
        for field in updatable_fields:
            if field in data:
                setattr(user, field, data[field])
        
        # Update driver-specific fields
        if user.user_type == UserRole.DRIVER:
            driver_fields = [
                'vehicle_type', 'vehicle_registration', 'operation_area',
                'driving_license_doc', 'vehicle_registration_doc',
                'vehicle_insurance_doc', 'photo_id_doc', 'profile_photo'
            ]
            for field in driver_fields:
                if field in data:
                    setattr(user, field, data[field])
            
            # If driver is updating verification fields, set status to pending
            if any(field in data for field in ['vehicle_type', 'vehicle_registration', 'operation_area', 'driving_license_doc', 'vehicle_registration_doc', 'vehicle_insurance_doc', 'photo_id_doc', 'profile_photo']):
                if user.verification_status != 'approved':
                    user.verification_status = 'pending'
        
        # Update recycler-specific fields
        if user.user_type == UserRole.RECYCLER:
            recycler_fields = [
                'company_name', 'registration_number', 'business_address',
                'waste_types_accepted', 'business_registration_doc',
                'tax_compliance_doc', 'environmental_permits_doc'
            ]
            for field in recycler_fields:
                if field in data:
                    setattr(user, field, data[field])
            
            # If recycler is updating verification fields, set status to pending
            if any(field in data for field in ['company_name', 'registration_number', 'business_address', 'waste_types_accepted', 'business_registration_doc', 'tax_compliance_doc', 'environmental_permits_doc']):
                if user.verification_status != 'approved':
                    user.verification_status = 'pending'
        
        user.updated_at = datetime.utcnow()
        db.session.commit()
        
        return jsonify({
            'user': user.to_dict(),
            'message': 'Profile updated successfully'
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'Profile update failed: {str(e)}'}), 500

