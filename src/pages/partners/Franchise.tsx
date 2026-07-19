import React, { useState } from 'react';
import { Store, TrendingUp, ShieldCheck, ArrowRight, Building, MapPin, IndianRupee, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Franchise() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    investment: '',
    propertySize: ''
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
      <div className="bg-gradient-to-r from-red-700 to-red-900 text-white pt-16 pb-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-20"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-red-500/50 text-red-100 text-xs font-bold uppercase tracking-wider mb-4 border border-red-400">Partner With Us</span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">Become a Franchise Owner</h1>
          <p className="text-xl text-red-200 max-w-2xl mx-auto leading-relaxed">
            Join the fastest-growing logistics network in India. Start your own business with high ROI, extensive support, and a trusted brand name.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-12 relative z-20 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Information Side */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-slate-100">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Why Partner With LogiCore?</h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="h-12 w-12 bg-red-100 rounded-xl flex-shrink-0 flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">High ROI</h3>
                    <p className="text-slate-600">Break-even within 6-9 months with industry-leading profit margins on every booking.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="h-12 w-12 bg-blue-100 rounded-xl flex-shrink-0 flex items-center justify-center">
                    <Building className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">End-to-End Support</h3>
                    <p className="text-slate-600">Complete setup assistance, marketing materials, and continuous operational training.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="h-12 w-12 bg-emerald-100 rounded-xl flex-shrink-0 flex items-center justify-center">
                    <ShieldCheck className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Trusted Brand</h3>
                    <p className="text-slate-600">Leverage a nationwide network handling 1Mn+ shipments daily.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-slate-50 rounded-2xl border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-4">Basic Requirements</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2 text-slate-700">
                    <CheckCircle className="h-5 w-5 text-emerald-500" /> Minimum 200 sq.ft commercial space
                  </li>
                  <li className="flex items-center gap-2 text-slate-700">
                    <CheckCircle className="h-5 w-5 text-emerald-500" /> ₹2-5 Lakhs initial investment capacity
                  </li>
                  <li className="flex items-center gap-2 text-slate-700">
                    <CheckCircle className="h-5 w-5 text-emerald-500" /> Ground floor property preferred
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10 border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Franchise Application Form</h2>
            <p className="text-slate-500 mb-8">Fill out your details and our expansion team will contact you.</p>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-slate-700 mb-1">Full Name</label>
                    <input required type="text" name="name" value={formData.name} onChange={handleChange} placeholder="e.g. Rahul Sharma" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-600 outline-none" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Phone Number</label>
                    <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-600 outline-none" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">City/Town</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                      <input required type="text" name="city" value={formData.city} onChange={handleChange} placeholder="e.g. Pune" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-600 outline-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Investment Capacity</label>
                    <div className="relative">
                      <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                      <select required name="investment" value={formData.investment} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-600 outline-none text-slate-700">
                        <option value="">Select Range</option>
                        <option value="1-2L">₹1 Lakh - ₹2 Lakhs</option>
                        <option value="2-5L">₹2 Lakhs - ₹5 Lakhs</option>
                        <option value="5L+">Above ₹5 Lakhs</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Property Size</label>
                    <div className="relative">
                      <Store className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                      <select required name="propertySize" value={formData.propertySize} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-600 outline-none text-slate-700">
                        <option value="">Select Size</option>
                        <option value="none">Don't have space yet</option>
                        <option value="100-200">100 - 200 sq.ft</option>
                        <option value="200-500">200 - 500 sq.ft</option>
                        <option value="500+">500+ sq.ft</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button disabled={loading} type="submit" className="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all shadow-lg flex justify-center items-center gap-2 disabled:opacity-70">
                    {loading ? 'Submitting Application...' : 'Submit Application'} <ArrowRight className="h-5 w-5" />
                  </button>
                  <p className="text-center text-xs text-slate-400 mt-4">By submitting, you agree to our Terms and Conditions.</p>
                </div>
              </form>
            ) : (
              <div className="text-center py-12 animate-in zoom-in duration-500">
                <div className="mx-auto w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="h-12 w-12 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Application Received!</h3>
                <p className="text-slate-600 mb-8 max-w-sm mx-auto leading-relaxed">
                  Thank you for your interest in partnering with LogiCore. Our franchise onboarding team will contact you within 24-48 hours.
                </p>
                <button onClick={() => setSubmitted(false)} className="px-6 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 font-medium transition-colors">
                  Submit Another
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
