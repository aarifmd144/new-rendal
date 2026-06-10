import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';
import Loader from '../components/Loader';
import { Link } from 'react-router-dom';
import { MapPin, Wifi, Car, Wind, Search, SlidersHorizontal, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';

const Home = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState([]);

  // Search/Filter states
  const [filters, setFilters] = useState({
    location: '',
    priceMax: '',
    amenities: [],
  });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchRooms();
    if (user && user.role === 'tenant') {
        // Optimization: Use wishlist from AuthContext if available to avoid redundant /auth/me call
        if (user.wishlist) {
            setWishlist(user.wishlist.map(r => typeof r === 'string' ? r : r._id));
        } else {
            fetchWishlist();
        }
    }
  }, [user]);

  const fetchRooms = async (queryParams = '') => {
    setLoading(true);
    try {
      const res = await api.get(`/rooms?${queryParams}`);
      setRooms(res.data.data);
    } catch (error) {
      console.error('Error fetching rooms', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchWishlist = async () => {
    try {
        const res = await api.get('/auth/me');
        setWishlist(res.data.data.wishlist.map(r => r._id));
    } catch (error) {
        console.error('Error fetching wishlist', error);
    }
  }

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (filters.location) params.append('location', filters.location);
    if (filters.priceMax) params.append('priceMax', filters.priceMax);
    if (filters.amenities.length > 0) params.append('amenities', filters.amenities.join(','));
    fetchRooms(params.toString());
  };

  const toggleWishlist = async (e, roomId) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) return toast.error('Please login to save rooms');
    if (user.role !== 'tenant') return toast.error('Only tenants can use wishlist');

    try {
        const res = await api.post(`/auth/wishlist/${roomId}`);
        setWishlist(res.data.data);
        toast.success(res.data.data.includes(roomId) ? 'Added to wishlist' : 'Removed from wishlist');
    } catch (error) {
        toast.error('Failed to update wishlist');
    }
  };

  const amenityOptions = ['WiFi', 'AC', 'Parking', 'Kitchen'];

  return (
    <div className="pb-20">
      {/* Hero & Search Section */}
      <section className="relative h-[600px] flex items-center justify-center text-white overflow-hidden">
        <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10 }}
            className="absolute inset-0 bg-cover bg-center z-0"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1513584732867-c475d73ad71f?auto=format&fit=crop&q=80&w=2000")' }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
        </motion.div>

        <div className="relative z-10 w-full max-w-5xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight leading-tight">Your Home Away <br/> From Home</h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">Discover premium rooms with all the amenities you need, vetted for quality and comfort.</p>
          </motion.div>

          {/* Premium Search Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white/10 backdrop-blur-xl p-2 rounded-2xl md:rounded-full shadow-2xl border border-white/20"
          >
            <form onSubmit={handleSearch} className="flex flex-col md:flex-row items-center gap-2">
                <div className="flex-1 w-full px-6 py-3 flex items-center gap-3">
                    <Search className="text-white/60" size={20} />
                    <input
                        type="text"
                        placeholder="Where are you going?"
                        className="bg-transparent border-none outline-none w-full text-white placeholder:text-white/60 text-lg"
                        value={filters.location}
                        onChange={(e) => setFilters({...filters, location: e.target.value})}
                    />
                </div>
                <div className="hidden md:block w-px h-8 bg-white/20"></div>
                <div className="flex-1 w-full px-6 py-3">
                    <input
                        type="number"
                        placeholder="Max Price ($)"
                        className="bg-transparent border-none outline-none w-full text-white placeholder:text-white/60 text-lg"
                        value={filters.priceMax}
                        onChange={(e) => setFilters({...filters, priceMax: e.target.value})}
                    />
                </div>
                <div className="flex gap-2 p-1">
                    <Button
                        type="button"
                        variant="secondary"
                        className="rounded-full bg-white/10 text-white border-white/20 hover:bg-white/20"
                        onClick={() => setShowFilters(!showFilters)}
                    >
                        <SlidersHorizontal size={20} />
                    </Button>
                    <Button type="submit" className="rounded-full px-8 py-3 shadow-xl">Search</Button>
                </div>
            </form>
          </motion.div>

          <AnimatePresence>
            {showFilters && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="mt-4 bg-white rounded-2xl p-6 shadow-2xl text-gray-900 grid grid-cols-2 md:grid-cols-4 gap-4"
                >
                    {amenityOptions.map(option => (
                        <label key={option} className="flex items-center gap-3 cursor-pointer group">
                            <input
                                type="checkbox"
                                className="w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                                checked={filters.amenities.includes(option)}
                                onChange={() => {
                                    const newAms = filters.amenities.includes(option)
                                        ? filters.amenities.filter(a => a !== option)
                                        : [...filters.amenities, option];
                                    setFilters({...filters, amenities: newAms});
                                }}
                            />
                            <span className="font-medium group-hover:text-primary-600 transition-colors">{option}</span>
                        </label>
                    ))}
                </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="pt-20 px-4 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-10">
            <div>
                <h2 className="text-3xl font-bold text-gray-900">Recommended for you</h2>
                <p className="text-gray-500 mt-1">Based on location and price preferences</p>
            </div>
            <div className="flex gap-2">
                <span className="text-sm font-medium text-gray-500">{rooms.length} results found</span>
            </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="bg-gray-100 animate-pulse rounded-2xl h-[450px]"></div>
            ))}
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            {rooms.map((room, index) => (
              <motion.div
                key={room._id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
              >
              <Link to={`/room/${room._id}`}>
                <Card className="group cursor-pointer h-full transition-all duration-300 hover:shadow-2xl border-none ring-1 ring-gray-200">
                  <div className="relative aspect-[1/1.1] overflow-hidden">
                    <img
                      src={room.images[0] || 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1000'}
                      alt={room.title}
                      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 flex flex-col gap-2">
                        <button
                            onClick={(e) => toggleWishlist(e, room._id)}
                            className={`p-2 rounded-full backdrop-blur-md transition-all ${
                                wishlist.includes(room._id)
                                    ? 'bg-red-500 text-white'
                                    : 'bg-black/20 text-white hover:bg-black/40'
                            }`}
                        >
                            <Heart size={20} fill={wishlist.includes(room._id) ? "currentColor" : "none"} />
                        </button>
                    </div>
                    <div className="absolute bottom-4 left-4">
                        <div className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold text-gray-900 shadow-lg">
                            ${room.price}/mo
                        </div>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center text-gray-500 text-xs font-semibold tracking-wider uppercase mb-2">
                      <MapPin size={12} className="mr-1 text-primary-600" />
                      {room.location}
                    </div>
                    <h3 className="text-lg font-bold mb-3 text-gray-900 line-clamp-1 group-hover:text-primary-600 transition-colors">{room.title}</h3>
                    <div className="flex gap-3 text-gray-400">
                      {room.amenities.slice(0, 3).map(am => (
                        <div key={am} className="p-1.5 bg-gray-50 rounded-lg group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
                            {am === 'WiFi' && <Wifi size={16} />}
                            {am === 'Parking' && <Car size={16} />}
                            {am === 'AC' && <Wind size={16} />}
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </Link>
              </motion.div>
            ))}
            {rooms.length === 0 && (
                <div className="text-center col-span-full py-24 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                    <p className="text-xl font-medium text-gray-900">No matching rooms found</p>
                    <p className="text-gray-500 mt-2">Try adjusting your filters or search location.</p>
                    <Button variant="outline" className="mt-6" onClick={() => {setFilters({location:'', priceMax:'', amenities:[]}); fetchRooms();}}>Clear All Filters</Button>
                </div>
            )}
          </motion.div>
        )}
      </section>
    </div>
  );
};

export default Home;
