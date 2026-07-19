import React, { useState } from 'react';
import { Globe2, Plane, FileText, ArrowRight, MapPin, Package, Calculator, PlaneTakeoff } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function International() {
  const [origin, setOrigin] = useState('india');
  const [destination, setDestination] = useState('');
  const [type, setType] = useState('');
  const [weight, setWeight] = useState('');
  const [estimate, setEstimate] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!origin || !destination || !type || !weight) return;
    
    setLoading(true);
    setEstimate(null);
    
    setTimeout(() => {
      const kgWeight = parseFloat(weight) || 1;
      const base = type === 'document' ? 1500 : 2500;
      const multiplier = type === 'document' ? 500 : 800;
      const total = base + (kgWeight * multiplier);
      
      setEstimate({
        cost: total,
        currency: 'INR',
        transit: destination === 'us' || destination === 'uk' ? '3-4 Days' : '5-7 Days'
      });
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-12">
      <div className="bg-gradient-to-br from-indigo-900 to-purple-900 text-white pt-16 pb-24 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-purple-500/50 text-purple-200 text-xs font-bold uppercase tracking-wider mb-4 border border-purple-400">Services</span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">Cross-Border International</h1>
          <p className="text-xl text-purple-200 max-w-2xl mx-auto leading-relaxed">
            Expand your global footprint with our seamless international shipping solutions covering 220+ countries and territories.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-12 relative z-20 mb-20">
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-slate-100">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Globe2 className="h-6 w-6 text-purple-600" /> Global Shipping Calculator
          </h2>
          
          <form onSubmit={handleCalculate} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Origin Country</label>
              <div className="relative">
                <PlaneTakeoff className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <select required value={origin} onChange={e => setOrigin(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-600 outline-none">
                  <option value="india">India</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Destination Country</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <select required value={destination} onChange={e => setDestination(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-600 outline-none">
                  <option value="">Select Country</option>
                  <option value="us">United States (USA)</option>
                  <option value="uk">United Kingdom (UK)</option>
                  <option value="uae">United Arab Emirates (UAE)</option>
                  <option value="au">Australia</option>
                  <option value="sg">Singapore</option>
                  <option value="ca">Canada</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Package Type</label>
              <div className="relative">
                <FileText className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <select required value={type} onChange={e => setType(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-600 outline-none">
                  <option value="">Select Type</option>
                  <option value="document">Document (Non-Commercial)</option>
                  <option value="parcel">Parcel (Commercial Goods)</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Weight (Kg)</label>
              <div className="relative">
                <Package className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input required type="number" min="0.1" step="0.1" value={weight} onChange={e => setWeight(e.target.value)} placeholder="e.g. 1.5" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-600 outline-none" />
              </div>
            </div>
            <div className="md:col-span-2 flex justify-end mt-2">
              <button disabled={loading} type="submit" className="px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-all shadow-md disabled:opacity-70 flex items-center gap-2">
                {loading ? 'Calculating...' : 'Calculate Estimate'}
              </button>
            </div>
          </form>

          {estimate && (
            <div className="bg-purple-50 rounded-xl p-6 border border-purple-100 flex flex-col md:flex-row items-center justify-between gap-4 animate-in fade-in zoom-in duration-300">
              <div>
                <p className="text-sm text-purple-700 font-bold uppercase tracking-wider mb-1">Estimated Cost</p>
                <div className="flex items-end gap-2 mb-1">
                  <span className="text-4xl font-extrabold text-slate-900">₹{estimate.cost.toLocaleString()}</span>
                  <span className="text-slate-500 font-medium pb-1">approx.</span>
                </div>
                <p className="text-slate-600 font-medium flex items-center gap-1.5"><Plane className="h-4 w-4" /> Transit Time: {estimate.transit}</p>
                {type === 'parcel' && <p className="text-xs text-slate-400 mt-1">*Excludes customs & duties</p>}
              </div>
              <Link to="/" className="w-full md:w-auto text-center px-8 py-4 bg-slate-900 hover:bg-black text-white font-bold rounded-xl transition-all shadow-lg hover:-translate-y-1">
                Book Export Shipment
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
              <Plane className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Air Freight</h3>
            <p className="text-slate-600">Premium air cargo services for time-critical international deliveries with priority customs clearance.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <Globe2 className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Global Network</h3>
            <p className="text-slate-600">Partnerships with tier-1 global carriers ensuring end-to-end visibility across 220+ countries.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
              <FileText className="h-6 w-6 text-indigo-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Customs Expertise</h3>
            <p className="text-slate-600">In-house customs brokerage team handles all documentation, tariffs, and compliance checks automatically.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
