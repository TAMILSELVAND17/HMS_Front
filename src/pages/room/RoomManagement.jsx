import React, { useState } from 'react';
import BlockSelection from './BlockSelection';
import RoomSelection from './RoomSelection';

const RoomManagement = () => {
  const [selectedBlock, setSelectedBlock] = useState(null);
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
    setSelectedBlock(block);
  };

  const handleBackToBlocks = () => {
    setSelectedBlock(null);
  };

  const handleAddBlock = (newBlock) => {
    const block = {
      ...newBlock,
      id: String.fromCharCode(65 + blocks.length), // A, B, C, D, etc.
      totalRooms: 0,
      availableRooms: 0,
      roomTypes: newBlock.roomTypes.split(',').map(type => type.trim())
    };
    setBlocks([...blocks, block]);
  };

  const handleUpdateBlock = (blockId, updatedRooms) => {
    setBlocks(blocks.map(block => 
      block.id === blockId 
        ? { 
            ...block, 
            totalRooms: updatedRooms.length,
            availableRooms: updatedRooms.filter(room => room.available).length
          }
        : block
    ));
  };

  // If a block is selected, show the RoomSelection component
  if (selectedBlock) {
    return (
      <RoomSelection 
        block={selectedBlock} 
        onBack={handleBackToBlocks}
        onUpdateBlock={handleUpdateBlock}
      />
    );
  }

  return (
    <BlockSelection 
      blocks={blocks} 
      onBlockSelect={handleBlockSelect}
      onAddBlock={handleAddBlock}
    />
  );
};

export default RoomManagement;