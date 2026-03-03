import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { updateHoroscopeDetails } from '../../reduxSlices/biodata/biodataSlice';

const HoroscopeForm = () => {
  const dispatch = useDispatch();
  const savedData = useSelector((state) => state.biodata.horoscopeDetails);

  const { register, watch } = useForm({
    defaultValues: savedData,
  });

  useEffect(() => {
    const subscription = watch((value) => {
      dispatch(updateHoroscopeDetails(value));
    });
    return () => subscription.unsubscribe();
  }, [watch, dispatch]);

  return (
    <form className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Rashi / Moon Sign</label>
          <input
            type="text"
            {...register('rashi')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nakshatra</label>
          <input
            type="text"
            {...register('nakshatra')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Gothra</label>
          <input
            type="text"
            {...register('gothra')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Manglik Status</label>
          <select
            {...register('manglikStatus')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white"
          >
            <option value="Non-Manglik">Non-Manglik</option>
            <option value="Manglik">Manglik</option>
            <option value="Anshik Manglik">Anshik Manglik</option>
            <option value="Don't Know">Don't Know</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Time of Birth</label>
          <input
            type="time"
            {...register('timeOfBirth')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Place of Birth</label>
          <input
            type="text"
            {...register('placeOfBirth')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
          />
        </div>
      </div>
    </form>
  );
};

export default HoroscopeForm;