import React, { useState, useEffect } from 'react';
import { LogOut, RefreshCw, BookOpen } from 'lucide-react';
import { User, Order, Zone, RateCard, SurchargeConfig, NotificationLog } from './types';
import AuthScreen from './components/AuthScreen';
import CustomerDashboard from './components/CustomerDashboard';
import AgentDashboard from './components/AgentDashboard';
import AdminDashboard from './components/AdminDashboard';
import NotificationFeed from './components/NotificationFeed';
import SmartAssistant from './components/SmartAssistant';
import Footer from './components/Footer';
import { Routes, Route, Link } from 'react-router-dom';

// Service Pages
import ExpressParcel from './pages/services/ExpressParcel';
import Warehousing from './pages/services/Warehousing';
import PartTruckload from './pages/services/PartTruckload';
import FullTruckload from './pages/services/FullTruckload';
import International from './pages/services/International';
import TransportOne from './pages/services/TransportOne';

// Solution Pages
import PersonalCourier from './pages/solutions/PersonalCourier';
import D2CBrands from './pages/solutions/D2CBrands';
import B2BEnterprises from './pages/solutions/B2BEnterprises';

// Partner Pages
import Franchise from './pages/partners/Franchise';
import DeliveryPartner from './pages/partners/DeliveryPartner';
import FleetOwner from './pages/partners/FleetOwner';

// Ship Pages
import BusinessShipment from './pages/ship/BusinessShipment';
import LocalDelivery from './pages/ship/LocalDelivery';
import NationalCourier from './pages/ship/NationalCourier';
import InternationalShipping from './pages/ship/InternationalShipping';

import Track from './pages/Track';

