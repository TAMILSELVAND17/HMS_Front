// import React, { useState } from 'react';

// const hostel = () => {
//   const [blocks, setBlocks] = useState([
//     {
//       id: 'A',
//       name: 'A Block',
//       location: 'First Floor',
//       totalRooms: 25,
//       availableRooms: 8,
//       roomTypes: ['Single', 'Double', 'Triple'],
//       image: '/img/block-a.jpg'
//     },
//     {
//       id: 'B',
//       name: 'B Block',
//       location: 'Second Floor',
//       totalRooms: 30,
//       availableRooms: 12,
//       roomTypes: ['Double', 'Quad'],
//       image: '/img/block-b.jpg'
//     },
//     {
//       id: 'C',
//       name: 'C Block',
//       location: 'Ground Floor',
//       totalRooms: 20,
//       availableRooms: 5,
//       roomTypes: ['Single', 'Double'],
//       image: '/img/block-c.jpg'
//     }
//   ]);

//   const [selectedBlock, setSelectedBlock] = useState(null);

//   const handleBlockSelect = (block) => {
//     setSelectedBlock(block);
//   };

//   const handleBackToBlocks = () => {
//     setSelectedBlock(null);
//   };

//   if (selectedBlock) {
//     return <RoomSelection block={selectedBlock} onBack={handleBackToBlocks} />;
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       <div className="max-w-6xl mx-auto">
//         <div className="text-center mb-8">
//           <h1 className="text-3xl font-bold text-gray-800 mb-2">Hostel Management System</h1>
//           <p className="text-gray-600">Select a block to view available rooms</p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {blocks.map((block) => (
//             <div
//               key={block.id}
//               className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-300"
//               onClick={() => handleBlockSelect(block)}
//             >
//               <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600 relative">
//                 <div className="absolute inset-0 bg-black bg-opacity-20"></div>
//                 <div className="absolute top-4 right-4 bg-white bg-opacity-90 rounded-full px-3 py-1">
//                   <span className="text-sm font-semibold text-gray-800">
//                     {block.availableRooms}/{block.totalRooms} Available
//                   </span>
//                 </div>
//                 <div className="absolute bottom-4 left-4 text-white">
//                   <h3 className="text-xl font-bold">{block.name}</h3>
//                   <p className="text-sm opacity-90">{block.location}</p>
//                 </div>
//               </div>
              
//               <div className="p-4">
//                 <div className="flex justify-between items-center mb-3">
//                   <span className="text-2xl font-bold text-gray-800">{block.id}</span>
//                   <span className={`px-3 py-1 rounded-full text-sm font-medium ${
//                     block.availableRooms > 5 
//                       ? 'bg-green-100 text-green-800'
//                       : block.availableRooms > 0
//                       ? 'bg-yellow-100 text-yellow-800'
//                       : 'bg-red-100 text-red-800'
//                   }`}>
//                     {block.availableRooms > 0 ? `${block.availableRooms} Rooms Free` : 'Full'}
//                   </span>
//                 </div>
                
//                 <div className="space-y-2">
//                   <div className="flex items-center text-sm text-gray-600">
//                     <span className="font-medium">Room Types:</span>
//                     <span className="ml-2">{block.roomTypes.join(', ')}</span>
//                   </div>
//                   <div className="pt-2">
//                     <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors duration-200 font-medium">
//                       View Rooms
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default hostel;














import React, { useState } from 'react';

const hostel = () => {
  const [selectedBlock, setSelectedBlock] = useState(null);

  // Static data for blocks
  const blocks = [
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
  ];

  const handleBlockSelect = (block) => {
    setSelectedBlock(block);
  };

  const handleBackToBlocks = () => {
    setSelectedBlock(null);
  };

  // If a block is selected, show the RoomSelection component
  if (selectedBlock) {
    return <RoomSelection block={selectedBlock} onBack={handleBackToBlocks} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 pt-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            🏠 University Hostel Management
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find your perfect accommodation. Browse available rooms across different blocks and book your stay with ease.
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">75</div>
            <div className="text-gray-600">Total Rooms</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">25</div>
            <div className="text-gray-600">Available Rooms</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">3</div>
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

        {/* Footer Note */}
        <div className="text-center text-gray-500 text-sm mb-8">
          <p>Need help? Contact hostel administration at: +91-9876543210 | hostel@university.edu</p>
        </div>
      </div>
    </div>
  );
};

