import React from 'react';
import { Building2, Shield, Activity, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function B2BEnterprises() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white pt-16 pb-24 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-slate-700 text-slate-300 text-xs font-bold uppercase tracking-wider mb-4 border border-slate-600">Solutions</span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">B2B Enterprises</h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Robust, scalable, and compliant logistics solutions tailored for large-scale manufacturing and retail enterprises.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-12 relative z-20 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-slate-100 rounded-xl flex items-center justify-center mb-4">
              <Building2 className="h-6 w-6 text-slate-700" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Dedicated Account Manager</h3>
            <p className="text-slate-600">Get a single point of contact for all your supply chain queries, escalations, and customizations.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <Shield className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Secure & Compliant</h3>
            <p className="text-slate-600">E-way bill generation, GST compliance, and high-value cargo insurance are built directly into the platform.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
              <Activity className="h-6 w-6 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Advanced Analytics</h3>
            <p className="text-slate-600">Custom reports on SLA adherence, freight spend, and lane-wise performance metrics.</p>
          </div>
        </div>
      </div>

      <div className="bg-white py-16 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Enterprise Grade Logistics</h2>
          <p className="text-lg text-slate-600 mb-8">Optimize your entire supply chain with our integrated solutions.</p>
          <Link to="/" className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 hover:bg-black text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
            Contact Sales <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
