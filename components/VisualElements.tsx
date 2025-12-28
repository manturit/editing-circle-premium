import React from 'react';
import { XCircle, CheckCircle, AlertCircle, DollarSign, Bell, Calculator, ArrowRight } from 'lucide-react';

export const StripeNotification: React.FC<{ amount: string; time: string, delay?: string }> = ({ amount, time, delay = '0s' }) => (
  <div className="flex items-center gap-3 bg-white text-slate-900 p-3 rounded-lg shadow-lg border-l-4 border-green-500 animate-float" style={{ animationDelay: delay }}>
    <div className="bg-green-100 p-2 rounded-full">
      <DollarSign className="w-4 h-4 text-green-600" />
    </div>
    <div>
      <p className="text-xs font-bold">Payment Received</p>
      <p className="text-sm font-bold text-green-600">{amount}</p>
    </div>
    <span className="text-[10px] text-gray-400 ml-auto">{time}</span>
  </div>
);

export const FiverrRejection: React.FC<{ delay?: string }> = ({ delay = '0s' }) => (
  <div className="flex items-center gap-3 bg-red-50 text-red-900 p-3 rounded-lg shadow-lg border-l-4 border-red-500 animate-float" style={{ animationDelay: delay }}>
    <div className="bg-red-100 p-2 rounded-full">
      <AlertCircle className="w-4 h-4 text-red-600" />
    </div>
    <div>
      <p className="text-xs font-bold">Order Cancelled</p>
      <p className="text-[10px] leading-tight opacity-80">Buyer requested a refund.</p>
    </div>
  </div>
);

export const SoftwareIcon: React.FC<{ label: string; color: string }> = ({ label, color }) => (
  <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xs text-[#00005b] shadow-md`} style={{ backgroundColor: color }}>
    {label}
  </div>
);

export const EarningsGraph: React.FC = () => (
  <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 w-full max-w-[280px] shadow-2xl">
    <div className="flex justify-between items-center mb-4">
      <div>
        <p className="text-xs text-gray-400">Total Revenue</p>
        <p className="text-xl font-bold text-white">₹30,45,200</p>
      </div>
      <div className="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded">+24%</div>
    </div>
    <div className="flex items-end gap-1 h-20">
      {[40, 65, 45, 80, 55, 90, 75].map((h, i) => (
        <div key={i} className="flex-1 bg-slate-700 hover:bg-brand-red transition-colors rounded-t-sm relative group" style={{ height: `${h}%` }}>
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] px-1 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                ₹{h}k
            </div>
        </div>
      ))}
    </div>
  </div>
);

export const ROICalculator: React.FC = () => (
  <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-xl relative overflow-hidden">
     <div className="absolute top-0 right-0 p-4 opacity-5">
        <Calculator className="w-24 h-24 text-white" />
     </div>
     <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">The Break-Even Logic</h4>
     
     {/* Cost Bar */}
     <div className="mb-6">
        <div className="flex justify-between text-sm mb-2">
            <span className="text-red-400 font-bold">Cost of ECP</span>
            <span className="text-white">₹4,000</span>
        </div>
        <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-red-500 w-[15%]"></div>
        </div>
     </div>

     {/* Revenue Bar */}
     <div>
        <div className="flex justify-between text-sm mb-2">
            <span className="text-green-400 font-bold">1 Single Client (Minimum)</span>
            <span className="text-white">₹15,000+</span>
        </div>
        <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-green-500 w-[65%] animate-pulse"></div>
        </div>
        <p className="text-[10px] text-slate-500 mt-2">*Based on standard market rate for 4 Reels ($50/reel)</p>
     </div>

     <div className="mt-6 flex items-center justify-center gap-2 text-xs font-bold bg-white/5 p-2 rounded-lg border border-white/10 text-center">
        <span className="text-red-400">1 Course</span> 
        <ArrowRight className="w-3 h-3 text-slate-500" />
        <span className="text-white">Less than 1 Client</span>
        <ArrowRight className="w-3 h-3 text-slate-500" />
        <span className="text-green-400">Profit from Week 4</span>
     </div>
  </div>
);