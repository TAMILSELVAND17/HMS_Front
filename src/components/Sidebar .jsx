import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', badge: null, path: '/dashboard' },
    { id: 'rooms', label: 'Room Management', icon: '🏠', badge: 3, path: '/room-management' },
    { id: 'attendance', label: 'Attendance', icon: '📅', badge: 5, path: '/attendance' },
    { id: 'students', label: 'Student Management', icon: '👨‍🎓', badge: 12, path: '/student-management' },
    { id: 'admin', label: 'Admin Management', icon: '⚙️', badge: null, path: '/admin-management' },
    { id: 'feedback', label: 'Feedback', icon: '💬', badge: 8, path: '/feedback' },
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  const isActivePath = (path) => {
    return location.pathname === path || (path === '/dashboard' && location.pathname === '/');
  };

  const handleLogout = () => {
    // Add your logout logic here
    console.log('Logging out...');
    // Example: clear localStorage, redirect to login, etc.
    // localStorage.removeItem('token');
    // navigate('/login');
  };

  return (
    <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white shadow-xl transition-all duration-300 flex flex-col h-screen`}>
      
      {/* Header with Logo */}
      <div className="p-3 border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center justify-between">
          {sidebarOpen && (
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                H
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-800">HostelHub</h1>
                <p className="text-xs text-gray-500">Management System</p>
              </div>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {sidebarOpen ? '◀' : '▶'}
          </button>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-2 py-3 overflow-y-auto">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleNavigation(item.path)}
                className={`w-full flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 ${
                  isActivePath(item.path)
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span className="text-xl flex items-center justify-center w-6">{item.icon}</span>
                {sidebarOpen && (
                  <>
                    <span className="ml-3 font-medium flex-1 text-left">{item.label}</span>
                    {item.badge && (
                      <span className={`text-xs px-2 py-1 rounded-full min-w-6 h-6 flex items-center justify-center ${
                        isActivePath(item.path) 
                          ? 'bg-white text-blue-500' 
                          : 'bg-red-500 text-white'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer with Logout */}
      <div className="p-3 border-t border-gray-200 flex-shrink-0">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center px-3 py-2.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <span className="text-xl flex items-center justify-center w-6">🚪</span>
          {sidebarOpen && <span className="ml-3 font-medium">Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;