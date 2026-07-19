import React, { useState } from 'react';
import { Package, Zap, Clock, ShieldCheck, ArrowRight, MapPin, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ExpressParcel() {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [weight, setWeight] = useState('');
  const [estimate, setEstimate] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!origin || !destination || !weight) return;
    
    setLoading(true);
    setEstimate(null);
    
    setTimeout(() => {
      const base = 50;
      const perKg = 25;
      const calcWeight = parseFloat(weight) || 1;
      const total = base + (calcWeight * perKg);
      
      setEstimate({
        cost: total,
        time: 'Next Day Delivery (24-48 Hrs)',
        zone: origin.substring(0,2) === destination.substring(0,2) ? 'Intra-Zone' : 'Inter-Zone'
      });
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-12">
      {/* Hero Section */}
      <div className="bg-blue-600 text-white pt-16 pb-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-500 text-white text-xs font-bold uppercase tracking-wider mb-4 border border-blue-400">Services</span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">Express Parcel</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Lightning-fast delivery for your most urgent packages. We guarantee same-day and next-day deliveries across all major pin codes with real-time tracking.
          </p>
        </div>
      </div>

      {/* Calculator Section */}
      <div className="max-w-4xl mx-auto px-4 -mt-12 relative z-20 mb-20">
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-slate-100">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Search className="h-6 w-6 text-blue-600" /> Quick Rate Calculator
          </h2>
          
          <form onSubmit={handleCalculate} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Origin Pincode</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input required type="text" maxLength={6} value={origin} onChange={e => setOrigin(e.target.value)} placeholder="e.g. 110001" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Destination Pincode</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input required type="text" maxLength={6} value={destination} onChange={e => setDestination(e.target.value)} placeholder="e.g. 400001" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Weight (Kg)</label>
              <div className="relative">
                <Package className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input required type="number" min="0.1" step="0.1" value={weight} onChange={e => setWeight(e.target.value)} placeholder="e.g. 2.5" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all" />
              </div>
            </div>
            <div className="md:col-span-3 flex justify-end mt-2">
              <button disabled={loading} type="submit" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-md disabled:opacity-70 flex items-center gap-2">
                {loading ? 'Calculating...' : 'Calculate Estimate'}
              </button>
            </div>
          </form>

          {estimate && (
            <div className="bg-blue-50 rounded-xl p-6 border border-blue-100 flex flex-col md:flex-row items-center justify-between gap-4 animate-in fade-in zoom-in duration-300">
              <div>
                <p className="text-sm text-blue-600 font-bold uppercase tracking-wider mb-1">{estimate.zone} Delivery</p>
                <div className="flex items-end gap-2 mb-1">
                  <span className="text-4xl font-extrabold text-slate-900">₹{estimate.cost}</span>
                  <span className="text-slate-500 font-medium pb-1">approx.</span>
                </div>
                <p className="text-slate-600 font-medium flex items-center gap-1.5"><Clock className="h-4 w-4" /> {estimate.time}</p>
              </div>
              <Link to="/" className="w-full md:w-auto text-center px-8 py-4 bg-slate-900 hover:bg-black text-white font-bold rounded-xl transition-all shadow-lg hover:-translate-y-1">
                Book Shipment Now
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <Zap className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Same-Day Delivery</h3>
            <p className="text-slate-600">Priority processing from pickup to drop-off ensuring your package reaches its destination today.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
              <Clock className="h-6 w-6 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Real-time Tracking</h3>
            <p className="text-slate-600">Watch your parcel move on the map. Get live SMS alerts at every checkpoint.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
              <ShieldCheck className="h-6 w-6 text-indigo-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Secure Handling</h3>
            <p className="text-slate-600">Insured and handled with utmost care. Tamper-proof packaging options available.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
