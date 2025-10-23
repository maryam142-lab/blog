import  { useState, useEffect } from 'react';
import { Users, FileText, MessageCircle, Star } from 'lucide-react';
import User from '../App';

interface User {
  id: number;
  username: string;
  email: string;
  role: string;
  // Add any other properties needed
}

interface DashboardProps {
  user: User | null;
}
interface Stats {
  totalUsers: number;
  totalPosts: number;
  totalComments: number;
  totalLikes: number;
}

export default function Dashboard({ user }: DashboardProps) {
  const [stats, setStats] = useState<Stats>({
    totalUsers: 0,
    totalPosts: 0,
    totalComments: 0,
    totalLikes: 0
  });

  useEffect(() => {
    // Mock stats - replace with API call
    setStats({
      totalUsers: 152,
      totalPosts: 89,
      totalComments: 345,
      totalLikes: 1028
    });
  }, []);

  if (!user || user.role !== 'admin') {
    return (
      <div className="max-w-4xl mx-auto mt-8 px-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
          <p>You need admin privileges to access this page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto mt-8 px-4">
      <h2 className="text-2xl font-bold mb-8">Admin Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <Users className="w-8 h-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.totalUsers}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <FileText className="w-8 h-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Posts</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.totalPosts}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <MessageCircle className="w-8 h-8 text-purple-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Comments</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.totalComments}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <Star className="w-8 h-8 text-yellow-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Likes</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.totalLikes}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Posts</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b">
              <span className="font-medium">The Future of Modern Writing</span>
              <span className="text-sm text-gray-500">John Doe</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <span className="font-medium">Vintage Typewriters in Digital Age</span>
              <span className="text-sm text-gray-500">Jane Smith</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">User Management</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b">
              <span className="font-medium">John Doe</span>
              <span className="text-sm text-blue-600">Active</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <span className="font-medium">Jane Smith</span>
              <span className="text-sm text-blue-600">Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
 