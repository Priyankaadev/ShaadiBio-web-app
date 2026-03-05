import React, { useState, useRef, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import {
  doc,
  setDoc,
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../services/firebase";
import { setBiodataId } from "../reduxSlices/biodata/biodataSlice";
import { toast } from "react-hot-toast";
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
  Loader2,
  Palette,
  Eye,
  Pencil,
  AlertCircle,
  Heart,
  Crown // Added Crown icon for premium badge
} from "lucide-react";

import PersonalForm from "../components/forms/PersonalForm";
import ContactForm from "../components/forms/ContactForm";
import FamilyDetailsForm from "../components/forms/FamilyDetailsForm";
import HoroscopeForm from "../components/forms/HoroscopeForm";
import PhotoForm from "../components/forms/PhotoForm";
import ClassicTemplate from "../components/templates/ClassicTemplate";
import ModernTemplate from "../components/templates/ModernTemplate";
import RoyalTemplate from "../components/templates/RoyalTemplate";
import FloralTemplate from "../components/templates/FloralTemplate";
import MinimalTemplate from "../components/templates/MinimalTemplate";
import EducationProfessionForm from "@/components/forms/EducationProfessionFrom";
import EliteTemplate from "@/components/templates/EliteTemplate";

const Builder = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate(); // Added for redirection
  const biodata = useSelector((state) => state.biodata);
  const { user } = useSelector((state) => state.auth);

  const [activeSection, setActiveSection] = useState("design");
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showMobilePreview, setShowMobilePreview] = useState(false);

  const [themeColor, setThemeColor] = useState("#e11d48");
  const [selectedTemplate, setSelectedTemplate] = useState("classic");

  const templateRef = useRef(null);

  const formSections = [
    { id: "design", label: "Design", icon: Palette },
    { id: "personal", label: "Personal Details", icon: User },
    { id: "contact", label: "Contact & Privacy", icon: Phone },
    { id: "education", label: "Education & Career", icon: BookOpen },
    { id: "family", label: "Family Background", icon: Users },
    { id: "horoscope", label: "Horoscope (Optional)", icon: Star },
    { id: "photo", label: "Profile Photo", icon: ImageIcon },
  ];

  // Added isPremium flag to elite
  const templates = [
    { id: "classic", name: "Classic Elegance" },
    { id: "modern", name: "Modern Minimalist" },
    { id: "royal", name: "Royal Heritage" },
    { id: "floral", name: "Elegant Floral" },
    { id: "minimal", name: "Clean Simple" },
    { id: "elite", name: "Elite Style", isPremium: true }, 
  ];

  const colors = [
    "#e11d48",
    "#4f46e5",
    "#059669",
    "#d97706",
    "#475569",
    "#9333ea",
  ];

  const saveToCloud = async (isSilent = false) => {
    if (!user) return;
    if (!isSilent) setIsSaving(true);

    try {
      const uid = user.uid;
      const payload = {
        ...biodata,
        settings: { template: selectedTemplate, color: themeColor },
        updatedAt: serverTimestamp(),
        userId: uid,
        title: biodata.personalDetails?.fullName || "Untitled Biodata",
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
    if (user) {
      const autoSaveInterval = setInterval(() => {
        saveToCloud(true);
      }, 60000);
      return () => clearInterval(autoSaveInterval);
    }
  }, [biodata, user, selectedTemplate, themeColor]);

  const handleDownloadPDF = async () => {
    // PRE-DOWNLOAD CHECK: Verify Premium Status
    const currentTemplateDef = templates.find((t) => t.id === selectedTemplate);
    
    if (currentTemplateDef?.isPremium) {
      // Check if user is logged in AND has premium status
      if (!user || !user.isPremium) {
        toast.error("This is a Premium Template. Upgrade to download without watermarks!", { duration: 4000 });
        navigate('/pricing'); // Change this route to whatever your subscription page is
        return;
      }
    }

    const element = templateRef.current;
    if (!element) return;

    setIsDownloading(true);
    try {
      const canvas = await html2canvas(element, {
        scale: 3, // High-res export
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      // --- NEW PROPORTIONAL SCALING MATH ---
      
      // 1. We know we want the PDF to be exactly A4 width (210mm)
      const pdfWidth = 210; 
      
      // 2. We calculate the exact proportion ratio of the web canvas
      // Formula: (Canvas Height / Canvas Width) * PDF Target Width
      // This figures out: "If width is exactly 210mm, what must the height be to not squish the image?"
      const imgHeight = (canvas.height * pdfWidth) / canvas.width; 

      // 3. Add the image to the PDF using our calculated height instead of a forced 297mm
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, imgHeight);
      
      // --------------------------------------

      const fileName = `${biodata.personalDetails?.fullName || "Biodata"}_ShaadiBio.pdf`;
      pdf.save(fileName);
      
      if (!user) {
        toast.success("Downloaded with Watermark");
      } else {
        toast.success("Download Complete");
      }
    } catch (error) {
      console.error("PDF Export Error:", error);
      toast.error("Failed to generate PDF");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white overflow-hidden">
      <header className="h-16 border-b border-gray-200 bg-white flex items-center justify-between px-4 sm:px-6 shrink-0 z-30">
        <div className="flex items-center gap-3 sm:gap-6">
           <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-gradient-to-br from-rose-400 to-rose-600 p-2 rounded-xl text-white shadow-sm group-hover:shadow-md transition-all">
                <Heart className="h-5 w-5 fill-current" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-[#2C2A29]">ShaadiBio</span>
            </Link>

          <div className="h-6 w-[1px] bg-gray-200 hidden sm:block"></div>

          <Link to="/dashboard" className="flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-rose-600 transition-colors">
            <ChevronLeft className="w-5 h-5 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Dashboard</span>
          </Link>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          {user ? (
            <div className="hidden lg:flex items-center gap-1.5 text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span className="text-xs font-bold uppercase tracking-wider">
                {isSaving ? "Saving..." : "Cloud Synced"}
              </span>
            </div>
          ) : (
            <div className="hidden lg:flex items-center gap-1.5 text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full shadow-sm">
              <AlertCircle className="w-3.5 h-3.5" />
              <span className="text-xs font-bold uppercase tracking-wider"> Not Saved</span>
            </div>
          )}

          <button
            onClick={() => setShowMobilePreview(!showMobilePreview)}
            className="lg:hidden flex items-center justify-center gap-2 w-10 h-10 sm:w-auto sm:px-4 sm:py-2 rounded-lg text-sm font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-all"
          >
            {showMobilePreview ? <Pencil className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            <span className="hidden sm:inline">{showMobilePreview ? "Edit" : "Preview"}</span>
          </button>

          {user ? (
            <button
              onClick={() => saveToCloud(false)}
              disabled={isSaving}
              className="flex items-center justify-center gap-2 w-10 h-10 sm:w-auto sm:px-4 sm:py-2 rounded-lg text-sm font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 transition-all shadow-sm"
            >
              {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : <CloudUpload className="w-5 h-5" />}
              <span className="hidden sm:inline">Save Draft</span>
            </button>
          ) : (
            <Link
              to="/login"
              className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-bold text-amber-700 bg-amber-50 border border-amber-200 hover:bg-amber-100 transition-all shadow-sm group"
            >
              <AlertCircle className="w-4 h-4 group-hover:animate-pulse" />
              <span className="hidden sm:inline">Log in to Save</span>
              <span className="sm:hidden text-xs">Login</span>
            </Link>
          )}

          {/* Download Button */}
          <button
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            className={`flex items-center justify-center gap-2 w-10 h-10 sm:w-auto sm:px-4 sm:py-2 rounded-lg text-sm font-bold transition-all shadow-sm ${
              isDownloading ? "bg-gray-400 cursor-not-allowed text-white" : "bg-gray-900 text-white hover:bg-gray-800"
            }`}
          >
            <Download className="w-5 h-5" />
            <span className="hidden sm:inline">{isDownloading ? "Generating..." : "Download PDF"}</span>
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        <div className={`w-full lg:w-[45%] xl:w-[40%] flex-col h-full border-r border-gray-200 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-10 relative ${showMobilePreview ? "hidden lg:flex" : "flex"}`}>
          <div className="flex flex-1 overflow-hidden">
            <div className="w-16 md:w-48 bg-gray-50 border-r border-gray-200 overflow-y-auto shrink-0 flex flex-col py-4">
              {formSections.map((section) => {
                const Icon = section.icon;
                const isActive = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`flex items-center justify-center md:justify-start gap-3 w-full p-4 text-left transition-colors relative ${
                      isActive ? "bg-white text-rose-600 shadow-sm" : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                    }`}
                  >
                    {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-rose-600" />}
                    <Icon className={`w-6 h-6 md:w-5 md:h-5 shrink-0 ${isActive ? "text-rose-600" : "text-gray-400"}`} />
                    <span className="hidden md:block font-bold text-xs uppercase tracking-tight truncate">{section.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-white">
              <div className="max-w-xl mx-auto">
                {activeSection === "design" && (
                  <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Choose Design</h2>
                    <div className="mb-8">
                      <label className="block text-sm font-semibold text-gray-700 mb-3">Theme Color</label>
                      <div className="flex gap-3 flex-wrap">
                        {colors.map((color) => (
                          <button
                            key={color}
                            onClick={() => setThemeColor(color)}
                            className={`w-10 h-10 rounded-full border-2 transition-all ${themeColor === color ? "border-gray-900 scale-110" : "border-transparent"}`}
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">Template Style</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {templates.map((template) => (
                          <button
                            key={template.id}
                            onClick={() => setSelectedTemplate(template.id)}
                            className={`relative p-4 border-2 rounded-xl text-left transition-all overflow-hidden ${selectedTemplate === template.id ? "border-rose-600 bg-rose-50" : "border-gray-200 hover:border-rose-300"}`}
                          >
                            {/* Premium Badge */}
                            {template.isPremium && (
                              <div className="absolute top-0 right-0 bg-gradient-to-r from-amber-400 to-amber-600 text-white text-[10px] font-bold px-2 py-1 rounded-bl-lg flex items-center gap-1 shadow-sm">
                                <Crown className="w-3 h-3" /> PRO
                              </div>
                            )}
                            <p className={`font-semibold text-sm mt-1 ${selectedTemplate === template.id ? "text-rose-700" : "text-gray-700"}`}>{template.name}</p>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                {activeSection === "personal" && <div className="animate-in fade-in slide-in-from-bottom-2 duration-300"><h2 className="text-2xl font-bold text-gray-900 mb-6">Personal Details</h2><PersonalForm /></div>}
                {activeSection === "contact" && <div className="animate-in fade-in slide-in-from-bottom-2 duration-300"><h2 className="text-2xl font-bold text-gray-900 mb-6">Contact & Privacy</h2><ContactForm /></div>}
                {activeSection === "education" && <div className="animate-in fade-in slide-in-from-bottom-2 duration-300"><h2 className="text-2xl font-bold text-gray-900 mb-6">Education & Career</h2><EducationProfessionForm /></div>}
                {activeSection === "family" && <div className="animate-in fade-in slide-in-from-bottom-2 duration-300"><h2 className="text-2xl font-bold text-gray-900 mb-6">Family Background</h2><FamilyDetailsForm /></div>}
                {activeSection === "horoscope" && <div className="animate-in fade-in slide-in-from-bottom-2 duration-300"><h2 className="text-2xl font-bold text-gray-900 mb-6">Horoscope Details</h2><HoroscopeForm /></div>}
                {activeSection === "photo" && <div className="animate-in fade-in slide-in-from-bottom-2 duration-300"><h2 className="text-2xl font-bold text-gray-900 mb-6">Profile Photo</h2><PhotoForm /></div>}
              </div>
            </div>
          </div>
        </div>

        <div className={`lg:flex lg:flex-1 bg-slate-100 relative overflow-auto items-start justify-center p-4 sm:p-12 ${showMobilePreview ? "flex w-full" : "hidden"}`}>
          <div
            ref={templateRef}
            className="w-full max-w-[210mm] min-h-[297mm] bg-white shadow-2xl rounded-sm transition-all duration-300 overflow-hidden shrink-0 mx-auto"
            style={{ aspectRatio: "210 / 297" }}
          >
            {selectedTemplate === "classic" && <ClassicTemplate themeColor={themeColor} isRegistered={!!user} />}
            {selectedTemplate === "modern" && <ModernTemplate themeColor={themeColor} isRegistered={!!user} />}
            {selectedTemplate === "royal" && <RoyalTemplate themeColor={themeColor} isRegistered={!!user} />}
            {selectedTemplate === "floral" && <FloralTemplate themeColor={themeColor} isRegistered={!!user} />}
            {selectedTemplate === "minimal" && <MinimalTemplate themeColor={themeColor} isRegistered={!!user} />}
            {selectedTemplate === "elite" && <EliteTemplate themeColor={themeColor} isRegistered={!!user} />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Builder;