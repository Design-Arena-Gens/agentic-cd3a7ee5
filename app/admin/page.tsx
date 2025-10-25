'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import { Package, ShoppingBag, Users } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/login');
    } else if (user.role !== 'admin') {
      router.push('/');
    }
  }, [user, router]);

  if (!user || user.role !== 'admin') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/admin/products">
            <Card className="p-8 hover:shadow-xl transition-shadow cursor-pointer">
              <Package className="w-12 h-12 text-primary mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Products</h2>
              <p className="text-gray-600">Manage product inventory, add new cakes, and update pricing</p>
            </Card>
          </Link>

          <Link href="/admin/orders">
            <Card className="p-8 hover:shadow-xl transition-shadow cursor-pointer">
              <ShoppingBag className="w-12 h-12 text-secondary mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Orders</h2>
              <p className="text-gray-600">View and manage customer orders and update order status</p>
            </Card>
          </Link>

          <Link href="/admin/users">
            <Card className="p-8 hover:shadow-xl transition-shadow cursor-pointer">
              <Users className="w-12 h-12 text-accent mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Users</h2>
              <p className="text-gray-600">Manage user accounts and permissions</p>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}
