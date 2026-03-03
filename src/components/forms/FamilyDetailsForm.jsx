import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { updateFamilyDetails } from '../../reduxSlices/biodata/biodataSlice';

const familySchema = z.object({
  fatherName: z.string().min(2, 'Father name is required').or(z.literal('')),
  fatherOccupation: z.string().optional(),
  motherName: z.string().min(2, 'Mother name is required').or(z.literal('')),
  motherOccupation: z.string().optional(),
  totalBrothers: z.string().optional(),
  totalSisters: z.string().optional(),
  familyType: z.string().optional(),
  familyStatus: z.string().optional(),
  nativePlace: z.string().optional(),
});

const FamilyDetailsForm = () => {
  const dispatch = useDispatch();
  const savedData = useSelector((state) => state.biodata.familyDetails);

  const {
    register,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(familySchema),
    defaultValues: savedData,
  });

  useEffect(() => {
    const subscription = watch((value) => {
      dispatch(updateFamilyDetails(value));
    });
    return () => subscription.unsubscribe();
  }, [watch, dispatch]);

  return (
    <form className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Father's Name</label>
          <input
            type="text"
            {...register('fatherName')}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 ${
              errors.fatherName ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.fatherName && <p className="text-red-500 text-xs mt-1">{errors.fatherName.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Father's Occupation</label>
          <input
            type="text"
            {...register('fatherOccupation')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Mother's Name</label>
          <input
            type="text"
            {...register('motherName')}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 ${
              errors.motherName ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.motherName && <p className="text-red-500 text-xs mt-1">{errors.motherName.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Mother's Occupation</label>
          <input
            type="text"
            {...register('motherOccupation')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Total Brothers</label>
          <select
            {...register('totalBrothers')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white"
          >
            <option value="0">None</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4+">4+</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Total Sisters</label>
          <select
            {...register('totalSisters')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white"
          >
            <option value="0">None</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4+">4+</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Family Type</label>
          <select
            {...register('familyType')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white"
          >
            <option value="Nuclear">Nuclear</option>
            <option value="Joint">Joint</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Family Status</label>
          <select
            {...register('familyStatus')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white"
          >
            <option value="Middle Class">Middle Class</option>
            <option value="Upper Middle Class">Upper Middle Class</option>
            <option value="Rich/Affluent">Rich/Affluent</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Native Place / Hometown</label>
        <input
          type="text"
          {...register('nativePlace')}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
        />
      </div>
    </form>
  );
};

export default FamilyDetailsForm;