import React from 'react';
import { useSelector } from 'react-redux';

const EliteTemplate = ({ themeColor = '#8b7355', isRegistered }) => {
  const biodata = useSelector((state) => state.biodata);
  const { user } = useSelector((state) => state.auth);
  const { personalDetails, contactDetails, educationProfession, familyDetails, profilePhoto } = biodata;

  const showWatermark = !user;

  // Reusable Section Header Component
  const SectionHeader = ({ title }) => (
    <div className="flex items-center gap-3 mb-6">
      <div className="w-8 h-px" style={{ backgroundColor: themeColor }}></div>
      <h2 className="text-xl font-serif tracking-widest uppercase" style={{ color: themeColor }}>
        {title}
      </h2>
      <div className="flex-1 h-px opacity-30" style={{ backgroundColor: themeColor }}></div>
    </div>
  );

  // Reusable Data Row Component
  const DataRow = ({ label, value }) => (
    <div className="flex justify-between items-start mb-3 leading-relaxed">
      <span className="text-xs font-bold uppercase tracking-wider text-gray-500 w-1/3 mt-1">
        {label}
      </span>
      <span className="text-[15px] text-gray-800 font-medium w-2/3 text-right">
        {value}
      </span>
    </div>
  );

  return (
    <div className="bg-[#faf9f6] p-6 h-full w-full font-sans text-gray-800 relative overflow-hidden">
      
      {/* Watermark */}
      {showWatermark && (
        <div className="absolute inset-0 z-50 pointer-events-none flex items-center justify-center overflow-hidden">
          <p className="text-gray-900/10 text-9xl font-black -rotate-45 select-none uppercase tracking-widest border-4 border-gray-900/10 p-10 whitespace-nowrap">
            ShaadiBio
          </p>
        </div>
      )}

      {/* Outer Border Frame */}
      <div 
        className="w-full h-full border-[1.5px] p-8 flex flex-col relative" 
        style={{ borderColor: themeColor }}
      >
        {/* Inner subtle border */}
        <div 
          className="absolute inset-2 border border-current opacity-20 pointer-events-none" 
          style={{ borderColor: themeColor }}
        ></div>

        {/* Header Section */}
        <div className="flex flex-col items-center w-full mb-10 z-10 relative">
          {profilePhoto && (
            <div className="relative mb-6">
              {/* Decorative Ring */}
              <div 
                className="absolute -inset-2 rounded-full border border-current opacity-40"
                style={{ borderColor: themeColor }}
              ></div>
              <div 
                className="w-32 h-32 rounded-full overflow-hidden shadow-xl border-4 border-[#faf9f6]"
                style={{ backgroundColor: themeColor }}
              >
                <img src={profilePhoto} className="w-full h-full object-cover" alt="Profile" />
              </div>
            </div>
          )}

          <h4 className="text-xs font-bold uppercase tracking-[0.4em] mb-3 text-gray-400">
            Matrimonial Profile
          </h4>
          <h1 
            className="text-4xl md:text-5xl font-serif text-center uppercase tracking-wide text-gray-900 mb-6"
          >
            {personalDetails.fullName}
          </h1>
          
          {/* Decorative Divider */}
          <div className="flex items-center gap-2">
            <div className="w-16 h-[1px]" style={{ backgroundColor: themeColor }}></div>
            <div className="w-2 h-2 rotate-45" style={{ backgroundColor: themeColor }}></div>
            <div className="w-16 h-[1px]" style={{ backgroundColor: themeColor }}></div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="flex-1 grid grid-cols-2 gap-x-16 gap-y-10 z-10 px-4">
          
          {/* Left Column */}
          <div>
            <div className="mb-10">
              <SectionHeader title="Personal" />
              <DataRow label="Date of Birth" value={personalDetails.dateOfBirth} />
              <DataRow label="Height" value={personalDetails.height} />
              <DataRow label="Religion" value={personalDetails.religion} />
              {personalDetails.caste && <DataRow label="Caste" value={personalDetails.caste} />}
              <DataRow label="Mother Tongue" value={personalDetails.motherTongue} />
              <DataRow label="Marital Status" value={personalDetails.maritalStatus} />
            </div>

            <div>
              <SectionHeader title="Family" />
              <DataRow label="Father" value={`${familyDetails.fatherName} \n(${familyDetails.fatherOccupation})`} />
              <DataRow label="Mother" value={`${familyDetails.motherName} \n(${familyDetails.motherOccupation})`} />
              <DataRow label="Native Place" value={familyDetails.nativePlace} />
            </div>
          </div>

          {/* Right Column */}
          <div>
            <div className="mb-10">
              <SectionHeader title="Education & Career" />
              <DataRow label="Qualification" value={educationProfession.highestDegree} />
              <DataRow label="Profession" value={educationProfession.profession} />
              <DataRow label="Company" value={educationProfession.companyName} />
              {!educationProfession.hideIncome && (
                <DataRow label="Annual Income" value={educationProfession.annualIncome} />
              )}
            </div>

            {!contactDetails.hideContact && (
              <div>
                <SectionHeader title="Contact" />
                <DataRow label="Phone" value={contactDetails.phone} />
                <DataRow label="Email" value={contactDetails.email} />
                <DataRow label="Address" value={contactDetails.address} />
              </div>
            )}
          </div>

        </div>

        {/* Footer Accent */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-[3px] rounded-t-lg opacity-50" style={{ backgroundColor: themeColor }}></div>
      </div>
    </div>
  );
};

export default EliteTemplate;