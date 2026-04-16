import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';
import Loader from '../components/Loader';
import RoomForm from '../components/RoomForm';
import { Plus, Edit, Trash2, Check, X, LayoutGrid, ClipboardList } from 'lucide-react';
import { toast } from 'react-hot-toast';

const LandlordDashboard = () => {
  const [rooms, setRooms] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('listings');
  const [showForm, setShowForm] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [roomsRes, requestsRes] = await Promise.all([
        api.get('/rooms/my-rooms'),
        api.get('/bookings/requests'),
      ]);
      setRooms(roomsRes.data.data);
      setRequests(requestsRes.data.data);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await api.put(`/bookings/${id}`, { status });
      toast.success(`Booking ${status} successfully`);
      fetchData();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleDeleteRoom = async (id) => {
    if (!window.confirm('Are you sure you want to delete this listing?')) return;
    try {
      await api.delete(`/rooms/${id}`);
      toast.success('Listing deleted');
      fetchData();
    } catch (error) {
      toast.error('Failed to delete listing');
    }
  };

  const handleEdit = (room) => {
    setEditingRoom(room);
    setShowForm(true);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingRoom(null);
    fetchData();
  };

  if (loading && !showForm) return <Loader className="min-h-[60vh]" />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {showForm ? (
        <Card className="max-w-4xl mx-auto p-8">
          <h2 className="text-3xl font-bold mb-8">{editingRoom ? 'Edit Listing' : 'Create New Listing'}</h2>
          <RoomForm
            room={editingRoom}
            onSuccess={handleFormSuccess}
            onCancel={() => {setShowForm(false); setEditingRoom(null);}}
          />
        </Card>
      ) : (
        <>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Landlord Dashboard</h1>
              <p className="text-gray-500">Overview of your properties and incoming requests</p>
            </div>
            <Button className="gap-2 rounded-xl shadow-lg shadow-primary-600/20" onClick={() => setShowForm(true)}>
              <Plus size={20} />
              Add New Listing
            </Button>
          </div>

          <div className="flex gap-8 border-b border-gray-200 mb-8">
            <button
              className={`flex items-center gap-2 pb-4 px-2 font-semibold transition-colors relative ${activeTab === 'listings' ? 'text-primary-600' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => setActiveTab('listings')}
            >
              <LayoutGrid size={18} />
              My Listings ({rooms.length})
              {activeTab === 'listings' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600"></div>}
            </button>
            <button
              className={`flex items-center gap-2 pb-4 px-2 font-semibold transition-colors relative ${activeTab === 'requests' ? 'text-primary-600' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => setActiveTab('requests')}
            >
              <ClipboardList size={18} />
              Booking Requests ({requests.filter(r => r.status === 'pending').length} pending)
              {activeTab === 'requests' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600"></div>}
            </button>
          </div>

          {activeTab === 'listings' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {rooms.map((room) => (
                <Card key={room._id} className="group overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="h-52 overflow-hidden relative">
                    <img
                      src={room.images[0] || 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1000'}
                      alt=""
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 flex flex-col gap-2 items-end">
                      <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm ${room.isApproved ? 'bg-green-500 text-white' : 'bg-yellow-400 text-gray-900'}`}>
                        {room.isApproved ? 'Approved' : 'Pending Review'}
                      </div>
                      <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm ${room.status === 'available' ? 'bg-blue-500 text-white' : 'bg-gray-700 text-white'}`}>
                        {room.status}
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-xl mb-1 line-clamp-1">{room.title}</h3>
                    <p className="text-gray-500 text-sm mb-4">{room.location}</p>
                    <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                      <span className="font-bold text-xl text-primary-600">${room.price}<span className="text-xs text-gray-400">/mo</span></span>
                      <div className="flex gap-2">
                        <Button variant="secondary" size="sm" className="p-2.5 rounded-lg" onClick={() => handleEdit(room)}><Edit size={18} /></Button>
                        <Button variant="danger" size="sm" className="p-2.5 rounded-lg" onClick={() => handleDeleteRoom(room._id)}><Trash2 size={18} /></Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
              {rooms.length === 0 && (
                <div className="col-span-full py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 text-center">
                  <p className="text-gray-500 mb-4 italic">You haven't listed any properties yet.</p>
                  <Button variant="outline" onClick={() => setShowForm(true)}>Create Your First Listing</Button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              {requests.map((request) => (
                <Card key={request._id} className="p-6 hover:shadow-md transition-shadow">
                  <div className="flex flex-col md:flex-row justify-between gap-8">
                    <div className="flex gap-6">
                       <div className="w-24 h-24 rounded-xl overflow-hidden hidden sm:block">
                          <img src={request.room?.images[0]} className="w-full h-full object-cover" alt="" />
                       </div>
                       <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="font-bold text-xl">{request.tenant?.name}</h4>
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs font-medium uppercase">{request.status}</span>
                          </div>
                          <p className="text-gray-700 mb-4 italic">"{request.message}"</p>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span>{request.tenant?.email}</span>
                            <span>•</span>
                            <span>{request.room?.title}</span>
                          </div>
                       </div>
                    </div>
                    <div className="flex flex-row md:flex-col justify-end gap-3 shrink-0">
                      {request.status === 'pending' ? (
                        <>
                          <Button variant="primary" className="gap-2 px-6 rounded-xl" onClick={() => handleStatusUpdate(request._id, 'approved')}>
                            <Check size={18} /> Approve
                          </Button>
                          <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50 gap-2 px-6 rounded-xl" onClick={() => handleStatusUpdate(request._id, 'rejected')}>
                            <X size={18} /> Reject
                          </Button>
                        </>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className={`flex items-center gap-1.5 font-bold px-6 py-2.5 rounded-xl ${
                            request.status === 'approved' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                          }`}>
                            {request.status === 'approved' ? <Check size={18} /> : <X size={18} />}
                            {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
              {requests.length === 0 && (
                <div className="py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 text-center">
                   <p className="text-gray-500 italic">No incoming booking requests at the moment.</p>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default LandlordDashboard;
