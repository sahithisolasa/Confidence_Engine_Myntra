import React from 'react';
import { Sparkles, ShieldCheck, RefreshCw, Truck, Lock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#282C3F] text-white border-t border-gray-800 mt-16">
      {/* Guarantees Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-gray-800 grid grid-cols-2 md:grid-cols-4 gap-6 text-xs">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center text-[#FF3F6C]">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold uppercase tracking-wider">100% ORIGINAL</h4>
            <p className="text-gray-400 text-[10px]">Guaranteed brand authenticity for all products</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center text-[#FF3F6C]">
            <RefreshCw className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold uppercase tracking-wider">14 DAY RETURNS</h4>
            <p className="text-gray-400 text-[10px]">Return or exchange within 14 days of delivery</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center text-[#FF3F6C]">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold uppercase tracking-wider">EXPRESS DELIVERY</h4>
            <p className="text-gray-400 text-[10px]">Pin-code verified priority courier dispatch</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center text-[#FF3F6C]">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold uppercase tracking-wider">SECURE DATA</h4>
            <p className="text-gray-400 text-[10px]">Encrypted measurement & profile storage</p>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-gray-400">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#FF3F6C] to-[#FF809B] flex items-center justify-center text-white font-black text-xl shadow-md">
            M
          </div>
          <div>
            <span className="font-extrabold text-white tracking-wider uppercase">MYNTRA CONFIDENCE ENGINE</span>
            <p className="text-[10px] text-gray-400">Myntra HackerRamp 2026 Innovation Flagship Submission</p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-6 font-semibold">
          <a href="#" className="hover:text-white transition-colors">Nike</a>
          <a href="#" className="hover:text-white transition-colors">Adidas</a>
          <a href="#" className="hover:text-white transition-colors">Puma</a>
          <a href="#" className="hover:text-white transition-colors">Roadster</a>
          <a href="#" className="hover:text-white transition-colors">HRX</a>
          <a href="#" className="hover:text-white transition-colors">Levis</a>
          <a href="#" className="hover:text-white transition-colors">Biba</a>
          <a href="#" className="hover:text-white transition-colors">H&M</a>
        </div>

        <div className="flex items-center gap-1.5 text-[11px]">
          <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
          <span>Built for <strong>HackerRamp 2026</strong> • Production Ready</span>
        </div>
      </div>
    </footer>
  );
};
