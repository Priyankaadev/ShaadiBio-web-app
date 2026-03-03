import React from 'react';
import { useSelector } from 'react-redux';

const FloralTemplate = ({ themeColor = '#e11d48' }) => {
  const biodata = useSelector((state) => state.biodata);
  const { user } = useSelector((state) => state.auth);
  const { personalDetails, contactDetails, educationProfession, familyDetails, profilePhoto } = biodata;

  const showWatermark = !user || !user.isPremium;

  const SectionHeader = ({ title }) => (
    <div className="flex justify-center w-full my-5">
      <span 
        className="px-6 py-1.5 rounded-full text-white font-bold text-sm tracking-widest"
        style={{ backgroundColor: themeColor }}
      >
        {title}
      </span>
    </div>
  );

  return (
    <div className="relative h-full w-full bg-white font-sans text-gray-800 p-8 overflow-hidden">
      
      {showWatermark && (
        <div className="absolute inset-0 z-50 pointer-events-none flex items-center justify-center overflow-hidden">
          <p className="text-gray-900/10 text-9xl font-black -rotate-45 select-none uppercase tracking-widest border-4 border-gray-900/10 p-10 whitespace-nowrap">
            ShaadiBio
          </p>
        </div>
      )}

      <img src="/flower.png" className="absolute top-0 right-0 w-60 opacity-80" alt="" />
      
      <div className="relative z-10 flex flex-col items-center h-full justify-center">
        
        <h3 className="text-sm font-bold tracking-[0.3em] mb-4 mt-2" style={{ color: themeColor }}>
          || BIODATA ||
        </h3>
        
        {profilePhoto && (
          <div className="w-32 h-32 rounded-full p-1 mb-4 shadow-lg" style={{ backgroundColor: themeColor }}>
            <img src={profilePhoto} className="w-full h-full object-cover rounded-full border-4 border-white" alt="Profile" />
          </div>
        )}

        <h1 className="text-3xl font-serif italic font-bold tracking-wide mb-2" style={{ color: themeColor }}>
          {personalDetails.fullName}
        </h1>

        <div className="w-full mt-2 text-center text-[14px] space-y-2.5 font-medium text-gray-700">
          
          <SectionHeader title="Personal Details" />
          <p>
            DOB: {personalDetails.dateOfBirth} &nbsp;|&nbsp; 
            Time: {biodata.horoscope?.timeOfBirth}
          </p>
          <p>Place: {biodata.horoscope?.placeOfBirth}</p>
          <p>
            Religion: {personalDetails.religion} &nbsp;|&nbsp; 
            Caste: {personalDetails.caste}
          </p>
          <p>
            Height: {personalDetails.height} &nbsp;|&nbsp; 
            Complexion: {personalDetails.complexion}
          </p>
          <p>
            Blood: {personalDetails.bloodGroup} &nbsp;|&nbsp; 
            Education: {educationProfession.highestDegree}
          </p>

          <SectionHeader title="Occupation Details" />
          <p>Designation: {educationProfession.profession}</p>
          <p>Company: {educationProfession.companyName}</p>
          {!educationProfession.hideIncome && (
            <p>Income: {educationProfession.annualIncome}</p>
          )}

          <SectionHeader title="Family Details" />
          <p>Father: {familyDetails.fatherName} ({familyDetails.fatherOccupation})</p>
          <p>Mother: {familyDetails.motherName} ({familyDetails.motherOccupation})</p>
          <p>Siblings: {familyDetails.siblings}</p>

          {!contactDetails.hideContact && (
            <>
              <SectionHeader title="Contact Details" />
              <p>Phone: {contactDetails.phone}</p>
              <p>Email: {contactDetails.email}</p>
              <p className="max-w-md mx-auto leading-relaxed">
                Address: <br/> {contactDetails.address}
              </p>
            </>
          )}
          
          <img src="/flower.png" className="absolute bottom-0 left-0 w-56 opacity-80 rotate-180" alt="" />
        </div>
      </div>
    </div>
  );
};

export default FloralTemplate;