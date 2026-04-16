import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';
import Loader from '../components/Loader';
import { Users, Home, BookOpen, DollarSign, ShieldAlert, ShieldCheck, Activity, Search } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, usersRes, roomsRes] = await Promise.all([
        api.get('/admin/analytics'),
        api.get('/admin/users'),
        api.get('/admin/rooms'),
      ]);
      setStats(statsRes.data.data);
      setUsers(usersRes.data.data);
      setRooms(roomsRes.data.data);
    } catch (error) {
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const toggleUserStatus = async (userId) => {
    try {
      await api.put(`/admin/users/${userId}/suspend`);
      toast.success('User status updated');
      fetchData();
    } catch (error) {
      toast.error('Failed to update user');
    }
  };

  const toggleRoomApproval = async (roomId, currentStatus) => {
    try {
      await api.put(`/admin/rooms/${roomId}/approve`, { isApproved: !currentStatus });
      toast.success('Room status updated');
      fetchData();
    } catch (error) {
      toast.error('Failed to update room');
    }
  };

  if (loading) return <Loader className="min-h-[60vh]" />;

  const StatCard = ({ icon: Icon, label, value, color, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
    >
        <Card className="p-6 border-none shadow-xl ring-1 ring-gray-100 relative overflow-hidden group">
            <div className={`absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 rounded-full opacity-10 transition-transform group-hover:scale-125 ${color}`}></div>
            <div className="flex items-center gap-5">
                <div className={`p-4 rounded-2xl ${color} text-white shadow-lg`}>
                <Icon size={28} />
                </div>
                <div>
                <p className="text-sm text-gray-400 font-bold uppercase tracking-wider">{label}</p>
                <p className="text-3xl font-black text-gray-900 mt-1">{value}</p>
                </div>
            </div>
        </Card>
    </motion.div>
  );

  const filteredUsers = users.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
            <div className="flex items-center gap-3 mb-2">
                <Activity className="text-primary-600" size={32} />
                <h1 className="text-4xl font-black text-gray-900 tracking-tight">System Control Panel</h1>
            </div>
            <p className="text-gray-500 font-medium">Global administration and system health monitoring</p>
        </div>
        <div className="bg-white p-1 rounded-2xl shadow-sm ring-1 ring-gray-200 flex gap-1">
            <button
                onClick={() => setActiveTab('overview')}
                className={`px-6 py-2.5 rounded-xl font-bold transition-all ${activeTab === 'overview' ? 'bg-gray-900 text-white shadow-lg' : 'text-gray-500 hover:bg-gray-50'}`}
            >
                Users
            </button>
            <button
                onClick={() => setActiveTab('rooms')}
                className={`px-6 py-2.5 rounded-xl font-bold transition-all ${activeTab === 'rooms' ? 'bg-gray-900 text-white shadow-lg' : 'text-gray-500 hover:bg-gray-50'}`}
            >
                Listings
            </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        <StatCard icon={Users} label="Total Users" value={stats?.users} color="bg-indigo-600" delay={0.1} />
        <StatCard icon={Home} label="Properties" value={stats?.rooms} color="bg-fuchsia-600" delay={0.2} />
        <StatCard icon={BookOpen} label="Bookings" value={stats?.bookings} color="bg-orange-500" delay={0.3} />
        <StatCard icon={DollarSign} label="Total Volume" value={`$${stats?.earnings.toLocaleString()}`} color="bg-emerald-600" delay={0.4} />
      </div>

      {activeTab === 'overview' ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center gap-2">
                User Management
                <span className="text-sm font-medium text-gray-400 bg-gray-100 px-3 py-1 rounded-full">{users.length}</span>
            </h2>
            <div className="relative w-full md:w-96">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                    type="text"
                    placeholder="Search name or email..."
                    className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
          </div>
          <Card className="overflow-hidden border-none shadow-2xl ring-1 ring-gray-100 rounded-3xl">
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50/50 border-b border-gray-100">
                    <tr>
                        <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">User Details</th>
                        <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Account Type</th>
                        <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                        <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Actions</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                    {filteredUsers.map((user) => (
                        <tr key={user._id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-8 py-6">
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold">
                                    {user.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900">{user.name}</p>
                                    <p className="text-sm text-gray-500">{user.email}</p>
                                </div>
                            </div>
                        </td>
                        <td className="px-8 py-6">
                            <span className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-tighter ${
                                user.role === 'landlord' ? 'bg-indigo-100 text-indigo-700' : 'bg-sky-100 text-sky-700'
                            }`}>
                            {user.role}
                            </span>
                        </td>
                        <td className="px-8 py-6">
                            {user.isSuspended ? (
                            <span className="text-red-500 bg-red-50 px-3 py-1.5 rounded-full flex items-center gap-2 text-xs font-bold w-fit">
                                <ShieldAlert size={14} /> Suspended
                            </span>
                            ) : (
                            <span className="text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full flex items-center gap-2 text-xs font-bold w-fit">
                                <ShieldCheck size={14} /> Active
                            </span>
                            )}
                        </td>
                        <td className="px-8 py-6">
                            <Button
                            variant={user.isSuspended ? 'primary' : 'outline'}
                            size="sm"
                            className="rounded-xl font-bold px-6"
                            onClick={() => toggleUserStatus(user._id)}
                            >
                            {user.isSuspended ? 'Activate' : 'Suspend'}
                            </Button>
                        </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
          </Card>
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-2xl font-bold mb-8">Property Moderation</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.map((room) => (
                <Card key={room._id} className="group overflow-hidden border-none shadow-xl ring-1 ring-gray-100 rounded-3xl">
                    <div className="relative h-48">
                        <img src={room.images[0]} className="h-full w-full object-cover transition-transform group-hover:scale-105 duration-500" alt="" />
                        <div className={`absolute top-4 left-4 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                            room.isApproved ? 'bg-emerald-500 text-white' : 'bg-amber-400 text-gray-900'
                        }`}>
                            {room.isApproved ? 'Approved' : 'Pending Review'}
                        </div>
                    </div>
                    <div className="p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h4 className="font-bold text-xl line-clamp-1">{room.title}</h4>
                                <p className="text-sm text-gray-500 font-medium">{room.location}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 mb-6 p-3 bg-gray-50 rounded-2xl">
                             <div className="h-8 w-8 rounded-full bg-white flex items-center justify-center font-bold text-xs text-primary-600 shadow-sm">
                                {room.landlord?.name.charAt(0)}
                             </div>
                             <p className="text-xs font-bold text-gray-500 italic">Host: {room.landlord?.name}</p>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="font-black text-2xl text-primary-600">${room.price.toLocaleString()}</span>
                            <Button
                                variant={room.isApproved ? 'outline' : 'primary'}
                                size="sm"
                                className="rounded-xl px-6 font-bold"
                                onClick={() => toggleRoomApproval(room._id, room.isApproved)}
                            >
                                {room.isApproved ? 'Revoke' : 'Approve'}
                            </Button>
                        </div>
                    </div>
                </Card>
            ))}
            {rooms.length === 0 && <p className="col-span-full py-20 text-center text-gray-500 font-medium italic">No listings in the system.</p>}
            </div>
        </motion.div>
      )}
    </div>
  );
};

export default AdminDashboard;
