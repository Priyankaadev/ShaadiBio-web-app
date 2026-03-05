import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { 
  FileText, 
  Shield, 
  Sparkles, 
  LayoutTemplate, 
  LogOut, 
  ChevronRight, 
  Unlock, 
  Heart,
  Crown // Added Crown
} from 'lucide-react';
import { logoutUser } from '../reduxSlices/auth/authSlice';
import { resetBiodata } from '../reduxSlices/biodata/biodataSlice';

const Home = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logoutUser());
  };

  const handleStartBuilder = () => {
    dispatch(resetBiodata());
    navigate('/builder');
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fbfbfd] text-[#1d1d1f] selection:bg-rose-200 overflow-x-hidden font-sans">
      
      {/* Navigation Bar */}
      <nav className="bg-[#fbfbfd]/80 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-gradient-to-br from-rose-400 to-rose-600  p-2 rounded-xl text-white shadow-sm group-hover:shadow-md transition-all">
              <Heart className="h-5 w-5 fill-current" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-[#2C2A29]">ShaadiBio</span>
          </Link>
          
          <div className="flex items-center gap-6 text-sm font-semibold">
            {/* Added Pricing Link in Nav */}
            <Link to="/pricing" className="text-gray-500 hover:text-gray-900 transition-colors hidden sm:block">
              Pricing
            </Link>

            {user ? (
              <>
                <Link to="/dashboard" className="text-gray-500 hover:text-gray-900 transition-colors">
                  Dashboard
                </Link>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-rose-600 hover:text-rose-700 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-500 hover:text-gray-900 hidden sm:block">
                  Log in
                </Link>
                <Link to="/register" className="px-5 py-2 rounded-full bg-[#1d1d1f] text-white hover:bg-black transition-all shadow-sm">
                  Sign up free
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <main className="flex-grow flex flex-col items-center">
        
        {/* Hero Section */}
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16 flex flex-col items-center text-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
            }}
            className="flex flex-col items-center"
          >
            <motion.h2 variants={fadeUpVariant} className="text-rose-600 font-bold tracking-widest uppercase text-xs mb-4">
              Professional Marriage Biodata Generator
            </motion.h2>

            <motion.h1 variants={fadeUpVariant} className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter leading-[1] mb-6">
              Create. Customize. <br />
              <span className="text-gray-400">Download instantly.</span>
            </motion.h1>

            <motion.p variants={fadeUpVariant} className="text-xl md:text-2xl text-gray-500 max-w-2xl mb-10 font-medium leading-relaxed">
              Design a beautiful marriage biodata for free. {user ? "Manage multiple versions" : "Guest Users can try templates and download instantly"}.
              <br />
              <span className="text-rose-600 font-bold">Upgrade to Premium for Elite templates and clean PDFs.</span>
            </motion.p>

            <motion.div variants={fadeUpVariant} className="flex flex-col sm:flex-row items-center gap-6">
              <button 
                onClick={handleStartBuilder}
                className="px-8 py-4 text-lg font-bold rounded-full bg-rose-600 text-white hover:bg-rose-700 hover:scale-105 transition-all shadow-xl shadow-rose-200"
              >
                {user ? "Back to Builder" : "Start for Free"}
              </button>
              <Link 
                to="/pricing" 
                className="group flex items-center gap-1 text-lg font-bold text-gray-900 hover:text-rose-600 transition-colors"
              >
                View Premium Plans
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Product Showcase */}
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-32"
        >
          <div className="relative rounded-[2.5rem] p-2 bg-white/50 border border-gray-200 shadow-2xl">
            <div className="aspect-[16/10] rounded-[2rem] overflow-hidden bg-gray-100 border border-gray-200 relative">
              <img 
                src='/heroMockup1.png' 
                alt="ShaadiBio Preview" 
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent pointer-events-none"></div>
            </div>
          </div>
        </motion.div>

        {/* Features Section */}
        <div className="w-full bg-white py-32 border-t border-gray-200/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-24">
              <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6">Built for results.</h2>
              <p className="text-xl text-gray-500 max-w-2xl mx-auto font-medium">Everything you need to create a professional first impression.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24">
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <div className="mb-6 w-14 h-14 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-600 relative">
                  <LayoutTemplate className="w-8 h-8 stroke-[2]" />
                  {/* Premium Badge on feature */}
                  <div className="absolute -top-2 -right-2 bg-amber-500 text-white p-1 rounded-full shadow-sm">
                    <Crown className="w-3 h-3" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3">Elite Templates</h3>
                <p className="text-gray-500 text-lg leading-relaxed font-medium">
                  Switch between traditional, modern, and highly-curated <span className="text-amber-600 font-bold">Premium designs</span>. Customize fonts and colors to match your personality.
                </p>
              </div>

              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <div className="mb-6 w-14 h-14 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-600">
                  <Shield className="w-8 h-8 stroke-[2]" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Privacy First</h3>
                <p className="text-gray-500 text-lg leading-relaxed font-medium">
                  Control who sees your income and contact details.
                  Secure data encryption ensures your information stays private.
                </p>
              </div>

              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <div className="mb-6 w-14 h-14 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-600">
                  <Unlock className="w-8 h-8 stroke-[2]" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Flexible Downloads</h3>
                <p className="text-gray-500 text-lg leading-relaxed font-medium">
                  Guest users get high-res watermarked PDFs.
                  <span className="text-amber-600 font-bold"> Subscribe </span> to remove watermarks and save multiple versions.
                </p>
              </div>
            </div>
          </div>
        </div>

      </main>

      <footer className="bg-[#fbfbfd] py-12 text-center border-t border-gray-200">
        <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">© {new Date().getFullYear()} ShaadiBio. Built for Happy Unions.</p>
      </footer>
    </div>
  );
};

export default Home;