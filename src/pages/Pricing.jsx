import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronLeft } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: "Weekly Pass",
      price: "₹99",
      duration: "per week",
      features: ["7 Days Access", "Download Premium Templates", "No Watermarks"],
      popular: false
    },
    {
      name: "Monthly Pro",
      price: "₹299",
      duration: "per month",
      features: ["30 Days Access", "Unlimited Edits & Downloads", "Priority Email Support"],
      popular: true
    },
    {
      name: "Annual Elite",
      price: "₹1499",
      duration: "per year",
      features: ["1 Year Access", "Save 50% Annually", "Cancel Anytime"],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Simple Header */}
      <header className="h-16 border-b border-gray-200 bg-white flex items-center px-6 shrink-0">
        <Link to="/builder" className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-rose-600 transition-colors">
          <ChevronLeft className="w-5 h-5" />
          Back to Builder
        </Link>
      </header>

      {/* Pricing Content */}
      <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
            Upgrade to Premium
          </h1>
          <p className="mt-4 text-xl text-gray-500">
            Unlock Elite templates and download your biodata without any watermarks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto w-full">
          {plans.map((plan, index) => (
            <div key={index} className={`bg-white rounded-2xl shadow-sm border p-8 relative flex flex-col ${plan.popular ? 'border-amber-500 ring-2 ring-amber-500 shadow-md' : 'border-gray-200'}`}>
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-gradient-to-r from-amber-400 to-amber-600 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-sm">
                    Most Popular
                  </span>
                </div>
              )}
              <h3 className="text-xl font-bold text-gray-900 mb-4">{plan.name}</h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-extrabold tracking-tight text-gray-900">{plan.price}</span>
                <span className="text-gray-500 font-medium">{plan.duration}</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-600">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => alert("Payment gateway integration pending!")}
                className={`w-full py-3.5 px-4 rounded-xl font-bold transition-all ${
                  plan.popular 
                    ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-sm' 
                    : 'bg-gray-900 hover:bg-gray-800 text-white'
                }`}
              >
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;