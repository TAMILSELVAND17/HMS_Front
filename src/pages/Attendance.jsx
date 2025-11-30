import React, { useState } from 'react';
import * as XLSX from 'xlsx';

const Attendance = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState([
    { id: 1, name: 'John Smith', room: '101', status: 'Present', time: '09:15 AM' },
    { id: 2, name: 'Sarah Johnson', room: '102', status: 'Absent', time: '-' },
    { id: 3, name: 'Mike Wilson', room: '201', status: 'Present', time: '08:45 AM' },
    { id: 4, name: 'Emma Davis', room: '202', status: 'Late', time: '10:30 AM' },
    { id: 5, name: 'Alex Brown', room: '103', status: 'Present', time: '09:00 AM' }
  ]);

  const [importData, setImportData] = useState([]);
  const [showImportPreview, setShowImportPreview] = useState(false);

  // Download Excel Template
  const downloadTemplate = () => {
    const templateData = attendance.map(student => ({
      'Student Name': student.name,
      'Room No': student.room,
      'Status': '',
      'Time': '',
      'Actions': ''
    }));

    const ws = XLSX.utils.json_to_sheet(templateData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Attendance Template');
    XLSX.writeFile(wb, `attendance_template_${selectedDate}.xlsx`);
  };

  // Download Current Attendance
  const downloadAttendance = () => {
    const attendanceData = attendance.map(student => ({
      'Student Name': student.name,
      'Room No': student.room,
      'Status': student.status,
      'Time': student.time,
      'Actions': ''
    }));

    const ws = XLSX.utils.json_to_sheet(attendanceData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, `Attendance_${selectedDate}`);
    XLSX.writeFile(wb, `attendance_${selectedDate}.xlsx`);
  };

  // Handle Excel File Import
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet);

      setImportData(jsonData);
      setShowImportPreview(true);
    };
    reader.readAsArrayBuffer(file);
  };

  // Process Imported Data
  const processImportedData = () => {
    const updatedAttendance = attendance.map(student => {
      const importedRecord = importData.find(
        item => item['Student Name'] === student.name && item['Room No'] === student.room
      );
      
      if (importedRecord && importedRecord.Status) {
        const newStatus = importedRecord.Status;
        return {
          ...student,
          status: newStatus,
          time: (newStatus === 'Present' || newStatus === 'Late') 
            ? (importedRecord.Time || new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}))
            : '-'
        };
      }
      return student;
    });

    setAttendance(updatedAttendance);
    setShowImportPreview(false);
    setImportData([]);
    alert('Attendance data imported successfully!');
  };

  const handleStatusChange = (id, newStatus) => {
    setAttendance(attendance.map(student => 
      student.id === id ? { 
        ...student, 
        status: newStatus,
        time: newStatus === 'Present' || newStatus === 'Late' ? new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '-'
      } : student
    ));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Present': return 'bg-green-100 text-green-800';
      case 'Absent': return 'bg-red-100 text-red-800';
      case 'Late': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const stats = {
    present: attendance.filter(s => s.status === 'Present').length,
    absent: attendance.filter(s => s.status === 'Absent').length,
    late: attendance.filter(s => s.status === 'Late').length,
    total: attendance.length
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Attendance Management</h1>
        <div className="flex space-x-4">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2"
          />
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
            Mark Attendance
          </button>
        </div>
      </div>

      {/* Excel Management Buttons */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Excel Management</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={downloadTemplate}
            className="bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
          >
            <span>📥</span>
            Download Template
          </button>
          
          <button
            onClick={downloadAttendance}
            className="bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
          >
            <span>📋</span>
            Download Attendance
          </button>
          
          <label className="bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 cursor-pointer">
            <span>📤</span>
            Import Excel
            <input
              type="file"
              accept=".xlsx, .xls"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>
        
        <div className="mt-4 text-sm text-gray-600">
          <p>• Download template to fill attendance data in Excel format</p>
          <p>• Upload filled Excel file to update attendance in bulk</p>
          <p>• Download current attendance for reporting</p>
        </div>
      </div>

      {/* Attendance Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <div className="text-2xl font-bold text-green-600">{stats.present}</div>
          <div className="text-sm text-gray-600">Present</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <div className="text-2xl font-bold text-red-600">{stats.absent}</div>
          <div className="text-sm text-gray-600">Absent</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <div className="text-2xl font-bold text-yellow-600">{stats.late}</div>
          <div className="text-sm text-gray-600">Late</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
          <div className="text-sm text-gray-600">Total Students</div>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800">
            Attendance for {new Date(selectedDate).toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </h3>
        </div>
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Room No</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {attendance.map((student) => (
              <tr key={student.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium">{student.name}</td>
                <td className="px-6 py-4">{student.room}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(student.status)}`}>
                    {student.status}
                  </span>
                </td>
                <td className="px-6 py-4">{student.time}</td>
                <td className="px-6 py-4">
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => handleStatusChange(student.id, 'Present')}
                      className={`text-sm px-3 py-1 rounded ${
                        student.status === 'Present' 
                          ? 'bg-green-600 text-white' 
                          : 'text-green-600 hover:bg-green-50'
                      }`}
                    >
                      Present
                    </button>
                    <button 
                      onClick={() => handleStatusChange(student.id, 'Absent')}
                      className={`text-sm px-3 py-1 rounded ${
                        student.status === 'Absent' 
                          ? 'bg-red-600 text-white' 
                          : 'text-red-600 hover:bg-red-50'
                      }`}
                    >
                      Absent
                    </button>
                    <button 
                      onClick={() => handleStatusChange(student.id, 'Late')}
                      className={`text-sm px-3 py-1 rounded ${
                        student.status === 'Late' 
                          ? 'bg-yellow-600 text-white' 
                          : 'text-yellow-600 hover:bg-yellow-50'
                      }`}
                    >
                      Late
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Import Preview Modal */}
      {showImportPreview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-4xl max-h-[80vh] overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">Import Preview - {selectedDate}</h3>
            <div className="mb-4">
              <p className="text-sm text-gray-600">
                Review the imported attendance data before updating records.
              </p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-200">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-200 px-4 py-2 text-left">Student Name</th>
                    <th className="border border-gray-200 px-4 py-2 text-left">Room No</th>
                    <th className="border border-gray-200 px-4 py-2 text-left">Status</th>
                    <th className="border border-gray-200 px-4 py-2 text-left">Time</th>
                    <th className="border border-gray-200 px-4 py-2 text-left">Match</th>
                  </tr>
                </thead>
                <tbody>
                  {importData.map((item, index) => {
                    const existingStudent = attendance.find(
                      s => s.name === item['Student Name'] && s.room === item['Room No']
                    );
                    
                    return (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="border border-gray-200 px-4 py-2">{item['Student Name']}</td>
                        <td className="border border-gray-200 px-4 py-2">{item['Room No']}</td>
                        <td className="border border-gray-200 px-4 py-2">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            item['Status'] === 'Present' ? 'bg-green-100 text-green-800' : 
                            item['Status'] === 'Absent' ? 'bg-red-100 text-red-800' : 
                            item['Status'] === 'Late' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'
                          }`}>
                            {item['Status'] || 'Not Set'}
                          </span>
                        </td>
                        <td className="border border-gray-200 px-4 py-2">{item['Time'] || '-'}</td>
                        <td className="border border-gray-200 px-4 py-2">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            existingStudent ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {existingStudent ? '✓ Found' : '✗ Not Found'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">Import Summary</h4>
              <p className="text-sm text-blue-700">
                • Total records in file: {importData.length}<br/>
                • Matched students: {importData.filter(item => 
                  attendance.find(s => s.name === item['Student Name'] && s.room === item['Room No'])
                ).length}<br/>
                • Unmatched students: {importData.filter(item => 
                  !attendance.find(s => s.name === item['Student Name'] && s.room === item['Room No'])
                ).length}
              </p>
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

export default Attendance;