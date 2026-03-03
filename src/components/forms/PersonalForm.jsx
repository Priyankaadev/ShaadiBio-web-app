import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { updatePersonalDetails } from '../../reduxSlices/biodata/biodataSlice';

const personalSchema = z.object({
  fullName: z.string().min(2, 'Name is required').max(50, 'Name is too long'),
  gender: z.string().min(1, 'Please select a gender'),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  height: z.string().optional(),
  religion: z.string().min(1, 'Religion is required'),
  caste: z.string().optional(),
  motherTongue: z.string().min(1, 'Mother tongue is required'),
  maritalStatus: z.string().min(1, 'Marital status is required'),
  nationality: z.string().min(1, 'Nationality is required'),
});

const PersonalForm = () => {
  const dispatch = useDispatch();
  const savedData = useSelector((state) => state.biodata.personalDetails);

  const {
    register,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(personalSchema),
    defaultValues: savedData,
  });

  useEffect(() => {
    const subscription = watch((value) => {
      dispatch(updatePersonalDetails(value));
    });
    return () => subscription.unsubscribe();
  }, [watch, dispatch]);

  return (
    <form className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
        <input
          type="text"
          {...register('fullName')}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 ${
            errors.fullName ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter full name"
        />
        {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Gender *</label>
          <select
            {...register('gender')}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white ${
              errors.gender ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth *</label>
          <input
            type="date"
            {...register('dateOfBirth')}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 ${
              errors.dateOfBirth ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.dateOfBirth && <p className="text-red-500 text-xs mt-1">{errors.dateOfBirth.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Height</label>
          <input
            type="text"
            {...register('height')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
            placeholder="e.g. 5' 8&quot;"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Marital Status *</label>
          <select
            {...register('maritalStatus')}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white ${
              errors.maritalStatus ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Select Status</option>
            <option value="Never Married">Never Married</option>
            <option value="Divorced">Divorced</option>
            <option value="Widowed">Widowed</option>
            <option value="Awaiting Divorce">Awaiting Divorce</option>
          </select>
          {errors.maritalStatus && <p className="text-red-500 text-xs mt-1">{errors.maritalStatus.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Religion *</label>
          <input
            type="text"
            {...register('religion')}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 ${
              errors.religion ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="e.g. Hindu, Muslim, Sikh"
          />
          {errors.religion && <p className="text-red-500 text-xs mt-1">{errors.religion.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Caste / Sub-Caste</label>
          <input
            type="text"
            {...register('caste')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
            placeholder="e.g. Brahmin, Rajput"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Mother Tongue *</label>
          <input
            type="text"
            {...register('motherTongue')}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 ${
              errors.motherTongue ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="e.g. Hindi, Tamil, Bengali"
          />
          {errors.motherTongue && <p className="text-red-500 text-xs mt-1">{errors.motherTongue.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nationality *</label>
          <input
            type="text"
            {...register('nationality')}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 ${
              errors.nationality ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="e.g. Indian"
          />
          {errors.nationality && <p className="text-red-500 text-xs mt-1">{errors.nationality.message}</p>}
        </div>
      </div>
    </form>
  );
};

export default PersonalForm;