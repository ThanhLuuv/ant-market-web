import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { offeringsApi } from '../../../shared/api';
import { ROUTES, SUBJECT_LEVEL_LABELS, OFFERING_STATUS_LABELS } from '../../../shared/constants';
import { Card, CardContent, CardHeader } from '../../../shared/components/ui/Card';
import Button from '../../../shared/components/ui/Button';
import Modal from '../../../shared/components/ui/Modal';
import { formatCurrency, formatDuration } from '../../../shared/utils';
import { 
  StarIcon,
  ClockIcon,
  CurrencyDollarIcon,
  BookOpenIcon,
  UserIcon,
  CheckCircleIcon,
  CalendarIcon,
  AcademicCapIcon,
  ArrowLeftIcon,
  PlayIcon
} from '@heroicons/react/24/outline';

const OfferingDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const offeringId = parseInt(id || '0');
  const [showEnrollModal, setShowEnrollModal] = useState(false);

  const { data: offering, isLoading } = useQuery({
    queryKey: ['offering', offeringId],
    queryFn: () => offeringsApi.getOffering(offeringId),
    enabled: !!offeringId,
  });

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0052a3]"></div>
        </div>
      </div>
    );
  }

  if (!offering) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900">Không tìm thấy khóa học</h2>
          <p className="text-gray-600 mt-2">Khóa học này không tồn tại hoặc đã bị xóa.</p>
          <Link to={ROUTES.STUDENT.OFFERINGS} className="mt-4 inline-block">
            <Button>Quay lại danh sách khóa học</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <div className="mb-6">
        <Link 
          to={ROUTES.STUDENT.OFFERINGS}
          className="inline-flex items-center text-[#0052a3] hover:text-[#003d7a]"
        >
          <ArrowLeftIcon className="h-4 w-4 mr-2" />
          Quay lại danh sách khóa học
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Course Header */}
          <Card>
            <div className="relative">
              {offering.cover_url ? (
                <img
                  src={offering.cover_url}
                  alt={offering.title}
                  className="w-full h-64 object-cover rounded-t-lg"
                />
              ) : (
                <div className="w-full h-64 bg-gradient-to-br from-blue-100 to-blue-200 rounded-t-lg flex items-center justify-center">
                  <BookOpenIcon className="h-16 w-16 text-[#0052a3]" />
                </div>
              )}
              <div className="absolute top-4 right-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                  {OFFERING_STATUS_LABELS[offering.status]}
                </span>
              </div>
            </div>
            
            <CardContent className="p-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {offering.title}
              </h1>
              
              {offering.tagline && (
                <p className="text-xl text-gray-600 mb-6">
                  {offering.tagline}
                </p>
              )}

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="flex items-center text-gray-600">
                  <UserIcon className="h-5 w-5 mr-2" />
                  <span className="text-sm">{offering.teacher?.name}</span>
                </div>
                
                <div className="flex items-center text-gray-600">
                  <BookOpenIcon className="h-5 w-5 mr-2" />
                  <span className="text-sm">{offering.subject?.name}</span>
                </div>

                <div className="flex items-center text-gray-600">
                  <AcademicCapIcon className="h-5 w-5 mr-2" />
                  <span className="text-sm">{SUBJECT_LEVEL_LABELS[offering.level]}</span>
                </div>

                <div className="flex items-center text-gray-600">
                  <ClockIcon className="h-5 w-5 mr-2" />
                  <span className="text-sm">{offering.sessions_count} buổi</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon
                        key={i}
                        className={`h-5 w-5 ${
                          i < 4 ? 'text-yellow-400' : 'text-gray-300'
                        }`}
                        fill={i < 4 ? 'currentColor' : 'none'}
                      />
                    ))}
                  </div>
                  <span className="text-gray-600">4.8 (24 đánh giá)</span>
                </div>

                <div className="text-right">
                  <div className="text-3xl font-bold text-[#0052a3]">
                    {formatCurrency(offering.price)}
                  </div>
                  <div className="text-sm text-gray-500">
                    {offering.pricing_model === 'package' ? 'Toàn bộ khóa học' : 'Mỗi buổi học'}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Learning Outcomes */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-900">Bạn sẽ học được gì?</h2>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {offering.outcomes.map((outcome, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircleIcon className="h-5 w-5 text-[#0052a3] mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{outcome}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Syllabus */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-900">Chương trình học</h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {offering.syllabus_short.map((item, index) => (
                  <div key={index} className="flex items-center p-4 bg-gray-50 rounded-lg">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-[#0052a3] rounded-full flex items-center justify-center text-sm font-semibold mr-4">
                      {index + 1}
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Enrollment Card */}
          <Card className="sticky top-6">
            <CardContent className="p-6">
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-[#14b24c] mb-2">
                  {formatCurrency(offering.price)}
                </div>
                <div className="text-sm text-gray-500">
                  {offering.pricing_model === 'package' ? 'Toàn bộ khóa học' : 'Mỗi buổi học'}
                </div>
                {offering.trial_available && (
                  <div className="mt-2">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                      Có buổi thử - {formatCurrency(offering.trial_price || 0)}
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Số buổi học</span>
                  <span className="font-medium">{offering.sessions_count} buổi</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Thời gian mỗi buổi</span>
                  <span className="font-medium">{formatDuration(offering.minutes_per_session)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Trình độ</span>
                  <span className="font-medium">{SUBJECT_LEVEL_LABELS[offering.level]}</span>
                </div>
              </div>

              <div className="space-y-3">
                <Button 
                  className="w-full" 
                  size="lg"
                  onClick={() => setShowEnrollModal(true)}
                >
                  <CalendarIcon className="h-5 w-5 mr-2" />
                  Đăng ký khóa học
                </Button>
                
                {offering.trial_available && (
                  <Button variant="outline" className="w-full" size="lg">
                    <PlayIcon className="h-5 w-5 mr-2" />
                    Đặt buổi thử
                  </Button>
                )}
              </div>

              <div className="mt-6 text-center">
                <p className="text-xs text-gray-500">
                  Bạn có thể hủy trong vòng 7 ngày đầu
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Enrollment Modal */}
      <Modal
        isOpen={showEnrollModal}
        onClose={() => setShowEnrollModal(false)}
        title="Đăng ký khóa học"
        size="md"
      >
        <div className="space-y-4">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {offering.title}
            </h3>
            <p className="text-gray-600">
              Bạn có chắc chắn muốn đăng ký khóa học này?
            </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Tổng thanh toán</span>
              <span className="text-lg font-semibold text-[#0052a3]">
                {formatCurrency(offering.price)}
              </span>
            </div>
            <div className="text-xs text-gray-500">
              Bao gồm {offering.sessions_count} buổi học • {formatDuration(offering.minutes_per_session)}/buổi
            </div>
          </div>

          <div className="flex space-x-3">
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={() => setShowEnrollModal(false)}
            >
              Hủy
            </Button>
            <Button 
              className="flex-1"
              onClick={() => {
                // TODO: Implement enrollment logic
                setShowEnrollModal(false);
              }}
            >
              Xác nhận đăng ký
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default OfferingDetailPage;