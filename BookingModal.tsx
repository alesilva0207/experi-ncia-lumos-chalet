
import React, { useState, useMemo } from 'react';
import { Room } from '../types';
import { POUSADA_CONFIG } from '../constants';

interface BookingModalProps {
  room: Room;
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ room, isOpen, onClose }) => {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);

  const bookingStats = useMemo(() => {
    if (!checkIn || !checkOut) return null;
    
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = end.getTime() - start.getTime();
    const nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (nights <= 0) return null;
    
    const subtotal = nights * room.pricePerNight;
    const total = subtotal + room.cleaningFee;
    
    return {
      nights,
      subtotal,
      total
    };
  }, [checkIn, checkOut, room.pricePerNight, room.cleaningFee]);

  const handleWhatsAppBooking = () => {
    if (!bookingStats) return;

    const message = `Olá! Gostaria de reservar o seguinte:
🏠 *Acomodação:* ${room.name}
📅 *Check-in:* ${checkIn}
📅 *Check-out:* ${checkOut}
🌙 *Noites:* ${bookingStats.nights}
👥 *Hóspedes:* ${guests}
💰 *Total:* ${POUSADA_CONFIG.currency} ${bookingStats.total.toFixed(2)}

Pode me confirmar a disponibilidade?`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${POUSADA_CONFIG.whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm transition-opacity">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh] overflow-y-auto no-scrollbar">
        {/* Gallery/Info Section (Left) */}
        <div className="w-full md:w-1/2 bg-gray-50 border-r border-gray-100">
          <img src={room.images[0]} alt={room.name} className="w-full h-48 md:h-64 object-cover" />
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-2 text-gray-800">{room.name}</h2>
            <p className="text-gray-600 text-sm mb-4 leading-relaxed">{room.description}</p>
            
            <h4 className="font-semibold text-sm text-purple-600 mb-2 uppercase tracking-wide">Comodidades inclusas:</h4>
            <div className="grid grid-cols-2 gap-2">
              {room.amenities.map(item => (
                <div key={item} className="flex items-center text-xs text-gray-500">
                  <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Booking Form (Right) */}
        <div className="w-full md:w-1/2 p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-baseline space-x-1">
              <span className="text-2xl font-bold text-gray-900">{POUSADA_CONFIG.currency} {room.pricePerNight}</span>
              <span className="text-gray-500 text-sm">/ noite</span>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-purple-600 transition">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </div>

          {/* Form */}
          <div className="space-y-4 mb-6">
            <div className="border border-gray-300 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-purple-200 transition">
              <div className="grid grid-cols-2 border-b border-gray-300">
                <div className="p-3 border-r border-gray-300">
                  <label className="block text-[10px] font-bold uppercase text-purple-600 mb-1">Check-in</label>
                  <input 
                    type="date" 
                    className="w-full text-sm outline-none focus:ring-0 bg-transparent" 
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                  />
                </div>
                <div className="p-3">
                  <label className="block text-[10px] font-bold uppercase text-purple-600 mb-1">Check-out</label>
                  <input 
                    type="date" 
                    className="w-full text-sm outline-none focus:ring-0 bg-transparent" 
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                  />
                </div>
              </div>
              <div className="p-3">
                <label className="block text-[10px] font-bold uppercase text-purple-600 mb-1">Hóspedes</label>
                <select 
                  className="w-full text-sm outline-none bg-transparent"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                >
                  {[...Array(room.maxGuests)].map((_, i) => (
                    <option key={i + 1} value={i + 1}>{i + 1} {i === 0 ? 'hóspede' : 'hóspedes'}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Price Breakdown */}
            {bookingStats ? (
              <div className="space-y-3 py-4 animate-in fade-in duration-500">
                <div className="flex justify-between text-gray-600 text-sm">
                  <span className="underline decoration-gray-300">{POUSADA_CONFIG.currency} {room.pricePerNight} x {bookingStats.nights} noites</span>
                  <span>{POUSADA_CONFIG.currency} {bookingStats.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600 text-sm">
                  <span className="underline decoration-gray-300">Taxa de limpeza</span>
                  <span>{POUSADA_CONFIG.currency} {room.cleaningFee.toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-200 pt-3 flex justify-between font-bold text-gray-900 text-lg">
                  <span>Total</span>
                  <span className="text-purple-600">{POUSADA_CONFIG.currency} {bookingStats.total.toFixed(2)}</span>
                </div>
              </div>
            ) : (
              <div className="text-center py-6 text-gray-400 text-sm italic">
                Selecione as datas para ver o valor total
              </div>
            )}
          </div>

          <button 
            disabled={!bookingStats}
            onClick={handleWhatsAppBooking}
            className={`w-full py-4 rounded-xl font-bold text-white flex items-center justify-center space-x-2 transition shadow-lg ${bookingStats ? 'bg-purple-600 hover:bg-purple-700 active:scale-95' : 'bg-gray-300 cursor-not-allowed'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="white" viewBox="0 0 256 256"><path d="M187.51,153.73c-2.45-1.23-14.52-7.15-16.77-8s-3.88-1.22-5.51,1.23-6.33,8-7.76,9.59-2.86,1.79-5.31.56a73.43,73.43,0,0,1-27.41-16.89,81.1,81.1,0,0,1-19-23.53c-1.43-2.46-.15-3.78,1.07-5s2.45-2.85,3.68-4.28a18,18,0,0,0,2.45-4.09,4.39,4.39,0,0,0-.2-4.08c-.62-1.22-5.51-13.27-7.56-18.17-2-4.77-4-4.12-5.51-4.21s-3.06-.09-4.7-.09a9.12,9.12,0,0,0-6.53,3.06c-2.24,2.45-8.57,8.37-8.57,20.42s8.77,23.68,10,25.31,17.25,26.34,41.78,36.9c5.84,2.51,10.39,4,13.93,5.13a33.58,33.58,0,0,0,15.39,1c4.6-.68,14.52-5.92,16.57-11.64s2-10.61,1.43-11.64C191.59,155.52,190,155,187.51,153.73ZM128,24a104,104,0,0,0-91.82,152.88L22.12,219a8,8,0,0,0,9.86,9.86l42.12-14.06A104,104,0,1,0,128,24Zm0,192a87.35,87.35,0,0,1-44.64-12.32,8,8,0,0,0-6.14-1.07l-29.07,9.7,9.7-29.07a8,8,0,0,0-1.07-6.14A88,88,0,1,1,128,216Z"></path></svg>
            <span>Reservar via WhatsApp</span>
          </button>
          
          <p className="text-center text-[10px] text-gray-400 mt-4">
            A confirmação final e detalhes do pagamento serão tratados diretamente com o proprietário.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
