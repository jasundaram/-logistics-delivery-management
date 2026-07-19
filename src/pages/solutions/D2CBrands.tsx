import React from 'react';
import { ShoppingBag, Zap, TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function D2CBrands() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-gradient-to-r from-pink-600 to-rose-700 text-white pt-16 pb-24 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-pink-500/50 text-white text-xs font-bold uppercase tracking-wider mb-4 border border-pink-400">Solutions</span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">D2C Brands</h1>
          <p className="text-xl text-pink-100 max-w-2xl mx-auto leading-relaxed">
            Supercharge your ecommerce growth. Offer your customers lightning-fast deliveries and a premium unboxing experience.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-12 relative z-20 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-pink-100 rounded-xl flex items-center justify-center mb-4">
              <ShoppingBag className="h-6 w-6 text-pink-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Shopify Integration</h3>
            <p className="text-slate-600">Sync your store in one click. Orders flow automatically into our system for seamless fulfillment.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-rose-100 rounded-xl flex items-center justify-center mb-4">
              <Zap className="h-6 w-6 text-rose-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Same-Day Delivery</h3>
            <p className="text-slate-600">Compete with giants by offering same-day and next-day delivery to your local customers.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Lower RTOs</h3>
            <p className="text-slate-600">Smart routing and predictive address correction help reduce Return to Origin drastically.</p>
          </div>
        </div>
      </div>

      <div className="bg-white py-16 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Grow your brand today</h2>
          <p className="text-lg text-slate-600 mb-8">Join the fastest growing D2C delivery network.</p>
          <Link to="/" className="inline-flex items-center gap-2 px-8 py-4 bg-pink-600 hover:bg-pink-700 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
            Partner with Us <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
