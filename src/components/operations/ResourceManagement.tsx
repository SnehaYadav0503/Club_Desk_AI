import React, { useState } from 'react';
import {
  MapPin,
  Camera,
  Volume2,
  Tv,
  CheckCircle2,
  Clock,
  AlertTriangle,
  PlusCircle,
  Calendar,
  Layers,
} from 'lucide-react';
import { ClubResource, ResourceBooking, ClubRole } from '../../types';

interface ResourceManagementProps {
  resources: ClubResource[];
  bookings: ResourceBooking[];
  onBookResource: (booking: ResourceBooking) => void;
  onUpdateBookingStatus: (bookingId: string, status: 'approved' | 'rejected') => void;
  currentUserRole: ClubRole;
}

export const ResourceManagement: React.FC<ResourceManagementProps> = ({
  resources,
  bookings,
  onBookResource,
  onUpdateBookingStatus,
  currentUserRole,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Booking Form State
  const [selectedResourceId, setSelectedResourceId] = useState(resources[0]?.id || '');
  const [eventName, setEventName] = useState('Tech-Srijan Innovation Day 2024');
  const [bookingDate, setBookingDate] = useState('2024-10-26');
  const [timeSlot, setTimeSlot] = useState('09:00 AM - 05:00 PM');
  const [quantity, setQuantity] = useState(1);

  const filteredResources = resources.filter((r) => {
    if (selectedCategory === 'all') return true;
    return r.category === selectedCategory;
  });

  const handleCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const resObj = resources.find((r) => r.id === selectedResourceId);
    if (!resObj) return;

    const newBooking: ResourceBooking = {
      id: `book-${Date.now()}`,
      resourceId: resObj.id,
      resourceName: resObj.name,
      eventId: 'event-tech-2024',
      eventName,
      bookedBy: `${currentUserRole} Lead`,
      bookingDate,
      timeSlot,
      quantity,
      status: 'approved', // Auto-approved if lead
    };

    onBookResource(newBooking);
    setIsModalOpen(false);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'venue':
        return <MapPin className="w-4 h-4 text-amber-400" />;
      case 'camera':
        return <Camera className="w-4 h-4 text-teal-400" />;
      case 'audio':
        return <Volume2 className="w-4 h-4 text-purple-400" />;
      case 'display':
        return <Tv className="w-4 h-4 text-sky-400" />;
      default:
        return <Layers className="w-4 h-4 text-white/60" />;
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 bg-[#160B28] rounded-3xl border border-white/10 shadow-2xl text-white pb-24 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-mono tracking-wider text-teal-400 font-bold px-2.5 py-0.5 rounded bg-teal-950/60 border border-teal-500/20">
              Logistics & Facilities
            </span>
            <span className="text-xs text-amber-400 font-semibold">Campus Estate Asset Registry</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
            <MapPin className="w-7 h-7 text-teal-400" /> Resource and Venue Management
          </h2>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-400 text-[#130822] text-xs font-black shadow-lg transition active:scale-95"
        >
          <PlusCircle className="w-4 h-4" /> Book Campus Equipment / Venue
        </button>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {['all', 'venue', 'audio', 'camera', 'display'].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase transition ${
              selectedCategory === cat
                ? 'bg-teal-500 text-[#130822] shadow'
                : 'bg-[#1E1035] text-white/70 hover:text-white border border-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Resources Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredResources.map((res) => (
          <div
            key={res.id}
            className="rounded-2xl border border-white/10 bg-[#1C0E34] p-5 space-y-3 hover:border-teal-400/40 transition"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                {getCategoryIcon(res.category)}
                <span className="capitalize text-white/70">{res.category}</span>
              </div>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                  res.condition === 'Optimal'
                    ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30'
                    : 'bg-amber-950 text-amber-400 border border-amber-500/30'
                }`}
              >
                {res.condition}
              </span>
            </div>

            <h4 className="text-base font-bold text-white leading-snug">{res.name}</h4>
            <div className="text-xs text-white/60 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-white/40" /> {res.location}
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
              <div>
                <span className="text-[10px] font-mono text-white/50 block">Custodian Lead:</span>
                <span className="font-semibold text-amber-300">{res.responsibleLead}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-mono text-white/50 block">Available:</span>
                <span className="font-mono text-teal-400 font-bold">
                  {res.availableQuantity} / {res.totalQuantity}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Active Bookings Log */}
      <div className="rounded-2xl border border-white/10 bg-[#1C0E34] p-5 space-y-4">
        <h3 className="text-sm font-bold text-teal-400 flex items-center gap-2">
          <Calendar className="w-4 h-4" /> Active Requisitions & Venue Bookings ({bookings.length})
        </h3>
        <div className="space-y-2">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="p-3.5 rounded-xl bg-[#24133F] border border-white/5 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div>
                <div className="font-bold text-white flex items-center gap-2">
                  <span>{b.resourceName}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/40 text-amber-400">
                    Qty: {b.quantity}
                  </span>
                </div>
                <div className="text-[11px] text-white/60 mt-0.5">
                  {b.eventName} • Booked by {b.bookedBy}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right text-[11px] font-mono text-teal-300">
                  <div>{b.bookingDate}</div>
                  <div className="text-white/40">{b.timeSlot}</div>
                </div>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/30">
                  {b.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-[#170C2A] border border-white/15 rounded-3xl p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-white">Book Campus Equipment or Venue</h3>
            <form onSubmit={handleCreateBooking} className="space-y-3">
              <div>
                <label className="block text-xs font-mono text-white/60 mb-1">Select Resource</label>
                <select
                  value={selectedResourceId}
                  onChange={(e) => setSelectedResourceId(e.target.value)}
                  className="w-full bg-[#24133F] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none"
                >
                  {resources.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} ({r.category})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-white/60 mb-1">Associated Event</label>
                <input
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                  className="w-full bg-[#24133F] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono text-white/60 mb-1">Date</label>
                  <input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full bg-[#24133F] border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-white/60 mb-1">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full bg-[#24133F] border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-white/60 mb-1">Time Slot</label>
                <input
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full bg-[#24133F] border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="pt-3 border-t border-white/10 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-white transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-[#130822] text-xs font-black shadow transition"
                >
                  Submit Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
