#!/usr/bin/env python3
"""
Reset Driver Password
====================
Reset the driver password to a known value
"""

import requests
import json

# Configuration
SERVER_URL = 'http://127.0.0.1:5000'
ADMIN_EMAIL = 'wastecontrolsystem@gmail.com'
ADMIN_PASSWORD = 'waste@2018'
DRIVER_EMAIL = 'noorhafowbare@gmail.com'
NEW_PASSWORD = 'password123'

def get_token(identifier, password):
    """Get authentication token"""
    login_url = f'{SERVER_URL}/api/v1/auth/login'
    response = requests.post(login_url, json={'identifier': identifier, 'password': password})
    response.raise_for_status()
    return response.json()['tokens']['access_token']

def reset_driver_password():
    """Reset driver password"""
    print("🔄 Resetting Driver Password...")
    
    try:
        # 1. Get Admin Token
        admin_token = get_token(ADMIN_EMAIL, ADMIN_PASSWORD)
        print(f"✅ Got admin token: {admin_token[:50]}...")
        
        headers = {'Authorization': f'Bearer {admin_token}'}
        
        # 2. Get Driver User ID
        users_url = f'{SERVER_URL}/api/v1/users'
        response = requests.get(users_url, headers=headers)
        response.raise_for_status()
        users_data = response.json()
        
        driver_user = None
        for user in users_data.get('users', []):
            if user['email'] == DRIVER_EMAIL:
                driver_user = user
                break
        
        if not driver_user:
            print(f"❌ Driver user not found: {DRIVER_EMAIL}")
            return
        
        print(f"✅ Found driver user: {driver_user['full_name']} (ID: {driver_user['id']})")
        
        # 3. Reset Password
        reset_url = f'{SERVER_URL}/api/v1/users/{driver_user["id"]}/reset-password'
        reset_data = {
            'new_password': NEW_PASSWORD,
            'force_change': False
        }
        
        response = requests.post(reset_url, json=reset_data, headers=headers)
        response.raise_for_status()
        
        print(f"✅ Driver password reset successfully!")
        print(f"   Email: {DRIVER_EMAIL}")
        print(f"   New Password: {NEW_PASSWORD}")
        
        # 4. Test login with new password
        print("\n🔄 Testing login with new password...")
        driver_token = get_token(DRIVER_EMAIL, NEW_PASSWORD)
        print(f"✅ Login successful with new password!")
        
    except Exception as e:
        print(f"❌ Reset password failed: {e}")
        import traceback
        traceback.print_exc()

if __name__ == '__main__':
    reset_driver_password()
