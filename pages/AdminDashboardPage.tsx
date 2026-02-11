import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Users, Home, AlertCircle, CheckCircle } from 'lucide-react';

const data = [
  { name: 'Mon', views: 4000, leads: 2400 },
  { name: 'Tue', views: 3000, leads: 1398 },
  { name: 'Wed', views: 2000, leads: 9800 },
  { name: 'Thu', views: 2780, leads: 3908 },
  { name: 'Fri', views: 1890, leads: 4800 },
  { name: 'Sat', views: 2390, leads: 3800 },
  { name: 'Sun', views: 3490, leads: 4300 },
];

const AdminDashboardPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Admin Dashboard</h1>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
             <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-slate-500">Total Users</p>
                    <p className="text-2xl font-bold text-slate-900">12,345</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                    <Users size={24} />
                </div>
             </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
             <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-slate-500">Active Listings</p>
                    <p className="text-2xl font-bold text-slate-900">8,920</p>
                </div>
                <div className="bg-green-100 p-3 rounded-full text-green-600">
                    <Home size={24} />
                </div>
             </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
             <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-slate-500">Pending Approval</p>
                    <p className="text-2xl font-bold text-slate-900">145</p>
                </div>
                <div className="bg-yellow-100 p-3 rounded-full text-yellow-600">
                    <AlertCircle size={24} />
                </div>
             </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
             <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-slate-500">Verified Sellers</p>
                    <p className="text-2xl font-bold text-slate-900">2,500</p>
                </div>
                <div className="bg-purple-100 p-3 rounded-full text-purple-600">
                    <CheckCircle size={24} />
                </div>
             </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold mb-4">Traffic Overview</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="views" stroke="#2563eb" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold mb-4">Leads Generated</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="leads" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>

        {/* Pending Approvals Table (Simplified) */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100">
                <h3 className="text-lg font-bold">Recent Pending Approvals</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-500 uppercase">
                        <tr>
                            <th className="px-6 py-3 font-medium">Property</th>
                            <th className="px-6 py-3 font-medium">Posted By</th>
                            <th className="px-6 py-3 font-medium">Date</th>
                            <th className="px-6 py-3 font-medium">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        <tr>
                            <td className="px-6 py-4">Luxury Villa in Coimbatore</td>
                            <td className="px-6 py-4">Rajesh K.</td>
                            <td className="px-6 py-4">Oct 24, 2023</td>
                            <td className="px-6 py-4">
                                <button className="text-blue-600 font-medium hover:underline mr-3">Approve</button>
                                <button className="text-red-600 font-medium hover:underline">Reject</button>
                            </td>
                        </tr>
                         <tr>
                            <td className="px-6 py-4">2BHK Apartment in Madurai</td>
                            <td className="px-6 py-4">Senthil M.</td>
                            <td className="px-6 py-4">Oct 25, 2023</td>
                            <td className="px-6 py-4">
                                <button className="text-blue-600 font-medium hover:underline mr-3">Approve</button>
                                <button className="text-red-600 font-medium hover:underline">Reject</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboardPage;