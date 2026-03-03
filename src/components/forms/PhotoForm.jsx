import React, { useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setProfilePhoto } from '../../reduxSlices/biodata/biodataSlice';
import { useDropzone } from 'react-dropzone';
import { Cropper } from 'react-cropper';
import 'cropperjs/dist/cropper.css';
import { Upload, X, Check, RotateCw } from 'lucide-react';

const PhotoForm = () => {
  const dispatch = useDispatch();
  const savedPhoto = useSelector((state) => state.biodata.profilePhoto);
  
  const [image, setImage] = useState(null); // The raw image to be cropped
  const cropperRef = useRef(null);

  // 1. Handle File Selection
  const onDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];
    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    multiple: false,
  });

  // 2. Perform the Crop
  const handleCrop = () => {
    const cropper = cropperRef.current?.cropper;
    if (cropper) {
      // We get a base64 string of the cropped area
      const croppedData = cropper.getCroppedCanvas({
        width: 400, // Standardize size for the PDF
        height: 400,
      }).toDataURL();
      
      dispatch(setProfilePhoto(croppedData));
      setImage(null); // Close the cropper
    }
  };

  const removePhoto = () => {
    dispatch(setProfilePhoto(null));
  };

  // --- RENDERING LOGIC ---

  // If we are currently cropping an image
  if (image) {
    return (
      <div className="space-y-4 animate-in fade-in zoom-in-95 duration-300">
        <div className="overflow-hidden rounded-xl border border-gray-200 shadow-inner bg-gray-100">
          <Cropper
            src={image}
            style={{ height: 400, width: '100%' }}
            initialAspectRatio={1}
            aspectRatio={1} // Keep it square for the biodata
            guides={true}
            ref={cropperRef}
            viewMode={1}
            dragMode="move"
            scalable={true}
            cropBoxMovable={true}
            cropBoxResizable={true}
          />
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleCrop}
            className="flex-1 bg-rose-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-rose-700 transition-all"
          >
            <Check className="w-5 h-5" /> Save Cropped Photo
          </button>
          <button
            onClick={() => setImage(null)}
            className="px-6 py-3 border border-gray-300 rounded-xl font-bold text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  // If a photo is already saved in Redux
  if (savedPhoto) {
    return (
      <div className="flex flex-col items-center p-8 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50 animate-in fade-in duration-300">
        <div className="relative group">
          <img 
            src={savedPhoto} 
            alt="Profile" 
            className="w-48 h-48 object-cover rounded-2xl border-4 border-white shadow-lg"
          />
          <button
            onClick={removePhoto}
            className="absolute -top-3 -right-3 bg-white text-gray-400 hover:text-rose-600 p-2 rounded-full shadow-xl border border-gray-100 transition-all hover:scale-110"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="mt-6 text-sm font-medium text-gray-500">Looking good! Your photo is ready.</p>
        <button 
          {...getRootProps()} 
          className="mt-4 text-xs font-bold text-rose-600 uppercase tracking-widest hover:underline"
        >
          Change Photo
          <input {...getInputProps()} />
        </button>
      </div>
    );
  }

  // Initial State: Dropzone
  return (
    <div 
      {...getRootProps()} 
      className={`group flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-2xl transition-all cursor-pointer ${
        isDragActive ? 'border-rose-500 bg-rose-50' : 'border-gray-300 bg-gray-50 hover:border-rose-400 hover:bg-white'
      }`}
    >
      <input {...getInputProps()} />
      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
        <Upload className={`w-8 h-8 ${isDragActive ? 'text-rose-600' : 'text-gray-400'}`} />
      </div>
      <h3 className="text-lg font-bold text-gray-900">Upload Profile Photo</h3>
      <p className="text-sm text-gray-500 mt-1 text-center max-w-xs">
        {isDragActive ? "Drop it here!" : "Drag and drop your photo here, or click to browse files"}
      </p>
      <div className="mt-6 flex gap-4 text-xs font-semibold text-gray-400 uppercase tracking-widest">
        <span>PNG</span>
        <span>JPG</span>
        <span>JPEG</span>
      </div>
    </div>
  );
};

export default PhotoForm;