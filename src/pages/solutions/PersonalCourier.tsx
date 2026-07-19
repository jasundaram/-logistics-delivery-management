import React from 'react';
import { UserCircle, MapPin, CalendarClock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PersonalCourier() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white pt-16 pb-24 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-500/50 text-white text-xs font-bold uppercase tracking-wider mb-4 border border-blue-400">Solutions</span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">Personal Courier</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Send parcels to your loved ones effortlessly. We provide instant estimates, live tracking, and easy rescheduling directly from your user dashboard.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-12 relative z-20 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <MapPin className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Smart Zoning & Pricing</h3>
            <p className="text-slate-600">Simply enter the pickup and delivery addresses. Our system automatically detects the zones and calculates the exact price upfront.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
              <UserCircle className="h-6 w-6 text-indigo-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Live Tracking</h3>
            <p className="text-slate-600">Track your agent in real-time. Get instant SMS and email notifications when your parcel is picked up or delivered.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
            <div className="h-12 w-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
              <CalendarClock className="h-6 w-6 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Easy Rescheduling</h3>
            <p className="text-slate-600">If a delivery fails, don't worry. You can easily reschedule it for a future date directly from your order history.</p>
          </div>
        </div>
      </div>

      <div className="bg-white py-16 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Experience the User Dashboard</h2>
          <p className="text-lg text-slate-600 mb-8">Switch your profile to "Customer" in the top right to test these features live!</p>
          <Link to="/" className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
            Book a Shipment Now <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
