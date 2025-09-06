import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { sessionsApi } from '../../../shared/api';
import { ROUTES, SESSION_STATUS_LABELS } from '../../../shared/constants';
import { Card, CardContent, CardHeader } from '../../../shared/components/ui/Card';
import Button from '../../../shared/components/ui/Button';
import { formatDateTime, formatDuration } from '../../../shared/utils';
import { 
  CalendarIcon,
  ClockIcon,
  VideoCameraIcon,
  UserIcon,
  BookOpenIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

const SessionsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'completed' | 'cancelled'>('upcoming');

  const { data: sessionsData, isLoading } = useQuery({
    queryKey: ['sessions', activeTab],
    queryFn: () => sessionsApi.getSessions({ 
      status: activeTab === 'upcoming' ? 'confirmed' : activeTab,
      page: 1,
      limit: 20
    }),
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircleIcon className="h-5 w-5 text-[#0052a3]" />;
      case 'completed':
        return <CheckCircleIcon className="h-5 w-5 text-blue-500" />;
      case 'cancelled':
        return <XCircleIcon className="h-5 w-5 text-red-500" />;
      case 'requested':
        return <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500" />;
      default:
        return <ClockIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      case 'requested':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Buổi học của tôi
        </h1>
        <p className="text-gray-600">
          Quản lý và theo dõi các buổi học đã đặt
        </p>
      </div>

      {/* Tabs */}
      <div className="mb-8">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {[
              { key: 'upcoming', label: 'Sắp tới', count: 3 },
              { key: 'completed', label: 'Đã hoàn thành', count: 12 },
              { key: 'cancelled', label: 'Đã hủy', count: 1 }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.key
                    ? 'border-[#0052a3] text-[#0052a3]'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
                <span className={`ml-2 py-0.5 px-2 rounded-full text-xs ${
                  activeTab === tab.key
                    ? 'bg-blue-100 text-[#0052a3]'
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Sessions List */}
      {isLoading ? (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0052a3]"></div>
        </div>
      ) : (
        <div className="space-y-6">
          {sessionsData?.data.map((session) => (
            <Card key={session.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-4">
                      {getStatusIcon(session.status)}
                      <h3 className="text-lg font-semibold text-gray-900">
                        {session.title}
                      </h3>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(session.status)}`}>
                        {SESSION_STATUS_LABELS[session.status]}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                      <div className="flex items-center text-gray-600">
                        <UserIcon className="h-4 w-4 mr-2" />
                        <span className="text-sm">{session.teacher?.name}</span>
                      </div>
                      
                      <div className="flex items-center text-gray-600">
                        <CalendarIcon className="h-4 w-4 mr-2" />
                        <span className="text-sm">
                          {session.scheduled_time ? formatDateTime(session.scheduled_time) : 'Chưa xác định'}
                        </span>
                      </div>

                      <div className="flex items-center text-gray-600">
                        <ClockIcon className="h-4 w-4 mr-2" />
                        <span className="text-sm">{formatDuration(session.duration_minutes)}</span>
                      </div>

                      {session.offering && (
                        <div className="flex items-center text-gray-600">
                          <BookOpenIcon className="h-4 w-4 mr-2" />
                          <span className="text-sm">{session.offering.title}</span>
                        </div>
                      )}
                    </div>

                    {session.notes && (
                      <div className="mb-4">
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">Ghi chú:</span> {session.notes}
                        </p>
                      </div>
                    )}

                    {session.meet_link && session.status === 'confirmed' && (
                      <div className="mb-4">
                        <a
                          href={session.meet_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-4 py-2 bg-[#0052a3] text-white rounded-lg hover:bg-[#003d7a] transition-colors"
                        >
                          <VideoCameraIcon className="h-4 w-4 mr-2" />
                          Tham gia buổi học
                        </a>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col space-y-2 ml-4">
                    {session.status === 'confirmed' && (
                      <Button variant="outline" size="sm">
                        Hủy buổi học
                      </Button>
                    )}
                    {session.status === 'requested' && (
                      <Button variant="outline" size="sm">
                        Chỉnh sửa
                      </Button>
                    )}
                    {session.status === 'completed' && (
                      <Button variant="outline" size="sm">
                        Đánh giá
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Empty State */}
      {sessionsData?.data.length === 0 && (
        <div className="text-center py-12">
          <CalendarIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            {activeTab === 'upcoming' && 'Chưa có buổi học sắp tới'}
            {activeTab === 'completed' && 'Chưa có buổi học hoàn thành'}
            {activeTab === 'cancelled' && 'Chưa có buổi học bị hủy'}
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            {activeTab === 'upcoming' && 'Hãy đặt buổi học với giáo viên yêu thích của bạn.'}
            {activeTab === 'completed' && 'Các buổi học đã hoàn thành sẽ hiển thị ở đây.'}
            {activeTab === 'cancelled' && 'Các buổi học bị hủy sẽ hiển thị ở đây.'}
          </p>
          {activeTab === 'upcoming' && (
            <div className="mt-6">
              <Button>
                Tìm giáo viên
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Quick Actions */}
      <Card className="mt-8">
        <CardHeader>
          <h2 className="text-lg font-semibold text-gray-900">Thao tác nhanh</h2>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="justify-start">
              <CalendarIcon className="h-5 w-5 mr-2" />
              Đặt buổi học mới
            </Button>
            <Button variant="outline" className="justify-start">
              <BookOpenIcon className="h-5 w-5 mr-2" />
              Xem khóa học
            </Button>
            <Button variant="outline" className="justify-start">
              <UserIcon className="h-5 w-5 mr-2" />
              Tìm giáo viên
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SessionsPage;
