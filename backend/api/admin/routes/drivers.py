#!/usr/bin/env python3
"""
==========================================
WASTE2WEALTH BACKEND - DRIVER VERIFICATION ROUTES
==========================================
Driver verification endpoints
==========================================
"""

from flask import request, jsonify
from models import db, User, UserRole
from auth import user_type_required
from datetime import datetime

@user_type_required('admin')
def get_pending_drivers():
    """Get all pending driver verifications"""
    try:
        drivers = User.query.filter_by(
            user_type=UserRole.DRIVER,
            verification_status='pending'
        ).order_by(User.created_at.desc()).all()
        
        return jsonify({
            'drivers': [driver.to_dict() for driver in drivers],
            'count': len(drivers)
        }), 200
        
    except Exception as e:
        return jsonify({'error': f'Failed to get pending drivers: {str(e)}'}), 500

@user_type_required('admin')
def verify_driver(driver_id):
    """Approve or reject driver verification"""
    try:
        data = request.get_json()
        action = data.get('action')  # 'approve' or 'reject'
        notes = data.get('notes', '')
        
        if action not in ['approve', 'reject']:
            return jsonify({'error': 'Action must be "approve" or "reject"'}), 400
        
        driver = User.query.filter_by(
            id=driver_id,
            user_type=UserRole.DRIVER
        ).first_or_404()
        
        if action == 'approve':
            driver.verification_status = 'approved'
            driver.is_verified = True
            driver.is_active = True
        else:
            driver.verification_status = 'rejected'
            driver.is_verified = False
        
        driver.verification_notes = notes
        driver.updated_at = datetime.utcnow()
        
        db.session.commit()
        
        return jsonify({
            'message': f'Driver {action}d successfully',
            'driver': driver.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'Failed to verify driver: {str(e)}'}), 500

