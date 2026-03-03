import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { updateEducationProfession } from '../../reduxSlices/biodata/biodataSlice';

const educationSchema = z.object({
  educationLevel: z.string().optional(),
  highestDegree: z.string().min(2, 'Highest degree is required'),
  profession: z.string().min(2, 'Profession is required'),
  companyName: z.string().optional(),
  annualIncome: z.string().optional(),
  hideIncome: z.boolean().default(false),
});

const EducationProfessionForm = () => {
  const dispatch = useDispatch();
  const savedData = useSelector((state) => state.biodata.educationProfession);

  const {
    register,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(educationSchema),
    defaultValues: savedData,
  });

  useEffect(() => {
    const subscription = watch((value) => {
      dispatch(updateEducationProfession(value));
    });
    return () => subscription.unsubscribe();
  }, [watch, dispatch]);

  return (
    <form className="space-y-6">
      
      <div className="bg-rose-50 p-4 rounded-xl border border-rose-100 flex items-start gap-3">
        <div className="flex items-center h-5 mt-1">
          <input
            type="checkbox"
            id="hideIncome"
            {...register('hideIncome')}
            className="w-4 h-4 text-rose-600 bg-white border-gray-300 rounded focus:ring-rose-500"
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="hideIncome" className="text-sm font-semibold text-rose-900 cursor-pointer">
            Hide Annual Income in PDF
          </label>
          <p className="text-xs text-rose-700 mt-1">
            Check this if you prefer to discuss your financial details later in the matchmaking process.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Highest Degree *</label>
          <input
            type="text"
            {...register('highestDegree')}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 ${
              errors.highestDegree ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="e.g. MBA, B.Tech, Ph.D."
          />
          {errors.highestDegree && <p className="text-red-500 text-xs mt-1">{errors.highestDegree.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Education Level</label>
          <select
            {...register('educationLevel')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white"
          >
            <option value="">Select Level</option>
            <option value="Doctorate">Doctorate</option>
            <option value="Post Graduate">Post Graduate</option>
            <option value="Graduate">Graduate</option>
            <option value="Undergraduate">Undergraduate</option>
            <option value="High School">High School</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Profession *</label>
          <input
            type="text"
            {...register('profession')}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 ${
              errors.profession ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="e.g. Software Engineer, Doctor"
          />
          {errors.profession && <p className="text-red-500 text-xs mt-1">{errors.profession.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
          <input
            type="text"
            {...register('companyName')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
            placeholder="e.g. Google, Self-Employed"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Annual Income</label>
          <input
            type="text"
            {...register('annualIncome')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
            placeholder="e.g. 15 LPA, $100,000"
          />
        </div>
      </div>

    </form>
  );
};

export default EducationProfessionForm;