#!/usr/bin/env python3
"""
Create Test Pickup
==================
Create a test pickup for testing driver assignment
"""

import requests
import json

# Configuration
SERVER_URL = 'http://127.0.0.1:5000'
ADMIN_EMAIL = 'wastecontrolsystem@gmail.com'
ADMIN_PASSWORD = 'waste@2018'
HOUSEHOLD_EMAIL = 'noorhafowbare396@gmail.com'

def get_token(identifier, password):
    """Get authentication token"""
    login_url = f'{SERVER_URL}/api/v1/auth/login'
    response = requests.post(login_url, json={'identifier': identifier, 'password': password})
    response.raise_for_status()
    return response.json()['tokens']['access_token']

def create_test_pickup():
    """Create a test pickup"""
    print("🔄 Creating Test Pickup...")
    
    try:
        # 1. Get Admin Token (to create pickup on behalf of household)
        admin_token = get_token(ADMIN_EMAIL, ADMIN_PASSWORD)
        print(f"✅ Got admin token: {admin_token[:50]}...")
        
        headers = {'Authorization': f'Bearer {admin_token}'}
        
        # 2. Create Test Pickup
        print("\n🔄 Creating test pickup...")
        pickup_data = {
            "customer_id": "37cb81c3-c745-4f04-9250-90b0fbf30388",  # Household user ID
            "pickup_address": "123 Test Street, Nairobi, Kenya",
            "waste_types": "organic",
            "quantity_numeric": 5,
            "quantity_unit": "kg",
            "preferred_date": "2025-09-23",
            "preferred_time": "10:00",
            "special_instructions": "Test pickup for driver assignment",
            "contact_phone": "254743789242",
            "contact_email": "noorhafowbare396@gmail.com"
        }
        
        pickup_url = f'{SERVER_URL}/api/v1/pickups'
        response = requests.post(pickup_url, json=pickup_data, headers=headers)
        response.raise_for_status()
        pickup = response.json()
        
        print(f"✅ Test pickup created: {pickup}")
        print(f"   Response: {json.dumps(pickup, indent=2)}")
        
        # 3. Verify pickup was created
        print("\n🔄 Verifying pickup creation...")
        response = requests.get(pickup_url, headers=headers)
        response.raise_for_status()
        pickups = response.json()
        
        print(f"✅ Pickups found: {len(pickups.get('pickups', []))}")
        
        print("\n🎉 Test pickup created successfully!")
        print("\n📋 Next Steps:")
        print("1. Go to Admin Dashboard → Driver Assignment")
        print("2. You should now see the test pickup in 'Pending Pickups'")
        print("3. Assign the driver to the pickup")
        print("4. Test the complete workflow")
        
    except Exception as e:
        print(f"❌ Test pickup creation failed: {e}")
        import traceback
        traceback.print_exc()

if __name__ == '__main__':
    create_test_pickup()
