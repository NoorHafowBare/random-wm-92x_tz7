#!/usr/bin/env python3
"""
==========================================
WASTE2WEALTH BACKEND - ADMIN USER ROUTES
==========================================
Admin user management endpoints
==========================================
"""

from flask import request, jsonify
from models import db, User, UserRole
from auth import user_type_required, get_current_user
from datetime import datetime

@user_type_required('admin')
def get_all_users():
    """Get all users with filtering"""
    try:
        page = request.args.get('page', 1, type=int)
        per_page = min(request.args.get('per_page', 20, type=int), 100)
        user_type = request.args.get('user_type')
        verification_status = request.args.get('verification_status')
        search = request.args.get('search', '').strip()
        
        # Build query
        query = User.query
        
        # Filter by user type (only if provided and not empty)
        if user_type and user_type != 'null' and user_type.strip():
            try:
                user_type_enum = UserRole(user_type)
                query = query.filter(User.user_type == user_type_enum)
            except ValueError:
                return jsonify({'error': 'Invalid user type'}), 400
        
        # Filter by verification status
        if verification_status:
            query = query.filter(User.verification_status == verification_status)
        
        # Search filter (if provided)
        if search:
            search_pattern = f"%{search}%"
            query = query.filter(
                (User.full_name.ilike(search_pattern)) |
                (User.email.ilike(search_pattern)) |
                (User.phone.ilike(search_pattern)) |
                (User.company_name.ilike(search_pattern)) |
                (User.vehicle_registration.ilike(search_pattern))
            )
        
        # Order by creation date
        query = query.order_by(User.created_at.desc())
        
        # Paginate
        pagination = query.paginate(
            page=page,
            per_page=per_page,
            error_out=False
        )
        
        return jsonify({
            'users': [user.to_dict() for user in pagination.items],
            'total': pagination.total,
            'pages': pagination.pages,
            'current_page': page,
            'per_page': per_page
        }), 200
        
    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({'error': f'Failed to get users: {str(e)}'}), 500

@user_type_required('admin')
def delete_user(user_id):
    """Delete a user (Admin only)"""
    try:
        current_user = get_current_user()
        
        # Prevent admin from deleting themselves
        if current_user.id == user_id:
            return jsonify({'error': 'Cannot delete your own account'}), 400
        
        user = User.query.get_or_404(user_id)
        
        # Prevent deleting admin users
        if user.user_type == UserRole.ADMIN:
            return jsonify({'error': 'Cannot delete admin users'}), 403
        
        db.session.delete(user)
        db.session.commit()
        
        return jsonify({
            'message': 'User deleted successfully'
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'Failed to delete user: {str(e)}'}), 500

@user_type_required('admin')
def update_user(user_id):
    """Update user information (Admin only)"""
    try:
        data = request.get_json()
        user = User.query.get_or_404(user_id)
        
        # Prevent modifying admin users (except current admin)
        current_user = get_current_user()
        if user.user_type == UserRole.ADMIN and current_user.id != user_id:
            return jsonify({'error': 'Cannot modify other admin users'}), 403
        
        # Update allowed fields
        updatable_fields = ['full_name', 'phone', 'country', 'city', 'is_active']
        for field in updatable_fields:
            if field in data:
                setattr(user, field, data[field])
        
        # Update driver-specific fields
        if user.user_type == UserRole.DRIVER:
            driver_fields = ['vehicle_type', 'vehicle_registration', 'operation_area']
            for field in driver_fields:
                if field in data:
                    setattr(user, field, data[field])
        
        # Update recycler-specific fields
        if user.user_type == UserRole.RECYCLER:
            recycler_fields = ['company_name', 'registration_number', 'business_address']
            for field in recycler_fields:
                if field in data:
                    setattr(user, field, data[field])
        
        user.updated_at = datetime.utcnow()
        db.session.commit()
        
        return jsonify({
            'message': 'User updated successfully',
            'user': user.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'Failed to update user: {str(e)}'}), 500

@user_type_required('admin')
def activate_user(user_id):
    """Activate or deactivate a user (Admin only)"""
    try:
        data = request.get_json()
        action = data.get('action', 'activate')  # 'activate' or 'deactivate'
        
        user = User.query.get_or_404(user_id)
        
        # Prevent modifying admin users
        if user.user_type == UserRole.ADMIN:
            return jsonify({'error': 'Cannot modify admin users'}), 403
        
        if action == 'activate':
            user.is_active = True
            message = 'User activated successfully'
        else:
            user.is_active = False
            message = 'User deactivated successfully'
        
        user.updated_at = datetime.utcnow()
        db.session.commit()
        
        return jsonify({
            'message': message,
            'user': user.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'Failed to {action} user: {str(e)}'}), 500

