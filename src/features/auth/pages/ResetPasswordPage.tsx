// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate, useSearchParams } from 'react-router-dom';
// import { authV4Api } from '../../../shared/api/authV4';
// import { ROUTES } from '../../../shared/constants';
// import Button from '../../../shared/components/ui/Button';
// import Input from '../../../shared/components/ui/Input';
// import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';

// const ResetPasswordPage: React.FC = () => {
//   const navigate = useNavigate();
//   const [searchParams] = useSearchParams();
//   const token = searchParams.get('token');
  
//   const [formData, setFormData] = useState({
//     password: '',
//     confirmPassword: '',
//   });
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [isSuccess, setIsSuccess] = useState(false);
//   const [errors, setErrors] = useState<Record<string, string>>({});

//   useEffect(() => {
//     if (!token) {
//       navigate(ROUTES.FORGOT_PASSWORD);
//     }
//   }, [token, navigate]);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//     if (errors[name]) {
//       setErrors(prev => ({ ...prev, [name]: '' }));
//     }
//   };

//   const validateForm = () => {
//     const newErrors: Record<string, string> = {};

//     if (!formData.password) {
//       newErrors.password = 'Mật khẩu là bắt buộc';
//     } else if (formData.password.length < 8) {
//       newErrors.password = 'Mật khẩu phải có ít nhất 8 ký tự';
//     }

//     if (!formData.confirmPassword) {
//       newErrors.confirmPassword = 'Xác nhận mật khẩu là bắt buộc';
//     } else if (formData.password !== formData.confirmPassword) {
//       newErrors.confirmPassword = 'Mật khẩu xác nhận không khớp';
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
    
//     if (!validateForm() || !token) return;

//     try {
//       setIsLoading(true);
//       await authV4Api.resetPassword({
//         token,
//         newPassword: formData.password,
//       });
//       setIsSuccess(true);
//     } catch (error: any) {
//       setErrors({ general: error.response?.data?.errors?.[0]?.message || 'Có lỗi xảy ra. Vui lòng thử lại.' });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   if (isSuccess) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-md w-full space-y-8">
//           <div>
//             <div className="mx-auto h-12 w-12 bg-green-600 rounded-lg flex items-center justify-center">
//               <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//               </svg>
//             </div>
//             <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
//               Mật khẩu đã được đặt lại
//             </h2>
//             <p className="mt-2 text-center text-sm text-gray-600">
//               Mật khẩu của bạn đã được đặt lại thành công. Bạn có thể đăng nhập với mật khẩu mới.
//             </p>
//           </div>

//           <div className="text-center">
//             <Link
//               to={ROUTES.LOGIN}
//               className="font-medium text-primary-600 hover:text-primary-500"
//             >
//               Đăng nhập ngay
//             </Link>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-md w-full space-y-8">
//         <div>
//           <div className="mx-auto h-12 w-12 bg-primary-600 rounded-lg flex items-center justify-center">
//             <span className="text-white font-bold text-xl">E</span>
//           </div>
//           <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
//             Đặt lại mật khẩu
//           </h2>
//           <p className="mt-2 text-center text-sm text-gray-600">
//             Nhập mật khẩu mới của bạn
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
//               label="Mật khẩu mới"
//               name="password"
//               type={showPassword ? 'text' : 'password'}
//               value={formData.password}
//               onChange={handleChange}
//               error={errors.password}
//               placeholder="Nhập mật khẩu mới"
//               rightIcon={
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="text-gray-400 hover:text-gray-600"
//                 >
//                   {showPassword ? (
//                     <EyeSlashIcon className="h-5 w-5" />
//                   ) : (
//                     <EyeIcon className="h-5 w-5" />
//                   )}
//                 </button>
//               }
//               required
//             />

//             <Input
//               label="Xác nhận mật khẩu mới"
//               name="confirmPassword"
//               type={showConfirmPassword ? 'text' : 'password'}
//               value={formData.confirmPassword}
//               onChange={handleChange}
//               error={errors.confirmPassword}
//               placeholder="Nhập lại mật khẩu mới"
//               rightIcon={
//                 <button
//                   type="button"
//                   onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                   className="text-gray-400 hover:text-gray-600"
//                 >
//                   {showConfirmPassword ? (
//                     <EyeSlashIcon className="h-5 w-5" />
//                   ) : (
//                     <EyeIcon className="h-5 w-5" />
//                   )}
//                 </button>
//               }
//               required
//             />
//           </div>

//           <div>
//             <Button
//               type="submit"
//               className="w-full"
//               loading={isLoading}
//               disabled={isLoading}
//             >
//               Đặt lại mật khẩu
//             </Button>
//           </div>

//           <div className="text-center">
//             <Link
//               to={ROUTES.LOGIN}
//               className="font-medium text-primary-600 hover:text-primary-500"
//             >
//               Quay lại đăng nhập
//             </Link>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ResetPasswordPage;
