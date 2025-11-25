#!/usr/bin/env python3
"""
Check Users
===========
Check what users exist and their status
"""

import requests
import json

# Configuration
SERVER_URL = 'http://127.0.0.1:5000'
ADMIN_EMAIL = 'wastecontrolsystem@gmail.com'
ADMIN_PASSWORD = 'waste@2018'

def get_token(identifier, password):
    """Get authentication token"""
    login_url = f'{SERVER_URL}/api/v1/auth/login'
    response = requests.post(login_url, json={'identifier': identifier, 'password': password})
    response.raise_for_status()
    return response.json()['tokens']['access_token']

def check_users():
    """Check all users"""
    print("🔄 Checking Users...")
    
    try:
        # 1. Get Admin Token
        admin_token = get_token(ADMIN_EMAIL, ADMIN_PASSWORD)
        print(f"✅ Got admin token: {admin_token[:50]}...")
        
        headers = {'Authorization': f'Bearer {admin_token}'}
        
        # 2. Get All Users
        users_url = f'{SERVER_URL}/api/v1/users'
        response = requests.get(users_url, headers=headers)
        response.raise_for_status()
        users_data = response.json()
        
        print(f"✅ Found {len(users_data.get('users', []))} users:")
        
        for user in users_data.get('users', []):
            print(f"\n👤 User: {user['full_name']}")
            print(f"   Email: {user['email']}")
            print(f"   Type: {user['user_type']}")
            print(f"   Active: {user['is_active']}")
            print(f"   Verified: {user['is_verified']}")
            print(f"   Last Login: {user.get('last_login', 'Never')}")
        
        # 3. Test driver login with different passwords
        print("\n🔄 Testing driver login...")
        driver_email = 'noorhafowbare@gmail.com'
        test_passwords = ['password', 'waste@2018', '123456', 'admin', 'driver']
        
        for password in test_passwords:
            try:
                print(f"   Testing password: {password}")
                driver_token = get_token(driver_email, password)
                print(f"   ✅ SUCCESS! Driver login works with password: {password}")
                break
            except:
                print(f"   ❌ Failed with password: {password}")
        
    except Exception as e:
        print(f"❌ Check users failed: {e}")
        import traceback
        traceback.print_exc()

if __name__ == '__main__':
    check_users()
