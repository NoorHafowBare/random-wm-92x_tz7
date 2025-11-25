#!/usr/bin/env python3
"""
==========================================
WASTE2WEALTH BACKEND - ADMIN MODULE
==========================================
Admin blueprint registration
==========================================
"""

from flask import Blueprint

admin_bp = Blueprint('admin', __name__)

# Import and register all routes
from .routes import city_council, users, drivers, recyclers

# Register routes with blueprint
admin_bp.add_url_rule('/create-city-council', 'create_city_council', city_council.create_city_council, methods=['POST'])
admin_bp.add_url_rule('/users', 'get_all_users', users.get_all_users, methods=['GET'])
admin_bp.add_url_rule('/users/<user_id>', 'delete_user', users.delete_user, methods=['DELETE'])
admin_bp.add_url_rule('/users/<user_id>', 'update_user', users.update_user, methods=['PUT'])
admin_bp.add_url_rule('/users/<user_id>/activate', 'activate_user', users.activate_user, methods=['POST'])
admin_bp.add_url_rule('/drivers/pending', 'get_pending_drivers', drivers.get_pending_drivers, methods=['GET'])
admin_bp.add_url_rule('/drivers/<driver_id>/verify', 'verify_driver', drivers.verify_driver, methods=['POST'])
admin_bp.add_url_rule('/recyclers/pending', 'get_pending_recyclers', recyclers.get_pending_recyclers, methods=['GET'])
admin_bp.add_url_rule('/recyclers/<recycler_id>/verify', 'verify_recycler', recyclers.verify_recycler, methods=['POST'])

