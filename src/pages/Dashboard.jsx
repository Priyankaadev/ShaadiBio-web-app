import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { Plus, FileText, Settings, LogOut, Edit3, Download, Clock } from 'lucide-react';
import { logoutUser } from '../reduxSlices/auth/authSlice';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logoutUser());
  };

  const dummySavedBiodatas = [
    { id: 1, title: 'My Main Biodata', lastEdited: '2 hours ago', template: 'Classic' },
    { id: 2, title: 'Modern Version', lastEdited: '3 days ago', template: 'Modern' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
         <Link 
      to="/" 
      className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-all active:scale-95 group"
    >
      <div className="bg-rose-600 p-1.5 rounded-lg group-hover:shadow-md transition-all">
        <FileText className="h-6 w-6 text-white" />
      </div>
      <span className="text-2xl font-bold text-gray-900 tracking-tight">
        Shaadi<span className="text-rose-600">Bio</span>
      </span>
    </Link>
          
          <div className="flex items-center gap-6">
            <span className="text-sm font-medium text-gray-600 hidden md:block">
              Hello, {user?.displayName || 'User'}
            </span>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-rose-600 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Your Dashboard</h1>
            <p className="text-gray-500 mt-1">Manage your saved biodatas and account settings.</p>
          </div>
          <Link 
            to="/builder"
            className="flex items-center justify-center gap-2 bg-rose-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-rose-700 shadow-sm transition-all"
          >
            <Plus className="w-5 h-5" />
            Create New Biodata
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <Link 
            to="/builder"
            className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-2xl p-8 h-64 hover:border-rose-500 hover:bg-rose-50 transition-all group"
          >
            <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Plus className="w-8 h-8 text-rose-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">Start from Scratch</h3>
            <p className="text-sm text-gray-500 mt-1 text-center">Choose a template and enter your details</p>
          </Link>

          {dummySavedBiodatas.map((bio) => (
            <div key={bio.id} className="bg-white border border-gray-200 rounded-2xl p-6 h-64 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                    <FileText className="w-6 h-6 text-gray-600" />
                  </div>
                  <span className="bg-gray-100 text-gray-600 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
                    {bio.template}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 truncate">{bio.title}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                  <Clock className="w-4 h-4" />
                  Edited {bio.lastEdited}
                </div>
              </div>
              
              <div className="flex items-center gap-3 border-t border-gray-100 pt-4 mt-4">
                <Link to="/builder" className="flex-1 flex items-center justify-center gap-2 bg-gray-50 hover:bg-gray-100 text-gray-700 py-2 rounded-lg font-medium transition-colors">
                  <Edit3 className="w-4 h-4" /> Edit
                </Link>
                <button className="flex-1 flex items-center justify-center gap-2 bg-rose-50 hover:bg-rose-100 text-rose-700 py-2 rounded-lg font-medium transition-colors">
                  <Download className="w-4 h-4" /> PDF
                </button>
              </div>
            </div>
          ))}

        </div>

        <div className="mt-12 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Settings className="w-6 h-6 text-gray-400" />
            <h2 className="text-xl font-bold text-gray-900">Account Settings</h2>
          </div>
          <p className="text-gray-600 text-sm mb-4">Manage your subscription, profile details, and privacy settings.</p>
          <button className="text-rose-600 font-semibold text-sm hover:underline">
            Go to Settings &rarr;
          </button>
        </div>

      </main>
    </div>
  );
};

export default Dashboard;