import Navbar from './components/Navbar';
import HomeSlider from './components/HomeSlider';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>({
    id: 'user_jane',
    name: 'Jane (Customer)',
    email: 'customer@gmail.com',
    role: 'customer'
  });
  const [orders, setOrders] = useState<Order[]>([]);
  const [zones, setZones] = useState<Zone[]>([]);
  const [rateCards, setRateCards] = useState<RateCard[]>([]);
  const [surchargeConfig, setSurchargeConfig] = useState<SurchargeConfig>({ codSurchargeB2B: 50, codSurchargeB2C: 20 });
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [notifications, setNotifications] = useState<NotificationLog[]>([]);

  // Page state
  const [loading, setLoading] = useState(true);
  const [showGuide, setShowGuide] = useState(true);

  // Load initial session on mount
  useEffect(() => {
    const checkSession = async () => {
      const token = localStorage.getItem('logistics_jwt_token');
      if (token) {
        try {
          const res = await fetch('/api/auth/me', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          const data = await res.json();
          if (res.ok && data.user) {
            setCurrentUser(data.user);
          } else {
            localStorage.removeItem('logistics_jwt_token');
          }
        } catch (err) {
          console.error('Session check failed', err);
        }
      }
      setLoading(false);
    };
    checkSession();
  }, []);

  const fetchAllData = async () => {
    try {
      const token = localStorage.getItem('logistics_jwt_token');
      if (!token) return; // Wait until logged in to fetch private data

      const headers = { 'Authorization': `Bearer ${token}` };

      // 1. Fetch zones
      const zonesRes = await fetch('/api/zones', { headers });
      if (zonesRes.ok) setZones(await zonesRes.json());

      // 2. Fetch rates
      const ratesRes = await fetch('/api/rates', { headers });
      if (ratesRes.ok) {
        const ratesData = await ratesRes.json();
        setRateCards(ratesData.rateCards);
        setSurchargeConfig(ratesData.surchargeConfig);
      }

      // 3. Fetch all users
      const usersRes = await fetch('/api/users', { headers });
      if (usersRes.ok) setAllUsers(await usersRes.json());

      // 4. Fetch notifications
      const notifRes = await fetch('/api/notifications', { headers });
      if (notifRes.ok) setNotifications(await notifRes.json());

      // 5. Fetch orders (relative to logged in user role)
      if (currentUser) {
        const ordersUrl = `/api/orders?role=${currentUser.role}&userId=${currentUser.id}`;
        const ordersRes = await fetch(ordersUrl, { headers });
        if (ordersRes.ok) setOrders(await ordersRes.json());
      }
    } catch (err) {
      console.error('Error fetching dispatch system data:', err);
    }
  };

  useEffect(() => {
    fetchAllData();
    // Setup regular polling for responsive tracking
    const interval = setInterval(fetchAllData, 4000);
    return () => clearInterval(interval);
  }, [currentUser]);

  const handleLogin = (user: User, token?: string) => {
    setCurrentUser(user);
    if (token) {
      localStorage.setItem('logistics_jwt_token', token);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('logistics_jwt_token');
  };

  // Sandbox Switch User Helper
  const handleSandboxSwitch = async (email: string) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: 'password' })
      });
      const data = await res.json();
      if (res.ok && data.token) {
        handleLogin(data.user, data.token);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateUserLocally = (updated: User) => {
    setCurrentUser(updated);
    // Persist status back if we have endpoints, or let local state drive sandbox actions
  };

  if (loading) {
    return (
      <div id="loading-spinner" className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <RefreshCw className="h-8 w-8 text-blue-600 animate-spin" />
        <p className="text-xs text-slate-500 font-semibold mt-3">Opening Dispatch Desk...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800 antialiased font-sans">
      
      {/* Top Professional Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-col sm:flex-row justify-between items-center gap-3">
          
          {/* Logo, Platform Name & Nav */}
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2.5 hover:opacity-80 transition-opacity">
              <div className="p-2 bg-blue-600 text-white rounded font-black text-lg italic shadow-xs">
                L
              </div>
              <div>
                <h1 className="font-extrabold text-sm text-slate-900 tracking-tight flex items-center gap-2">
                  LogiCore <span className="text-blue-600 font-light">Portal</span>
                </h1>
                <span className="text-[10px] text-slate-500 block mt-0.5 font-medium">
                  Simple Zoning & Courier Dispatch
                </span>
              </div>
            </Link>
            
            <Navbar />
          </div>

          {/* Session Badging & Sandbox controls */}
          {currentUser ? (
            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              {/* Quick Sandbox Access dropdown */}
              <div className="bg-slate-100 border border-slate-200 rounded-xl px-2.5 py-1.5 flex items-center gap-1.5 text-xs text-slate-700">
                <span className="font-bold text-[10px] text-slate-500 uppercase tracking-wider">Switch Profile:</span>
                <select
                  value={currentUser.email}
                  onChange={(e) => handleSandboxSwitch(e.target.value)}
                  className="bg-transparent border-none text-xs font-semibold focus:outline-none cursor-pointer text-slate-800"
                  id="sandbox-profile-switcher"
                >
                  <option value="admin@logistics.com" className="bg-white text-slate-800">System Admin</option>
                  <option value="customer@gmail.com" className="bg-white text-slate-800">Customer (Jane B2C)</option>
                  <option value="b2bclient@techcorp.com" className="bg-white text-slate-800">Customer (TechCorp B2B)</option>
                  <option value="agent1@delivery.com" className="bg-white text-slate-800">Courier (Alex Carrier)</option>
                </select>
              </div>

              {/* User badge */}
              <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
                <div className="text-right">
                  <div className="font-bold text-xs text-slate-900 leading-tight truncate max-w-[120px]">{currentUser.name}</div>
                  <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${
                    currentUser.role === 'admin' ? 'bg-red-50 text-red-700 border-red-100' :
                    currentUser.role === 'agent' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                    'bg-indigo-50 text-indigo-700 border-indigo-100'
                  }`}>
                    {currentUser.role}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-1.5 text-slate-400 hover:text-red-500 transition-colors rounded-lg hover:bg-slate-100 cursor-pointer"
                  title="Sign Out of Portal"
                  id="btn-logout"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <span className="text-[10px] font-extrabold text-slate-500 border border-slate-200 bg-slate-50 px-3 py-1 rounded-full uppercase tracking-widest">
              Simulation Sandbox
            </span>
          )}
        </div>
      </header>

      {/* Routing Logic */}
      <Routes>
        <Route path="/" element={
          <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Promotional Slider */}
            <HomeSlider />

            {/* Portal Routing switch */}
            <div className="lg:col-span-8 space-y-6">
              {currentUser?.role === 'admin' ? (
                <AdminDashboard 
                  user={currentUser} 
                  orders={orders} 
                  zones={zones} 
                  rateCards={rateCards} 
                  surchargeConfig={surchargeConfig} 
                  users={allUsers}
                  onRefreshAll={fetchAllData} 
                />
              ) : currentUser?.role === 'agent' ? (
                <AgentDashboard 
                  user={currentUser} 
                  orders={orders} 
                  zones={zones} 
                  onRefreshOrders={fetchAllData}
                  onUpdateUser={handleUpdateUserLocally}
                />
              ) : (
                <CustomerDashboard 
                  user={currentUser || { id: 'default', name: 'Guest', email: 'guest@logistics.com', role: 'customer' }} 
                  orders={orders} 
                  zones={zones} 
                  onRefreshOrders={fetchAllData} 
                />
              )}
            </div>

            {/* Live Notification feed on the side */}
            <div className="lg:col-span-4">
              <NotificationFeed 
                notifications={notifications} 
                onRefresh={fetchAllData} 
              />
            </div>
          </main>
        } />
        
        {/* New Ship Routes */}
        <Route path="/ship/business" element={<BusinessShipment />} />
        <Route path="/ship/local" element={<LocalDelivery />} />
        <Route path="/ship/national" element={<NationalCourier />} />
        <Route path="/ship/international" element={<InternationalShipping />} />

        {/* New Services Routes */}
        <Route path="/services/express-parcel" element={<ExpressParcel />} />
        <Route path="/services/warehousing" element={<Warehousing />} />
        <Route path="/services/part-truckload" element={<PartTruckload />} />
        <Route path="/services/full-truckload" element={<FullTruckload />} />
        <Route path="/services/international" element={<International />} />
        <Route path="/services/transport-one" element={<TransportOne />} />

        {/* New Solutions Routes */}
        <Route path="/solutions/personal-courier" element={<PersonalCourier />} />
        <Route path="/solutions/d2c-brands" element={<D2CBrands />} />
        <Route path="/solutions/b2b-enterprises" element={<B2BEnterprises />} />

        {/* Partner Routes */}
        <Route path="/partners/franchise" element={<Franchise />} />
        <Route path="/partners/delivery-partner" element={<DeliveryPartner />} />
        <Route path="/partners/fleet-owner" element={<FleetOwner />} />
        
        <Route path="/track" element={<Track />} />
      </Routes>

      {/* Dynamic Floating Smart Copilot */}
      <SmartAssistant currentUser={currentUser} />

      {/* Comprehensive Footer */}
      <Footer />
    </div>
  );
}
