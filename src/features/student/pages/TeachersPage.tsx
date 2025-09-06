import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { teachersApi } from '../../../shared/api';
import { ROUTES, SUBJECT_LEVEL_LABELS } from '../../../shared/constants';
import { Card, CardContent } from '../../../shared/components/ui/Card';
import Button from '../../../shared/components/ui/Button';
import Input from '../../../shared/components/ui/Input';
import { formatCurrency, getInitials } from '../../../shared/utils';
import { 
  MagnifyingGlassIcon, 
  FunnelIcon,
  StarIcon,
  AcademicCapIcon,
  ClockIcon,
  CurrencyDollarIcon
} from '@heroicons/react/24/outline';

const TeachersPage: React.FC = () => {
  const [filters, setFilters] = useState({
    search: '',
    subject_id: '',
    level: '',
    min_price: '',
    max_price: ''
  });

  const { data: teachersData, isLoading } = useQuery({
    queryKey: ['teachers', filters],
    queryFn: () => teachersApi.getTeachers(filters),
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
      max_price: ''
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Tìm giáo viên phù hợp
        </h1>
        <p className="text-gray-600">
          Khám phá đội ngũ giáo viên chuyên nghiệp và tìm người phù hợp với nhu cầu học tập của bạn
        </p>
      </div>

      {/* Filters */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="lg:col-span-2">
              <Input
                label="Tìm kiếm"
                name="search"
                value={filters.search}
                onChange={handleFilterChange}
                placeholder="Tên giáo viên, môn học..."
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
                <option value="1">Tiếng Anh</option>
                <option value="2">Toán học</option>
                <option value="3">Vật lý</option>
                <option value="4">Hóa học</option>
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

            <div className="flex items-end">
              <Button variant="outline" onClick={clearFilters} className="w-full">
                <FunnelIcon className="h-4 w-4 mr-2" />
                Xóa bộ lọc
              </Button>
            </div>
          </div>

          {/* Price Range */}
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Giá tối thiểu (VND)"
              name="min_price"
              type="number"
              value={filters.min_price}
              onChange={handleFilterChange}
              placeholder="0"
            />
            <Input
              label="Giá tối đa (VND)"
              name="max_price"
              type="number"
              value={filters.max_price}
              onChange={handleFilterChange}
              placeholder="1000000"
            />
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
          {teachersData?.data.map((teacher) => (
            <Card key={teacher.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    {teacher.user?.avatar_url ? (
                      <img
                        src={teacher.user.avatar_url}
                        alt={teacher.user.name}
                        className="h-16 w-16 rounded-full object-cover"
                      />
                    ) : (
                      <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center">
                        <span className="text-[#0052a3] font-semibold text-lg">
                          {getInitials(teacher.user?.name || '')}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-gray-900 truncate">
                      {teacher.user?.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      {teacher.years_experience} năm kinh nghiệm
                    </p>
                    
                    <div className="flex items-center mb-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <StarIcon
                            key={i}
                            className={`h-4 w-4 ${
                              i < 4 ? 'text-yellow-400' : 'text-gray-300'
                            }`}
                            fill={i < 4 ? 'currentColor' : 'none'}
                          />
                        ))}
                      </div>
                      <span className="ml-2 text-sm text-gray-600">4.8 (24 đánh giá)</span>
                    </div>

                    {teacher.bio && (
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                        {teacher.bio}
                      </p>
                    )}

                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-600">
                        <div className="flex items-center">
                          <CurrencyDollarIcon className="h-4 w-4 mr-1" />
                          {teacher.base_rate ? formatCurrency(teacher.base_rate) : 'Liên hệ'}
                        </div>
                      </div>
                      
                      <Link to={`${ROUTES.STUDENT.TEACHER_PROFILE.replace(':id', teacher.id.toString())}`}>
                        <Button size="sm">
                          Xem hồ sơ
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Skills */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex flex-wrap gap-2">
                    {['Tiếng Anh', 'IELTS', 'TOEIC'].map((skill, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-[#0052a3]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Pagination */}
      {teachersData && teachersData.pagination.total_pages > 1 && (
        <div className="mt-8 flex justify-center">
          <nav className="flex items-center space-x-2">
            <Button variant="outline" size="sm" disabled>
              Trước
            </Button>
            {[...Array(teachersData.pagination.total_pages)].map((_, i) => (
              <Button
                key={i + 1}
                variant={i + 1 === teachersData.pagination.page ? 'primary' : 'outline'}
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
      {teachersData?.data.length === 0 && (
        <div className="text-center py-12">
          <AcademicCapIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">Không tìm thấy giáo viên</h3>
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

export default TeachersPage;


