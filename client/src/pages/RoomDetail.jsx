import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import Card from '../components/Card';
import Loader from '../components/Loader';
import { MapPin, Wifi, Car, Wind, ShieldCheck, User, ChevronLeft, ChevronRight } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const RoomDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingMessage, setBookingMessage] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);
  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const res = await api.get(`/rooms/${id}`);
        setRoom(res.data.data);
      } catch (error) {
        toast.error('Failed to load room details');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    fetchRoom();
  }, [id, navigate]);

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to book a room');
      return navigate('/login');
    }

    if (user.role !== 'tenant') {
      return toast.error('Only tenants can book rooms');
    }

    setBookingLoading(true);
    try {
      await api.post('/bookings', { roomId: id, message: bookingMessage });
      toast.success('Booking request sent successfully!');
      setBookingMessage('');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send booking request');
    } finally {
      setBookingLoading(false);
    }
  };

  const nextImage = () => setCurrentImageIdx((prev) => (prev + 1) % room.images.length);
  const prevImage = () => setCurrentImageIdx((prev) => (prev - 1 + room.images.length) % room.images.length);

  if (loading) return <Loader className="min-h-[60vh]" />;
  if (!room) return null;

  const images = room.images.length > 0 ? room.images : ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1000'];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-12"
      >
        {/* Left: Images and Info */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-4 text-gray-900 tracking-tight">{room.title}</h1>
            <div className="flex items-center text-gray-500 font-medium">
              <MapPin size={20} className="mr-2 text-primary-600" />
              <span className="text-lg">{room.location}</span>
            </div>
          </div>

          {/* Premium Image Slider */}
          <div className="relative aspect-video rounded-3xl overflow-hidden group bg-gray-100 shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentImageIdx}
                src={images[currentImageIdx]}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full object-cover"
                alt=""
              />
            </AnimatePresence>

            {images.length > 1 && (
                <>
                    <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/20 backdrop-blur-md hover:bg-white/40 text-white rounded-full transition-all opacity-0 group-hover:opacity-100"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/20 backdrop-blur-md hover:bg-white/40 text-white rounded-full transition-all opacity-0 group-hover:opacity-100"
                    >
                        <ChevronRight size={24} />
                    </button>
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                        {images.map((_, idx) => (
                            <div
                                key={idx}
                                className={`h-1.5 rounded-full transition-all ${idx === currentImageIdx ? 'w-8 bg-white' : 'w-1.5 bg-white/40'}`}
                            />
                        ))}
                    </div>
                </>
            )}
          </div>

          <div className="prose max-w-none">
            <h3 className="text-2xl font-bold mb-4 text-gray-900">About this space</h3>
            <p className="text-gray-600 leading-relaxed text-lg">{room.description}</p>
          </div>

          <hr className="border-gray-100" />

          <div>
            <h3 className="text-2xl font-bold mb-8 text-gray-900">What this place offers</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              {room.amenities.map((item) => (
                <div key={item} className="flex items-center gap-4 text-gray-700">
                  <div className="p-3 bg-primary-50 text-primary-600 rounded-2xl">
                    {item === 'WiFi' && <Wifi size={24} />}
                    {item === 'Parking' && <Car size={24} />}
                    {item === 'AC' && <Wind size={24} />}
                    {!['WiFi', 'Parking', 'AC'].includes(item) && <ShieldCheck size={24} />}
                  </div>
                  <span className="font-semibold text-lg">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Booking Card */}
        <div className="lg:col-span-1">
          <div className="sticky top-28">
            <Card className="p-8 shadow-2xl border-none ring-1 ring-gray-100 rounded-3xl">
              <div className="flex justify-between items-baseline mb-8">
                <span className="text-3xl font-extrabold text-gray-900">${room.price} <span className="text-lg font-medium text-gray-500">/ month</span></span>
              </div>

              <form onSubmit={handleBooking} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3 ml-1">Message to Host</label>
                  <textarea
                    className="w-full border border-gray-200 bg-gray-50 rounded-2xl p-4 h-40 focus:ring-2 focus:ring-primary-500 focus:bg-white focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Tell the host about your stay..."
                    value={bookingMessage}
                    onChange={(e) => setBookingMessage(e.target.value)}
                  ></textarea>
                </div>
                <Button
                  type="submit"
                  className="w-full py-4 rounded-2xl text-lg font-bold shadow-xl shadow-primary-600/20"
                  disabled={bookingLoading || room.status !== 'available'}
                >
                  {room.status === 'available' ? (bookingLoading ? 'Processing...' : 'Request to Book') : 'Reserved'}
                </Button>
                <div className="flex items-center justify-center gap-2 text-gray-400 text-xs font-medium">
                    <ShieldCheck size={14} />
                    <span>Free cancellation for 48 hours</span>
                </div>
              </form>

              <hr className="my-8 border-gray-100" />

              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                <div className="h-14 w-14 rounded-full bg-white shadow-sm flex items-center justify-center text-primary-600">
                  <User size={28} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Property Host</p>
                  <p className="font-bold text-gray-900 text-lg">{room.landlord?.name}</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default RoomDetail;
