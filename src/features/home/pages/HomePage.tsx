import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../../shared/constants';
import { useHomeData } from '../../../shared/hooks/useHomeData';
import Button from '../../../shared/components/ui/Button';
import { 
  BookOpenIcon, 
  UsersIcon, 
  StarIcon,
  ClockIcon,
  CurrencyDollarIcon,
  UserGroupIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

const HomePage: React.FC = () => {
  const {
    courses,
    teachers,
    subjects,
    coursesLoading,
    teachersLoading,
    subjectsLoading,
    coursesError,
    teachersError,
    subjectsError,
    refetch
  } = useHomeData();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      {/* <section className="bg-gradient-to-r from-[#14b24c] to-[#0d8a3a] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Học trực tuyến với{' '}
              <span className="text-yellow-300">giáo viên chuyên nghiệp</span>
            </h1>
            <p className="text-lg md:text-xl text-green-100 max-w-3xl mx-auto">
              Kết nối với hàng trăm giáo viên chất lượng cao và trải nghiệm phương pháp học tập cá nhân hóa
            </p>
          </div>
        </div>
      </section> */}

      {/* Courses Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Khóa học nổi bật</h2>
            <Link to={ROUTES.STUDENT.OFFERINGS}>
              Xem tất cả
            </Link>
          </div>
          
          {coursesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm border animate-pulse">
                  <div className="h-48 bg-gray-200 rounded-t-lg"></div>
                  <div className="p-6">
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded mb-4 w-3/4"></div>
                    <div className="h-3 bg-gray-200 rounded mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : coursesError ? (
            <div className="text-center py-12">
              <ExclamationTriangleIcon className="h-12 w-12 text-red-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Lỗi tải khóa học</h3>
              <p className="text-gray-500 mb-4">{coursesError}</p>
              <Button onClick={refetch} className="bg-[#0052a3] hover:bg-[#003d7a] text-white">
                Thử lại
              </Button>
            </div>
          ) : courses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {courses.map((course) => (
                <div key={course.id} className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow">
                  <div className="relative">
                    <img
                      src={course.coverUrl || '/default-course.jpg'}
                      alt={course.title}
                      className="w-full h-36 object-cover rounded-t-lg"
                      onError={(e) => {
                        // Fallback to a placeholder if the image fails to load
                        e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE0NCIgdmlld0JveD0iMCAwIDMyMCAxNDQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMTQ0IiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNjAgNzJIMTYwVjcyWiIgZmlsbD0iI0Q1RDdEQiIvPgo8cGF0aCBkPSJNMTQwIDkySDE4MFY5MloiIGZpbGw9IiNENUQ3REIiLz4KPHN2ZyB4PSIxNDAiIHk9IjUyIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSI+CjxjaXJjbGUgY3g9IjIwIiBjeT0iMjAiIHI9IjE2IiBmaWxsPSIjRTVFN0VCIi8+CjxwYXRoIGQ9Ik0xNiAyMEwyNCAyOEwyOCAyNCIgc3Ryb2tlPSIjOUNBM0FGIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4KPC9zdmc+';
                      }}
                    />
                    {course.subject?.name && (
                      <span className="absolute top-3 left-3 text-xs font-semibold text-white bg-gradient-to-r from-red-400 to-red-500 px-3 py-1.5 rounded-full shadow-lg backdrop-blur-sm border border-red-300/30">
                        {course.subject.name}
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="text-base font-semibold text-gray-900 mb-2 line-clamp-1 h-5">
                      {course.title}
                    </h3>
                    <p className="text-gray-600 text-xs mb-3 line-clamp-2 h-8">
                      {course.tagline}
                    </p>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center text-xs text-gray-500">
                        <ClockIcon className="h-3 w-3 mr-1" />
                        {course.minutesPerSession} phút
                      </div>
                      <div className="flex items-center text-xs text-gray-500">
                        <UserGroupIcon className="h-3 w-3 mr-1" />
                        {course.sessionsCount} buổi
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <CurrencyDollarIcon className="h-3 w-3 text-[#0052a3] mr-1" />
                        <span className="text-sm font-bold text-[#0052a3]">
                          {course.price.toLocaleString('vi-VN')} VNĐ
                        </span>
                      </div>
                      <Link to={`${ROUTES.STUDENT.OFFERING_DETAIL.replace(':id', course.id.toString())}`}>
                        <Button size="sm" className="bg-[#0052a3] hover:bg-[#003d7a] text-white text-xs px-2 py-1">Xem chi tiết</Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <BookOpenIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Chưa có khóa học nào</h3>
              <p className="text-gray-500">Hãy quay lại sau để xem các khóa học mới nhất</p>
            </div>
          )}
        </div>
      </section>

      {/* Teachers Section */}
      <section className="pb-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Giáo viên nổi bật</h2>
            <Link to={ROUTES.STUDENT.TEACHERS}>
              Xem tất cả
            </Link>
          </div>
          
          {teachersLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm border animate-pulse">
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
                      <div className="ml-4 flex-1">
                        <div className="h-4 bg-gray-200 rounded mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      </div>
                    </div>
                    <div className="h-3 bg-gray-200 rounded mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : teachersError ? (
            <div className="text-center py-12">
              <ExclamationTriangleIcon className="h-12 w-12 text-red-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Lỗi tải giáo viên</h3>
              <p className="text-gray-500 mb-4">{teachersError}</p>
              <Button onClick={refetch} className="bg-[#0052a3] hover:bg-[#003d7a] text-white">
                Thử lại
              </Button>
            </div>
          ) : teachers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {teachers.map((teacher) => (
                <div key={teacher.id} className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow">
                  <div className="p-4">
                    <div className="flex items-center mb-3">
                      <img
                        src={teacher.user?.avatar_url || '/default-avatar.png'}
                        alt={teacher.user?.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="ml-3 flex-1">
                        <h3 className="text-sm font-semibold text-gray-900 line-clamp-1">
                          {teacher.user?.name}
                        </h3>
                        <p className="text-xs text-gray-500">
                          {teacher.yearsExperience ? `${teacher.yearsExperience} năm kinh nghiệm` : 'Giáo viên mới'}
                        </p>
                      </div>
                    </div>
                    
                    {teacher.bio && (
                      <p className="text-gray-600 text-xs mb-3 line-clamp-2 h-8">
                        {teacher.bio}
                      </p>
                    )}
                    
                    {/* Subject Tags */}
                    {teacher.subjects && teacher.subjects.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {teacher.subjects.slice(0, 2).map((subject) => (
                          <span
                            key={subject.id}
                            className="text-xs font-medium text-[#0052a3] bg-blue-50 px-2 py-1 rounded-full"
                          >
                            {subject.name}
                          </span>
                        ))}
                        {teacher.subjects.length > 2 && (
                          <span className="text-xs text-gray-500">
                            +{teacher.subjects.length - 2}
                          </span>
                        )}
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center text-xs text-gray-500">
                        <StarIcon className="h-3 w-3 text-yellow-400 mr-1" />
                        <span>4.8</span>
                        <span className="ml-1">(128)</span>
                      </div>
                      <div className="flex items-center text-xs text-gray-500">
                        <UserGroupIcon className="h-3 w-3 text-blue-500 mr-1" />
                        <span>{Math.floor(Math.random() * 500) + 50}</span>
                      </div>
                    </div>
                    
                    <Link to={`${ROUTES.STUDENT.TEACHER_PROFILE.replace(':id', teacher.id.toString())}`}>
                      <Button className="w-full bg-[#0052a3] hover:bg-[#003d7a] text-white text-xs py-1">Xem hồ sơ</Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <UsersIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Chưa có giáo viên nào</h3>
              <p className="text-gray-500">Hãy quay lại sau để xem các giáo viên mới nhất</p>
            </div>
          )}
        </div>
      </section>

      {/* Subjects Section */}
      <section className=" pb-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Khám phá các môn học đa dạng với giáo viên chuyên nghiệp
            </p>
          </div>
          
          {subjectsLoading ? (
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
              {[...Array(12)].map((_, index) => (
                <div key={index} className="bg-white rounded-lg p-3 text-center animate-pulse">
                  <div className="w-8 h-8 bg-gray-200 rounded-lg mx-auto mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-3/4 mx-auto"></div>
                </div>
              ))}
            </div>
          ) : subjectsError ? (
            <div className="text-center py-12">
              <ExclamationTriangleIcon className="h-12 w-12 text-red-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Lỗi tải danh mục môn học</h3>
              <p className="text-gray-500 mb-4">{subjectsError}</p>
              <Button onClick={refetch} className="bg-[#0052a3] hover:bg-[#003d7a] text-white">
                Thử lại
              </Button>
            </div>
          ) : subjects.length > 0 ? (
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
              {subjects.map((subject) => (
                <Link
                  key={subject.id}
                  to={`/search?subject=${subject.slug}`}
                  className="group bg-white rounded-lg p-3 text-center hover:shadow-md transition-all duration-200 hover:scale-105"
                >
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2 group-hover:bg-blue-200 transition-colors">
                    <BookOpenIcon className="h-4 w-4 text-[#0052a3]" />
                  </div>
                  <h3 className="text-xs font-medium text-gray-900 group-hover:text-[#0052a3] transition-colors">
                    {subject.name}
                  </h3>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <BookOpenIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Chưa có môn học nào</h3>
              <p className="text-gray-500">Hãy quay lại sau để xem các môn học mới nhất</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
