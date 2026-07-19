import React, { useState } from 'react';
import { Warehouse, Shield, BarChart3, Users, ArrowRight, Building, Package, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Warehousing() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-12">
      <div className="bg-gradient-to-br from-indigo-700 to-indigo-900 text-white pt-16 pb-24 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-indigo-500/50 text-indigo-100 text-xs font-bold uppercase tracking-wider mb-4 border border-indigo-400">Services</span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">Warehousing Solutions</h1>
          <p className="text-xl text-indigo-200 max-w-2xl mx-auto leading-relaxed">
            State-of-the-art fulfillment centers strategically located across the country. Store, pack, and ship with enterprise-grade reliability.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-12 relative z-20 mb-20">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-slate-100">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Request a Warehouse Quote</h2>
            <p className="text-slate-500">Fill out your storage requirements and our fulfillment experts will contact you within 24 hours.</p>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2"><Building className="h-4 w-4" /> Preferred City</label>
                  <select required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none">
                    <option value="">Select a city</option>
                    <option value="mumbai">Mumbai / Bhiwandi</option>
                    <option value="delhi">Delhi NCR</option>
                    <option value="bangalore">Bangalore</option>
                    <option value="chennai">Chennai</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2"><Warehouse className="h-4 w-4" /> Space Required (Sq. Ft.)</label>
                  <input required type="number" min="500" placeholder="e.g. 5000" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2"><Package className="h-4 w-4" /> Product Type</label>
                  <select required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none">
                    <option value="">Select category</option>
                    <option value="apparel">Apparel & Fashion</option>
                    <option value="electronics">Electronics</option>
                    <option value="fmcg">FMCG & Groceries</option>
                    <option value="heavy">Heavy Machinery</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2"><Calendar className="h-4 w-4" /> Duration (Months)</label>
                  <input required type="number" min="1" placeholder="e.g. 12" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none" />
                </div>
              </div>
              <button disabled={loading} type="submit" className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg flex justify-center items-center gap-2 disabled:opacity-70">
                {loading ? 'Submitting...' : 'Get Customized Quote'}
              </button>
            </form>
          ) : (
            <div className="text-center py-8 animate-in zoom-in duration-500">
              <div className="mx-auto w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                <Shield className="h-10 w-10 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Request Received Successfully!</h3>
              <p className="text-slate-600 mb-8 max-w-md mx-auto">Your warehouse space inquiry has been logged. Our B2B onboarding team will call you shortly with the best rates.</p>
              <button onClick={() => setSubmitted(false)} className="px-6 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 font-medium transition-colors">
                Submit another request
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
              <Shield className="h-6 w-6 text-indigo-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">24/7 Security</h3>
            <p className="text-slate-600">CCTV monitoring, biometric access, and round-the-clock security personnel for maximum safety.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <BarChart3 className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Smart Inventory</h3>
            <p className="text-slate-600">Cloud-based WMS integrated with your sales channels for real-time stock tracking.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
              <Users className="h-6 w-6 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Expert Handlers</h3>
            <p className="text-slate-600">Trained staff for specialized packing, kitting, and quality checking of your products.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
