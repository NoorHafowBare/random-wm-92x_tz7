#!/usr/bin/env python3
"""
==========================================
WASTE2WEALTH BACKEND - SIMPLIFIED MODELS
==========================================
SQLAlchemy models for the Waste2Wealth platform
Only authentication and user management with 4 roles
==========================================
"""

from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime
import uuid
from enum import Enum

db = SQLAlchemy()

# ===== ENUMS =====

class UserRole(Enum):
    HOUSEHOLD = "household"
    RECYCLER = "recycler" 
    CITY_COUNCIL = "city_council"
    DRIVER = "driver"
    ADMIN = "admin"

# ===== ASSOCIATION TABLES =====

# For many-to-many relationships
user_roles = db.Table('user_roles',
    db.Column('user_id', db.String(36), db.ForeignKey('users.id'), primary_key=True),
    db.Column('role_id', db.Integer, db.ForeignKey('roles.id'), primary_key=True)
)

# ===== MODELS =====

class Role(db.Model):
    """User roles for role-based access control"""
    __tablename__ = 'roles'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(50), unique=True, nullable=False)
    description = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def __repr__(self):
        return f'<Role {self.name}>'
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'description': self.description,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

class User(db.Model):
    """User model with role-based access control"""
    __tablename__ = 'users'
    
    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    
    # Basic information
    email = db.Column(db.String(120), nullable=False, index=True)  # Removed unique - same email can be used for different roles
    password_hash = db.Column(db.String(255), nullable=False)
    full_name = db.Column(db.String(100), nullable=False)
    phone = db.Column(db.String(20))
    country = db.Column(db.String(100))
    city = db.Column(db.String(100))
    
    # Driver-specific fields (for verification)
    vehicle_type = db.Column(db.String(50))
    vehicle_registration = db.Column(db.String(50))
    operation_area = db.Column(db.String(200))
    driving_license_doc = db.Column(db.String(500))  # File path/URL
    vehicle_registration_doc = db.Column(db.String(500))
    vehicle_insurance_doc = db.Column(db.String(500))
    photo_id_doc = db.Column(db.String(500))
    profile_photo = db.Column(db.String(500))
    
    # Recycler-specific fields (for verification)
    company_name = db.Column(db.String(200))
    registration_number = db.Column(db.String(100))
    business_address = db.Column(db.Text)
    waste_types_accepted = db.Column(db.Text)  # JSON array
    business_registration_doc = db.Column(db.String(500))
    tax_compliance_doc = db.Column(db.String(500))
    environmental_permits_doc = db.Column(db.String(500))
    
    # Verification fields
    verification_status = db.Column(db.String(20), default='pending')  # pending, approved, rejected
    verification_notes = db.Column(db.Text)
    
    # User type and roles
    user_type = db.Column(db.Enum(UserRole), nullable=False, default=UserRole.HOUSEHOLD)
    roles = db.relationship('Role', secondary=user_roles, backref='users')
    
    # Account status
    is_active = db.Column(db.Boolean, default=True)
    is_verified = db.Column(db.Boolean, default=False)
    must_change_password = db.Column(db.Boolean, default=False)
    email_verification_token = db.Column(db.String(255))
    password_reset_token = db.Column(db.String(255))
    password_reset_expires = db.Column(db.DateTime)
    
    # OTP fields for email verification
    otp_code = db.Column(db.String(7))  # 7-digit OTP
    otp_expires = db.Column(db.DateTime)  # OTP expiration time
    
    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    last_login = db.Column(db.DateTime)
    
    def __repr__(self):
        return f'<User {self.email} - {self.user_type.value}>'
    
    def set_password(self, password):
        """Hash and set password"""
        self.password_hash = generate_password_hash(password)
    
    def check_password(self, password):
        """Check password against hash"""
        return check_password_hash(self.password_hash, password)
    
    def to_dict(self):
        """Convert to dictionary for JSON serialization"""
        data = {
            'id': self.id,
            'email': self.email,
            'full_name': self.full_name,
            'phone': self.phone,
            'country': self.country,
            'city': self.city,
            'user_type': self.user_type.value,
            'is_active': self.is_active,
            'is_verified': self.is_verified,
            'must_change_password': self.must_change_password,
            'verification_status': self.verification_status,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None,
            'last_login': self.last_login.isoformat() if self.last_login else None,
            'roles': [role.name for role in self.roles]
        }
        
        # Add driver-specific fields
        if self.user_type == UserRole.DRIVER:
            data.update({
                'vehicle_type': self.vehicle_type,
                'vehicle_registration': self.vehicle_registration,
                'operation_area': self.operation_area,
                'profile_photo': self.profile_photo
            })
        
        # Add recycler-specific fields
        if self.user_type == UserRole.RECYCLER:
            data.update({
                'company_name': self.company_name,
                'registration_number': self.registration_number,
                'business_address': self.business_address,
                'waste_types_accepted': self.waste_types_accepted
            })
        
        return data

# ===== UTILITY FUNCTIONS =====

def init_db():
    """Initialize database tables and create default roles"""
    db.create_all()
    
    # Create default roles if they don't exist
    default_roles = [
        {'name': 'household', 'description': 'Household user role'},
        {'name': 'recycler', 'description': 'Recycler user role'},
        {'name': 'city_council', 'description': 'City Council user role'},
        {'name': 'driver', 'description': 'Driver user role'},
        {'name': 'admin', 'description': 'Administrator role'}
    ]
    
    # Create unique constraint on (email, user_type) instead of just email
    # This allows same email for different roles
    try:
        from sqlalchemy import Index
        # Drop old unique constraint if exists (manual migration needed)
        # For now, we'll handle uniqueness in application logic
    except:
        pass
    
    for role_data in default_roles:
        role = Role.query.filter_by(name=role_data['name']).first()
        if not role:
            role = Role(name=role_data['name'], description=role_data['description'])
            db.session.add(role)
    
    db.session.commit()
    print("✅ Database tables created successfully")
    print("✅ Default roles initialized")

if __name__ == '__main__':
    from app import create_app
    app = create_app()
    with app.app_context():
        init_db()
        print("🎉 Database initialization complete!")
