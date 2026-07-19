import React, { useState } from 'react';
import { Search, MapPin, CheckCircle, Package } from 'lucide-react';

export default function Track() {
  const [activeTab, setActiveTab] = useState<'mobile' | 'awb' | 'orderId' | 'lrn'>('mobile');
  const [inputValue, setInputValue] = useState('');
  const [trackingResult, setTrackingResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const tabs = [
    { id: 'mobile', label: 'Mobile' },
    { id: 'awb', label: 'AWB' },
    { id: 'orderId', label: 'Order Id' },
    { id: 'lrn', label: 'LRN' },
  ] as const;

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) {
      setError('Please enter a valid tracking value.');
      return;
    }
    
    setError('');
    setLoading(true);
    setTrackingResult(null);

    try {
      // Simulate API call for now (can be replaced with real backend endpoint)
      setTimeout(() => {
        if (inputValue.includes('999') || inputValue.toLowerCase() === 'error') {
          setError('No shipment found with this detail. Please check and try again.');
          setLoading(false);
          return;
        }

        // Mock Result
        setTrackingResult({
          id: activeTab === 'orderId' ? inputValue : 'ORD-123456-78',
          awb: activeTab === 'awb' ? inputValue : 'AWB-12345678',
          status: 'In Transit',
          pickup: 'New Delhi, DL',
          drop: 'Mumbai, MH',
          history: [
            { date: 'Oct 12, 10:00 AM', status: 'Order Created', location: 'System' },
            { date: 'Oct 12, 02:30 PM', status: 'Picked Up', location: 'New Delhi Hub' },
            { date: 'Oct 13, 08:00 AM', status: 'In Transit', location: 'Jaipur Checkpoint' },
          ]
        });
        setLoading(false);
      }, 1500);

    } catch (err) {
      setError('Failed to fetch tracking details.');
      setLoading(false);
    }
  };

  const getPlaceholder = () => {
    switch (activeTab) {
      case 'mobile': return 'Enter your mobile number';
      case 'awb': return 'Enter your AWB number';
      case 'orderId': return 'Enter your Order Id';
      case 'lrn': return 'Enter your LRN';
    }
  };

  const getButtonText = () => {
    if (activeTab === 'mobile') return 'Get OTP & Track';
    return 'Track Order';
  };

  return (
    <div className="bg-slate-50 min-h-screen pt-20 pb-12 flex flex-col items-center">
      
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
          Track <span className="text-slate-600 font-semibold">your</span> order
        </h1>
      </div>

      <div className="w-full max-w-2xl px-4">
        {/* Tracking Card */}
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-6 md:p-10 border border-slate-100">
          
          {/* Tabs */}
          <div className="flex w-full mb-8 rounded-xl overflow-hidden border border-slate-200 divide-x divide-slate-200">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setInputValue('');
                  setError('');
                  setTrackingResult(null);
                }}
                className={`flex-1 py-4 text-sm font-semibold transition-colors ${
                  activeTab === tab.id 
                    ? 'bg-slate-950 text-white' 
                    : 'bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleTrack} className="space-y-6">
            <div>
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={getPlaceholder()}
                className="w-full px-5 py-4 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent text-lg transition-all"
              />
              {error && <p className="text-red-500 text-sm mt-2 font-medium">{error}</p>}
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-slate-950 hover:bg-black text-white font-bold text-lg py-4 rounded-xl transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
            >
              {loading ? (
                <>
                  <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processing...
                </>
              ) : (
                getButtonText()
              )}
            </button>
          </form>

        </div>

        {/* Tracking Results */}
        {trackingResult && (
          <div className="mt-8 bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-6 md:p-8 border border-slate-100 animate-in slide-in-from-bottom-4 fade-in duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-100 pb-6 mb-6 gap-4">
              <div>
                <p className="text-slate-500 text-sm font-medium mb-1">Tracking ID: {trackingResult.id}</p>
                <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                  <Package className="h-6 w-6 text-blue-600" />
                  {trackingResult.status}
                </h3>
              </div>
              <div className="bg-blue-50 px-4 py-2 rounded-lg border border-blue-100 text-right">
                <p className="text-xs text-blue-600 font-bold uppercase tracking-wider mb-1">AWB Number</p>
                <p className="font-mono font-bold text-slate-900">{trackingResult.awb}</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm font-medium text-slate-600 mb-8 bg-slate-50 p-4 rounded-xl">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-slate-400" />
                <span>{trackingResult.pickup}</span>
              </div>
              <div className="h-px bg-slate-300 flex-1 mx-4"></div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-emerald-500" />
                <span>{trackingResult.drop}</span>
              </div>
            </div>

            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
              {trackingResult.history.map((event: any, index: number) => (
                <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full border-4 border-white bg-blue-600 text-slate-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 ml-0 md:ml-auto md:mr-auto">
                    <CheckCircle className="h-4 w-4" />
                  </div>
                  <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2rem)] p-4 rounded-xl border border-slate-100 bg-white shadow-sm ml-4 md:ml-0 md:group-odd:mr-4 md:group-even:ml-4">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-bold text-slate-900">{event.status}</h4>
                      <time className="text-xs font-medium text-slate-400">{event.date}</time>
                    </div>
                    <p className="text-sm text-slate-500">{event.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
