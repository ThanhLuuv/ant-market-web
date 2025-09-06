import React from 'react';
import { Card, CardContent, CardHeader } from '../../../shared/components/ui/Card';
import Button from '../../../shared/components/ui/Button';
import { Cog6ToothIcon } from '@heroicons/react/24/outline';

const AdminDashboardPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center py-12">
        <Cog6ToothIcon className="mx-auto h-12 w-12 text-gray-400" />
        <h2 className="mt-2 text-2xl font-bold text-gray-900">Dashboard Admin</h2>
        <p className="mt-2 text-gray-600">Trang quản trị hệ thống đang được phát triển</p>
        <div className="mt-6">
          <Button>Quay lại trang chủ</Button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;

