#!/usr/bin/env python3
"""
==========================================
WASTE2WEALTH BACKEND - RECYCLER VERIFICATION ROUTES
==========================================
Recycler verification endpoints
==========================================
"""

from flask import request, jsonify
from models import db, User, UserRole
from auth import user_type_required
from datetime import datetime

@user_type_required('admin')
def get_pending_recyclers():
    """Get all pending recycler verifications"""
    try:
        recyclers = User.query.filter_by(
            user_type=UserRole.RECYCLER,
            verification_status='pending'
        ).order_by(User.created_at.desc()).all()
        
        return jsonify({
            'recyclers': [recycler.to_dict() for recycler in recyclers],
            'count': len(recyclers)
        }), 200
        
    except Exception as e:
        return jsonify({'error': f'Failed to get pending recyclers: {str(e)}'}), 500

@user_type_required('admin')
def verify_recycler(recycler_id):
    """Approve or reject recycler verification"""
    try:
        data = request.get_json()
        action = data.get('action')  # 'approve' or 'reject'
        notes = data.get('notes', '')
        
        if action not in ['approve', 'reject']:
            return jsonify({'error': 'Action must be "approve" or "reject"'}), 400
        
        recycler = User.query.filter_by(
            id=recycler_id,
            user_type=UserRole.RECYCLER
        ).first_or_404()
        
        if action == 'approve':
            recycler.verification_status = 'approved'
            recycler.is_verified = True
            recycler.is_active = True
        else:
            recycler.verification_status = 'rejected'
            recycler.is_verified = False
        
        recycler.verification_notes = notes
        recycler.updated_at = datetime.utcnow()
        
        db.session.commit()
        
        return jsonify({
            'message': f'Recycler {action}d successfully',
            'recycler': recycler.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'Failed to verify recycler: {str(e)}'}), 500

