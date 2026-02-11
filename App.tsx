
import React, { useState } from 'react';
import Header from './components/Header';
import RoomCard from './components/RoomCard';
import BookingModal from './components/BookingModal';
import Footer from './components/Footer';
import { ROOMS, POUSADA_CONFIG } from './constants';
import { Room } from './types';

const App: React.FC = () => {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const handleOpenBooking = (room: Room) => {
    setSelectedRoom(room);
    setIsBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header title={POUSADA_CONFIG.name} />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-purple-600 mb-2">Reserve sua Estadia no Lumos Experience</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Escolha uma de nossas acomodações exclusivas em Guaratuba e garanta dias de descanso com o melhor conforto.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {ROOMS.map(room => (
            <RoomCard 
              key={room.id} 
              room={room} 
              onBookingClick={() => handleOpenBooking(room)} 
            />
          ))}
        </div>
      </main>

      <Footer />

      {selectedRoom && (
        <BookingModal 
          room={selectedRoom} 
          isOpen={isBookingModalOpen} 
          onClose={() => setIsBookingModalOpen(false)} 
        />
      )}
    </div>
  );
};

export default App;