// RoomSelection Component (your provided code)
const RoomSelection = ({ block, onBack }) => {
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
    {
      roomId: "R103",
      roomNo: "103",
      type: "Double Sharing",
      capacity: 2,
      currentOccupancy: 2,
      available: false,
      amenities: ["WiFi", "Fan", "Locker"],
      pricePerMonth: 6000,
      advanceAmount: 2000,
      electricityIncluded: false,
      images: ["/img/room3.jpg"],
      bedType: "Cot",
      attachedBathroom: false
    },
    {
      roomId: "R104",
      roomNo: "104",
      type: "Triple Sharing",
      capacity: 3,
      currentOccupancy: 1,
      available: true,
      amenities: ["WiFi", "Fan", "Locker", "Table"],
      pricePerMonth: 4500,
      advanceAmount: 1500,
      electricityIncluded: false,
      images: ["/img/room4.jpg"],
      bedType: "Bunk",
      attachedBathroom: false
    },
    {
      roomId: "R105",
      roomNo: "105",
      type: "Single",
      capacity: 1,
      currentOccupancy: 0,
      available: true,
      amenities: ["WiFi", "AC", "Locker", "Table", "Chair", "Cupboard"],
      pricePerMonth: 9000,
      advanceAmount: 4000,
      electricityIncluded: true,
      images: ["/img/room5.jpg"],
      bedType: "Cot",
      attachedBathroom: true
    },
    {
      roomId: "R106",
      roomNo: "106",
      type: "Double Sharing",
      capacity: 2,
      currentOccupancy: 0,
      available: true,
      amenities: ["WiFi", "Fan", "Locker", "Table"],
      pricePerMonth: 5500,
      advanceAmount: 2000,
      electricityIncluded: false,
      images: ["/img/room6.jpg"],
      bedType: "Cot",
      attachedBathroom: true
    },
    {
      roomId: "R107",
      roomNo: "107",
      type: "Double Sharing",
      capacity: 2,
      currentOccupancy: 1,
      available: true,
      amenities: ["WiFi", "AC", "Locker", "Table", "Chair"],
      pricePerMonth: 7000,
      advanceAmount: 2500,
      electricityIncluded: true,
      images: ["/img/room7.jpg"],
      bedType: "Cot",
      attachedBathroom: true
    },
    {
      roomId: "R108",
      roomNo: "108",
      type: "Triple Sharing",
      capacity: 3,
      currentOccupancy: 3,
      available: false,
      amenities: ["WiFi", "Fan", "Locker"],
      pricePerMonth: 4000,
      advanceAmount: 1500,
      electricityIncluded: false,
      images: ["/img/room8.jpg"],
      bedType: "Bunk",
      attachedBathroom: false
    },
  ]);

  const handleRoomSelect = (room) => {
    if (room.available && room.currentOccupancy < room.capacity) {
      setSelectedRoom(room);
    }
  };

  const handleSendRequest = () => {
    if (selectedRoom) {
      alert(`Booking request sent for Room ${selectedRoom.roomNo}\nWe will contact you shortly for confirmation.`);
      // Here you would typically make an API call
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onBack}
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
          <div className="w-20"></div> {/* Spacer for balance */}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Room Grid - Left Side (2/3) */}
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

              {/* Room Grid */}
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
                      {/* Status Indicator */}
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

          {/* Room Details - Right Side (1/3) */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-6">
              {selectedRoom ? (
                <>
                  <h2 className="text-xl font-bold text-gray-800 mb-4">
                    Room {selectedRoom.roomNo} Details
                  </h2>
                  
                  {/* Room Image */}
                  <div className="mb-4">
                    <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                      <span className="text-4xl">🏠</span>
                    </div>
                  </div>

                  {/* Room Info */}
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

                  {/* Amenities */}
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

                  {/* Action Button */}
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

export default hostel;
