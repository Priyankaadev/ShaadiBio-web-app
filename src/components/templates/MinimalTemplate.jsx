
import React from 'react';
import { useSelector } from 'react-redux';

const MinimalTemplate = ({ themeColor = '#475569' }) => {
  const biodata = useSelector((state) => state.biodata);
  const { personalDetails, contactDetails, educationProfession, familyDetails, profilePhoto } = biodata;

  return (
    <div className="bg-white p-12 h-full w-full font-sans text-gray-900">
      
      <div className="flex justify-between items-end mb-12">
        <div>
          <h1 className="text-6xl font-extrabold tracking-tighter mb-2" style={{ color: themeColor }}>
            {personalDetails.fullName?.split(' ')[0] || 'Your'} <br />
            {personalDetails.fullName?.split(' ').slice(1).join(' ') || 'Name'}
          </h1>
          <p className="text-lg font-medium text-gray-400">Matrimonial Biodata</p>
        </div>
        {profilePhoto && (
          <img src={profilePhoto} className="w-32 h-40 object-cover rounded-xl grayscale hover:grayscale-0 transition-all" alt="Profile" />
        )}
      </div>

      <div className="space-y-10">
        
        {/* Row 1: Personal & Contact */}
        <div className="grid grid-cols-2 gap-12">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 border-b pb-2">Personal</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between"><span className="text-gray-500">Born</span> <strong>{personalDetails.dateOfBirth || '-'}</strong></li>
              <li className="flex justify-between"><span className="text-gray-500">Height</span> <strong>{personalDetails.height || '-'}</strong></li>
              <li className="flex justify-between"><span className="text-gray-500">Religion</span> <strong>{personalDetails.religion}</strong></li>
              <li className="flex justify-between"><span className="text-gray-500">Caste</span> <strong>{personalDetails.caste || '-'}</strong></li>
              <li className="flex justify-between"><span className="text-gray-500">Status</span> <strong>{personalDetails.maritalStatus || '-'}</strong></li>
            </ul>
          </div>

          {!contactDetails.hideContact && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 border-b pb-2">Contact</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between"><span className="text-gray-500">Phone</span> <strong>{contactDetails.phone || '-'}</strong></li>
                <li className="flex justify-between"><span className="text-gray-500">Email</span> <strong>{contactDetails.email || '-'}</strong></li>
                <li className="flex flex-col mt-2"><span className="text-gray-500">Address</span> <strong className="mt-1 leading-snug">{contactDetails.address || '-'}</strong></li>
              </ul>
            </div>
          )}
        </div>

        {/* Row 2: Education */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 border-b pb-2">Education & Career</h3>
          <div className="grid grid-cols-3 gap-6 text-sm">
            <div><span className="text-gray-500 block mb-1">Degree</span> <strong className="text-base">{educationProfession.highestDegree || '-'}</strong></div>
            <div><span className="text-gray-500 block mb-1">Profession</span> <strong className="text-base">{educationProfession.profession || '-'}</strong></div>
            <div><span className="text-gray-500 block mb-1">Company</span> <strong className="text-base">{educationProfession.companyName || '-'}</strong></div>
          </div>
        </div>

        {/* Row 3: Family */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 border-b pb-2">Family</h3>
          <div className="grid grid-cols-2 gap-8 text-sm">
            <div>
              <p className="flex justify-between mb-2"><span className="text-gray-500">Father</span> <strong>{familyDetails.fatherName || '-'}</strong></p>
              <p className="text-gray-500 text-xs italic text-right">{familyDetails.fatherOccupation}</p>
            </div>
            <div>
              <p className="flex justify-between mb-2"><span className="text-gray-500">Mother</span> <strong>{familyDetails.motherName || '-'}</strong></p>
              <p className="text-gray-500 text-xs italic text-right">{familyDetails.motherOccupation}</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default MinimalTemplate;