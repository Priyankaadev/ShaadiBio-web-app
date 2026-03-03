import React from 'react';
import { useSelector } from 'react-redux';

const ClassicTemplate = () => {
  const biodata = useSelector((state) => state.biodata);
  const { personalDetails, contactDetails, educationProfession, familyDetails } = biodata;

  const {profilePhoto} = biodata
  return (
    <div className="bg-white p-8 h-full w-full font-sans text-gray-800">
      
  <div className="flex justify-between items-start border-b-2 border-rose-600 pb-6 mb-6">
      <div className="text-left">
        <h1 className="text-4xl font-serif text-rose-800 uppercase tracking-wide">
          {personalDetails.fullName || 'Your Name'}
        </h1>
        <p className="text-sm text-gray-500 uppercase tracking-widest mt-2 font-bold">
          Marriage Biodata
        </p>
      </div>

      {/* --- PHOTO PREVIEW ON TEMPLATE --- */}
      {profilePhoto && (
        <div className="w-32 h-32 border-4 border-gray-50 shadow-md rounded-lg overflow-hidden shrink-0">
          <img src={profilePhoto} className="w-full h-full object-cover" alt="Profile" />
        </div>
      )}
    </div>

      <div className="grid grid-cols-2 gap-8">
        <div>
          <h2 className="text-lg font-bold text-rose-600 border-b border-gray-200 pb-1 mb-4 uppercase">
            Personal Details
          </h2>
          <ul className="space-y-3 text-sm">
            <li className="flex"><span className="font-semibold w-32 shrink-0">Date of Birth:</span> <span>{personalDetails.dateOfBirth || '-'}</span></li>
            <li className="flex"><span className="font-semibold w-32 shrink-0">Height:</span> <span>{personalDetails.height || '-'}</span></li>
            <li className="flex"><span className="font-semibold w-32 shrink-0">Religion/Caste:</span> <span>{personalDetails.religion}{personalDetails.caste ? `, ${personalDetails.caste}` : ''}</span></li>
            <li className="flex"><span className="font-semibold w-32 shrink-0">Mother Tongue:</span> <span>{personalDetails.motherTongue || '-'}</span></li>
            <li className="flex"><span className="font-semibold w-32 shrink-0">Marital Status:</span> <span>{personalDetails.maritalStatus || '-'}</span></li>
            <li className="flex"><span className="font-semibold w-32 shrink-0">Nationality:</span> <span>{personalDetails.nationality || '-'}</span></li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-bold text-rose-600 border-b border-gray-200 pb-1 mb-4 uppercase">
            Education & Career
          </h2>
          <ul className="space-y-3 text-sm">
            <li className="flex"><span className="font-semibold w-32 shrink-0">Education:</span> <span>{educationProfession.highestDegree || '-'}</span></li>
            <li className="flex"><span className="font-semibold w-32 shrink-0">Profession:</span> <span>{educationProfession.profession || '-'}</span></li>
            <li className="flex"><span className="font-semibold w-32 shrink-0">Company:</span> <span>{educationProfession.companyName || '-'}</span></li>
            {!educationProfession.hideIncome && (
              <li className="flex"><span className="font-semibold w-32 shrink-0">Annual Income:</span> <span>{educationProfession.annualIncome || '-'}</span></li>
            )}
          </ul>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-bold text-rose-600 border-b border-gray-200 pb-1 mb-4 uppercase">
          Family Background
        </h2>
        <div className="grid grid-cols-2 gap-8 text-sm">
          <ul className="space-y-3">
            <li className="flex"><span className="font-semibold w-32 shrink-0">Father's Name:</span> <span>{familyDetails.fatherName || '-'}</span></li>
            <li className="flex"><span className="font-semibold w-32 shrink-0">Father's Occ.:</span> <span>{familyDetails.fatherOccupation || '-'}</span></li>
            <li className="flex"><span className="font-semibold w-32 shrink-0">Family Type:</span> <span>{familyDetails.familyType || '-'}</span></li>
          </ul>
          <ul className="space-y-3">
            <li className="flex"><span className="font-semibold w-32 shrink-0">Mother's Name:</span> <span>{familyDetails.motherName || '-'}</span></li>
            <li className="flex"><span className="font-semibold w-32 shrink-0">Mother's Occ.:</span> <span>{familyDetails.motherOccupation || '-'}</span></li>
            <li className="flex"><span className="font-semibold w-32 shrink-0">Native Place:</span> <span>{familyDetails.nativePlace || '-'}</span></li>
          </ul>
        </div>
      </div>

      {!contactDetails.hideContact && (
        <div className="mt-8">
          <h2 className="text-lg font-bold text-rose-600 border-b border-gray-200 pb-1 mb-4 uppercase">
            Contact Information
          </h2>
          <ul className="space-y-3 text-sm">
            <li className="flex"><span className="font-semibold w-32 shrink-0">Phone:</span> <span>{contactDetails.phone || '-'}</span></li>
            <li className="flex"><span className="font-semibold w-32 shrink-0">Email:</span> <span>{contactDetails.email || '-'}</span></li>
            <li className="flex"><span className="font-semibold w-32 shrink-0">Address:</span> <span>{contactDetails.address || '-'}</span></li>
          </ul>
        </div>
      )}

    </div>
  );
};

export default ClassicTemplate;