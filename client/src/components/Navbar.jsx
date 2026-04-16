import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import { Home as HomeIcon, LogOut, User, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-primary-600 p-1.5 rounded-lg text-white">
              <HomeIcon size={20} />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900">RoomStay</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-600 hover:text-primary-600 font-medium">Browse</Link>
            {user ? (
              <div className="flex items-center gap-6">
                {user.role === 'tenant' && (
                  <>
                    <Link to="/my-bookings" className="text-gray-600 hover:text-primary-600 font-medium">My Bookings</Link>
                    <Link to="/wishlist" className="text-gray-600 hover:text-primary-600 font-medium">Wishlist</Link>
                  </>
                )}
                {user.role === 'landlord' && (
                  <Link to="/landlord/dashboard" className="text-gray-600 hover:text-primary-600 font-medium flex items-center gap-2">
                    <LayoutDashboard size={18} />
                    Dashboard
                  </Link>
                )}
                {user.role === 'admin' && (
                  <Link to="/admin/dashboard" className="text-gray-600 hover:text-primary-600 font-medium flex items-center gap-2">
                    <LayoutDashboard size={18} />
                    Admin
                  </Link>
                )}
                <div className="flex items-center gap-4 ml-4 pl-4 border-l border-gray-200">
                  <div className="flex items-center gap-2 text-gray-700">
                    <User size={18} />
                    <span className="font-medium text-sm">{user.name}</span>
                  </div>
                  <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2">
                    <LogOut size={16} />
                    Logout
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login">
                  <Button variant="outline" size="sm">Sign In</Button>
                </Link>
                <Link to="/register">
                  <Button size="sm">Get Started</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
