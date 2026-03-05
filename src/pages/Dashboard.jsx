import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { 
  collection, 
  query, 
  onSnapshot, 
  orderBy, 
  deleteDoc, 
  doc 
} from 'firebase/firestore';
import { db } from '../services/firebase';
import { formatDistanceToNow } from 'date-fns';
import { 
  Plus, 
  FileText, 
  LogOut, 
  Edit3, 
  Download, 
  Clock, 
  Trash2, 
  Loader2,
  AlertCircle,
  Settings as SettingsIcon,
  Heart,
  Crown // Added Crown
} from 'lucide-react';
import { logoutUser } from '../reduxSlices/auth/authSlice';
import { resetBiodata, loadSavedBiodata } from '../reduxSlices/biodata/biodataSlice';
import { toast } from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [biodatas, setBiodatas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    // Real-time listener for the user's specific biodata collection
    const q = query(
      collection(db, `users/${user.uid}/biodatas`),
      orderBy('updatedAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const docs = [];
      querySnapshot.forEach((doc) => {
        docs.push({ id: doc.id, ...doc.data() });
      });
      setBiodatas(docs);
      setLoading(false);
    }, (error) => {
      console.error("Dashboard Fetch Error:", error);
      toast.error("Failed to sync with cloud");
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const handleLogout = () => {
    dispatch(logoutUser());
  };

  const handleCreateNew = () => {
    // Clears Redux state so the builder starts fresh
    dispatch(resetBiodata());
    navigate('/builder');
  };

  const handleEdit = (bio) => {
    // Injects the saved cloud data (including the ID) into Redux
    dispatch(loadSavedBiodata(bio));
    navigate('/builder');
  };

  const handleDelete = async (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!window.confirm("Delete this biodata permanently?")) return;

    try {
      await deleteDoc(doc(db, `users/${user.uid}/biodatas`, id));
      toast.success("Biodata removed");
    } catch (error) {
      toast.error("Could not delete from cloud");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      
      {/* --- DASHBOARD NAVIGATION --- */}
      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
         <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-gradient-to-br from-rose-400 to-rose-600  p-2 rounded-xl text-white shadow-sm group-hover:shadow-md transition-all">
              <Heart className="h-5 w-5 fill-current" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-[#2C2A29]">ShaadiBio</span>
          </Link>
          
          <div className="flex items-center gap-4 md:gap-8">
            
            {/* Upgrade Button or PRO badge */}
            {!user?.isPremium ? (
              <Link 
                to="/pricing" 
                className="hidden sm:flex items-center gap-1.5 bg-gradient-to-r from-amber-400 to-amber-600 text-white px-4 py-1.5 rounded-full font-bold text-sm shadow-sm hover:shadow-md transition-all hover:scale-105"
              >
                <Crown className="w-4 h-4" /> 
                Upgrade
              </Link>
            ) : (
              <span className="hidden sm:flex items-center gap-1 text-amber-500 font-bold text-xs uppercase tracking-widest bg-amber-50 px-3 py-1 rounded-full">
                <Crown className="w-3 h-3" /> PRO
              </span>
            )}

            <Link to="/settings" className="text-gray-500 hover:text-gray-900 p-2 transition-colors">
              <SettingsIcon className="w-5 h-5" />
            </Link>
            <div className="h-6 w-[1px] bg-gray-200 hidden md:block"></div>
            <span className="text-sm font-bold text-gray-700 hidden md:block uppercase tracking-wider">
              {user?.displayName || 'User'}
            </span>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm font-bold text-rose-600 hover:text-rose-700 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </nav>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
          <div>
            <h1 className="text-4xl font-black text-gray-900 tracking-tight">Your Dashboard</h1>
            <p className="text-gray-500 mt-2 text-lg">Create, edit, and manage your marriage biodatas.</p>
          </div>
          <button 
            onClick={handleCreateNew}
            className="flex items-center justify-center gap-2 bg-rose-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-rose-700 shadow-lg hover:shadow-rose-200 transition-all active:scale-95"
          >
            <Plus className="w-6 h-6" />
            Create New Biodata
          </button>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center h-80 text-gray-400">
            <Loader2 className="w-12 h-12 animate-spin mb-4 text-rose-500" />
            <p className="font-bold text-lg">Syncing with cloud...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Action Card: Start New */}
            <button 
              onClick={handleCreateNew}
              className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-3xl p-10 h-72 hover:border-rose-500 hover:bg-rose-50 transition-all group bg-white/40"
            >
              <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Plus className="w-10 h-10 text-rose-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">New Biodata</h3>
              <p className="text-sm text-gray-500 mt-2 text-center max-w-[200px]">Start fresh with a blank template</p>
            </button>

            {/* List of Saved Biodatas */}
            {biodatas.map((bio) => (
              <div 
                key={bio.id} 
                className="bg-white border border-gray-200 rounded-3xl p-8 h-72 flex flex-col justify-between shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all relative group overflow-hidden"
              >
                {/* Delete Trigger */}
                <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={(e) => handleDelete(e, bio.id)}
                    className="p-2.5 bg-red-50 text-red-500 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <div className="w-14 h-14 bg-rose-50 rounded-2xl flex items-center justify-center mb-6">
                    <FileText className="w-7 h-7 text-rose-600" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-gray-900 truncate pr-10">
                    {bio.personalDetails?.fullName || 'Untitled Draft'}
                  </h3>
                  <div className="flex items-center gap-2 text-xs font-black text-gray-400 mt-3 uppercase tracking-widest">
                    <Clock className="w-4 h-4 text-rose-400" />
                    {bio.updatedAt 
                      ? `Edited ${formatDistanceToNow(bio.updatedAt.toDate())} ago` 
                      : 'Just now'
                    }
                  </div>
                </div>
                
                <div className="flex items-center gap-4 border-t border-gray-100 pt-6">
                  <button 
                    onClick={() => handleEdit(bio)}
                    className="flex-1 flex items-center justify-center gap-2 bg-gray-900 text-white py-3 rounded-xl font-bold text-sm hover:bg-gray-800 transition-all shadow-md active:scale-95"
                  >
                    <Edit3 className="w-4 h-4" /> Edit
                  </button>
                  <button 
                    onClick={() => handleEdit(bio)}
                    className="flex-1 flex items-center justify-center gap-2 bg-white border-2 border-rose-600 text-rose-600 py-3 rounded-xl font-bold text-sm hover:bg-rose-50 transition-all active:scale-95"
                  >
                    <Download className="w-4 h-4" /> PDF
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State Instructions */}
        {!loading && biodatas.length === 0 && (
          <div className="mt-16 bg-white border border-rose-100 rounded-3xl p-10 flex flex-col md:flex-row gap-8 items-center shadow-sm">
            <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center shrink-0">
              <AlertCircle className="w-10 h-10 text-rose-500" />
            </div>
            <div>
              <h4 className="text-2xl font-bold text-gray-900">Your collection is empty</h4>
              <p className="text-gray-600 mt-2 max-w-2xl leading-relaxed">
                Start building your first marriage biodata. Every change you make in the builder is automatically synced to your account so you can finish it on any device.
              </p>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400 text-sm font-medium">© {new Date().getFullYear()} ShaadiBio. Premium Biodata Maker.</p>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;