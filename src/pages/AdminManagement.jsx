import React, { useState } from 'react';

const AdminManagement = () => {
  const [admins, setAdmins] = useState([
    {
      id: 1, name: 'Admin User', email: 'admin@hostelhub.com', role: 'Super Admin',
      phone: '+91 9876543201', status: 'Active', lastLogin: '2024-01-15 14:30'
    },
    {
      id: 2, name: 'Manager User', email: 'manager@hostelhub.com', role: 'Manager',
      phone: '+91 9876543202', status: 'Active', lastLogin: '2024-01-15 10:15'
    },
    {
      id: 3, name: 'Staff User', email: 'staff@hostelhub.com', role: 'Staff',
      phone: '+91 9876543203', status: 'Inactive', lastLogin: '2024-01-14 16:45'
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState(null);
  const [formData, setFormData] = useState({
    name: '', email: '', role: 'Staff', phone: '', status: 'Active'
  });

  const handleEdit = (admin) => {
    setEditingAdmin(admin);
    setFormData(admin);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this admin?')) {
      setAdmins(admins.filter(admin => admin.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingAdmin) {
      setAdmins(admins.map(admin => 
        admin.id === editingAdmin.id ? { ...formData, id: editingAdmin.id } : admin
      ));
    } else {
      setAdmins([...admins, { ...formData, id: Date.now() }]);
    }
    setShowModal(false);
    setEditingAdmin(null);
    setFormData({
      name: '', email: '', role: 'Staff', phone: '', status: 'Active'
    });
  };

  const systemSettings = {
    hostelName: 'HostelHub Premium',
    maxOccupancy: 150,
    checkInTime: '14:00',
    checkOutTime: '11:00',
    curfewTime: '22:00',
    maintenanceMode: false
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Admin Management</h1>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Add Admin
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Admin Users Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">Admin Users</h3>
          </div>
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {admins.map((admin) => (
                <tr key={admin.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium text-gray-800">{admin.name}</div>
                      <div className="text-sm text-gray-500">{admin.email}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      admin.role === 'Super Admin' ? 'bg-purple-100 text-purple-800' :
                      admin.role === 'Manager' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {admin.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      admin.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {admin.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => handleEdit(admin)}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDelete(admin.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* System Settings */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">System Settings</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 border rounded-lg">
              <span>Hostel Name</span>
              <span className="font-medium">{systemSettings.hostelName}</span>
            </div>
            <div className="flex justify-between items-center p-3 border rounded-lg">
              <span>Maximum Occupancy</span>
              <span className="font-medium">{systemSettings.maxOccupancy} students</span>
            </div>
            <div className="flex justify-between items-center p-3 border rounded-lg">
              <span>Check-in Time</span>
              <span className="font-medium">{systemSettings.checkInTime}</span>
            </div>
            <div className="flex justify-between items-center p-3 border rounded-lg">
              <span>Check-out Time</span>
              <span className="font-medium">{systemSettings.checkOutTime}</span>
            </div>
            <div className="flex justify-between items-center p-3 border rounded-lg">
              <span>Curfew Time</span>
              <span className="font-medium">{systemSettings.curfewTime}</span>
            </div>
            <div className="flex justify-between items-center p-3 border rounded-lg">
              <span>Maintenance Mode</span>
              <span className={`px-2 py-1 rounded-full text-xs ${
                systemSettings.maintenanceMode ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
              }`}>
                {systemSettings.maintenanceMode ? 'Enabled' : 'Disabled'}
              </span>
            </div>
            <button className="w-full bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
              Update Settings
            </button>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">
              {editingAdmin ? 'Edit Admin' : 'Add New Admin'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Role</label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                  >
                    <option value="Staff">Staff</option>
                    <option value="Manager">Manager</option>
                    <option value="Super Admin">Super Admin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Phone</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {editingAdmin ? 'Update' : 'Add'} Admin
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminManagement;