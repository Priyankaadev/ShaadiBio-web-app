import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { updateContactDetails } from '../../reduxSlices/biodata/biodataSlice';

const contactSchema = z.object({
  phone: z.string().min(10, 'Phone number must be at least 10 digits').or(z.literal('')),
  email: z.string().email('Invalid email address').or(z.literal('')),
  address: z.string().min(5, 'Address is too short').or(z.literal('')),
  hideContact: z.boolean().default(false),
});

const ContactForm = () => {
  const dispatch = useDispatch();
  const savedData = useSelector((state) => state.biodata.contactDetails);

  const {
    register,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: savedData,
  });

  useEffect(() => {
    const subscription = watch((value) => {
      dispatch(updateContactDetails(value));
    });
    return () => subscription.unsubscribe();
  }, [watch, dispatch]);

  return (
    <form className="space-y-6">
      
      <div className="bg-rose-50 p-4 rounded-xl border border-rose-100 flex items-start gap-3">
        <div className="flex items-center h-5 mt-1">
          <input
            type="checkbox"
            id="hideContact"
            {...register('hideContact')}
            className="w-4 h-4 text-rose-600 bg-white border-gray-300 rounded focus:ring-rose-500"
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="hideContact" className="text-sm font-semibold text-rose-900 cursor-pointer">
            Hide Contact Details in PDF
          </label>
          <p className="text-xs text-rose-700 mt-1">
            Check this if you want to share your biodata initially without revealing your direct phone number and address.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
          <input
            type="tel"
            {...register('phone')}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 ${
              errors.phone ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="+91 9876543210"
          />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
          <input
            type="email"
            {...register('email')}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 ${
              errors.email ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="you@example.com"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Current/Permanent Address</label>
        <textarea
          {...register('address')}
          rows="3"
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 resize-none ${
            errors.address ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter your full address..."
        ></textarea>
        {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
      </div>

    </form>
  );
};

export default ContactForm;