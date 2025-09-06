import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { paymentsApi } from '../../../shared/api';
import { ROUTES, PAYMENT_STATUS_LABELS, PAYMENT_PROVIDER_LABELS } from '../../../shared/constants';
import { Card, CardContent, CardHeader } from '../../../shared/components/ui/Card';
import Button from '../../../shared/components/ui/Button';
import { formatCurrency, formatDateTime } from '../../../shared/utils';
import { 
  CreditCardIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  EyeIcon,
  ArrowDownTrayIcon,
  CalendarIcon,
  UserIcon,
  BookOpenIcon
} from '@heroicons/react/24/outline';

const PaymentsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'paid' | 'failed' | 'refunded'>('all');

  const { data: paymentsData, isLoading } = useQuery({
    queryKey: ['payments', activeTab],
    queryFn: () => paymentsApi.getPayments({ 
      status: activeTab === 'all' ? undefined : activeTab,
      page: 1,
      limit: 20
    }),
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircleIcon className="h-5 w-5 text-[#0052a3]" />;
      case 'pending':
        return <ClockIcon className="h-5 w-5 text-yellow-500" />;
      case 'failed':
        return <XCircleIcon className="h-5 w-5 text-red-500" />;
      case 'refunded':
        return <ExclamationTriangleIcon className="h-5 w-5 text-blue-500" />;
      default:
        return <ClockIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      case 'refunded':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getProviderIcon = (provider: string) => {
    switch (provider) {
      case 'vietqr':
        return '🏦';
      case 'payos':
        return '💳';
      case 'vnpay':
        return '🔗';
      default:
        return '💳';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Lịch sử thanh toán
        </h1>
        <p className="text-gray-600">
          Theo dõi và quản lý các giao dịch thanh toán của bạn
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Tổng thanh toán', value: '2,500,000 VND', color: 'text-[#0052a3]' },
          { label: 'Đang chờ', value: '500,000 VND', color: 'text-yellow-600' },
          { label: 'Đã hoàn tiền', value: '200,000 VND', color: 'text-blue-600' },
          { label: 'Thất bại', value: '100,000 VND', color: 'text-red-600' }
        ].map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="text-center">
                <div className={`text-2xl font-bold ${stat.color} mb-1`}>
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <div className="mb-8">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {[
              { key: 'all', label: 'Tất cả', count: 15 },
              { key: 'pending', label: 'Chờ thanh toán', count: 2 },
              { key: 'paid', label: 'Đã thanh toán', count: 12 },
              { key: 'failed', label: 'Thất bại', count: 1 },
              { key: 'refunded', label: 'Đã hoàn tiền', count: 0 }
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

      {/* Payments List */}
      {isLoading ? (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0052a3]"></div>
        </div>
      ) : (
        <div className="space-y-6">
          {paymentsData?.data.map((payment) => (
            <Card key={payment.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-4">
                      {getStatusIcon(payment.status)}
                      <h3 className="text-lg font-semibold text-gray-900">
                        Thanh toán #{payment.id}
                      </h3>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(payment.status)}`}>
                        {PAYMENT_STATUS_LABELS[payment.status]}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                      <div className="flex items-center text-gray-600">
                        <UserIcon className="h-4 w-4 mr-2" />
                        <span className="text-sm">{payment.teacher?.name}</span>
                      </div>
                      
                      <div className="flex items-center text-gray-600">
                        <CalendarIcon className="h-4 w-4 mr-2" />
                        <span className="text-sm">{formatDateTime(payment.created_at)}</span>
                      </div>

                      <div className="flex items-center text-gray-600">
                        <CreditCardIcon className="h-4 w-4 mr-2" />
                        <span className="text-sm">
                          {getProviderIcon(payment.provider)} {PAYMENT_PROVIDER_LABELS[payment.provider]}
                        </span>
                      </div>

                      <div className="flex items-center text-gray-600">
                        <span className="text-sm font-semibold text-[#0052a3]">
                          {formatCurrency(payment.amount)}
                        </span>
                      </div>
                    </div>

                    {payment.offering && (
                      <div className="mb-4">
                        <div className="flex items-center text-gray-600">
                          <BookOpenIcon className="h-4 w-4 mr-2" />
                          <span className="text-sm font-medium">Khóa học:</span>
                          <span className="text-sm ml-2">{payment.offering.title}</span>
                        </div>
                      </div>
                    )}

                    {payment.session && (
                      <div className="mb-4">
                        <div className="flex items-center text-gray-600">
                          <CalendarIcon className="h-4 w-4 mr-2" />
                          <span className="text-sm font-medium">Buổi học:</span>
                          <span className="text-sm ml-2">{payment.session.title}</span>
                        </div>
                      </div>
                    )}

                    {payment.transaction_ref && (
                      <div className="mb-4">
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">Mã giao dịch:</span> {payment.transaction_ref}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col space-y-2 ml-4">
                    <Button variant="outline" size="sm">
                      <EyeIcon className="h-4 w-4 mr-2" />
                      Chi tiết
                    </Button>
                    {payment.status === 'paid' && (
                      <Button variant="outline" size="sm">
                        <ArrowDownTrayIcon className="h-4 w-4 mr-2" />
                        Hóa đơn
                      </Button>
                    )}
                    {payment.status === 'pending' && (
                      <Button size="sm">
                        Thanh toán lại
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
      {paymentsData?.data.length === 0 && (
        <div className="text-center py-12">
          <CreditCardIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            {activeTab === 'all' && 'Chưa có giao dịch nào'}
            {activeTab === 'pending' && 'Chưa có giao dịch chờ thanh toán'}
            {activeTab === 'paid' && 'Chưa có giao dịch đã thanh toán'}
            {activeTab === 'failed' && 'Chưa có giao dịch thất bại'}
            {activeTab === 'refunded' && 'Chưa có giao dịch hoàn tiền'}
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            {activeTab === 'all' && 'Các giao dịch thanh toán sẽ hiển thị ở đây.'}
            {activeTab === 'pending' && 'Các giao dịch đang chờ thanh toán sẽ hiển thị ở đây.'}
            {activeTab === 'paid' && 'Các giao dịch đã thanh toán sẽ hiển thị ở đây.'}
            {activeTab === 'failed' && 'Các giao dịch thất bại sẽ hiển thị ở đây.'}
            {activeTab === 'refunded' && 'Các giao dịch hoàn tiền sẽ hiển thị ở đây.'}
          </p>
          {activeTab === 'all' && (
            <div className="mt-6">
              <Button>
                Tìm khóa học
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Pagination */}
      {paymentsData && paymentsData.pagination.total_pages > 1 && (
        <div className="mt-8 flex justify-center">
          <nav className="flex items-center space-x-2">
            <Button variant="outline" size="sm" disabled>
              Trước
            </Button>
            {[...Array(paymentsData.pagination.total_pages)].map((_, i) => (
              <Button
                key={i + 1}
                variant={i + 1 === paymentsData.pagination.page ? 'primary' : 'outline'}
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

      {/* Quick Actions */}
      <Card className="mt-8">
        <CardHeader>
          <h2 className="text-lg font-semibold text-gray-900">Thao tác nhanh</h2>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="justify-start">
              <CreditCardIcon className="h-5 w-5 mr-2" />
              Thanh toán nhanh
            </Button>
            <Button variant="outline" className="justify-start">
              <ArrowDownTrayIcon className="h-5 w-5 mr-2" />
              Tải hóa đơn
            </Button>
            <Button variant="outline" className="justify-start">
              <BookOpenIcon className="h-5 w-5 mr-2" />
              Xem khóa học
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentsPage;
