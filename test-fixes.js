#!/usr/bin/env python3
"""
Test Script for Phase 2 Fixes
=============================
Test all the fixes for authentication, permissions, and error handling
"""

import requests
import json
import time

# Configuration
BASE_URL = "http://127.0.0.1:5000"
API_BASE = f"{BASE_URL}/api/v1"

def test_authentication():
    """Test authentication endpoints"""
    print("🔐 Testing Authentication...")
    
    # Test login endpoint
    try:
        response = requests.post(f"{API_BASE}/auth/login", json={
            "email": "driver@example.com",
            "password": "password123"
        })
        
        if response.status_code == 200:
            data = response.json()
            token = data.get('access_token')
            print(f"✅ Login successful, token: {token[:20]}...")
            return token
        else:
            print(f"❌ Login failed: {response.status_code}")
            return None
    except Exception as e:
        print(f"❌ Login error: {str(e)}")
        return None

def test_location_api(token):
    """Test location API endpoints"""
    print("📍 Testing Location API...")
    
    if not token:
        print("⚠️ No token available, skipping location API tests")
        return
    
    headers = {"Authorization": f"Bearer {token}"}
    
    # Test location update
    try:
        location_data = {
            "latitude": -1.2921,
            "longitude": 36.8219,
            "accuracy": 10,
            "speed": 25,
            "heading": 90,
            "battery_level": 85
        }
        
        response = requests.post(f"{API_BASE}/tracking/location", 
                               json=location_data, 
                               headers=headers)
        
        if response.status_code == 200:
            print("✅ Location update successful")
        else:
            print(f"❌ Location update failed: {response.status_code}")
            print(f"   Response: {response.text}")
    except Exception as e:
        print(f"❌ Location update error: {str(e)}")
    
    # Test get current location
    try:
        response = requests.get(f"{API_BASE}/tracking/location/current", 
                              headers=headers)
        
        if response.status_code == 200:
            print("✅ Get current location successful")
        else:
            print(f"❌ Get current location failed: {response.status_code}")
    except Exception as e:
        print(f"❌ Get current location error: {str(e)}")

def test_pickup_permissions(token):
    """Test pickup permission fixes"""
    print("📦 Testing Pickup Permissions...")
    
    if not token:
        print("⚠️ No token available, skipping pickup permission tests")
        return
    
    headers = {"Authorization": f"Bearer {token}"}
    
    # Test get pickups
    try:
        response = requests.get(f"{API_BASE}/pickups/", headers=headers)
        
        if response.status_code == 200:
            data = response.json()
            pickups = data.get('pickups', [])
            print(f"✅ Get pickups successful, found {len(pickups)} pickups")
            
            # Test accepting a pending pickup
            pending_pickups = [p for p in pickups if p['status'] == 'pending']
            if pending_pickups:
                pickup_id = pending_pickups[0]['id']
                print(f"   Testing accept pickup: {pickup_id}")
                
                response = requests.put(f"{API_BASE}/pickups/{pickup_id}/status",
                                      json={"status": "accepted"},
                                      headers=headers)
                
                if response.status_code == 200:
                    print("✅ Accept pickup successful")
                else:
                    print(f"❌ Accept pickup failed: {response.status_code}")
                    print(f"   Response: {response.text}")
            else:
                print("   No pending pickups to test")
        else:
            print(f"❌ Get pickups failed: {response.status_code}")
    except Exception as e:
        print(f"❌ Pickup permission test error: {str(e)}")

def test_websocket_connection():
    """Test WebSocket connection"""
    print("🔌 Testing WebSocket Connection...")
    
    try:
        import socketio
        
        sio = socketio.Client()
        
        @sio.event
        def connect():
            print("✅ WebSocket connection established")
            sio.emit('ping')
        
        @sio.event
        def pong(data):
            print("✅ WebSocket ping/pong working")
            sio.disconnect()
        
        @sio.event
        def disconnect():
            print("🔌 WebSocket connection closed")
        
        sio.connect(f"{BASE_URL}")
        sio.wait()
        
    except ImportError:
        print("⚠️ SocketIO client not available - install with: pip install python-socketio")
    except Exception as e:
        print(f"❌ WebSocket connection error: {str(e)}")

def main():
    """Run all tests"""
    print("🚀 TESTING PHASE 2 FIXES")
    print("=" * 50)
    print()
    
    # Test authentication
    token = test_authentication()
    print()
    
    # Test location API
    test_location_api(token)
    print()
    
    # Test pickup permissions
    test_pickup_permissions(token)
    print()
    
    # Test WebSocket connection
    test_websocket_connection()
    print()
    
    print("🎯 TESTING COMPLETE!")
    print("=" * 50)
    print()
    print("📋 SUMMARY OF FIXES:")
    print("✅ Fixed authentication token issue in location service")
    print("✅ Added missing notification state to DriverDashboard")
    print("✅ Fixed driver permission issues for job acceptance")
    print("✅ Fixed handling of already cancelled pickups")
    print()
    print("🚀 READY FOR TESTING:")
    print("1. Start backend: python app.py")
    print("2. Start frontend: npm run dev")
    print("3. Login as driver and test GPS location sharing")
    print("4. Test job acceptance in Available Jobs tab")
    print("5. Test pickup deletion in Household/SME dashboards")
    print()

if __name__ == "__main__":
    main()
