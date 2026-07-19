import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 pt-16 pb-8 mt-12 text-sm text-slate-600 font-sans shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16">
          
          {/* Services */}
          <div>
            <h3 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-xs">Services</h3>
            <ul className="space-y-4">
              <li><Link to="/services/express-parcel" className="hover:text-blue-600 transition-colors">Express Parcel</Link></li>
              <li><Link to="/services/warehousing" className="hover:text-blue-600 transition-colors">Warehousing</Link></li>
              <li><Link to="/services/part-truckload" className="hover:text-blue-600 transition-colors">Part Truckload</Link></li>
              <li><Link to="/services/full-truckload" className="hover:text-blue-600 transition-colors">Full Truckload</Link></li>
              <li><Link to="/services/international" className="hover:text-blue-600 transition-colors">International</Link></li>
              <li><Link to="/services/transport-one" className="hover:text-blue-600 transition-colors">TransportOne</Link></li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-xs">Solutions</h3>
            <ul className="space-y-4">
              <li><Link to="/solutions/d2c-brands" className="hover:text-blue-600 transition-colors">D2C Brands</Link></li>
              <li><Link to="/solutions/personal-courier" className="hover:text-blue-600 transition-colors">Personal Courier</Link></li>
              <li><Link to="/solutions/b2b-enterprises" className="hover:text-blue-600 transition-colors">B2B Enterprises</Link></li>
            </ul>
          </div>

          {/* Partners */}
          <div>
            <h3 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-xs">Partners</h3>
            <ul className="space-y-4">
              <li><Link to="/partners/franchise" className="hover:text-blue-600 transition-colors">Franchise Opportunities</Link></li>
              <li><Link to="/partners/delivery-partner" className="hover:text-blue-600 transition-colors">Delivery Partner</Link></li>
              <li><Link to="/partners/fleet-owner" className="hover:text-blue-600 transition-colors">Fleet Owner</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-xs">Company</h3>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-blue-600 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Governance</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Investor Relations</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">ODR Portal</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Press Release</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Get In Touch */}
          <div>
            <h3 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-xs">Get In Touch</h3>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-blue-600 transition-colors">Support</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Raise a query</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Rate Calculator</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Developer Documentation</a></li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-xs">Policies</h3>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-blue-600 transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Fraud Disclaimer</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">ONDC Disclaimer</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-blue-600 text-white rounded font-black text-sm italic shadow-xs">
              L
            </div>
            <span className="font-extrabold text-sm text-slate-900 tracking-tight">LogiCore</span>
            <span className="text-sm ml-2">&copy; 2026 All rights reserved.</span>
          </div>
          <div className="flex gap-4 text-[10px] text-slate-400 font-medium">
            <span>Status: Live Simulation</span>
            <span>Mode: Local Sandbox</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
