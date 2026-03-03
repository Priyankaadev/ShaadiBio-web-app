import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  id: null, // <--- Crucial for Cloud Syncing
  personalDetails: {
    fullName: '',
    gender: '',
    dateOfBirth: '',
    height: '',
    religion: '',
    caste: '',
    motherTongue: '',
    maritalStatus: '',
    nationality: 'Indian',
  },
  contactDetails: {
    email: '',
    phone: '',
    address: '',
    hideContact: false, 
  },
  educationProfession: {
    educationLevel: '',
    highestDegree: '',
    profession: '',
    companyName: '',
    annualIncome: '',
    hideIncome: false, 
  },
  familyDetails: {
    fatherName: '',
    fatherOccupation: '',
    motherName: '',
    motherOccupation: '',
    totalBrothers: '0',
    totalSisters: '0',
    familyType: 'Nuclear', 
    familyStatus: 'Middle Class', 
    nativePlace: '',
  },
  horoscopeDetails: {
    rashi: '',
    nakshatra: '',
    gothra: '',
    timeOfBirth: '',
    placeOfBirth: '',
    manglikStatus: 'Non-Manglik',
  },
  profilePhoto: null, 
  settings: {
    templateId: 'template-classic-1',
    themeColor: '#e11d48', 
    fontFamily: 'Inter',
    language: 'English', 
  },
};

const biodataSlice = createSlice({
  name: 'biodata',
  initialState,
  reducers: {
    // ADDED THIS BACK
    setBiodataId: (state, action) => {
      state.id = action.payload;
    },
    updatePersonalDetails: (state, action) => {
      state.personalDetails = { ...state.personalDetails, ...action.payload };
    },
    updateContactDetails: (state, action) => {
      state.contactDetails = { ...state.contactDetails, ...action.payload };
    },
    updateEducationProfession: (state, action) => {
      state.educationProfession = { ...state.educationProfession, ...action.payload };
    },
    updateFamilyDetails: (state, action) => {
      state.familyDetails = { ...state.familyDetails, ...action.payload };
    },
    updateHoroscopeDetails: (state, action) => {
      state.horoscopeDetails = { ...state.horoscopeDetails, ...action.payload };
    },
    updateSettings: (state, action) => {
      state.settings = { ...state.settings, ...action.payload };
    },
    setProfilePhoto: (state, action) => {
      state.profilePhoto = action.payload;
    },
    loadSavedBiodata: (state, action) => {
      return { ...state, ...action.payload };
    },
    resetBiodata: () => initialState,
  },
});

export const {
  setBiodataId, // <--- Exported now!
  updatePersonalDetails,
  updateContactDetails,
  updateEducationProfession,
  updateFamilyDetails,
  updateHoroscopeDetails,
  updateSettings,
  setProfilePhoto,
  loadSavedBiodata,
  resetBiodata,
} = biodataSlice.actions;

export default biodataSlice.reducer;