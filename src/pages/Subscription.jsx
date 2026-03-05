import React, { useState } from 'react';
import { useSelector } from 'react-redux';

const SubscriptionPage = () => {
  const { user } = useSelector((state) => state.auth);
  const [loadingPlan, setLoadingPlan] = useState(null);

  const plans = [
    {
      id: 'plan_weekly',
      name: 'Weekly Pass',
      price: '₹99',
      duration: 'per week',
      features: ['Access to Premium Templates', 'No Watermarks', 'High-Quality PDF Download'],
      popular: false,
    },
    {
      id: 'plan_monthly',
      name: 'Monthly Pro',
      price: '₹299',
      duration: 'per month',
      features: ['All Weekly Features', 'Unlimited Edits', 'Priority Email Support'],
      popular: true,
    },
    {
      id: 'plan_annual',
      name: 'Annual Premium',
      price: '₹1499',
      duration: 'per year',
      features: ['All Monthly Features', 'Save 50% Annually', 'Cancel Anytime'],
      popular: false,
    },
  ];

  const handleSubscribe = async (planId) => {
    if (!user) {
      alert("Please log in to subscribe!");
      // Redirect to login
      return;
    }
    setLoadingPlan(planId);
    
    // TODO: Call your backend to initiate the payment gateway here
    console.log(`Initiating payment for ${planId}...`);
    
    // Simulate API call
    setTimeout(() => setLoadingPlan(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          Upgrade to Premium
        </h2>
        <p className="mt-4 text-lg text-gray-600">
          Unlock the Elite template and download your biodata without any watermarks.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3 lg:gap-8">
          {plans.map((plan) => (
            <div 
              key={plan.id} 
              className={`border rounded-2xl p-8 bg-white shadow-sm relative flex flex-col ${
                plan.popular ? 'border-amber-500 shadow-md ring-2 ring-amber-500' : 'border-gray-200'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    Most Popular
                  </span>
                </div>
              )}
              <h3 className="text-xl font-semibold text-gray-900">{plan.name}</h3>
              <p className="mt-4 flex items-baseline justify-center gap-x-2">
                <span className="text-5xl font-extrabold text-gray-900">{plan.price}</span>
                <span className="text-sm font-medium text-gray-500">{plan.duration}</span>
              </p>
              <ul className="mt-8 space-y-4 flex-1 text-left">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <svg className="h-5 w-5 text-green-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleSubscribe(plan.id)}
                disabled={loadingPlan === plan.id}
                className={`mt-8 w-full py-3 px-4 rounded-xl font-bold transition-all ${
                  plan.popular 
                    ? 'bg-amber-600 text-white hover:bg-amber-700' 
                    : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                }`}
              >
                {loadingPlan === plan.id ? 'Processing...' : 'Choose Plan'}
              </button>
            </div>
          ))}
        </div>
        
        <div className="mt-10 flex items-center justify-center gap-2 text-gray-400 text-sm">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
          Payments are 100% secure and encrypted.
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPage;