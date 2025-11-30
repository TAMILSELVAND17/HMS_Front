import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, 
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area, ResponsiveContainer 
} from 'recharts';

const Dashboard = () => {
  // Chart Data
  const occupancyData = [
    { name: 'Jan', occupancy: 65 },
    { name: 'Feb', occupancy: 70 },
    { name: 'Mar', occupancy: 75 },
    { name: 'Apr', occupancy: 80 },
    { name: 'May', occupancy: 78 },
    { name: 'Jun', occupancy: 85 }
  ];

  const roomTypeData = [
    { name: 'Single', value: 20 },
    { name: 'Double', value: 35 },
    { name: 'Triple', value: 15 },
    { name: 'Quad', value: 5 }
  ];

  const revenueData = [
    { month: 'Jan', revenue: 450000 },
    { month: 'Feb', revenue: 520000 },
    { month: 'Mar', revenue: 480000 },
    { month: 'Apr', revenue: 610000 },
    { month: 'May', revenue: 590000 },
    { month: 'Jun', revenue: 680000 }
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  const StatCard = ({ title, value, icon, color, change }) => {
    const colorClasses = {
      blue: 'bg-blue-50 text-blue-700',
      green: 'bg-green-50 text-green-700',
      emerald: 'bg-emerald-50 text-emerald-700',
      purple: 'bg-purple-50 text-purple-700',
      orange: 'bg-orange-50 text-orange-700'
    };

    const changeColor = change?.startsWith('+') ? 'text-green-600' : 'text-red-600';

    return (
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold mt-1">{value}</p>
            {change && (
              <p className={`text-xs font-medium mt-1 ${changeColor}`}>
                {change} from last week
              </p>
            )}
          </div>
          <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
            <span className="text-2xl">{icon}</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Rooms" value="75" icon="🏠" color="blue" change="+2" />
        <StatCard title="Occupied Rooms" value="58" icon="👥" color="green" change="+5" />
        <StatCard title="Available Rooms" value="17" icon="🟢" color="emerald" change="-3" />
        <StatCard title="Total Students" value="142" icon="👨‍🎓" color="purple" change="+8" />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Occupancy Rate Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4">Occupancy Rate Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={occupancyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="occupancy" stroke="#8884d8" fill="#8884d8" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Room Type Distribution */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4">Room Type Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={roomTypeData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {roomTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">Monthly Revenue</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`₹${value}`, 'Revenue']} />
              <Legend />
              <Bar dataKey="revenue" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Activities</h3>
        <div className="space-y-3">
          {[
            { activity: 'Room 101 booked by Alex Johnson', time: '2 hours ago', type: 'booking' },
            { activity: 'Maintenance completed for Room 205', time: '5 hours ago', type: 'maintenance' },
            { activity: 'New student registration - Sarah Wilson', time: '1 day ago', type: 'registration' },
            { activity: 'Payment received from Room 304', time: '2 days ago', type: 'payment' }
          ].map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${
                  item.type === 'booking' ? 'bg-blue-500' :
                  item.type === 'maintenance' ? 'bg-green-500' :
                  item.type === 'registration' ? 'bg-purple-500' : 'bg-emerald-500'
                }`}></div>
                <span className="text-sm">{item.activity}</span>
              </div>
              <span className="text-xs text-gray-500">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;