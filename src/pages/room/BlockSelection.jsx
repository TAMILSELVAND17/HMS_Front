import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BlockSelection = () => {
  const navigate = useNavigate();
  const [blocks, setBlocks] = useState([
    {
      id: 'A',
      name: 'A Block',
      location: 'First Floor',
      totalRooms: 25,
      availableRooms: 8,
      roomTypes: ['Single', 'Double', 'Triple'],
      image: '/img/block-a.jpg',
      description: 'Premium accommodation with modern amenities'
    },
    {
      id: 'B',
      name: 'B Block',
      location: 'Second Floor',
      totalRooms: 30,
      availableRooms: 12,
      roomTypes: ['Double', 'Quad'],
      image: '/img/block-b.jpg',
      description: 'Standard rooms with great value'
    },
    {
      id: 'C',
      name: 'C Block',
      location: 'Ground Floor',
      totalRooms: 20,
      availableRooms: 5,
      roomTypes: ['Single', 'Double'],
      image: '/img/block-c.jpg',
      description: 'Economy rooms with essential facilities'
    }
  ]);

  const handleBlockSelect = (block) => {
    navigate(`/blocks/${block.id}/rooms`);
  };

  const handleCreateBlock = () => {
    navigate('/create-block');
  };



  return (
    <div className="min-h-screen overflow-y-auto">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 pt-8">
          <div className="flex items-center justify-between mb-8">
         
            <h1 className="text-4xl font-bold text-gray-800">
              🏢 Hostel Blocks
            </h1>
            <button
              onClick={handleCreateBlock}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-colors duration-200"
            >
              <span>+ Create Block</span>
            </button>
          </div>
       
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {blocks.reduce((total, block) => total + block.totalRooms, 0)}
            </div>
            <div className="text-gray-600">Total Rooms</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {blocks.reduce((total, block) => total + block.availableRooms, 0)}
            </div>
            <div className="text-gray-600">Available Rooms</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {blocks.length}
            </div>
            <div className="text-gray-600">Hostel Blocks</div>
          </div>
        </div>

        {/* Blocks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {blocks.map((block) => (
            <div
              key={block.id}
              className="bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-blue-500"
              onClick={() => handleBlockSelect(block)}
            >
              {/* Block Header with Image */}
              <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600 relative">
                <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
                  <span className="text-6xl text-white opacity-80">🏢</span>
                </div>
                
                {/* Availability Badge */}
                <div className="absolute top-4 right-4 bg-white bg-opacity-95 rounded-full px-4 py-2 shadow-md">
                  <span className="text-sm font-semibold text-gray-800">
                    {block.availableRooms} / {block.totalRooms} Available
                  </span>
                </div>
                
                {/* Block Info Overlay */}
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-2xl font-bold">{block.name}</h3>
                  <p className="text-sm opacity-90">{block.location}</p>
                </div>
              </div>
              
              {/* Block Details */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-2xl font-bold text-gray-800 bg-blue-100 px-3 py-1 rounded-lg">
                      {block.id}
                    </span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    block.availableRooms > 10 
                      ? 'bg-green-100 text-green-800'
                      : block.availableRooms > 5
                      ? 'bg-yellow-100 text-yellow-800'
                      : block.availableRooms > 0
                      ? 'bg-orange-100 text-orange-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {block.availableRooms > 10 
                      ? 'Plenty Available' 
                      : block.availableRooms > 5
                      ? 'Limited Rooms'
                      : block.availableRooms > 0
                      ? 'Few Left'
                      : 'Fully Booked'}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-4 text-sm">
                  {block.description}
                </p>
                
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-700">
                    <span className="font-medium w-24">Room Types:</span>
                    <div className="flex flex-wrap gap-1">
                      {block.roomTypes.map((type, index) => (
                        <span
                          key={index}
                          className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                        >
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="pt-4">
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg transition-all duration-200 font-semibold flex items-center justify-center gap-2">
                      <span>View Available Rooms</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Information */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Hostel Facilities & Amenities
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-4">
              <div className="text-3xl mb-2">🍽️</div>
              <div className="font-semibold text-gray-800">Mess Facility</div>
              <div className="text-sm text-gray-600">Hygeinic food</div>
            </div>
            <div className="p-4">
              <div className="text-3xl mb-2">📚</div>
              <div className="font-semibold text-gray-800">Study Room</div>
              <div className="text-sm text-gray-600">24/7 Access</div>
            </div>
            <div className="p-4">
              <div className="text-3xl mb-2">🏸</div>
              <div className="font-semibold text-gray-800">Sports</div>
              <div className="text-sm text-gray-600">Indoor games</div>
            </div>
            <div className="p-4">
              <div className="text-3xl mb-2">🛡️</div>
              <div className="font-semibold text-gray-800">Security</div>
              <div className="text-sm text-gray-600">24/7 CCTV</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlockSelection;