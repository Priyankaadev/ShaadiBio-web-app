import React, { useState, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { doc, setDoc, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../services/firebase';
import { setBiodataId } from '../reduxSlices/biodata/biodataSlice';
import { toast } from 'react-hot-toast';
import { 
  User, 
  BookOpen, 
  Users, 
  Star, 
  Phone, 
  Image as ImageIcon,
  Download,
  FileText,
  ChevronLeft,
  CheckCircle2,
  CloudUpload,
  Loader2
} from 'lucide-react';

import PersonalForm from '../components/forms/PersonalForm';
import ContactForm from '../components/forms/ContactForm';
import FamilyDetailsForm from '../components/forms/FamilyDetailsForm';
import HoroscopeForm from '../components/forms/HoroscopeForm';
import PhotoForm from '../components/forms/PhotoForm';
import ClassicTemplate from '../components/templates/ClassicTemplate';
import EducationProfessionForm from '@/components/forms/EducationProfessionFrom';

const Builder = () => {
  const dispatch = useDispatch();
  const biodata = useSelector((state) => state.biodata);
  const { user } = useSelector((state) => state.auth);
  
  const [activeSection, setActiveSection] = useState('personal');
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const templateRef = useRef(null);

  const formSections = [
    { id: 'personal', label: 'Personal Details', icon: User },
    { id: 'contact', label: 'Contact & Privacy', icon: Phone },
    { id: 'education', label: 'Education & Career', icon: BookOpen },
    { id: 'family', label: 'Family Background', icon: Users },
    { id: 'horoscope', label: 'Horoscope (Optional)', icon: Star },
    { id: 'photo', label: 'Profile Photo', icon: ImageIcon },
  ];

  const saveToCloud = async (isSilent = false) => {
    if (!user) return;
    if (!isSilent) setIsSaving(true);

    try {
      const uid = user.uid;
      const payload = {
        ...biodata,
        updatedAt: serverTimestamp(),
        userId: uid,
        title: biodata.personalDetails.fullName || 'Untitled Biodata'
      };

      if (biodata.id) {
        await setDoc(doc(db, `users/${uid}/biodatas`, biodata.id), payload);
      } else {
        const docRef = await addDoc(collection(db, `users/${uid}/biodatas`), payload);
        dispatch(setBiodataId(docRef.id));
      }
      
      if (!isSilent) toast.success("Progress saved to cloud");
    } catch (error) {
      console.error("Cloud Save Error:", error);
      if (!isSilent) toast.error("Failed to save progress");
    } finally {
      if (!isSilent) setIsSaving(false);
    }
  };

  useEffect(() => {
    const autoSaveInterval = setInterval(() => {
      saveToCloud(true);
    }, 60000); // Auto-save every 60 seconds

    return () => clearInterval(autoSaveInterval);
  }, [biodata, user]);

  const handleDownloadPDF = async () => {
    const element = templateRef.current;
    if (!element) return;

    setIsDownloading(true);
    try {
      const canvas = await html2canvas(element, {
        scale: 3,
        useCORS: true,
        logging: false,
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      pdf.addImage(imgData, 'PNG', 0, 0, 210, 297);
      const fileName = `${biodata.personalDetails.fullName || 'Biodata'}_ShaadiBio.pdf`;
      pdf.save(fileName);
    } catch (error) {
      console.error("PDF Export Error:", error);
      toast.error("Failed to generate PDF");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white overflow-hidden">
      <header className="h-16 border-b border-gray-200 bg-white flex items-center justify-between px-6 shrink-0 z-30">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-all active:scale-95">
            <div className="bg-rose-600 p-1.5 rounded-lg">
              <FileText className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900 hidden md:block tracking-tight">
              Shaadi<span className="text-rose-600">Bio</span>
            </span>
          </Link>
          
          <div className="h-6 w-[1px] bg-gray-200 hidden md:block"></div>

          <Link 
            to="/dashboard" 
            className="flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-rose-600 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-1.5 text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span className="text-xs font-bold uppercase tracking-wider">
              {isSaving ? 'Saving...' : 'Cloud Synced'}
            </span>
          </div>

          <button 
            onClick={() => saveToCloud(false)}
            disabled={isSaving}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 transition-all"
          >
            {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <CloudUpload className="w-4 h-4" />}
            Save Draft
          </button>
          
          <button 
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-sm ${
              isDownloading 
                ? 'bg-gray-400 cursor-not-allowed text-white' 
                : 'bg-gray-900 text-white hover:bg-gray-800'
            }`}
          >
            <Download className="w-4 h-4" />
            {isDownloading ? 'Generating...' : 'Download PDF'}
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <div className="w-full lg:w-[45%] xl:w-[40%] flex flex-col h-full border-r border-gray-200 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-10 relative">
          <div className="flex flex-1 overflow-hidden">
            <div className="w-20 md:w-48 bg-gray-50 border-r border-gray-200 overflow-y-auto shrink-0 flex flex-col py-4">
              {formSections.map((section) => {
                const Icon = section.icon;
                const isActive = activeSection === section.id;
                
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`flex items-center gap-3 w-full px-4 py-4 text-left transition-colors relative ${
                      isActive 
                        ? 'bg-white text-rose-600 shadow-sm' 
                        : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                  >
                    {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-rose-600" />}
                    <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-rose-600' : 'text-gray-400'}`} />
                    <span className="hidden md:block font-bold text-xs uppercase tracking-tight">{section.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex-1 overflow-y-auto p-8 bg-white">
              <div className="max-w-xl mx-auto">
                {activeSection === 'personal' && (
                  <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Personal Details</h2>
                    <PersonalForm />
                  </div>
                )}
                
                {activeSection === 'contact' && (
                  <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact & Privacy</h2>
                    <ContactForm />
                  </div>
                )}
                
                {activeSection === 'education' && (
                  <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Education & Career</h2>
                    <EducationProfessionForm />
                  </div>
                )}

                {activeSection === 'family' && (
                  <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Family Background</h2>
                    <FamilyDetailsForm />
                  </div>
                )}

                {activeSection === 'horoscope' && (
                  <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Horoscope Details</h2>
                    <HoroscopeForm />
                  </div>
                )}

                {activeSection === 'photo' && (
                  <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile Photo</h2>
                    <PhotoForm />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex lg:flex-1 bg-slate-100 relative overflow-y-auto items-start justify-center p-12">
          <div 
            ref={templateRef}
            className="w-full max-w-[210mm] min-h-[297mm] bg-white shadow-2xl rounded-sm transition-all duration-300 overflow-hidden"
            style={{ aspectRatio: '210 / 297' }}
          >
            <ClassicTemplate />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Builder;