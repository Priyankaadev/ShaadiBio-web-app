import React from 'react';
import { useSelector } from 'react-redux';

const RoyalTemplate = ({ themeColor = '#d97706' }) => {
  const biodata = useSelector((state) => state.biodata);
  const { user } = useSelector((state) => state.auth);
  const { personalDetails, contactDetails, educationProfession, familyDetails, profilePhoto } = biodata;

  const showWatermark = !user || !user.isPremium;

  return (
    <div className="bg-[#fffdfa] p-6 h-full w-full font-serif text-gray-900 border-[12px] relative overflow-hidden" style={{ borderColor: themeColor }}>
      
      {showWatermark && (
        <div className="absolute inset-0 z-50 pointer-events-none flex items-center justify-center overflow-hidden">
          <p className="text-gray-900/10 text-9xl font-black -rotate-45 select-none uppercase tracking-widest border-4 border-gray-900/10 p-10 whitespace-nowrap">
            ShaadiBio
          </p>
        </div>
      )}

      <div className="border-2 p-8 h-full flex flex-col items-center relative" style={{ borderColor: themeColor }}>
        
        <div className="text-center mb-8 w-full border-b border-gray-300 pb-8">
          <h2 className="text-sm tracking-[0.3em] text-gray-500 mb-4 uppercase">|| Shri Ganeshay Namah ||</h2>
          <h1 className="text-5xl font-bold mb-3 uppercase tracking-wider" style={{ color: themeColor }}>
            {personalDetails.fullName}
          </h1>
          <p className="text-lg italic text-gray-600">Marriage Biodata</p>
        </div>

        {profilePhoto && (
          <div className="absolute top-12 right-4 w-24 h-32 border-[3px] p-1 bg-white shadow-sm" style={{ borderColor: themeColor }}>
            <img src={profilePhoto} className="w-full h-full object-cover" alt="Profile" />
          </div>
        )}

        <div className="w-full space-y-8 mt-4">
          
          <div className="w-full">
            <h2 className="text-xl font-bold text-center mb-4 uppercase tracking-widest bg-gray-100 py-1" style={{ color: themeColor }}>
              ✦ Personal Details ✦
            </h2>
            <div className="grid grid-cols-2 gap-x-12 gap-y-3 text-[15px] px-8">
              <div className="flex justify-between"><span className="font-semibold text-gray-600">Date of Birth</span> <span>{personalDetails.dateOfBirth}</span></div>
              <div className="flex justify-between"><span className="font-semibold text-gray-600">Height</span> <span>{personalDetails.height}</span></div>
              <div className="flex justify-between"><span className="font-semibold text-gray-600">Religion/Caste</span> <span>{personalDetails.religion}{personalDetails.caste ? `, ${personalDetails.caste}` : ''}</span></div>
              <div className="flex justify-between"><span className="font-semibold text-gray-600">Mother Tongue</span> <span>{personalDetails.motherTongue}</span></div>
              <div className="flex justify-between"><span className="font-semibold text-gray-600">Marital Status</span> <span>{personalDetails.maritalStatus}</span></div>
            </div>
          </div>

          <div className="w-full">
            <h2 className="text-xl font-bold text-center mb-4 uppercase tracking-widest bg-gray-100 py-1" style={{ color: themeColor }}>
              ✦ Education & Career ✦
            </h2>
            <div className="grid grid-cols-2 gap-x-12 gap-y-3 text-[15px] px-8">
              <div className="flex justify-between"><span className="font-semibold text-gray-600">Education</span> <span>{educationProfession.highestDegree}</span></div>
              <div className="flex justify-between"><span className="font-semibold text-gray-600">Profession</span> <span>{educationProfession.profession}</span></div>
              <div className="flex justify-between"><span className="font-semibold text-gray-600">Company</span> <span>{educationProfession.companyName}</span></div>
              {!educationProfession.hideIncome && (
                <div className="flex justify-between"><span className="font-semibold text-gray-600">Income</span> <span>{educationProfession.annualIncome}</span></div>
              )}
            </div>
          </div>

          <div className="w-full">
            <h2 className="text-xl font-bold text-center mb-4 uppercase tracking-widest bg-gray-100 py-1" style={{ color: themeColor }}>
              ✦ Family Background ✦
            </h2>
            <div className="grid grid-cols-2 gap-x-12 gap-y-3 text-[15px] px-8">
              <div className="flex justify-between"><span className="font-semibold text-gray-600">Father's Name</span> <span>{familyDetails.fatherName}</span></div>
              <div className="flex justify-between"><span className="font-semibold text-gray-600">Mother's Name</span> <span>{familyDetails.motherName}</span></div>
              <div className="flex justify-between"><span className="font-semibold text-gray-600">Father's Occ.</span> <span>{familyDetails.fatherOccupation}</span></div>
              <div className="flex justify-between"><span className="font-semibold text-gray-600">Mother's Occ.</span> <span>{familyDetails.motherOccupation}</span></div>
              <div className="col-span-2 flex justify-between border-t border-gray-200 mt-2 pt-2"><span className="font-semibold text-gray-600">Native Place</span> <span>{familyDetails.nativePlace}</span></div>
            </div>
          </div>

          {!contactDetails.hideContact && (
             <div className="w-full">
             <h2 className="text-xl font-bold text-center mb-4 uppercase tracking-widest bg-gray-100 py-1" style={{ color: themeColor }}>
               ✦ Contact Information ✦
             </h2>
             <div className="text-center text-[15px]">
               <p className="mb-1"><span className="font-semibold text-gray-600">Phone:</span> {contactDetails.phone}</p>
               <p className="mb-1"><span className="font-semibold text-gray-600">Email:</span> {contactDetails.email}</p>
               <p><span className="font-semibold text-gray-600">Address:</span> {contactDetails.address}</p>
             </div>
           </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default RoyalTemplate;