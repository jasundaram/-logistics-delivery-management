import React, { useState } from 'react';
import { Cpu, Terminal, Network, Code, Shield, Key } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TransportOne() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="bg-slate-900 min-h-screen text-slate-300 pb-12">
      <div className="bg-slate-900 text-white pt-16 pb-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-slate-900"></div>
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-slate-800 text-blue-400 text-xs font-bold uppercase tracking-wider mb-4 border border-slate-700">
            <Cpu className="h-4 w-4" /> Enterprise Tech
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-white">TransportOne API</h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Integrate our entire logistics network directly into your ERP or custom platform. Unified API for booking, tracking, and warehousing.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-12 relative z-20 mb-20">
        <div className="bg-slate-800 rounded-3xl shadow-2xl p-8 border border-slate-700">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Request Sandbox Access</h2>
            <p className="text-slate-400">Get API keys and full documentation access to start building your integration.</p>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-400 mb-2">Company Name</label>
                  <input required type="text" className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-white placeholder-slate-600" placeholder="e.g. Acme Corp" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-400 mb-2">Work Email</label>
                  <input required type="email" className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-white placeholder-slate-600" placeholder="dev@company.com" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-400 mb-2">Primary Use Case</label>
                  <select required className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-white">
                    <option value="">Select Option</option>
                    <option value="ecommerce">E-Commerce Checkout</option>
                    <option value="erp">ERP Integration (SAP/Oracle)</option>
                    <option value="wms">WMS Synchronization</option>
                    <option value="other">Other Custom Build</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-400 mb-2">Monthly Shipment Volume</label>
                  <select required className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-white">
                    <option value="">Select Volume</option>
                    <option value="1">1 - 1,000</option>
                    <option value="2">1,000 - 10,000</option>
                    <option value="3">10,000 - 100,000</option>
                    <option value="4">100,000+</option>
                  </select>
                </div>
              </div>
              <button disabled={loading} type="submit" className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg flex justify-center items-center gap-2 disabled:opacity-70">
                {loading ? 'Generating Keys...' : 'Get API Sandbox Keys'}
              </button>
            </form>
          ) : (
            <div className="text-center py-8 animate-in zoom-in duration-500">
              <div className="mx-auto w-20 h-20 bg-blue-900/50 rounded-full flex items-center justify-center mb-6 border border-blue-500">
                <Key className="h-10 w-10 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Check Your Inbox</h3>
              <p className="text-slate-400 mb-8 max-w-md mx-auto">We've sent your sandbox API keys and technical documentation to your email. You can start integrating immediately.</p>
              <button onClick={() => setSubmitted(false)} className="px-6 py-2 border border-slate-700 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 font-medium transition-colors">
                Request another key
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <div className="h-12 w-12 bg-slate-900 rounded-xl flex items-center justify-center mb-4 border border-slate-700">
              <Code className="h-6 w-6 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Developer Friendly</h3>
            <p className="text-slate-400">RESTful architecture, comprehensive webhooks, and SDKs available for Node.js, Python, and Java.</p>
          </div>
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <div className="h-12 w-12 bg-slate-900 rounded-xl flex items-center justify-center mb-4 border border-slate-700">
              <Terminal className="h-6 w-6 text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Real-time Sync</h3>
            <p className="text-slate-400">Push status updates instantly to your system via WebSockets. No polling required.</p>
          </div>
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <div className="h-12 w-12 bg-slate-900 rounded-xl flex items-center justify-center mb-4 border border-slate-700">
              <Shield className="h-6 w-6 text-indigo-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Enterprise Security</h3>
            <p className="text-slate-400">SOC2 Type II certified infrastructure with end-to-end encryption and granular access control.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
