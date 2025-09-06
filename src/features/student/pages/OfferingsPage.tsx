import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { offeringsApi, subjectsApi } from '../../../shared/api';
import { ROUTES, SUBJECT_LEVEL_LABELS, OFFERING_STATUS_LABELS } from '../../../shared/constants';
import { Card, CardContent } from '../../../shared/components/ui/Card';
import Button from '../../../shared/components/ui/Button';
import Input from '../../../shared/components/ui/Input';
import { formatCurrency, formatDuration } from '../../../shared/utils';
import { 
  MagnifyingGlassIcon, 
  FunnelIcon,
  StarIcon,
  ClockIcon,
  CurrencyDollarIcon,
  BookOpenIcon,
  UserIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

const OfferingsPage: React.FC = () => {
  const [filters, setFilters] = useState({
    search: '',
    subject_id: '',
    level: '',
    min_price: '',
    max_price: '',
    status: 'published'
  });

  // Convert string filters to proper types for API
  const apiFilters = {
    search: filters.search,
    subject_id: filters.subject_id ? parseInt(filters.subject_id) : undefined,
    level: filters.level as any,
    min_price: filters.min_price ? parseInt(filters.min_price) : undefined,
    max_price: filters.max_price ? parseInt(filters.max_price) : undefined,
    status: filters.status as any,
  };

  const { data: offeringsData, isLoading } = useQuery({
    queryKey: ['offerings', filters],
    queryFn: () => offeringsApi.getOfferings(apiFilters),
  });

  const { data: subjects } = useQuery({
    queryKey: ['subjects'],
    queryFn: () => subjectsApi.getSubjects(),
  });

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      subject_id: '',
      level: '',
      min_price: '',
      max_price: '',
      status: 'published'
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Khóa học trực tuyến
        </h1>
        <p className="text-gray-600">
          Khám phá các khóa học chất lượng cao từ đội ngũ giáo viên chuyên nghiệp
        </p>
      </div>

      {/* Filters */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            <div className="lg:col-span-2">
              <Input
                label="Tìm kiếm"
                name="search"
                value={filters.search}
                onChange={handleFilterChange}
                placeholder="Tên khóa học, môn học..."
                leftIcon={<MagnifyingGlassIcon className="h-5 w-5" />}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Môn học
              </label>
              <select
                name="subject_id"
                value={filters.subject_id}
                onChange={handleFilterChange}
                className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-[#0052a3] focus:ring-[#0052a3]"
              >
                <option value="">Tất cả môn học</option>
                {subjects?.map((subject) => (
                  <option key={subject.id} value={subject.id}>
                    {subject.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Trình độ
              </label>
              <select
                name="level"
                value={filters.level}
                onChange={handleFilterChange}
                className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-[#0052a3] focus:ring-[#0052a3]"
              >
                <option value="">Tất cả trình độ</option>
                <option value="beginner">Cơ bản</option>
                <option value="intermediate">Trung cấp</option>
                <option value="advanced">Nâng cao</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Giá tối thiểu
              </label>
              <Input
                name="min_price"
                type="number"
                value={filters.min_price}
                onChange={handleFilterChange}
                placeholder="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Giá tối đa
              </label>
              <Input
                name="max_price"
                type="number"
                value={filters.max_price}
                onChange={handleFilterChange}
                placeholder="1000000"
              />
            </div>

            <div className="flex items-end">
              <Button variant="outline" onClick={clearFilters} className="w-full">
                <FunnelIcon className="h-4 w-4 mr-2" />
                Xóa bộ lọc
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {isLoading ? (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0052a3]"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {offeringsData?.data.map((offering) => (
            <Card key={offering.id} className="hover:shadow-lg transition-shadow">
              <div className="relative">
                {offering.coverUrl ? ( 
                  <img
                    src={offering.coverUrl}
                    alt={offering.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                ) : (
                  <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-blue-200 rounded-t-lg flex items-center justify-center">
                    <BookOpenIcon className="h-12 w-12 text-[#0052a3]" />
                  </div>
                )}
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {OFFERING_STATUS_LABELS[offering.status]}
                  </span>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                    {offering.title}
                  </h3>
                  {offering.tagline && (
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {offering.tagline}
                    </p>
                  )}
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <UserIcon className="h-4 w-4 mr-2" />
                    <span>{offering.teacher?.user?.name}</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600">
                    <BookOpenIcon className="h-4 w-4 mr-2" />
                    <span>{offering.subject?.name} • {SUBJECT_LEVEL_LABELS[offering.level]}</span>
                  </div>

                  <div className="flex items-center text-sm text-gray-600">
                    <ClockIcon className="h-4 w-4 mr-2" />
                    <span>{offering.sessionsCount} buổi • {formatDuration(offering.minutesPerSession)}/buổi</span>
                  </div>

                  <div className="flex items-center text-sm text-gray-600">
                    <CurrencyDollarIcon className="h-4 w-4 mr-2" />
                    <span className="font-semibold text-[#0052a3]">
                      {formatCurrency(offering.price)}
                    </span>
                    {offering.trialAvailable && (
                      <span className="ml-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        Có buổi thử
                      </span>
                    )}
                  </div>
                </div>

                {/* Outcomes */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Bạn sẽ học được:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {offering.outcomes.slice(0, 3).map((outcome, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircleIcon className="h-4 w-4 text-[#0052a3] mr-2 mt-0.5 flex-shrink-0" />
                        <span className="line-clamp-1">{outcome}</span>
                      </li>
                    ))}
                    {offering.outcomes.length > 3 && (
                      <li className="text-xs text-gray-500">
                        +{offering.outcomes.length - 3} mục tiêu khác
                      </li>
                    )}
                  </ul>
                </div>

                <div className="flex space-x-2">
                  <Link 
                    to={`${ROUTES.STUDENT.OFFERING_DETAIL.replace(':id', offering.id.toString())}`}
                    className="flex-1"
                  >
                    <Button className="w-full">
                      Xem chi tiết
                    </Button>
                  </Link>
                  <Button variant="outline">
                    <StarIcon className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Pagination */}
      {offeringsData && offeringsData.pagination.total_pages > 1 && (
        <div className="mt-8 flex justify-center">
          <nav className="flex items-center space-x-2">
            <Button variant="outline" size="sm" disabled>
              Trước
            </Button>
            {[...Array(offeringsData.pagination.total_pages)].map((_, i) => (
              <Button
                key={i + 1}
                variant={i + 1 === offeringsData.pagination.page ? 'primary' : 'outline'}
                size="sm"
              >
                {i + 1}
              </Button>
            ))}
            <Button variant="outline" size="sm" disabled>
              Sau
            </Button>
          </nav>
        </div>
      )}

      {/* Empty State */}
      {offeringsData?.data.length === 0 && (
        <div className="text-center py-12">
          <BookOpenIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">Không tìm thấy khóa học</h3>
          <p className="mt-1 text-sm text-gray-500">
            Thử thay đổi bộ lọc để tìm kiếm kết quả khác.
          </p>
          <div className="mt-6">
            <Button onClick={clearFilters}>
              Xóa bộ lọc
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OfferingsPage;
