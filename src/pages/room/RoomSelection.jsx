import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const RoomSelection = () => {
  const navigate = useNavigate();
  const { blockId } = useParams();
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [rooms, setRooms] = useState([
    {
      roomId: "R101",
      roomNo: "101",
      type: "Double Sharing",
      capacity: 2,
      currentOccupancy: 1,
      available: true,
      amenities: ["WiFi", "Fan", "Locker", "Table", "Chair"],
      pricePerMonth: 6000,
      advanceAmount: 2000,
      electricityIncluded: false,
      images: ["/img/room1.jpg"],
      bedType: "Cot",
      attachedBathroom: true
    },
    {
      roomId: "R102",
      roomNo: "102",
      type: "Single",
      capacity: 1,
      currentOccupancy: 0,
      available: true,
      amenities: ["WiFi", "AC", "Locker", "Study Table"],
      pricePerMonth: 8000,
      advanceAmount: 3000,
      electricityIncluded: true,
      images: ["/img/room2.jpg"],
      bedType: "Cot",
      attachedBathroom: true
    },
    // Add more rooms as needed
  ]);

  const block = {
    id: blockId,
    name: `${blockId} Block`,
    location: 'First Floor',
    availableRooms: rooms.filter(room => room.available).length
  };

  const handleRoomSelect = (room) => {
    if (room.available && room.currentOccupancy < room.capacity) {
      setSelectedRoom(room);
    }
  };

  const handleSendRequest = () => {
    if (selectedRoom) {
      alert(`Booking request sent for Room ${selectedRoom.roomNo}\nWe will contact you shortly for confirmation.`);
    }
  };

  const handleAddRoom = () => {
    navigate(`/blocks/${blockId}/add-room`);
  };

  const handleBack = () => {
    navigate('/blocks');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={handleBack}
            className="flex items-center text-blue-600 hover:text-blue-800 font-medium bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200"
          >
            ← Back to Blocks
          </button>
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-800">{block.name}</h1>
            <p className="text-gray-600">{block.location}</p>
            <p className="text-sm text-green-600 font-medium mt-1">
              {block.availableRooms} rooms available
            </p>
          </div>
          <button
            onClick={handleAddRoom}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors duration-200"
          >
            <span>+ Add Room</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Room Grid */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800">Select a Room</h2>
                <div className="flex gap-4 text-sm">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
                    <span>Available</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-yellow-500 rounded mr-2"></div>
                    <span>Partially Occupied</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-red-500 rounded mr-2"></div>
                    <span>Full</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {rooms.map((room) => {
                  const isAvailable = room.available && room.currentOccupancy < room.capacity;
                  const isPartiallyOccupied = room.currentOccupancy > 0 && room.currentOccupancy < room.capacity;
                  
                  let bgColor = 'bg-red-500';
                  if (isAvailable) {
                    bgColor = isPartiallyOccupied ? 'bg-yellow-500' : 'bg-green-500';
                  }

                  return (
                    <div
                      key={room.roomId}
                      className={`relative p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                        selectedRoom?.roomId === room.roomId
                          ? 'border-blue-500 bg-blue-50 transform scale-105 shadow-md'
                          : 'border-gray-200 bg-white hover:shadow-md'
                      } ${!isAvailable ? 'opacity-60 cursor-not-allowed' : ''}`}
                      onClick={() => handleRoomSelect(room)}
                    >
                      <div className={`w-3 h-3 ${bgColor} rounded-full absolute top-2 right-2`}></div>
                      
                      <div className="text-center">
                        <div className="text-lg font-bold text-gray-800 mb-1">
                          {room.roomNo}
                        </div>
                        <div className="text-xs text-gray-600 mb-2">
                          {room.type}
                        </div>
                        <div className="text-sm font-medium">
                          {room.currentOccupancy}/{room.capacity}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          ₹{room.pricePerMonth}/mo
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Room Details */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-6">
              {selectedRoom ? (
                <>
                  <h2 className="text-xl font-bold text-gray-800 mb-4">
                    Room {selectedRoom.roomNo} Details
                  </h2>
                  
                  <div className="mb-4">
                    <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                      <span className="text-4xl">🏠</span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Type:</span>
                      <span className="font-medium">{selectedRoom.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Occupancy:</span>
                      <span className="font-medium">
                        {selectedRoom.currentOccupancy}/{selectedRoom.capacity}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Bed Type:</span>
                      <span className="font-medium">{selectedRoom.bedType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Bathroom:</span>
                      <span className="font-medium">
                        {selectedRoom.attachedBathroom ? 'Attached' : 'Common'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Monthly Rent:</span>
                      <span className="font-medium">₹{selectedRoom.pricePerMonth}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Advance:</span>
                      <span className="font-medium">₹{selectedRoom.advanceAmount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Electricity:</span>
                      <span className="font-medium">
                        {selectedRoom.electricityIncluded ? 'Included' : 'Extra'}
                      </span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-800 mb-2">Amenities:</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedRoom.amenities.map((amenity, index) => (
                        <span
                          key={index}
                          className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleSendRequest}
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-semibold transition-colors duration-200 shadow-md hover:shadow-lg"
                  >
                    Send Booking Request
                  </button>
                </>
              ) : (
                <div className="text-center text-gray-500 py-8">
                  <div className="text-4xl mb-4">🏠</div>
                  <p className="text-lg font-medium mb-2">No Room Selected</p>
                  <p className="text-sm">Click on an available room to view details and book</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomSelection;