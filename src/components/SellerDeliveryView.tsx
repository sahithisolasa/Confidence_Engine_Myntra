import React, { useState } from 'react';
import { ShieldCheck, Truck, MapPin, CheckCircle, AlertCircle, Award } from 'lucide-react';
import { SellerInfo, DeliveryInfo } from '../types';

interface SellerDeliveryViewProps {
  seller: SellerInfo;
  delivery: DeliveryInfo;
}

export const SellerDeliveryView: React.FC<SellerDeliveryViewProps> = ({
  seller,
  delivery,
}) => {
  const [pincode, setPincode] = useState(delivery.pincode || '560001');
  const [isVerifying, setIsVerifying] = useState(false);
  const [pincodeMessage, setPincodeMessage] = useState('Standard Delivery Available for 560001 (Bangalore)');

  const handlePincodeCheck = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      if (pincode.length === 6) {
        setPincodeMessage(`Express Delivery Verified for Pincode ${pincode} (${delivery.estimatedDays} Days ETA)`);
      } else {
        setPincodeMessage('Please enter a valid 6-digit Indian PIN code');
      }
    }, 400);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Seller Trust Card */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-6 sm:p-7 space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-xs uppercase tracking-wider text-[#282C3F]">SELLER RELIABILITY & TRUST</h3>
              <p className="text-[11px] font-bold text-gray-800">{seller.name}</p>
            </div>
          </div>

          {seller.verifiedBadge && (
            <span className="flex items-center gap-1 text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wider">
              <Award className="w-3 h-3 text-emerald-600" />
              Verified Seller
            </span>
          )}
        </div>

        {/* Trust Score Metric */}
        <div className="flex items-center justify-between bg-emerald-50/50 p-4 rounded-2xl border border-emerald-200">
          <div>
            <span className="text-[10px] text-gray-500 font-bold uppercase block tracking-wider">TRUST SCORE</span>
            <span className="text-2xl font-black text-emerald-700">{seller.trustScore} / 100</span>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-gray-500 font-bold uppercase block tracking-wider">RISK LEVEL</span>
            <span className="text-xs font-black bg-emerald-200 text-emerald-900 px-2.5 py-1 rounded-full uppercase tracking-wider">
              {seller.riskLevel}
            </span>
          </div>
        </div>

        {/* Seller Key Stats */}
        <div className="grid grid-cols-3 gap-3 text-center text-xs">
          <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100">
            <span className="text-[10px] text-gray-400 block font-semibold uppercase">Orders</span>
            <span className="font-black text-gray-800 text-sm">{(seller.totalOrders / 1000).toFixed(0)}k+</span>
          </div>
          <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100">
            <span className="text-[10px] text-gray-400 block font-semibold uppercase">Cancel %</span>
            <span className="font-black text-emerald-600 text-sm">{seller.cancellationRatePct}%</span>
          </div>
          <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100">
            <span className="text-[10px] text-gray-400 block font-semibold uppercase">Return %</span>
            <span className="font-black text-emerald-600 text-sm">{seller.returnRatePct}%</span>
          </div>
        </div>
      </div>

      {/* Delivery Confidence Card */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-6 sm:p-7 space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-xs uppercase tracking-wider text-[#282C3F]">DELIVERY & PINCODE ASSURANCE</h3>
              <p className="text-[11px] font-bold text-gray-800">Courier: {delivery.courierName}</p>
            </div>
          </div>

          <span className="text-[10px] font-extrabold bg-sky-100 text-sky-800 px-3 py-1 rounded-full border border-sky-200 uppercase tracking-wider">
            {delivery.estimatedDays} Days ETA
          </span>
        </div>

        {/* Pincode Input */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold text-gray-700 flex items-center gap-1.5 uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-[#FF3F6C]" />
            Check Delivery to Pincode
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              className="flex-1 text-xs p-3 rounded-2xl border border-gray-300 font-bold tracking-wider outline-hidden focus:border-[#FF3F6C]"
            />
            <button
              onClick={handlePincodeCheck}
              disabled={isVerifying}
              className="bg-[#282C3F] hover:bg-black text-white text-xs font-bold px-5 py-3 rounded-2xl transition-colors cursor-pointer uppercase tracking-wider"
            >
              {isVerifying ? 'Checking...' : 'Check'}
            </button>
          </div>
          <p className="text-[10px] text-emerald-700 font-bold flex items-center gap-1">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
            {pincodeMessage}
          </p>
        </div>

        {/* Delivery Probability Metrics */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-sky-50/60 rounded-2xl border border-sky-200 space-y-1">
            <span className="text-[10px] text-sky-800 font-bold uppercase block tracking-wider">ON-TIME PROBABILITY</span>
            <span className="text-xl font-black text-sky-900">{delivery.onTimeProbabilityPct}%</span>
            <span className="text-[9px] text-sky-700 block">High reliability delivery route</span>
          </div>

          <div className="p-3 bg-gray-50 rounded-2xl border border-gray-200 space-y-1">
            <span className="text-[10px] text-gray-500 font-bold uppercase block tracking-wider">LATE RISK INDEX</span>
            <span className="text-xl font-black text-emerald-700">{delivery.lateDeliveryRiskPct}%</span>
            <span className="text-[9px] text-gray-500 block">Courier Rating: {delivery.courierRating}/5</span>
          </div>
        </div>
      </div>
    </div>
  );
};
