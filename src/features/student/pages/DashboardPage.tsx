import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../shared/components/AuthProvider';
import { ROUTES } from '../../../shared/constants';
import { Card, CardContent, CardHeader } from '../../../shared/components/ui/Card';
import Button from '../../../shared/components/ui/Button';
import { 
  BookOpenIcon, 
  CalendarIcon, 
  CreditCardIcon,
  AcademicCapIcon,
  ClockIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();

  // Mock data - in real app, this would come from API
  const stats = [
    {
      title: 'Khóa học đang học',
      value: '3',
      icon: <BookOpenIcon className="h-6 w-6" />,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Buổi học sắp tới',
      value: '2',
      icon: <CalendarIcon className="h-6 w-6" />,
      color: 'text-[#0052a3]',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Tổng chi phí',
      value: '2,500,000 VND',
      icon: <CreditCardIcon className="h-6 w-6" />,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Giáo viên yêu thích',
      value: '5',
      icon: <AcademicCapIcon className="h-6 w-6" />,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ];

  const upcomingSessions = [
    {
      id: 1,
      title: 'Buổi học tiếng Anh - Unit 5',
      teacher: 'Nguyễn Thị A',
      time: '2024-01-15 14:00',
      duration: 60,
      status: 'confirmed'
    },
    {
      id: 2,
      title: 'Buổi học thử - Toán học',
      teacher: 'Trần Văn B',
      time: '2024-01-16 16:00',
      duration: 45,
      status: 'pending'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      title: 'Hoàn thành buổi học tiếng Anh',
      description: 'Buổi học Unit 4 với cô Nguyễn Thị A',
      time: '2 giờ trước',
      type: 'completed'
    },
    {
      id: 2,
      title: 'Thanh toán thành công',
      description: 'Thanh toán cho khóa học tiếng Anh cơ bản',
      time: '1 ngày trước',
      type: 'payment'
    },
    {
      id: 3,
      title: 'Đánh giá giáo viên',
      description: 'Bạn đã đánh giá cô Nguyễn Thị A với 5 sao',
      time: '2 ngày trước',
      type: 'review'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Chào mừng trở lại, {user?.name}!
        </h1>
        <p className="text-gray-600 mt-2">
          Đây là tổng quan về hoạt động học tập của bạn
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className={`p-3 rounded-full ${stat.bgColor} ${stat.color}`}>
                  {stat.icon}
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Sessions */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Buổi học sắp tới</h2>
              <Link to={ROUTES.STUDENT.SESSIONS}>
                <Button variant="outline" size="sm">Xem tất cả</Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingSessions.map((session) => (
                <div key={session.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{session.title}</h3>
                    <p className="text-sm text-gray-600">Giáo viên: {session.teacher}</p>
                    <div className="flex items-center mt-1 text-sm text-gray-500">
                      <ClockIcon className="h-4 w-4 mr-1" />
                      {session.time} ({session.duration} phút)
                    </div>
                  </div>
                  <div className="ml-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      session.status === 'confirmed' 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {session.status === 'confirmed' ? 'Đã xác nhận' : 'Chờ xác nhận'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold text-gray-900">Hoạt động gần đây</h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      activity.type === 'completed' ? 'bg-blue-100' :
                      activity.type === 'payment' ? 'bg-blue-100' :
                      'bg-yellow-100'
                    }`}>
                      {activity.type === 'completed' ? (
                        <CheckCircleIcon className="h-5 w-5 text-[#0052a3]" />
                      ) : activity.type === 'payment' ? (
                        <CreditCardIcon className="h-5 w-5 text-blue-600" />
                      ) : (
                        <BookOpenIcon className="h-5 w-5 text-yellow-600" />
                      )}
                    </div>
                  </div>
                  <div className="ml-3 flex-1">
                    <h3 className="text-sm font-medium text-gray-900">{activity.title}</h3>
                    <p className="text-sm text-gray-600">{activity.description}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="mt-8">
        <CardHeader>
          <h2 className="text-xl font-semibold text-gray-900">Thao tác nhanh</h2>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to={ROUTES.STUDENT.TEACHERS}>
              <Button variant="outline" className="w-full justify-start">
                <AcademicCapIcon className="h-5 w-5 mr-2" />
                Tìm giáo viên
              </Button>
            </Link>
            <Link to={ROUTES.STUDENT.OFFERINGS}>
              <Button variant="outline" className="w-full justify-start">
                <BookOpenIcon className="h-5 w-5 mr-2" />
                Xem khóa học
              </Button>
            </Link>
            <Link to={ROUTES.STUDENT.PAYMENTS}>
              <Button variant="outline" className="w-full justify-start">
                <CreditCardIcon className="h-5 w-5 mr-2" />
                Lịch sử thanh toán
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardPage;
