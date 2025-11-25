/**
 * ==========================================
 * WASTE2WEALTH FRONTEND - OTP VERIFICATION
 * ==========================================
 * OTP verification page for email verification
 * ==========================================
 */

import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, RefreshCw } from 'lucide-react';
import { authAPI } from '../../services/api';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const VerifyOTP = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const email = searchParams.get('email') || '';

    const [otp, setOtp] = useState(['', '', '', '', '', '', '']);
    const [loading, setLoading] = useState(false);
    const [resendLoading, setResendLoading] = useState(false);
    const [countdown, setCountdown] = useState(0);

    useEffect(() => {
        if (!email) {
            navigate('/auth/login', { replace: true });
        }
    }, [email, navigate]);

    useEffect(() => {
        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [countdown]);

    const handleOtpChange = (index, value) => {
        if (!/^\d*$/.test(value)) return; // Only allow digits

        const newOtp = [...otp];
        newOtp[index] = value.slice(-1); // Only take last character

        setOtp(newOtp);

        // Auto-focus next input
        if (value && index < 6) {
            const nextInput = document.getElementById(`otp-${index + 1}`);
            if (nextInput) nextInput.focus();
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            const prevInput = document.getElementById(`otp-${index - 1}`);
            if (prevInput) prevInput.focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text').slice(0, 7);
        if (/^\d+$/.test(pastedData)) {
            const newOtp = [...otp];
            for (let i = 0; i < 7 && i < pastedData.length; i++) {
                newOtp[i] = pastedData[i];
            }
            setOtp(newOtp);

            // Focus last filled input
            const lastIndex = Math.min(6, pastedData.length - 1);
            const lastInput = document.getElementById(`otp-${lastIndex}`);
            if (lastInput) lastInput.focus();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const otpCode = otp.join('');
        if (otpCode.length !== 7) {
            toast.error('Please enter the complete 7-digit OTP code');
            return;
        }

        setLoading(true);
        try {
            const result = await authAPI.verifyOTP(email, otpCode);

            if (result.success) {
                toast.success('Email verified successfully! You can now login.');
                navigate('/auth/login', { replace: true });
            } else {
                toast.error(result.error || 'OTP verification failed');
            }
        } catch (error) {
            console.error('OTP verification error:', error);
            toast.error(error.message || 'OTP verification failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleResendOTP = async () => {
        if (countdown > 0) return;

        setResendLoading(true);
        try {
            const result = await authAPI.resendOTP(email);

            if (result.success) {
                toast.success('OTP code has been resent to your email');
                setCountdown(60); // 60 second cooldown
            } else {
                toast.error(result.error || 'Failed to resend OTP');
            }
        } catch (error) {
            console.error('Resend OTP error:', error);
            toast.error(error.message || 'Failed to resend OTP. Please try again.');
        } finally {
            setResendLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-white flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md"
            >
                <div className="text-center mb-8">
                    <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                        <Mail className="h-8 w-8 text-green-600" />
                    </div>
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">Verify Your Email</h1>
                    <p className="text-gray-600">
                        We've sent a 7-digit OTP code to
                    </p>
                    <p className="text-gray-800 font-semibold mt-1">{email}</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <Label htmlFor="otp" className="text-center block mb-4">
                            Enter OTP Code
                        </Label>
                        <div className="flex justify-center gap-2">
                            {otp.map((digit, index) => (
                                <Input
                                    key={index}
                                    id={`otp-${index}`}
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) => handleOtpChange(index, e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(index, e)}
                                    onPaste={handlePaste}
                                    className="w-12 h-14 text-center text-2xl font-bold border-2 focus:border-green-500 focus:ring-green-500"
                                    autoFocus={index === 0}
                                />
                            ))}
                        </div>
                    </div>

                    <Button
                        type="submit"
                        disabled={loading || otp.join('').length !== 7}
                        className="w-full bg-green-600 hover:bg-green-700"
                    >
                        {loading ? 'Verifying...' : 'Verify Email'}
                    </Button>
                </form>

                <div className="mt-6 text-center space-y-4">
                    <button
                        type="button"
                        onClick={handleResendOTP}
                        disabled={resendLoading || countdown > 0}
                        className="text-green-600 hover:text-green-700 font-medium disabled:text-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2 mx-auto"
                    >
                        {resendLoading ? (
                            <>
                                <RefreshCw className="h-4 w-4 animate-spin" />
                                Sending...
                            </>
                        ) : countdown > 0 ? (
                            `Resend OTP in ${countdown}s`
                        ) : (
                            <>
                                <RefreshCw className="h-4 w-4" />
                                Resend OTP
                            </>
                        )}
                    </button>

                    <div className="pt-4 border-t border-gray-200">
                        <Link
                            to="/auth/login"
                            className="text-gray-600 hover:text-gray-800 font-medium flex items-center justify-center gap-2"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to Login
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default VerifyOTP;

