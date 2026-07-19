import React, { useState } from 'react';
import { Truck, Map, Calculator, ArrowRight, MapPin, PackageOpen, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PartTruckload() {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [weight, setWeight] = useState('');
  const [material, setMaterial] = useState('');
  const [estimate, setEstimate] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!origin || !destination || !weight) return;
    
    setLoading(true);
    setEstimate(null);
    
    setTimeout(() => {
      const kgWeight = parseFloat(weight) || 100;
      const rate = 8.5; // per kg mock rate
      const total = kgWeight * rate;
      
      setEstimate({
        cost: total,
        transit: '4-5 Business Days'
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-12">
      <div className="bg-gradient-to-tr from-emerald-600 to-teal-800 text-white pt-16 pb-24 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-emerald-500/50 text-emerald-100 text-xs font-bold uppercase tracking-wider mb-4 border border-emerald-400">Services</span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">Part Truckload (PTL)</h1>
          <p className="text-xl text-emerald-100 max-w-2xl mx-auto leading-relaxed">
            Cost-effective freight solutions for shipments that don't require a full truck. Pay only for the space you use with pan-India connectivity.
          </p>
        </div>
      </div>

      {/* Estimator Form */}
      <div className="max-w-4xl mx-auto px-4 -mt-12 relative z-20 mb-20">
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-slate-100">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Calculator className="h-6 w-6 text-emerald-600" /> PTL Freight Estimator
          </h2>
          
          <form onSubmit={handleEstimate} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Origin City</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input required type="text" value={origin} onChange={e => setOrigin(e.target.value)} placeholder="e.g. Mumbai" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Destination City</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input required type="text" value={destination} onChange={e => setDestination(e.target.value)} placeholder="e.g. Delhi" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Weight (Kg)</label>
              <div className="relative">
                <Truck className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input required type="number" min="50" value={weight} onChange={e => setWeight(e.target.value)} placeholder="Min 50 Kg" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Material Type</label>
              <div className="relative">
                <PackageOpen className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <select required value={material} onChange={e => setMaterial(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 outline-none">
                  <option value="">Select Material</option>
                  <option value="textiles">Textiles / Garments</option>
                  <option value="auto">Auto Parts</option>
                  <option value="industrial">Industrial Machinery</option>
                  <option value="other">Other Commercial Goods</option>
                </select>
              </div>
            </div>
            <div className="md:col-span-2 flex justify-end mt-2">
              <button disabled={loading} type="submit" className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-all shadow-md disabled:opacity-70 flex items-center gap-2">
                {loading ? 'Calculating...' : 'Get LTL Estimate'}
              </button>
            </div>
          </form>

          {estimate && (
            <div className="bg-emerald-50 rounded-xl p-6 border border-emerald-100 flex flex-col md:flex-row items-center justify-between gap-4 animate-in fade-in zoom-in duration-300">
              <div>
                <p className="text-sm text-emerald-700 font-bold uppercase tracking-wider mb-1">Estimated Freight</p>
                <div className="flex items-end gap-2 mb-1">
                  <span className="text-4xl font-extrabold text-slate-900">₹{estimate.cost.toLocaleString()}</span>
                  <span className="text-slate-500 font-medium pb-1">approx.</span>
                </div>
                <p className="text-slate-600 font-medium flex items-center gap-1.5"><Info className="h-4 w-4" /> Transit Time: {estimate.transit}</p>
              </div>
              <Link to="/" className="w-full md:w-auto text-center px-8 py-4 bg-slate-900 hover:bg-black text-white font-bold rounded-xl transition-all shadow-lg hover:-translate-y-1">
                Book Freight Now
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
              <Map className="h-6 w-6 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Pan-India Reach</h3>
            <p className="text-slate-600">Hub-and-spoke model covering 19,000+ pin codes. No destination is too remote.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-teal-100 rounded-xl flex items-center justify-center mb-4">
              <Calculator className="h-6 w-6 text-teal-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Transparent Pricing</h3>
            <p className="text-slate-600">No hidden fees. Pay strictly based on weight, volume, and distance traveled.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <Truck className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Consolidated Safety</h3>
            <p className="text-slate-600">Scientific loading patterns ensure your partial load is protected from damage in transit.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
