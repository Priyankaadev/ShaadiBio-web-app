import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FileText, Shield, Sparkles, LayoutTemplate, LogOut, ArrowRight } from 'lucide-react';
import { logoutUser } from '../reduxSlices/auth/authSlice';

const Home = () => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  

  const handleLogout = () => {
    dispatch(logoutUser());
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      
      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
        
        >
         <Link 
      to="/" 
      className="flex items-center gap-2 transition-all hover:opacity-80 active:scale-95 cursor-pointer group"
    >
      <div className="bg-rose-600 p-1.5 rounded-lg group-hover:shadow-md transition-all">
        <FileText className="h-6 w-6 text-white" />
      </div>
      <span className="text-2xl font-bold text-gray-900 tracking-tight">
        Shaadi<span className="text-rose-600">Bio</span>
      </span>
    </Link>
          
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="text-gray-600 hover:text-rose-600 font-medium transition-colors">
                  Dashboard
                </Link>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-rose-600 bg-rose-50 hover:bg-rose-100 font-medium transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-rose-600 font-medium transition-colors">
                  Log in
                </Link>
                <Link to="/register" className="px-5 py-2.5 rounded-lg bg-rose-600 text-white font-medium hover:bg-rose-700 transition-colors shadow-sm">
                  Sign up free
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-sm font-semibold tracking-wide mb-6">
                #1 Marriage Biodata Maker
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Create Your Perfect <br className="hidden lg:block"/>
                <span className="text-rose-600">Marriage Biodata</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl">
                Impress potential matches with beautifully designed, professional biodatas. Choose a template, fill in your details, and download your high-quality PDF in minutes.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 w-full justify-center lg:justify-start">
                <Link 
                  to="/builder" 
                  className="flex items-center justify-center gap-2 px-8 py-4 text-lg font-bold rounded-xl bg-rose-600 text-white hover:bg-rose-700 hover:shadow-lg transition-all"
                >
                  Create Biodata Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link 
                  to="/templates" 
                  className="flex items-center justify-center px-8 py-4 text-lg font-bold rounded-xl bg-white text-gray-700 border-2 border-gray-200 hover:border-rose-200 hover:bg-rose-50 transition-all"
                >
                  View Templates
                </Link>
              </div>
            </div>

         <div className="relative mx-auto w-full max-w-md lg:max-w-full">
              <div className="aspect-[3/4] rounded-2xl border-8 border-white shadow-2xl overflow-hidden relative">
                <img 
                  src='/heroMockup.png' 
                  alt="Marriage Biodata Template Preview" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>


          </div>
        </div>

        {/* Features Section */}
        <div className="bg-white py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900">Everything you need to stand out</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-rose-100 flex items-center justify-center mb-6 text-rose-600">
                  <LayoutTemplate className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Premium Templates</h3>
                <p className="text-gray-600">Choose from traditional and modern designs that highlight your personality beautifully.</p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-rose-100 flex items-center justify-center mb-6 text-rose-600">
                  <Shield className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Secure & Private</h3>
                <p className="text-gray-600">Your personal details are safe. Hide sensitive contact info or income details with privacy controls.</p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-rose-100 flex items-center justify-center mb-6 text-rose-600">
                  <Sparkles className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Instant PDF Download</h3>
                <p className="text-gray-600">Generate a high-resolution, print-ready PDF instantly. Edit and re-download anytime.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 py-12 text-center">
        <p className="text-gray-400">© {new Date().getFullYear()} ShaadiBio. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;