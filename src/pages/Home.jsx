import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, Shield, Sparkles, LayoutTemplate, LogOut, ChevronRight } from 'lucide-react';
// import { useSelector, useDispatch } from 'react-redux';
// import { logoutUser } from '../reduxSlices/auth/authSlice';

const Home = () => {
  // Mocking auth for demonstration
  const isAuthenticated = false; 
  // const dispatch = useDispatch();

  const handleLogout = () => {
    // dispatch(logoutUser());
    console.log("Logged out");
  };

  // Framer Motion animation variants for clean, staggered entrances
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    // Apple often uses a very specific off-white background (#fbfbfd) and dark gray text (#1d1d1f)
    <div className="min-h-screen flex flex-col bg-[#fbfbfd] text-[#1d1d1f] selection:bg-rose-200 overflow-x-hidden">
      
      {/* Navigation Bar - Ultra Minimalist Frosted Glass */}
      <nav className="bg-[#fbfbfd]/80 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-50 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="text-rose-600 transition-transform group-hover:scale-105">
              <FileText className="h-6 w-6 fill-current" />
            </div>
            <span className="text-xl font-semibold tracking-tight">
              ShaadiBio
            </span>
          </Link>
          
          <div className="flex items-center gap-6 text-sm font-medium">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="text-gray-500 hover:text-gray-900 transition-colors">
                  Dashboard
                </Link>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-500 hover:text-gray-900 transition-colors hidden sm:block">
                  Log in
                </Link>
                {/* Apple-style pill button */}
                <Link to="/register" className="px-5 py-2 rounded-full bg-[#1d1d1f] text-white hover:bg-black hover:scale-105 transition-all shadow-sm">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <main className="flex-grow flex flex-col items-center">
        
        {/* Hero Section - Centered, massive typography */}
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 flex flex-col items-center text-center">
          
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
            }}
            className="flex flex-col items-center"
          >
            <motion.h2 variants={fadeUpVariant} className="text-rose-600 font-semibold tracking-wide uppercase text-sm md:text-base mb-4">
              The #1 Biodata Builder
            </motion.h2>

            <motion.h1 variants={fadeUpVariant} className="text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] font-bold tracking-tighter leading-[1.05] mb-6">
              Your perfect match. <br />
              <span className="text-gray-400">Starts here.</span>
            </motion.h1>

            <motion.p variants={fadeUpVariant} className="text-xl md:text-2xl text-gray-500 max-w-2xl mb-10 font-medium">
              Create a beautifully crafted, print-ready marriage biodata in minutes. Designed to impress.
            </motion.p>

            <motion.div variants={fadeUpVariant} className="flex flex-col sm:flex-row items-center gap-6">
              <Link 
                to="/builder" 
                className="px-6 py-3 text-lg font-medium rounded-full bg-rose-600 text-white hover:bg-rose-700 hover:scale-105 transition-all shadow-lg shadow-rose-600/20"
              >
                Create Biodata Now
              </Link>
              <Link 
                to="/templates" 
                className="group flex items-center gap-1 text-lg font-medium text-blue-600 hover:text-blue-700 transition-colors"
              >
                View templates 
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* The Massive Product Showcase Image */}
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-32"
        >
          <div className="relative rounded-[2rem] p-2 md:p-4 bg-white/50 ">
            <div className="aspect-[4/3] md:aspect-[16/9] rounded-[1.5rem] overflow-hidden bg-gray-100 border border-gray-200 relative">
              
              <img 
                src='/heroMockup1.png' 
                alt="ShaadiBio Product Interface" 
                className="w-full h-full object-cover object-top"
              />
              
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-[1.5rem]"></div>
            </div>
          </div>
        </motion.div>

        <div className="w-full bg-white py-32 border-t border-gray-200/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center mb-24">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Brilliant by design.</h2>
              <p className="text-xl text-gray-500 max-w-2xl mx-auto">Everything you need to present your best self, without the clutter.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
              
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <div className="mb-6 text-rose-600">
                  <LayoutTemplate className="w-12 h-12 stroke-[1.5]" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">Premium Templates</h3>
                <p className="text-gray-500 text-lg leading-relaxed">
                  Carefully crafted typography and layouts that make your details easy to read and beautiful to look at.
                </p>
              </div>

              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <div className="mb-6 text-rose-600">
                  <Shield className="w-12 h-12 stroke-[1.5]" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">Absolute Privacy</h3>
                <p className="text-gray-500 text-lg leading-relaxed">
                  Your data remains yours. Hide contact details or sensitive information with a single click before sharing.
                </p>
              </div>

              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <div className="mb-6 text-rose-600">
                  <Sparkles className="w-12 h-12 stroke-[1.5]" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">Instant PDF</h3>
                <p className="text-gray-500 text-lg leading-relaxed">
                  Export to a high-resolution, print-ready PDF instantly. No waiting, no watermarks, just perfect results.
                </p>
              </div>

            </div>
          </div>
        </div>

      </main>

      {/* Minimalist Footer */}
      <footer className="bg-[#fbfbfd] py-8 text-center border-t border-gray-200">
        <p className="text-sm text-gray-400 font-medium">© {new Date().getFullYear()} ShaadiBio. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;