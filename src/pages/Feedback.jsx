import React, { useState } from 'react';

const Feedback = () => {
  const [feedbacks, setFeedbacks] = useState([
    {
      id: 1, student: 'John Smith', room: '101', rating: 4,
      comment: 'Great facilities and clean environment. Would recommend!',
      date: '2024-01-15', status: 'Resolved', category: 'Facilities'
    },
    {
      id: 2, student: 'Sarah Johnson', room: '102', rating: 3,
      comment: 'WiFi connectivity issues in my room. Need immediate attention.',
      date: '2024-01-14', status: 'Pending', category: 'Internet'
    },
    {
      id: 3, student: 'Mike Wilson', room: '201', rating: 5,
      comment: 'Excellent maintenance service. Very responsive team!',
      date: '2024-01-13', status: 'Resolved', category: 'Maintenance'
    },
    {
      id: 4, student: 'Emma Davis', room: '202', rating: 2,
      comment: 'Water supply problem in the morning hours.',
      date: '2024-01-12', status: 'In Progress', category: 'Utilities'
    },
    {
      id: 5, student: 'Alex Brown', room: '103', rating: 4,
      comment: 'Good food quality in the mess. Could use more variety.',
      date: '2024-01-11', status: 'Pending', category: 'Food'
    }
  ]);

  const [filter, setFilter] = useState('all');

  const getRatingColor = (rating) => {
    if (rating >= 4) return 'text-green-600 bg-green-100';
    if (rating >= 3) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Resolved': return 'bg-green-100 text-green-800';
      case 'Pending': return 'bg-red-100 text-red-800';
      case 'In Progress': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Facilities': return 'bg-blue-100 text-blue-800';
      case 'Internet': return 'bg-purple-100 text-purple-800';
      case 'Maintenance': return 'bg-green-100 text-green-800';
      case 'Utilities': return 'bg-orange-100 text-orange-800';
      case 'Food': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleStatusChange = (id, newStatus) => {
    setFeedbacks(feedbacks.map(feedback => 
      feedback.id === id ? { ...feedback, status: newStatus } : feedback
    ));
  };

  const filteredFeedbacks = filter === 'all' 
    ? feedbacks 
    : feedbacks.filter(feedback => feedback.status === filter);

  const stats = {
    total: feedbacks.length,
    resolved: feedbacks.filter(f => f.status === 'Resolved').length,
    pending: feedbacks.filter(f => f.status === 'Pending').length,
    inProgress: feedbacks.filter(f => f.status === 'In Progress').length
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Feedback & Reviews</h1>
        <div className="flex space-x-4">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2"
          >
            <option value="all">All Feedback</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Export Report
          </button>
        </div>
      </div>

      {/* Feedback Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
          <div className="text-sm text-gray-600">Total Feedback</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <div className="text-2xl font-bold text-green-600">{stats.resolved}</div>
          <div className="text-sm text-gray-600">Resolved</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <div className="text-2xl font-bold text-yellow-600">{stats.inProgress}</div>
          <div className="text-sm text-gray-600">In Progress</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <div className="text-2xl font-bold text-red-600">{stats.pending}</div>
          <div className="text-sm text-gray-600">Pending</div>
        </div>
      </div>

      {/* Feedback Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFeedbacks.map((feedback) => (
          <div key={feedback.id} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-semibold text-gray-800">{feedback.student}</h3>
                <p className="text-sm text-gray-600">Room {feedback.room}</p>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(feedback.status)}`}>
                {feedback.status}
              </span>
            </div>
            
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center">
                <span className="text-sm text-gray-600 mr-2">Rating:</span>
                <span className={`px-2 py-1 rounded text-xs font-bold ${getRatingColor(feedback.rating)}`}>
                  {feedback.rating}/5 ⭐
                </span>
              </div>
              <span className={`px-2 py-1 rounded text-xs ${getCategoryColor(feedback.category)}`}>
                {feedback.category}
              </span>
            </div>

            <p className="text-gray-700 text-sm mb-4">{feedback.comment}</p>
            
            <div className="flex justify-between items-center text-xs text-gray-500 mb-3">
              <span>{feedback.date}</span>
            </div>

            <div className="flex space-x-2">
              <button 
                onClick={() => handleStatusChange(feedback.id, 'Resolved')}
                className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors text-sm"
              >
                Resolve
              </button>
              <button 
                onClick={() => handleStatusChange(feedback.id, 'In Progress')}
                className="flex-1 bg-yellow-600 text-white py-2 rounded-lg hover:bg-yellow-700 transition-colors text-sm"
              >
                In Progress
              </button>
              <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                Reply
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Feedback;