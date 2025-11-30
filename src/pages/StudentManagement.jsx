import React, { useState } from 'react';
import * as XLSX from 'xlsx';

const StudentManagement = () => {
  const [students, setStudents] = useState([
    {
      id: 1, name: 'John Smith', email: 'john.smith@email.com', phone: '+91 9876543210',
      room: '101', course: 'Computer Science', year: '3rd', status: 'Active',
      joinDate: '2023-08-15', guardian: 'Robert Smith', guardianPhone: '+91 9876543219',
      address: '123 Main St, Chennai', bloodGroup: 'O+', emergencyContact: '+91 9876543299',
      allowedVisitors: ['Robert Smith', 'Mary Smith'],
      familyMembers: [
        { name: 'Robert Smith', relation: 'Father', phone: '+91 9876543219' },
        { name: 'Mary Smith', relation: 'Mother', phone: '+91 9876543220' }
      ]
    },
    {
      id: 2, name: 'Sarah Johnson', email: 'sarah.j@email.com', phone: '+91 9876543211',
      room: '102', course: 'Electrical Engineering', year: '2nd', status: 'Active',
      joinDate: '2023-08-20', guardian: 'Mary Johnson', guardianPhone: '+91 9876543218',
      address: '456 Park Ave, Bangalore', bloodGroup: 'A+', emergencyContact: '+91 9876543298',
      allowedVisitors: ['Mary Johnson', 'David Johnson'],
      familyMembers: [
        { name: 'Mary Johnson', relation: 'Mother', phone: '+91 9876543218' },
        { name: 'David Johnson', relation: 'Father', phone: '+91 9876543217' }
      ]
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [importData, setImportData] = useState([]);
  const [showImportPreview, setShowImportPreview] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', room: '', course: '', year: '1st', status: 'Active',
    joinDate: '', guardian: '', guardianPhone: '', address: '', bloodGroup: '', emergencyContact: '',
    allowedVisitors: [], familyMembers: []
  });
  const [newVisitor, setNewVisitor] = useState('');
  const [newFamilyMember, setNewFamilyMember] = useState({ name: '', relation: '', phone: '' });

  // Download Excel Template
  const downloadTemplate = () => {
    const templateData = [{
      'Student Name': '',
      'Email': '',
      'Phone': '',
      'Room No': '',
      'Course': '',
      'Year': '',
      'Status': 'Active',
      'Join Date': '',
      'Guardian Name': '',
      'Guardian Phone': '',
      'Address': '',
      'Blood Group': '',
      'Emergency Contact': '',
      'Allowed Visitors': '',
      'Family Members': ''
    }];

    const ws = XLSX.utils.json_to_sheet(templateData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Student Template');
    
    // Add instructions sheet
    const instructions = [
      ['STUDENT REGISTRATION TEMPLATE - INSTRUCTIONS'],
      [''],
      ['REQUIRED FIELDS:'],
      ['• Student Name: Full name of student'],
      ['• Email: Valid email address'],
      ['• Phone: Contact number with country code'],
      ['• Room No: Assigned room number'],
      ['• Course: Student course/program'],
      ['• Year: 1st, 2nd, 3rd, or 4th'],
      ['• Status: Active or Inactive'],
      ['• Join Date: YYYY-MM-DD format'],
      ['• Guardian Name: Primary guardian name'],
      ['• Guardian Phone: Guardian contact number'],
      [''],
      ['ADDITIONAL FIELDS:'],
      ['• Address: Complete residential address'],
      ['• Blood Group: A+, A-, B+, B-, O+, O-, AB+, AB-'],
      ['• Emergency Contact: Alternate emergency number'],
      ['• Allowed Visitors: Comma-separated visitor names'],
      ['• Family Members: JSON format for multiple members'],
      [''],
      ['EXAMPLE:'],
      ['Student Name,Email,Phone,Room No,Course,Year,Status,Join Date,Guardian Name,Guardian Phone,Address,Blood Group,Emergency Contact,Allowed Visitors,Family Members'],
      ['John Doe,john@email.com,+91 9876543210,101,Computer Science,2nd,Active,2024-01-15,Robert Doe,+91 9876543211,123 Main St,O+,+91 9876543299,"Father,Mother","[{""name"":""Robert Doe"",""relation"":""Father"",""phone"":""+91 9876543211""}]"']
    ];
    
    const wsInstructions = XLSX.utils.aoa_to_sheet(instructions);
    XLSX.utils.book_append_sheet(wb, wsInstructions, 'Instructions');
    
    XLSX.writeFile(wb, 'student_registration_template.xlsx');
  };

  // Download Student List
  const downloadStudentList = () => {
    const studentData = students.map(student => ({
      'Student Name': student.name,
      'Email': student.email,
      'Phone': student.phone,
      'Room No': student.room,
      'Course': student.course,
      'Year': student.year,
      'Status': student.status,
      'Join Date': student.joinDate,
      'Guardian Name': student.guardian,
      'Guardian Phone': student.guardianPhone,
      'Address': student.address,
      'Blood Group': student.bloodGroup,
      'Emergency Contact': student.emergencyContact,
      'Allowed Visitors': student.allowedVisitors.join(', '),
      'Family Members': JSON.stringify(student.familyMembers)
    }));

    const ws = XLSX.utils.json_to_sheet(studentData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Students List');
    XLSX.writeFile(wb, 'students_list.xlsx');
  };

  // Handle Excel File Import
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    event.target.value = '';

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);

        if (jsonData.length === 0) {
          alert('The Excel file is empty.');
          return;
        }

        setImportData(jsonData);
        setShowImportPreview(true);
      } catch (error) {
        alert('Error reading Excel file. Please check the file format.');
        console.error('Excel read error:', error);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  // Process Imported Data
  const processImportedData = () => {
    const newStudents = importData.map((item, index) => ({
      id: Date.now() + index,
      name: item['Student Name'] || '',
      email: item['Email'] || '',
      phone: item['Phone'] || '',
      room: item['Room No'] || '',
      course: item['Course'] || '',
      year: item['Year'] || '1st',
      status: item['Status'] || 'Active',
      joinDate: item['Join Date'] || '',
      guardian: item['Guardian Name'] || '',
      guardianPhone: item['Guardian Phone'] || '',
      address: item['Address'] || '',
      bloodGroup: item['Blood Group'] || '',
      emergencyContact: item['Emergency Contact'] || '',
      allowedVisitors: item['Allowed Visitors'] ? item['Allowed Visitors'].split(',').map(v => v.trim()) : [],
      familyMembers: item['Family Members'] ? JSON.parse(item['Family Members']) : []
    }));

    setStudents([...students, ...newStudents]);
    setShowImportPreview(false);
    setImportData([]);
    alert(`Successfully imported ${newStudents.length} students!`);
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    setFormData(student);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      setStudents(students.filter(student => student.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingStudent) {
      setStudents(students.map(student => 
        student.id === editingStudent.id ? { ...formData, id: editingStudent.id } : student
      ));
    } else {
      setStudents([...students, { ...formData, id: Date.now() }]);
    }
    setShowModal(false);
    setEditingStudent(null);
    setFormData({
      name: '', email: '', phone: '', room: '', course: '', year: '1st', status: 'Active',
      joinDate: '', guardian: '', guardianPhone: '', address: '', bloodGroup: '', emergencyContact: '',
      allowedVisitors: [], familyMembers: []
    });
  };

  const addVisitor = () => {
    if (newVisitor.trim()) {
      setFormData({
        ...formData,
        allowedVisitors: [...formData.allowedVisitors, newVisitor.trim()]
      });
      setNewVisitor('');
    }
  };

  const removeVisitor = (index) => {
    const updatedVisitors = formData.allowedVisitors.filter((_, i) => i !== index);
    setFormData({ ...formData, allowedVisitors: updatedVisitors });
  };

  const addFamilyMember = () => {
    if (newFamilyMember.name.trim() && newFamilyMember.relation.trim() && newFamilyMember.phone.trim()) {
      setFormData({
        ...formData,
        familyMembers: [...formData.familyMembers, { ...newFamilyMember }]
      });
      setNewFamilyMember({ name: '', relation: '', phone: '' });
    }
  };

  const removeFamilyMember = (index) => {
    const updatedFamily = formData.familyMembers.filter((_, i) => i !== index);
    setFormData({ ...formData, familyMembers: updatedFamily });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Student Management</h1>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
        >
          Add Student
        </button>
      </div>

      {/* Excel Management Section */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Excel File Management</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <button
            onClick={downloadStudentList}
            className="bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
          >
            <span>📥</span>
            Download Student List
          </button>
          
          <button
            onClick={downloadTemplate}
            className="bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
          >
            <span>📋</span>
            Download Template
          </button>
          
          <label className="bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 cursor-pointer">
            <span>📤</span>
            Upload Excel File
            <input
              type="file"
              accept=".xlsx, .xls"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>
        
        <div className="text-sm text-gray-600 bg-gray-50 p-4 rounded-lg">
          <h4 className="font-semibold mb-2">Instructions:</h4>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>Download Student List</strong> - Get current student data</li>
            <li><strong>Download Template</strong> - Get template for bulk registration</li>
            <li><strong>Upload Excel File</strong> - Register multiple students using Excel</li>
            <li>Template includes all student fields including visitors and family members</li>
          </ul>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Room</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Course</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Year</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {students.map((student) => (
              <tr key={student.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="font-medium">{student.name}</div>
                  <div className="text-xs text-gray-500">{student.bloodGroup}</div>
                </td>
                <td className="px-6 py-4">{student.email}</td>
                <td className="px-6 py-4">{student.phone}</td>
                <td className="px-6 py-4">{student.room}</td>
                <td className="px-6 py-4">{student.course}</td>
                <td className="px-6 py-4">{student.year}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    student.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {student.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => handleEdit(student)}
                      className="text-blue-600 hover:text-blue-900 text-sm"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(student.id)}
                      className="text-red-600 hover:text-red-900 text-sm"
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

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">
              {editingStudent ? 'Edit Student' : 'Add New Student'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Room No *</label>
                  <input
                    type="text"
                    required
                    value={formData.room}
                    onChange={(e) => setFormData({...formData, room: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Course *</label>
                  <input
                    type="text"
                    required
                    value={formData.course}
                    onChange={(e) => setFormData({...formData, course: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Year *</label>
                  <select
                    value={formData.year}
                    onChange={(e) => setFormData({...formData, year: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                  >
                    <option value="1st">1st Year</option>
                    <option value="2nd">2nd Year</option>
                    <option value="3rd">3rd Year</option>
                    <option value="4th">4th Year</option>
                  </select>
                </div>
              </div>

              {/* Guardian Information */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Guardian Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.guardian}
                    onChange={(e) => setFormData({...formData, guardian: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Guardian Phone *</label>
                  <input
                    type="tel"
                    required
                    value={formData.guardianPhone}
                    onChange={(e) => setFormData({...formData, guardianPhone: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                  />
                </div>
              </div>

              {/* Additional Information */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Address</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Blood Group</label>
                  <select
                    value={formData.bloodGroup}
                    onChange={(e) => setFormData({...formData, bloodGroup: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                  >
                    <option value="">Select Blood Group</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Emergency Contact</label>
                  <input
                    type="tel"
                    value={formData.emergencyContact}
                    onChange={(e) => setFormData({...formData, emergencyContact: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Join Date *</label>
                  <input
                    type="date"
                    required
                    value={formData.joinDate}
                    onChange={(e) => setFormData({...formData, joinDate: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                  />
                </div>
              </div>

              {/* Allowed Visitors */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Allowed Visitors</label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={newVisitor}
                    onChange={(e) => setNewVisitor(e.target.value)}
                    placeholder="Enter visitor name"
                    className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                  />
                  <button
                    type="button"
                    onClick={addVisitor}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.allowedVisitors.map((visitor, index) => (
                    <span key={index} className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                      {visitor}
                      <button
                        type="button"
                        onClick={() => removeVisitor(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Family Members */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Family Members</label>
                <div className="grid grid-cols-3 gap-2 mb-2">
                  <input
                    type="text"
                    value={newFamilyMember.name}
                    onChange={(e) => setNewFamilyMember({...newFamilyMember, name: e.target.value})}
                    placeholder="Name"
                    className="rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                  />
                  <input
                    type="text"
                    value={newFamilyMember.relation}
                    onChange={(e) => setNewFamilyMember({...newFamilyMember, relation: e.target.value})}
                    placeholder="Relation"
                    className="rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                  />
                  <div className="flex gap-2">
                    <input
                      type="tel"
                      value={newFamilyMember.phone}
                      onChange={(e) => setNewFamilyMember({...newFamilyMember, phone: e.target.value})}
                      placeholder="Phone"
                      className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                    />
                    <button
                      type="button"
                      onClick={addFamilyMember}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                    >
                      Add
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  {formData.familyMembers.map((member, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                      <div>
                        <span className="font-medium">{member.name}</span>
                        <span className="text-sm text-gray-600 ml-2">({member.relation})</span>
                        <span className="text-sm text-gray-500 ml-2">{member.phone}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFamilyMember(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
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

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  {editingStudent ? 'Update' : 'Add'} Student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Import Preview Modal */}
      {showImportPreview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-6xl max-h-[80vh] overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">Import Preview</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-200">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-200 px-4 py-2 text-left">Student Name</th>
                    <th className="border border-gray-200 px-4 py-2 text-left">Email</th>
                    <th className="border border-gray-200 px-4 py-2 text-left">Phone</th>
                    <th className="border border-gray-200 px-4 py-2 text-left">Room No</th>
                    <th className="border border-gray-200 px-4 py-2 text-left">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {importData.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="border border-gray-200 px-4 py-2">{item['Student Name']}</td>
                      <td className="border border-gray-200 px-4 py-2">{item['Email']}</td>
                      <td className="border border-gray-200 px-4 py-2">{item['Phone']}</td>
                      <td className="border border-gray-200 px-4 py-2">{item['Room No']}</td>
                      <td className="border border-gray-200 px-4 py-2">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          item['Status'] === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {item['Status'] || 'Active'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end space-x-3 pt-6">
              <button
                onClick={() => {
                  setShowImportPreview(false);
                  setImportData([]);
                }}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={processImportedData}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Confirm Import
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentManagement;