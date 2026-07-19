import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Navigation, Package, Building2, Bike, Truck, Plane } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="hidden md:flex items-center gap-6 ml-8">
      <Link to="/" className="text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors">Home</Link>
      
      {/* Services Dropdown */}
      <div className="relative group">
        <button className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors py-2">
          Services <ChevronDown className="h-4 w-4" />
        </button>
        <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
          <div className="py-2">
            <Link to="/services/express-parcel" className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700">Express Parcel</Link>
            <Link to="/services/warehousing" className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700">Warehousing</Link>
            <Link to="/services/part-truckload" className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700">Part Truckload</Link>
            <Link to="/services/full-truckload" className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700">Full Truckload</Link>
            <Link to="/services/international" className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700">International</Link>
            <Link to="/services/transport-one" className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700">TransportOne</Link>
          </div>
        </div>
      </div>

      {/* Solutions Dropdown */}
      <div className="relative group">
        <button className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors py-2">
          Solutions <ChevronDown className="h-4 w-4" />
        </button>
        <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
          <div className="py-2">
            <Link to="/solutions/d2c-brands" className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700">D2C Brands</Link>
            <Link to="/solutions/personal-courier" className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700">Personal Courier</Link>
            <Link to="/solutions/b2b-enterprises" className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700">B2B Enterprises</Link>
          </div>
        </div>
      </div>
      {/* Partners Dropdown */}
      <div className="relative group">
        <button className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors py-2">
          Partners <ChevronDown className="h-4 w-4" />
        </button>
        <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
          <div className="py-2">
            <Link to="/partners/franchise" className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700">Franchise Opportunities</Link>
            <Link to="/partners/delivery-partner" className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700">Delivery Partner</Link>
            <Link to="/partners/fleet-owner" className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700">Fleet Owner</Link>
          </div>
        </div>
      </div>
      
      <div className="h-4 w-px bg-slate-300 mx-2"></div>
      
      <Link to="/track" className="flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors">
        <Navigation className="h-4 w-4" /> Track
      </Link>
      
      {/* Ship Now Dropdown */}
      <div className="relative group">
        <button className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-blue-600 text-white text-sm font-bold rounded-lg transition-colors shadow-sm">
          <Package className="h-4 w-4" /> Ship Now <ChevronDown className="h-4 w-4 ml-1 opacity-70" />
        </button>
        <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 overflow-hidden">
          <div className="py-2">
            <Link to="/ship/business" className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors group/link">
              <div className="bg-slate-100 p-2 rounded-lg group-hover/link:bg-blue-100 group-hover/link:text-blue-600 transition-colors">
                <Building2 className="h-5 w-5 text-slate-600 group-hover/link:text-blue-600" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-800">Business Shipments</div>
                <div className="text-xs text-slate-500">Bulk & B2B Cargo</div>
              </div>
            </Link>
            <Link to="/ship/local" className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors group/link border-t border-slate-50">
              <div className="bg-slate-100 p-2 rounded-lg group-hover/link:bg-emerald-100 group-hover/link:text-emerald-600 transition-colors">
                <Bike className="h-5 w-5 text-slate-600 group-hover/link:text-emerald-600" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-800">Local Delivery</div>
                <div className="text-xs text-slate-500">Intra-city same day</div>
              </div>
            </Link>
            <Link to="/ship/national" className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors group/link border-t border-slate-50">
              <div className="bg-slate-100 p-2 rounded-lg group-hover/link:bg-orange-100 group-hover/link:text-orange-600 transition-colors">
                <Truck className="h-5 w-5 text-slate-600 group-hover/link:text-orange-600" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-800">National Courier</div>
                <div className="text-xs text-slate-500">Across India parcels</div>
              </div>
            </Link>
            <Link to="/ship/international" className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors group/link border-t border-slate-50">
              <div className="bg-slate-100 p-2 rounded-lg group-hover/link:bg-purple-100 group-hover/link:text-purple-600 transition-colors">
                <Plane className="h-5 w-5 text-slate-600 group-hover/link:text-purple-600" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-800">International</div>
                <div className="text-xs text-slate-500">Global export shipping</div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
