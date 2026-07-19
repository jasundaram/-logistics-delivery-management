import React, { useState } from 'react';
import { Truck, ShieldCheck, Map, ArrowRight, Calendar, MapPin, List, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FullTruckload() {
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
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white pt-16 pb-24 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-slate-700 text-slate-300 text-xs font-bold uppercase tracking-wider mb-4 border border-slate-600">Services</span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">Full Truckload (FTL)</h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Dedicated trucks for your bulk shipments. Reliable, fast, and completely secure point-to-point delivery without trans-shipment breaks.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-12 relative z-20 mb-20">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-slate-100">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Book a Full Truck</h2>
            <p className="text-slate-500">Provide your dispatch details and get a dedicated vehicle assigned within minutes.</p>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2"><List className="h-4 w-4" /> Truck Type</label>
                  <select required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 outline-none">
                    <option value="">Select Truck</option>
                    <option value="open">Open Body (19ft / 22ft)</option>
                    <option value="container">Closed Container (32ft HQ)</option>
                    <option value="trailer">Flatbed Trailer</option>
                    <option value="refrigerated">Refrigerated (Reefer)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2"><Calendar className="h-4 w-4" /> Dispatch Date</label>
                  <input required type="date" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2"><MapPin className="h-4 w-4" /> Origin City</label>
                  <input required type="text" placeholder="e.g. Pune" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2"><MapPin className="h-4 w-4" /> Destination City</label>
                  <input required type="text" placeholder="e.g. Bangalore" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 outline-none" />
                </div>
              </div>
              <button disabled={loading} type="submit" className="w-full py-4 bg-slate-900 hover:bg-black text-white font-bold rounded-xl transition-all shadow-lg flex justify-center items-center gap-2 disabled:opacity-70">
                {loading ? 'Processing...' : 'Find Available Trucks'}
              </button>
            </form>
          ) : (
            <div className="text-center py-8 animate-in zoom-in duration-500">
              <div className="mx-auto w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="h-10 w-10 text-slate-800" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Inquiry Placed Successfully</h3>
              <p className="text-slate-600 mb-8 max-w-md mx-auto">Your requirement has been broadcasted to our carrier network. A dedicated account manager will call you shortly with truck details and pricing.</p>
              <button onClick={() => setSubmitted(false)} className="px-6 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 font-medium transition-colors">
                Book another truck
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-slate-100 rounded-xl flex items-center justify-center mb-4">
              <Truck className="h-6 w-6 text-slate-700" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Dedicated Vehicle</h3>
            <p className="text-slate-600">The entire truck is reserved for your goods, meaning zero trans-shipment and significantly reduced risk of damage.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <Map className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Direct Routes</h3>
            <p className="text-slate-600">Since there are no hub stops, FTL shipments travel point-to-point ensuring the fastest possible transit times.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
              <ShieldCheck className="h-6 w-6 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">High-Value Goods</h3>
            <p className="text-slate-600">Ideal for sensitive, high-value, or fragile cargo. GPS-enabled trucks provide constant monitoring.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
