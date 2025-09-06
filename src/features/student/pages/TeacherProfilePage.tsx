import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { teachersApi } from '../../../shared/api';
import { Card, CardContent, CardHeader } from '../../../shared/components/ui/Card';
import Button from '../../../shared/components/ui/Button';
import { formatCurrency, getInitials } from '../../../shared/utils';
import { 
  StarIcon,
  ClockIcon,
  CurrencyDollarIcon,
  CheckCircleIcon,
  CalendarIcon
} from '@heroicons/react/24/outline';

const TeacherProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const teacherId = parseInt(id || '0');

  const { data: teacher, isLoading: teacherLoading } = useQuery({
    queryKey: ['teacher', teacherId],
    queryFn: () => teachersApi.getTeacher(teacherId),
    enabled: !!teacherId,
  });

  // The teacher API now returns offerings, certificates, and reviews directly
  // No need for separate API calls

  if (teacherLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0052a3]"></div>
        </div>
      </div>
    );
  }

  if (!teacher) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900">Không tìm thấy giáo viên</h2>
          <p className="text-gray-600 mt-2">Giáo viên này không tồn tại hoặc đã bị xóa.</p>
        </div>
      </div>
    );
  }

  // Debug: Log teacher data to see what we're getting
  console.log('Teacher data:', teacher);
  console.log('Timeblocks:', teacher.timeblocks);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Teacher Header */}
      <Card className="mb-8">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
            <div className="flex-shrink-0">
              {teacher.user?.avatarUrl || teacher.user?.avatar_url ? (
                <img
                  src={teacher.user.avatarUrl || teacher.user.avatar_url}
                  alt={teacher.user.name}
                  className="h-24 w-24 rounded-full object-cover"
                />
              ) : (
                <div className="h-24 w-24 rounded-full bg-blue-100 flex items-center justify-center">
                  <span className="text-[#0052a3] font-semibold text-2xl">
                    {getInitials(teacher.user?.name || '')}
                  </span>
                </div>
              )}
            </div>
            
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {teacher.user?.name}
              </h1>
              <p className="text-lg text-gray-600 mb-4">
                {teacher.yearsExperience || 0} năm kinh nghiệm giảng dạy
              </p>
              
              <div className="flex items-center mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => {
                    const averageRating = teacher.reviews && teacher.reviews.length > 0 
                      ? teacher.reviews.reduce((sum, review) => sum + review.rating, 0) / teacher.reviews.length
                      : 0;
                    return (
                      <StarIcon
                        key={i}
                        className={`h-5 w-5 ${
                          i < Math.round(averageRating) ? 'text-yellow-400' : 'text-gray-300'
                        }`}
                        fill={i < Math.round(averageRating) ? 'currentColor' : 'none'}
                      />
                    );
                  })}
                </div>
                <span className="ml-2 text-gray-600">
                  {teacher.reviews && teacher.reviews.length > 0 
                    ? `${(teacher.reviews.reduce((sum, review) => sum + review.rating, 0) / teacher.reviews.length).toFixed(1)} (${teacher.reviews.length} đánh giá)`
                    : 'Chưa có đánh giá'
                  }
                </span>
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <CurrencyDollarIcon className="h-4 w-4 mr-1" />
                  {teacher.baseRate ? formatCurrency(teacher.baseRate) : 'Liên hệ để biết giá'}
                </div>
                <div className="flex items-center">
                  <ClockIcon className="h-4 w-4 mr-1" />
                  Phản hồi trong 2 giờ
                </div>
                <div className="flex items-center">
                  <CheckCircleIcon className="h-4 w-4 mr-1" />
                  Đã xác minh
                </div>
              </div>
            </div>

            <div className="flex flex-col space-y-2">
              <Button size="lg">
                <CalendarIcon className="h-5 w-5 mr-2" />
                Đặt buổi học
              </Button>
              <Button variant="outline" size="lg">
                Liên hệ
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* About */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-900">Giới thiệu</h2>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                {teacher.bio || 'Giáo viên chưa cập nhật thông tin giới thiệu.'}
              </p>
            </CardContent>
          </Card>

          {/* Available Time */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-900">Lịch rảnh</h2>
            </CardHeader>
            <CardContent>
              {teacher.timeblocks && teacher.timeblocks.length > 0 ? (
                (() => {
                  const activeTimeblocks = teacher.timeblocks.filter(timeblock => timeblock.isActive);
                  return activeTimeblocks.length > 0 ? (
                    <div className="space-y-3">
                      {activeTimeblocks.map((timeblock, index) => {
                        const weekdays = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
                        const weekdayName = weekdays[timeblock.weekday];
                        const startTime = `${timeblock.startHour.toString().padStart(2, '0')}:00`;
                        const endTime = `${timeblock.endHour.toString().padStart(2, '0')}:00`;
                        
                        return (
                          <div key={index} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                            <div className="flex items-center">
                              <CalendarIcon className="h-5 w-5 text-[#0052a3] mr-3" />
                              <div>
                                <p className="font-medium text-gray-900">{weekdayName}</p>
                                <p className="text-sm text-gray-600">{startTime} - {endTime}</p>
                              </div>
                            </div>
                            <div className="flex items-center text-[#0052a3]">
                              <CheckCircleIcon className="h-4 w-4 mr-1" />
                              <span className="text-sm font-medium">Có sẵn</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-6">
                      <CalendarIcon className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-500">Không có khung giờ rảnh nào</p>
                      <p className="text-sm text-gray-400 mt-1">Tất cả khung giờ đều đã được đặt kín</p>
                    </div>
                  );
                })()
              ) : (
                <div className="text-center py-6">
                  <CalendarIcon className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-500">Giáo viên chưa cập nhật lịch rảnh</p>
                  <p className="text-sm text-gray-400 mt-1">Vui lòng liên hệ trực tiếp để đặt lịch học</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Skills & Subjects */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-900">Kỹ năng & Môn học</h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Môn học chính</h3>
                  <div className="flex flex-wrap gap-2">
                    {teacher.offerings && teacher.offerings.length > 0 ? (
                      // Get unique subjects from offerings
                      [...new Set(teacher.offerings.map(offering => offering.subject?.name).filter(Boolean))].map((subjectName, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-[#0052a3]"
                        >
                          {subjectName}
                        </span>
                      ))
                    ) : (
                      <span className="text-gray-500 text-sm">Chưa có khóa học nào</span>
                    )}
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Trình độ giảng dạy</h3>
                  <div className="flex flex-wrap gap-2">
                    {teacher.offerings && teacher.offerings.length > 0 ? (
                      // Get unique levels from offerings
                      [...new Set(teacher.offerings.map(offering => offering.level).filter(Boolean))].map((level, index) => {
                        const levelLabels = {
                          'beginner': 'Cơ bản',
                          'intermediate': 'Trung cấp',
                          'advanced': 'Nâng cao'
                        };
                        return (
                          <span
                            key={index}
                            className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
                          >
                            {levelLabels[level as keyof typeof levelLabels] || level}
                          </span>
                        );
                      })
                    ) : (
                      <span className="text-gray-500 text-sm">Chưa có khóa học nào</span>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Certificates */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-900">Chứng chỉ & Bằng cấp</h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {teacher.certificates && teacher.certificates.length > 0 ? (
                  teacher.certificates.map((cert, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <h3 className="font-medium text-gray-900">{cert.title}</h3>
                        <p className="text-sm text-gray-600">
                          {cert.issuer}
                          {cert.issueDate && ` • ${new Date(cert.issueDate).getFullYear()}`}
                        </p>
                      </div>
                      <CheckCircleIcon className="h-6 w-6 text-[#0052a3]" />
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-4">Chưa có chứng chỉ nào</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Reviews */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-900">Đánh giá từ học viên</h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {teacher.reviews && teacher.reviews.length > 0 ? (
                  teacher.reviews.map((review, index) => (
                    <div key={index} className="border-b border-gray-200 pb-4 last:border-b-0">
                      <div className="flex items-center mb-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <StarIcon
                              key={i}
                              className={`h-4 w-4 ${
                                i < review.rating ? 'text-yellow-400' : 'text-gray-300'
                              }`}
                              fill={i < review.rating ? 'currentColor' : 'none'}
                            />
                          ))}
                        </div>
                        <span className="ml-2 text-sm text-gray-600">
                          {review.student.name}
                        </span>
                        <span className="ml-auto text-xs text-gray-500">
                          {new Date(review.created_at).toLocaleDateString('vi-VN')}
                        </span>
                      </div>
                      <p className="text-gray-700 text-sm">{review.comment}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-4">
                    Chưa có đánh giá nào từ học viên
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Contact Info */}
          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-gray-900">Thông tin liên hệ</h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-600">
                  <span className="font-medium w-20">Email:</span>
                  <span>{teacher.user?.email}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <span className="font-medium w-20">Vai trò:</span>
                  <span className="capitalize">
                    {typeof teacher.user?.role === 'string' ? teacher.user.role : teacher.user?.role?.name || 'Giáo viên'}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-gray-900">Thống kê</h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Khóa học</span>
                  <span className="text-sm font-medium">{teacher._count?.offerings || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Chứng chỉ</span>
                  <span className="text-sm font-medium">{teacher._count?.certificates || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Đánh giá</span>
                  <span className="text-sm font-medium">{teacher._count?.reviews || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Kinh nghiệm</span>
                  <span className="text-sm font-medium">{teacher.yearsExperience || 0} năm</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Courses Section */}
      {teacher.offerings && teacher.offerings.length > 0 && (
        <Card className="mt-8">
          <CardHeader>
            <h2 className="text-xl font-semibold text-gray-900">Khóa học của giáo viên</h2>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {teacher.offerings.map((offering) => (
                <div key={offering.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{offering.title}</h3>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {offering.status === 'published' ? 'Đã xuất bản' : offering.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{offering.tagline}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <span className="font-medium">Môn học:</span>
                      <span className="ml-2">{offering.subject?.name}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <span className="font-medium">Trình độ:</span>
                      <span className="ml-2">
                        {offering.level === 'beginner' ? 'Cơ bản' : 
                         offering.level === 'intermediate' ? 'Trung cấp' : 
                         offering.level === 'advanced' ? 'Nâng cao' : offering.level}
                      </span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <span className="font-medium">Học viên:</span>
                      <span className="ml-2">{offering._count?.enrollments || 0} người</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      <span className="font-medium text-[#0052a3]">{formatCurrency(offering.price)}</span>
                      <span className="ml-2">• {offering.sessionsCount} buổi</span>
                      {offering.trialAvailable && (
                        <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                          Có buổi thử
                        </span>
                      )}
                    </div>
                    <Button size="sm">
                      Xem chi tiết
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default TeacherProfilePage;
