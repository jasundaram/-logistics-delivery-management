import React, { useState } from 'react';
import { Bike, Shield, MapPin, ArrowRight, UserCheck, Smartphone, CheckCircle, CreditCard } from 'lucide-react';

export default function DeliveryPartner() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    vehicle: '',
    pincode: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-12">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-900 text-white pt-16 pb-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-500/50 text-blue-100 text-xs font-bold uppercase tracking-wider mb-4 border border-blue-400">Join the Fleet</span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">Become a Delivery Partner</h1>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto leading-relaxed">
            Earn up to ₹30,000/month. Flexible timings, weekly payouts, and health insurance benefits. Start your journey today!
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-12 relative z-20 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Information Side */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-slate-100 h-full">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Why Ride With Us?</h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="h-12 w-12 bg-green-100 rounded-xl flex-shrink-0 flex items-center justify-center">
                    <CreditCard className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Weekly Payouts</h3>
                    <p className="text-slate-600">Get your earnings transferred directly to your bank account every Tuesday without delays.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="h-12 w-12 bg-purple-100 rounded-xl flex-shrink-0 flex items-center justify-center">
                    <Shield className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Health Insurance</h3>
                    <p className="text-slate-600">Medical cover of up to ₹1,000,000 for you and your family from day one.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="h-12 w-12 bg-amber-100 rounded-xl flex-shrink-0 flex items-center justify-center">
                    <UserCheck className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Flexible Timings</h3>
                    <p className="text-slate-600">Be your own boss. Log in and log out anytime you want. Work full-time or part-time.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-slate-50 rounded-2xl border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-4">Required Documents</h3>
                <ul className="grid grid-cols-2 gap-3">
                  <li className="flex items-center gap-2 text-slate-700 text-sm">
                    <CheckCircle className="h-4 w-4 text-emerald-500" /> Aadhaar Card
                  </li>
                  <li className="flex items-center gap-2 text-slate-700 text-sm">
                    <CheckCircle className="h-4 w-4 text-emerald-500" /> PAN Card
                  </li>
                  <li className="flex items-center gap-2 text-slate-700 text-sm">
                    <CheckCircle className="h-4 w-4 text-emerald-500" /> Driving License
                  </li>
                  <li className="flex items-center gap-2 text-slate-700 text-sm">
                    <CheckCircle className="h-4 w-4 text-emerald-500" /> Bank Passbook
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10 border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Apply Now</h2>
            <p className="text-slate-500 mb-8">Takes less than 2 minutes to apply.</p>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Full Name</label>
                    <input required type="text" name="name" value={formData.name} onChange={handleChange} placeholder="As per Aadhaar" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Phone Number (WhatsApp)</label>
                    <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="10-digit mobile number" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Your Pincode</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                      <input required type="text" maxLength={6} name="pincode" value={formData.pincode} onChange={handleChange} placeholder="e.g. 400001" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Vehicle Type</label>
                    <div className="relative">
                      <Bike className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                      <select required name="vehicle" value={formData.vehicle} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none text-slate-700">
                        <option value="">Select Vehicle</option>
                        <option value="bike">Two Wheeler (Bike/Scooty)</option>
                        <option value="ev_bike">Electric Two Wheeler</option>
                        <option value="auto">Three Wheeler / Auto</option>
                        <option value="none">I don't have a vehicle (Need e-bike)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button disabled={loading} type="submit" className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg flex justify-center items-center gap-2 disabled:opacity-70">
                    {loading ? 'Processing...' : 'Register Now'} <ArrowRight className="h-5 w-5" />
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-8 animate-in zoom-in duration-500">
                <div className="mx-auto w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                  <Smartphone className="h-12 w-12 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Registration Successful!</h3>
                <p className="text-slate-600 mb-6 max-w-sm mx-auto leading-relaxed">
                  We have sent an SMS with the download link for the LogiCore Delivery App. Download it to complete your KYC and start earning!
                </p>
                <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl mb-6 text-sm text-blue-800 font-medium">
                  Reference ID: LG-DP-{Math.floor(Math.random() * 90000) + 10000}
                </div>
                <button onClick={() => setSubmitted(false)} className="px-6 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 font-medium transition-colors">
                  Back
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
