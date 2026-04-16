import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Card from '../components/Card';
import Loader from '../components/Loader';
import Button from '../components/Button';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Trash2 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';

const Wishlist = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      const res = await api.get('/auth/me');
      setRooms(res.data.data.wishlist);
    } catch (error) {
      toast.error('Failed to load wishlist');
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = async (id) => {
    try {
      await api.post(`/auth/wishlist/${id}`);
      setRooms(rooms.filter(r => r._id !== id));
      toast.success('Removed from wishlist');
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  if (loading) return <Loader className="min-h-[60vh]" />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center gap-3 mb-10">
        <Heart className="text-red-500" fill="currentColor" size={32} />
        <h1 className="text-4xl font-bold">My Wishlist</h1>
      </div>

      {rooms.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
          <p className="text-xl text-gray-500">Your wishlist is empty.</p>
          <Link to="/">
            <Button className="mt-6">Explore Rooms</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {rooms.map((room) => (
            <motion.div layout key={room._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Card className="overflow-hidden group relative">
                <Link to={`/room/${room._id}`}>
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={room.images[0]}
                      alt=""
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-lg mb-1 line-clamp-1">{room.title}</h3>
                    <div className="flex items-center text-gray-500 text-sm mb-3">
                      <MapPin size={14} className="mr-1" />
                      {room.location}
                    </div>
                    <p className="font-bold text-primary-600">${room.price}/mo</p>
                  </div>
                </Link>
                <button
                  onClick={() => removeFromWishlist(room._id)}
                  className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg text-red-500 hover:bg-red-50 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
