import React, { useState } from 'react';
import { Sparkles, Heart, BarChart2, ShieldCheck, Ruler, Clock, ArrowRight, UserCheck, CheckCircle2, Search, SlidersHorizontal } from 'lucide-react';
import { Product, UserProfile, ConfidenceHistoryItem } from '../types';
import { ProductCard } from './ProductCard';
import { ConfidenceDashboardCard } from './ConfidenceDashboardCard';
import { calculateConfidenceScore } from '../utils/confidenceEngine';

interface DashboardViewProps {
  userProfile: UserProfile;
  confidenceHistory: ConfidenceHistoryItem[];
  wishlist: Product[];
  recommendedProducts: Product[];
  onSelectProduct: (product: Product) => void;
  onOpenOnboarding: () => void;
  onToggleWishlist: (product: Product) => void;
  onToggleCompare: (product: Product) => void;
  compareIds: string[];
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  userProfile,
  confidenceHistory,
  wishlist,
  recommendedProducts,
  onSelectProduct,
  onOpenOnboarding,
  onToggleWishlist,
  onToggleCompare,
  compareIds,
}) => {
  // Currently selected product for AI Fit Inspection
  const [inspectedProduct, setInspectedProduct] = useState<Product>(
    confidenceHistory[0]?.product || recommendedProducts[0]
  );

  const inspectedResult = calculateConfidenceScore(inspectedProduct, userProfile);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in">
      {/* Top Banner / User Fit Hub Status */}
      <div className="bg-gradient-to-tr from-[#282C3F] via-[#424553] to-[#FF3F6C] rounded-3xl text-white p-7 sm:p-9 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="bg-white/20 backdrop-blur-md text-pink-100 text-xs font-extrabold px-3.5 py-1 rounded-full border border-white/20 flex items-center gap-1.5 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                AI SHOPPING INSIGHTS & FIT ENGINE
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Welcome back, {userProfile.name}!</h1>
            <p className="text-xs sm:text-sm text-pink-100 font-medium max-w-xl leading-relaxed">
              Your body fit profile is <strong className="text-yellow-300">100% active</strong>. All Confidence Scores are calibrated using your exact measurements ({userProfile.heightCm}cm, {userProfile.chestInches}" chest, {userProfile.skinTone} skin tone).
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 flex items-center gap-5 text-center">
            <div>
              <span className="text-2xl font-black block">{confidenceHistory.length}</span>
              <span className="text-[10px] text-pink-200 uppercase font-bold tracking-wider">AI Scans</span>
            </div>
            <div className="w-px h-8 bg-white/20"></div>
            <div>
              <span className="text-2xl font-black block">{wishlist.length}</span>
              <span className="text-[10px] text-pink-200 uppercase font-bold tracking-wider">Wishlist</span>
            </div>
            <div className="w-px h-8 bg-white/20"></div>
            <button
              onClick={onOpenOnboarding}
              className="bg-white text-[#282C3F] hover:bg-pink-50 font-extrabold text-xs px-4 py-2.5 rounded-2xl transition-all shadow-md flex items-center gap-1.5 cursor-pointer uppercase tracking-wider"
            >
              <UserCheck className="w-4 h-4 text-[#FF3F6C]" />
              <span>Edit Profile</span>
            </button>
          </div>
        </div>
      </div>

      {/* DETAILED AI FIT DASHBOARD INSPECTOR */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#FF3F6C]" />
              <h2 className="text-lg font-black text-[#282C3F] uppercase tracking-wider">
                LIVE AI CONFIDENCE DASHBOARD INSPECTOR
              </h2>
            </div>
            <p className="text-xs text-gray-500 font-medium mt-0.5">
              Comprehensive decision matrix across fit, seller trust, delivery risk, quality, and review sentiment
            </p>
          </div>

          {/* Product Selector Dropdown */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-xs font-extrabold text-gray-500 uppercase tracking-wider whitespace-nowrap hidden sm:inline">
              Select Item:
            </span>
            <select
              value={inspectedProduct.id}
              onChange={(e) => {
                const found = recommendedProducts.find((p) => p.id === e.target.value) ||
                  confidenceHistory.find((h) => h.product.id === e.target.value)?.product;
                if (found) setInspectedProduct(found);
              }}
              className="w-full sm:w-72 text-xs font-bold p-2.5 rounded-xl border border-gray-300 focus:border-[#FF3F6C] outline-hidden bg-gray-50 text-gray-800"
            >
              <optgroup label="Recommended Products">
                {recommendedProducts.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.brand} - {p.name}
                  </option>
                ))}
              </optgroup>
              {confidenceHistory.length > 0 && (
                <optgroup label="Recent Confidence Scans">
                  {confidenceHistory.map((h, i) => (
                    <option key={`scan-${i}`} value={h.product.id}>
                      [Scan] {h.product.brand} - {h.product.name}
                    </option>
                  ))}
                </optgroup>
              )}
            </select>
          </div>
        </div>

        {/* Selected Product Header Bar */}
        <div className="flex items-center justify-between bg-pink-50/50 p-4 rounded-2xl border border-pink-100">
          <div className="flex items-center gap-4">
            <img
              src={inspectedProduct.images[0]}
              alt=""
              className="w-12 h-14 object-cover rounded-xl border border-white shadow-xs"
            />
            <div>
              <span className="text-xs font-extrabold text-[#282C3F] uppercase tracking-wider block">
                {inspectedProduct.brand}
              </span>
              <h3 className="text-sm font-bold text-gray-800">{inspectedProduct.name}</h3>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs font-extrabold text-[#FF3F6C]">₹{inspectedProduct.price.toLocaleString()}</span>
                <span className="text-[10px] text-gray-400 line-through">₹{inspectedProduct.originalPrice.toLocaleString()}</span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  {inspectedProduct.discountPct}% OFF
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onSelectProduct(inspectedProduct)}
            className="bg-[#282C3F] hover:bg-black text-white text-xs font-extrabold px-4 py-2.5 rounded-xl uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Full Confidence Dashboard Card Component */}
        <ConfidenceDashboardCard
          confidenceResult={inspectedResult}
          product={inspectedProduct}
          userProfile={userProfile}
        />
      </div>

      {/* Shopping Insights Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Insight 1: Recommended Fit */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xl space-y-2.5">
          <div className="w-10 h-10 rounded-2xl bg-pink-50 text-[#FF3F6C] flex items-center justify-center">
            <Ruler className="w-5 h-5" />
          </div>
          <span className="text-xs text-gray-400 font-bold uppercase block tracking-wider">PRIMARY TOP SIZE</span>
          <span className="text-xl font-black text-[#282C3F]">Size L / 40</span>
          <p className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Zero return risk predicted
          </p>
        </div>

        {/* Insight 2: Skin Tone Match */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xl space-y-2.5">
          <div className="w-10 h-10 rounded-2xl bg-pink-50 text-[#FF3F6C] flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-xs text-gray-400 font-bold uppercase block tracking-wider">COMPLEXION SPECTRUM</span>
          <span className="text-xl font-black text-[#282C3F]">{userProfile.skinTone} Tone</span>
          <p className="text-[11px] text-pink-700 font-semibold">
            Favors Navy, Olive, Terracotta, Crimson
          </p>
        </div>

        {/* Insight 3: Favorite Brands */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xl space-y-2.5">
          <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
            <BarChart2 className="w-5 h-5" />
          </div>
          <span className="text-xs text-gray-400 font-bold uppercase block tracking-wider">FAVOURITE BRANDS</span>
          <span className="text-sm font-black text-[#282C3F]">Nike, Levis, Roadster, Biba</span>
          <p className="text-[11px] text-sky-700 font-semibold">High historic sizing consistency</p>
        </div>

        {/* Insight 4: Delivery Location */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xl space-y-2.5">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <span className="text-xs text-gray-400 font-bold uppercase block tracking-wider">EXPRESS ROUTE</span>
          <span className="text-xl font-black text-[#282C3F]">{userProfile.locationPincode || '560001'}</span>
          <p className="text-[11px] text-emerald-700 font-semibold">
            Avg delivery: 2 Days (Blue Dart Air)
          </p>
        </div>
      </div>

      {/* Confidence History Log */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-7 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Clock className="w-5 h-5 text-[#FF3F6C]" />
            <h2 className="text-base font-extrabold text-[#282C3F] uppercase tracking-wider">RECENT CONFIDENCE SCANS HISTORY</h2>
          </div>
          <span className="text-xs text-gray-500 font-medium">{confidenceHistory.length} Items Evaluated</span>
        </div>

        {confidenceHistory.length === 0 ? (
          <p className="text-xs text-gray-500 py-4 text-center font-medium">
            No confidence scans recorded yet. Explore items in the catalogue to build your history log!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {confidenceHistory.map((item, i) => (
              <div
                key={i}
                onClick={() => onSelectProduct(item.product)}
                className="flex items-center gap-3.5 p-3.5 bg-gray-50 hover:bg-pink-50/50 rounded-2xl border border-gray-200/80 cursor-pointer transition-all shadow-2xs hover:shadow-md"
              >
                <img
                  src={item.product.images[0]}
                  alt=""
                  className="w-16 h-20 object-cover rounded-xl shadow-xs"
                />
                <div className="flex-1 min-w-0 text-xs space-y-1">
                  <span className="font-extrabold text-[#282C3F] uppercase block">{item.product.brand}</span>
                  <p className="text-gray-600 truncate font-medium">{item.product.name}</p>
                  <div className="flex items-center gap-2 pt-0.5">
                    <span className="font-black text-[#FF3F6C]">₹{item.product.price.toLocaleString()}</span>
                    <span className="bg-emerald-100 text-emerald-800 font-black text-[10px] px-2.5 py-0.5 rounded-full">
                      {item.confidenceResult.overallScore}% Match
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Wishlist Section with Live Confidence Badges */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#ff3f6c] fill-[#ff3f6c]" />
            <h2 className="text-lg font-bold text-[#282c3f]">YOUR WISHLIST ({wishlist.length})</h2>
          </div>
        </div>

        {wishlist.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center text-gray-500 space-y-2">
            <p className="text-sm font-bold">Your Wishlist is currently empty.</p>
            <p className="text-xs">Heart items while browsing to save them here with instant AI fit scores!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlist.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                userProfile={userProfile}
                onSelectProduct={onSelectProduct}
                onToggleWishlist={onToggleWishlist}
                isWishlisted={true}
                onToggleCompare={onToggleCompare}
                isCompared={compareIds.includes(p.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Personalized AI Recommendations Grid */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#ff3f6c]" />
            <h2 className="text-lg font-bold text-[#282c3f]">
              TOP AI CONFIDENCE RECOMMENDATIONS FOR YOUR PROFILE
            </h2>
          </div>
          <span className="text-xs font-bold text-[#ff3f6c] flex items-center gap-1 cursor-pointer">
            <span>View All Matched</span>
            <ArrowRight className="w-4 h-4" />
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {recommendedProducts.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              userProfile={userProfile}
              onSelectProduct={onSelectProduct}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlist.some((item) => item.id === p.id)}
              onToggleCompare={onToggleCompare}
              isCompared={compareIds.includes(p.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
