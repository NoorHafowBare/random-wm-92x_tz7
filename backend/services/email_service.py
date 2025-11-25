#!/usr/bin/env python3
"""
==========================================
WASTE2WEALTH BACKEND - EMAIL SERVICE
==========================================
Email service for sending OTP and notifications
==========================================
"""

from flask_mail import Mail, Message
from flask import current_app
from datetime import datetime, timedelta
import random
import os

mail = Mail()

def init_mail(app):
    """Initialize Flask-Mail with app configuration"""
    app.config['MAIL_SERVER'] = os.getenv('MAIL_SERVER', 'smtp.gmail.com')
    app.config['MAIL_PORT'] = int(os.getenv('MAIL_PORT', 587))
    app.config['MAIL_USE_TLS'] = os.getenv('MAIL_USE_TLS', 'True').lower() == 'true'
    app.config['MAIL_USE_SSL'] = os.getenv('MAIL_USE_SSL', 'False').lower() == 'true'
    app.config['MAIL_USERNAME'] = os.getenv('MAIL_USERNAME', '')
    app.config['MAIL_PASSWORD'] = os.getenv('MAIL_PASSWORD', '')
    app.config['MAIL_DEFAULT_SENDER'] = os.getenv('MAIL_DEFAULT_SENDER', 'noreply@waste2wealth.com')
    
    mail.init_app(app)
    print("✅ Email service initialized")

def generate_otp():
    """Generate a 7-digit OTP"""
    return str(random.randint(1000000, 9999999))

def send_otp_email(email, otp_code, user_name=None):
    """Send OTP email to user"""
    try:
        subject = "Verify Your Email - Waste2Wealth"
        
        html_body = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <style>
                body {{
                    font-family: Arial, sans-serif;
                    line-height: 1.6;
                    color: #333;
                }}
                .container {{
                    max-width: 600px;
                    margin: 0 auto;
                    padding: 20px;
                    background-color: #f9f9f9;
                }}
                .header {{
                    background-color: #10b981;
                    color: white;
                    padding: 20px;
                    text-align: center;
                    border-radius: 5px 5px 0 0;
                }}
                .content {{
                    background-color: white;
                    padding: 30px;
                    border-radius: 0 0 5px 5px;
                }}
                .otp-code {{
                    font-size: 32px;
                    font-weight: bold;
                    color: #10b981;
                    text-align: center;
                    padding: 20px;
                    background-color: #f0fdf4;
                    border-radius: 5px;
                    margin: 20px 0;
                    letter-spacing: 5px;
                }}
                .footer {{
                    text-align: center;
                    margin-top: 20px;
                    color: #666;
                    font-size: 12px;
                }}
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🌍 Waste2Wealth</h1>
                </div>
                <div class="content">
                    <h2>Email Verification</h2>
                    <p>Hello{' ' + user_name if user_name else ''},</p>
                    <p>Thank you for registering with Waste2Wealth! Please use the following OTP code to verify your email address:</p>
                    
                    <div class="otp-code">{otp_code}</div>
                    
                    <p>This code will expire in 10 minutes. If you didn't create an account, please ignore this email.</p>
                    
                    <p>Best regards,<br>The Waste2Wealth Team</p>
                </div>
                <div class="footer">
                    <p>© 2024 Waste2Wealth. All rights reserved.</p>
                </div>
            </div>
        </body>
        </html>
        """
        
        text_body = f"""
        Waste2Wealth - Email Verification
        
        Hello{' ' + user_name if user_name else ''},
        
        Thank you for registering with Waste2Wealth! Please use the following OTP code to verify your email address:
        
        OTP Code: {otp_code}
        
        This code will expire in 10 minutes. If you didn't create an account, please ignore this email.
        
        Best regards,
        The Waste2Wealth Team
        """
        
        msg = Message(
            subject=subject,
            recipients=[email],
            html=html_body,
            body=text_body
        )
        
        mail.send(msg)
        print(f"✅ OTP email sent to {email}")
        return True
        
    except Exception as e:
        print(f"❌ Error sending OTP email: {str(e)}")
        return False

