import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Card from '../components/Card';
import Loader from '../components/Loader';
import { Calendar, CheckCircle, XCircle, Clock } from 'lucide-react';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await api.get('/bookings/my-bookings');
        setBookings(res.data.data);
      } catch (error) {
        console.error('Error fetching bookings', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      approved: 'bg-green-100 text-green-700 border-green-200',
      rejected: 'bg-red-100 text-red-700 border-red-200',
    };
    const icons = {
      pending: <Clock size={16} />,
      approved: <CheckCircle size={16} />,
      rejected: <XCircle size={16} />,
    };

    return (
      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium border ${styles[status]}`}>
        {icons[status]}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  if (loading) return <Loader className="min-h-[60vh]" />;

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">My Booking Requests</h1>

      <div className="space-y-6">
        {bookings.map((booking) => (
          <Card key={booking._id} className="p-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden shrink-0">
                <img
                  src={booking.room?.images[0] || 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1000'}
                  alt={booking.room?.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold">{booking.room?.title}</h3>
                  {getStatusBadge(booking.status)}
                </div>
                <div className="flex items-center text-gray-500 text-sm mb-4">
                  <Calendar size={14} className="mr-1" />
                  Requested on {new Date(booking.createdAt).toLocaleDateString()}
                </div>
                <p className="text-gray-600 italic">"{booking.message}"</p>
                <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                  <span className="text-gray-500">Landlord: <span className="font-semibold text-gray-900">{booking.landlord?.name}</span></span>
                  <span className="text-xl font-bold text-primary-600">${booking.room?.price}/mo</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
        {bookings.length === 0 && (
          <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
            <p className="text-gray-500">You haven't made any booking requests yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
