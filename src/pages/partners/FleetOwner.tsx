import React, { useState } from 'react';
import { Truck, Map, Shield, ArrowRight, Building, CheckCircle, Smartphone, BarChart } from 'lucide-react';

export default function FleetOwner() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    phone: '',
    fleetSize: '',
    vehicleTypes: ''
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
      <div className="bg-gradient-to-tr from-slate-800 to-slate-900 text-white pt-16 pb-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-slate-700 text-slate-300 text-xs font-bold uppercase tracking-wider mb-4 border border-slate-600">B2B Partnership</span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">Attach Your Fleet</h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Turn your empty miles into profit. Join our dedicated network of carriers and get assured business throughout the year.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-12 relative z-20 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Information Side */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-slate-100 h-full">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Benefits of Attachment</h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="h-12 w-12 bg-emerald-100 rounded-xl flex-shrink-0 flex items-center justify-center">
                    <Truck className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Assured Load</h3>
                    <p className="text-slate-600">Access to thousands of daily shipments. Say goodbye to idle trucks waiting for loads.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="h-12 w-12 bg-blue-100 rounded-xl flex-shrink-0 flex items-center justify-center">
                    <BarChart className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Timely Payments</h3>
                    <p className="text-slate-600">Advance payments on loading and guaranteed balance clearance within 48 hours of POD submission.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="h-12 w-12 bg-indigo-100 rounded-xl flex-shrink-0 flex items-center justify-center">
                    <Smartphone className="h-6 w-6 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Smart Fleet App</h3>
                    <p className="text-slate-600">Manage all your trucks, trips, and drivers from a single dashboard. Automated toll and fuel deductions.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-slate-50 rounded-2xl border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-4">Required Documents for KYC</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <li className="flex items-center gap-2 text-slate-700 text-sm">
                    <CheckCircle className="h-4 w-4 text-slate-500" /> RC Book
                  </li>
                  <li className="flex items-center gap-2 text-slate-700 text-sm">
                    <CheckCircle className="h-4 w-4 text-slate-500" /> Fitness Certificate
                  </li>
                  <li className="flex items-center gap-2 text-slate-700 text-sm">
                    <CheckCircle className="h-4 w-4 text-slate-500" /> Insurance Policy
                  </li>
                  <li className="flex items-center gap-2 text-slate-700 text-sm">
                    <CheckCircle className="h-4 w-4 text-slate-500" /> Driver License
                  </li>
                  <li className="flex items-center gap-2 text-slate-700 text-sm">
                    <CheckCircle className="h-4 w-4 text-slate-500" /> Cancelled Cheque
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10 border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Vendor Registration</h2>
            <p className="text-slate-500 mb-8">Register your transport company with us.</p>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Company/Transporter Name</label>
                    <div className="relative">
                      <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                      <input required type="text" name="companyName" value={formData.companyName} onChange={handleChange} placeholder="e.g. Sharma Roadlines" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 outline-none" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1">Contact Person</label>
                      <input required type="text" name="contactName" value={formData.contactName} onChange={handleChange} placeholder="Full Name" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 outline-none" />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1">Mobile Number</label>
                      <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 outline-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Current Fleet Size</label>
                    <select required name="fleetSize" value={formData.fleetSize} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 outline-none text-slate-700">
                      <option value="">Select Size</option>
                      <option value="1-5">1 - 5 Vehicles</option>
                      <option value="6-20">6 - 20 Vehicles</option>
                      <option value="21-50">21 - 50 Vehicles</option>
                      <option value="50+">More than 50 Vehicles</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Primary Vehicle Types</label>
                    <select required name="vehicleTypes" value={formData.vehicleTypes} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 outline-none text-slate-700">
                      <option value="">Select Types</option>
                      <option value="LCV">Light Commercial (Tata Ace, Bolero)</option>
                      <option value="MCV">Medium (14ft, 17ft, 19ft)</option>
                      <option value="HCV">Heavy (22ft, 32ft HQ)</option>
                      <option value="Mix">Mix Fleet</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4">
                  <button disabled={loading} type="submit" className="w-full py-4 bg-slate-900 hover:bg-black text-white font-bold rounded-xl transition-all shadow-lg flex justify-center items-center gap-2 disabled:opacity-70">
                    {loading ? 'Submitting Details...' : 'Submit Registration'} <ArrowRight className="h-5 w-5" />
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-10 animate-in zoom-in duration-500">
                <div className="mx-auto w-24 h-24 bg-slate-100 border border-slate-200 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="h-12 w-12 text-slate-800" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Registration Successful!</h3>
                <p className="text-slate-600 mb-6 max-w-sm mx-auto leading-relaxed">
                  Welcome to LogiCore Network! Our vendor onboarding team will review your details and contact you for document verification within 24 hours.
                </p>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl mb-6 text-sm text-slate-700 font-medium font-mono">
                  Vendor ID: VND-{Math.floor(Math.random() * 9000) + 1000}
                </div>
                <button onClick={() => setSubmitted(false)} className="px-6 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 font-medium transition-colors">
                  Submit another entity
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
