// import React, { useState, useEffect } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { useAuth } from '../../../shared/hooks/useAuth';
// import { ROUTES } from '../../../shared/constants';
// import Button from '../../../shared/components/ui/Button';
// import Input from '../../../shared/components/ui/Input';

// const OTPVerificationPage: React.FC = () => {
//   const { verifyOTP, resendOTP, isLoading } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();
  
//   const [otpCode, setOtpCode] = useState('');
//   const [errors, setErrors] = useState<Record<string, string>>({});
//   const [countdown, setCountdown] = useState(0);
//   const [otpToken, setOtpToken] = useState<string>('');

//   useEffect(() => {
//     // Get OTP token from localStorage or location state
//     const token = localStorage.getItem('otp_token') || location.state?.otpToken;
//     if (!token) {
//       navigate(ROUTES.REGISTER);
//       return;
//     }
//     setOtpToken(token);
    
//     // Start countdown for resend
//     setCountdown(60);
//     const timer = setInterval(() => {
//       setCountdown(prev => {
//         if (prev <= 1) {
//           clearInterval(timer);
//           return 0;
//         }
//         return prev - 1;
//       });
//     }, 1000);

//     return () => clearInterval(timer);
//   }, [navigate, location.state]);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value.replace(/\D/g, '').slice(0, 6); // Only numbers, max 6 digits
//     setOtpCode(value);
//     if (errors.otp) {
//       setErrors(prev => ({ ...prev, otp: '' }));
//     }
//   };

//   const validateForm = () => {
//     const newErrors: Record<string, string> = {};

//     if (!otpCode) {
//       newErrors.otp = 'Mã OTP là bắt buộc';
//     } else if (otpCode.length !== 6) {
//       newErrors.otp = 'Mã OTP phải có 6 chữ số';
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
    
//     if (!validateForm()) return;

//     try {
//       await verifyOTP(otpToken, otpCode);
//       navigate(ROUTES.HOME);
//     } catch (error: any) {
//       setErrors({ general: error.message || 'Xác thực OTP thất bại' });
//     }
//   };

//   const handleResendOTP = async () => {
//     try {
//       const newToken = await resendOTP(otpToken);
//       setOtpToken(newToken);
//       setCountdown(60);
//       setErrors({});
      
//       // Start countdown again
//       const timer = setInterval(() => {
//         setCountdown(prev => {
//           if (prev <= 1) {
//             clearInterval(timer);
//             return 0;
//           }
//           return prev - 1;
//         });
//       }, 1000);
//     } catch (error: any) {
//       setErrors({ general: error.message || 'Gửi lại OTP thất bại' });
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-md w-full space-y-8">
//         <div>
//           <div className="mx-auto h-12 w-12 bg-primary-600 rounded-lg flex items-center justify-center">
//             <span className="text-white font-bold text-xl">E</span>
//           </div>
//           <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
//             Xác thực OTP
//           </h2>
//           <p className="mt-2 text-center text-sm text-gray-600">
//             Nhập mã OTP đã được gửi đến email của bạn
//           </p>
//         </div>

//         <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
//           {errors.general && (
//             <div className="rounded-md bg-red-50 p-4">
//               <div className="text-sm text-red-700">{errors.general}</div>
//             </div>
//           )}

//           <div className="space-y-4">
//             <Input
//               label="Mã OTP"
//               name="otp"
//               type="text"
//               value={otpCode}
//               onChange={handleChange}
//               error={errors.otp}
//               placeholder="Nhập 6 chữ số OTP"
//               maxLength={6}
//               required
//             />
//           </div>

//           <div>
//             <Button
//               type="submit"
//               className="w-full"
//               loading={isLoading}
//               disabled={isLoading || otpCode.length !== 6}
//             >
//               Xác thực OTP
//             </Button>
//           </div>

//           <div className="text-center">
//             <p className="text-sm text-gray-600">
//               Không nhận được mã?{' '}
//               {countdown > 0 ? (
//                 <span className="text-gray-400">
//                   Gửi lại sau {countdown}s
//                 </span>
//               ) : (
//                 <button
//                   type="button"
//                   onClick={handleResendOTP}
//                   className="font-medium text-primary-600 hover:text-primary-500"
//                   disabled={isLoading}
//                 >
//                   Gửi lại OTP
//                 </button>
//               )}
//             </p>
//           </div>

//           <div className="text-center">
//             <button
//               type="button"
//               onClick={() => navigate(ROUTES.REGISTER)}
//               className="text-sm text-gray-600 hover:text-gray-500"
//             >
//               Quay lại đăng ký
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default OTPVerificationPage;
