import React from 'react';
import { useSelector } from 'react-redux';

const ModernTemplate = ({ themeColor = '#0f172a' }) => {
  const biodata = useSelector((state) => state.biodata);
  const { user } = useSelector((state) => state.auth);
  const { personalDetails, contactDetails, educationProfession, familyDetails, profilePhoto } = biodata;

  const showWatermark = !user || !user.isPremium;

  return (
    <div className="flex bg-white h-full w-full font-sans text-gray-800 overflow-hidden shadow-2xl relative">
      
      {showWatermark && (
        <div className="absolute inset-0 z-50 pointer-events-none flex items-center justify-center overflow-hidden">
          <p className="text-gray-900/10 text-9xl font-black -rotate-45 select-none uppercase tracking-widest border-4 border-gray-900/10 p-10 whitespace-nowrap">
            ShaadiBio
          </p>
        </div>
      )}

      <div className="w-[38%] h-full p-8 flex flex-col text-white" style={{ backgroundColor: themeColor }}>
        
        {profilePhoto ? (
          <div className="w-40 h-40 rounded-full border-[6px] border-white/20 shadow-xl overflow-hidden mb-8 mx-auto shrink-0">
            <img src={profilePhoto} className="w-full h-full object-cover" alt="Profile" />
          </div>
        ) : (
          <div className="w-40 h-40 rounded-full border-[6px] border-white/20 mb-8 mx-auto bg-white/10 flex items-center justify-center shrink-0">
            <svg className="w-20 h-20 text-white/20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </div>
        )}

        <h1 className="text-3xl font-extrabold text-center mb-1 leading-tight tracking-tight uppercase">
          {personalDetails.fullName}
        </h1>
        <div className="h-1 w-12 bg-white/50 mx-auto my-4 rounded-full"></div>

        {!contactDetails.hideContact && (
          <div className="mt-8 bg-white/10 p-5 rounded-2xl">
            <h2 className="text-sm font-bold uppercase tracking-widest mb-4 text-white/90">Contact Info</h2>
            <div className="space-y-4 text-[13px] text-white/80">
              <div>
                <strong className="block text-white mb-0.5">Phone</strong>
                {contactDetails.phone}
              </div>
              <div>
                <strong className="block text-white mb-0.5">Email</strong>
                {contactDetails.email}
              </div>
              <div>
                <strong className="block text-white mb-0.5">Address</strong>
                {contactDetails.address}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="w-[62%] h-full p-10 flex flex-col gap-8 bg-gray-50/50">
        
        <section>
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2 rounded-lg" style={{ backgroundColor: `${themeColor}20`, color: themeColor }}>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            </div>
            <h2 className="text-xl font-bold uppercase tracking-wide text-gray-900">Personal Info</h2>
          </div>
          <div className="grid grid-cols-2 gap-y-5 gap-x-4 text-[14px]">
            <div><span className="text-gray-500 block text-xs uppercase font-semibold tracking-tighter">Date of Birth</span> <span className="font-medium">{personalDetails.dateOfBirth}</span></div>
            <div><span className="text-gray-500 block text-xs uppercase font-semibold tracking-tighter">Height</span> <span className="font-medium">{personalDetails.height}</span></div>
            <div><span className="text-gray-500 block text-xs uppercase font-semibold tracking-tighter">Religion</span> <span className="font-medium">{personalDetails.religion}</span></div>
            <div><span className="text-gray-500 block text-xs uppercase font-semibold tracking-tighter">Caste</span> <span className="font-medium">{personalDetails.caste}</span></div>
            <div><span className="text-gray-500 block text-xs uppercase font-semibold tracking-tighter">Marital Status</span> <span className="font-medium">{personalDetails.maritalStatus}</span></div>
            <div><span className="text-gray-500 block text-xs uppercase font-semibold tracking-tighter">Mother Tongue</span> <span className="font-medium">{personalDetails.motherTongue}</span></div>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2 rounded-lg" style={{ backgroundColor: `${themeColor}20`, color: themeColor }}>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </div>
            <h2 className="text-xl font-bold uppercase tracking-wide text-gray-900">Education & Career</h2>
          </div>
          <div className="bg-white border border-gray-100 p-5 rounded-2xl shadow-sm space-y-3 text-[14px]">
            <div className="flex justify-between"><span className="text-gray-500 font-medium">Degree</span> <span className="font-bold">{educationProfession.highestDegree}</span></div>
            <div className="flex justify-between"><span className="text-gray-500 font-medium">Profession</span> <span className="font-bold">{educationProfession.profession}</span></div>
            {!educationProfession.hideIncome && (
               <div className="flex justify-between"><span className="text-gray-500 font-medium">Annual Income</span> <span className="font-bold">{educationProfession.annualIncome}</span></div>
            )}
            <div className="flex justify-between"><span className="text-gray-500 font-medium">Company</span> <span className="font-bold">{educationProfession.companyName}</span></div>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2 rounded-lg" style={{ backgroundColor: `${themeColor}20`, color: themeColor }}>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            </div>
            <h2 className="text-xl font-bold uppercase tracking-wide text-gray-900">Family Background</h2>
          </div>
          <div className="grid grid-cols-2 gap-y-5 gap-x-4 text-[14px]">
            <div><span className="text-gray-500 block text-xs uppercase font-semibold tracking-tighter">Father's Name</span> <span className="font-medium block">{familyDetails.fatherName}</span> <span className="text-xs text-gray-400">{familyDetails.fatherOccupation}</span></div>
            <div><span className="text-gray-500 block text-xs uppercase font-semibold tracking-tighter">Mother's Name</span> <span className="font-medium block">{familyDetails.motherName}</span> <span className="text-xs text-gray-400">{familyDetails.motherOccupation}</span></div>
            <div><span className="text-gray-500 block text-xs uppercase font-semibold tracking-tighter">Siblings</span> <span className="font-medium">{familyDetails.siblings}</span></div>
            <div><span className="text-gray-500 block text-xs uppercase font-semibold tracking-tighter">Family Type</span> <span className="font-medium">{familyDetails.familyType}</span></div>
            <div className="col-span-2"><span className="text-gray-500 block text-xs uppercase font-semibold tracking-tighter">Native Place</span> <span className="font-medium">{familyDetails.nativePlace}</span></div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default ModernTemplate;