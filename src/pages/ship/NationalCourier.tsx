import React, { useState } from 'react';
import { Truck, Map, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function NationalCourier() {
  const navigate = useNavigate();
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-8 pb-20">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header Section */}
        <div className="bg-orange-600 rounded-3xl p-8 md:p-12 text-white mb-8 relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 p-12 opacity-10">
            <Truck className="w-64 h-64" />
          </div>
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/30 border border-orange-400/40 text-orange-100 text-sm font-medium mb-4">
              <Map className="w-4 h-4" /> Pan-India Coverage
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
              Ship Anywhere in India
            </h1>
            <p className="text-lg text-orange-100 max-w-xl">
              Reliable, trackable, and safe courier services for your personal and business needs across 29,000+ pin codes.
            </p>
          </div>
        </div>

        {/* Form Section */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-orange-100 p-2.5 rounded-xl">
              <ShieldCheck className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">Book National Courier</h2>
              <p className="text-sm text-slate-500">Fast and secure delivery to any state</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Origin Pincode</label>
                <input required type="text" maxLength={6} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all" placeholder="e.g. 110001" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Destination Pincode</label>
                <input required type="text" maxLength={6} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all" placeholder="e.g. 400001" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Weight (kg)</label>
                <input required type="number" step="0.1" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all" placeholder="0.5" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Speed</label>
                <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all">
                  <option>Standard (3-5 days)</option>
                  <option>Express (1-2 days)</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-200 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? 'Processing...' : 'Confirm Shipment'} 
              {!isSubmitting && <ArrowRight className="w-5 h-5" />}
            </button>
          </form>
        </div>
      </div>

      {/* Success Modal Overlay */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl animate-slideUp scale-in">
            <div className="mx-auto w-16 h-16 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Shipment Booked!</h3>
            <p className="text-slate-500 mb-6 leading-relaxed">
              Your national courier has been successfully scheduled. You can print the label from your dashboard.
            </p>
            <button
              onClick={() => navigate('/')}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-4 rounded-xl transition-all"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
