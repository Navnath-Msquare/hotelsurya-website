import React, { useState } from 'react';
import { hotelInfo, roomCategories } from '../data/hotelData';
import { X, Calendar, Phone, MessageSquare, Check, Sparkles, User, Users, Clock } from 'lucide-react';

export default function BookingModal({ isOpen, onClose, initialType = 'stay' }) {
  const [bookingType, setBookingType] = useState(initialType);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [timeOrCheckOut, setTimeOrCheckOut] = useState('');
  const [selectedRoomOrTable, setSelectedRoomOrTable] = useState('Deluxe Executive Room');
  const [guests, setGuests] = useState('2');
  const [specialRequests, setSpecialRequests] = useState('');

  if (!isOpen) return null;

  const { contacts } = hotelInfo;
  const targetPhoneRaw = bookingType === 'banquet' ? contacts.banquet.phoneRaw : contacts.reception.phoneRaw;
  const targetPhoneFormatted = bookingType === 'banquet' ? contacts.banquet.phone : contacts.reception.phone;

  const handleSubmit = (e) => {
    e.preventDefault();

    let details = `*HOTEL SURYA PRIDE - NEW RESERVATION REQUEST*%0A`;
    details += `-----------------------------------%0A`;
    details += `• *Category:* ${bookingType.toUpperCase()}%0A`;
    details += `• *Guest Name:* ${name}%0A`;
    details += `• *Contact Phone:* ${phone}%0A`;
    details += `• *Date:* ${date}%0A`;
    if (bookingType === 'stay') {
      details += `• *Check-out Date:* ${timeOrCheckOut || 'To be decided'}%0A`;
      details += `• *Room Type:* ${selectedRoomOrTable}%0A`;
    } else if (bookingType === 'dining') {
      details += `• *Reservation Time:* ${timeOrCheckOut || 'Dinner / Lunch'}%0A`;
      details += `• *Dining Section:* Family Restaurant / Bar%0A`;
    } else {
      details += `• *Event Type:* Banquet / Celebration%0A`;
    }
    details += `• *Total Guests:* ${guests}%0A`;
    if (specialRequests) {
      details += `• *Special Notes:* ${specialRequests}%0A`;
    }
    details += `-----------------------------------%0A`;
    details += `Please confirm reservation and tariff at the earliest.`;

    window.open(`https://wa.me/${targetPhoneRaw}?text=${details}`, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-royal-950 border border-slate-700/80 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl relative max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-royal-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/Logo 2.png"
              alt="Hotel Surya Pride"
              className="h-12 w-auto object-contain"
            />
            <div>
              <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">Hotel Surya Pride, Nanded</span>
              <h3 className="text-xl font-serif font-bold text-white mt-0.5">Reservation & Inquiry</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-royal-950 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-white">
          {/* Booking Type Selector */}
          <div className="grid grid-cols-3 gap-2 p-1.5 bg-royal-900 rounded-xl border border-slate-800">
            <button
              type="button"
              onClick={() => setBookingType('stay')}
              className={`py-2 text-xs font-semibold rounded-lg transition-all ${
                bookingType === 'stay'
                  ? 'gold-gradient-bg text-royal-950 shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Room Stay
            </button>
            <button
              type="button"
              onClick={() => setBookingType('dining')}
              className={`py-2 text-xs font-semibold rounded-lg transition-all ${
                bookingType === 'dining'
                  ? 'gold-gradient-bg text-royal-950 shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Table Dine-in
            </button>
            <button
              type="button"
              onClick={() => setBookingType('banquet')}
              className={`py-2 text-xs font-semibold rounded-lg transition-all ${
                bookingType === 'banquet'
                  ? 'gold-gradient-bg text-royal-950 shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Banquet Event
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Your Full Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rahul Sharma"
                className="w-full bg-royal-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Mobile / WhatsApp Number *</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 9876543210"
                className="w-full bg-royal-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {bookingType === 'stay' ? 'Check-in Date *' : 'Event / Table Date *'}
                </label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-royal-900 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {bookingType === 'stay' ? 'Check-out Date' : 'Preferred Time'}
                </label>
                <input
                  type={bookingType === 'stay' ? 'date' : 'text'}
                  value={timeOrCheckOut}
                  onChange={(e) => setTimeOrCheckOut(e.target.value)}
                  placeholder={bookingType === 'stay' ? '' : 'e.g. 8:30 PM'}
                  className="w-full bg-royal-900 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {bookingType === 'stay' ? (
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Room Option</label>
                  <select
                    value={selectedRoomOrTable}
                    onChange={(e) => setSelectedRoomOrTable(e.target.value)}
                    className="w-full bg-royal-900 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="Deluxe Executive Room">Deluxe Executive Room</option>
                    <option value="Super Deluxe Room">Super Deluxe Room</option>
                    <option value="Grand Family Suite">Grand Family Suite</option>
                  </select>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Occasion / Setup</label>
                  <select
                    value={selectedRoomOrTable}
                    onChange={(e) => setSelectedRoomOrTable(e.target.value)}
                    className="w-full bg-royal-900 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="Family Dinner Table">Family Dinner Table</option>
                    <option value="Bar Table / Lounge">Bar Table Lounge</option>
                    <option value="Birthday / Anniversary">Birthday / Anniversary</option>
                    <option value="Corporate Meeting">Corporate Meeting</option>
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Number of Guests</label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full bg-royal-900 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="1">1 Person</option>
                  <option value="2">2 Persons</option>
                  <option value="3 to 4">3 to 4 Persons</option>
                  <option value="5 to 10">5 to 10 Persons</option>
                  <option value="20 to 50">20 to 50 (Banquet)</option>
                  <option value="50 to 150+">50 to 150+ (Grand)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Special Requirements (Optional)</label>
              <textarea
                rows="2"
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder="e.g. Late arrival, extra mattress, vegetarian dining preferences, etc."
                className="w-full bg-royal-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Direct Submit to WhatsApp */}
            <button
              type="submit"
              className="w-full gold-gradient-bg text-royal-950 font-bold py-3.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-amber-500/20 active:scale-[0.98] transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Send Reservation Request on WhatsApp</span>
            </button>
          </form>

          {/* Quick Call Alternative */}
          <div className="pt-2 border-t border-slate-800 text-center">
            <p className="text-xs text-slate-400 mb-2">Prefer speaking to our team directly?</p>
            <a
              href={`tel:${targetPhoneRaw}`}
              className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-semibold text-xs"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Direct: {targetPhoneFormatted}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
