import React from 'react';
import { Search, Heart, ShoppingBag, SlidersHorizontal, MapPin, Sparkles, UserCheck, BarChart3 } from 'lucide-react';
import { UserProfile } from '../types';

interface HeaderProps {
  userProfile: UserProfile;
  onOpenOnboarding: () => void;
  onOpenDashboard: () => void;
  onOpenCompare: () => void;
  compareCount: number;
  wishlistCount: number;
  bagCount: number;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  activeView: 'shop' | 'dashboard' | 'bag';
  setActiveView: (view: 'shop' | 'dashboard' | 'bag') => void;
}

const CATEGORIES = [
  'All',
  'Random Dresses',
  'Dresses',
  'Tops',
  'Jeans',
  'Shirts',
  'T-Shirts',
  'Kurtas',
  'Jackets',
  'Shoes',
  'Sarees',
  'Footwear',
  'Menswear',
  'Sportswear',
  'Ethnic'
];

export const Header: React.FC<HeaderProps> = ({
  userProfile,
  onOpenOnboarding,
  onOpenDashboard,
  onOpenCompare,
  compareCount,
  wishlistCount,
  bagCount,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  activeView,
  setActiveView,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-xs">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#ff3f6c] to-[#531253] text-white py-1 px-4 text-xs font-medium text-center flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 animate-pulse text-yellow-300" />
        <span>Myntra HackerRamp 2026 Edition — Powered by AI Fit & Confidence Decision Engine</span>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-8 cursor-pointer" onClick={() => setActiveView('shop')}>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#FF3F6C] to-[#FF809B] flex items-center justify-center text-white font-black text-xl shadow-md">
              M
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-xl tracking-tight text-[#282C3F]">MYNTRA <span className="text-[#FF3F6C]">ENGINE</span></span>
                <span className="bg-[#FF3F6C]/10 text-[#FF3F6C] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider border border-[#FF3F6C]/30">
                  AI FIT
                </span>
              </div>
              <p className="text-[10px] text-gray-500 tracking-wide font-medium">Confidence & Fit Decision Support</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-[#282C3F]">
            <button
              onClick={() => setActiveView('shop')}
              className={`hover:text-[#FF3F6C] transition-colors py-5 border-b-2 cursor-pointer ${
                activeView === 'shop' ? 'border-[#FF3F6C] text-[#FF3F6C]' : 'border-transparent'
              }`}
            >
              Shop Catalogue
            </button>
            <button
              onClick={() => setActiveView('dashboard')}
              className={`hover:text-[#FF3F6C] transition-colors py-5 border-b-2 flex items-center gap-1.5 cursor-pointer ${
                activeView === 'dashboard' ? 'border-[#FF3F6C] text-[#FF3F6C]' : 'border-transparent'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              AI Fit Dashboard
            </button>
          </nav>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md hidden sm:block">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search for Nike, Roadster, Levis, Kurtas, Dresses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#f5f5f6] hover:bg-gray-100 focus:bg-white text-xs text-[#282c3f] pl-9 pr-4 py-2.5 rounded-md border border-transparent focus:border-[#ff3f6c] outline-hidden transition-all placeholder:text-gray-400"
            />
          </div>
        </div>

        {/* Actions & Profile */}
        <div className="flex items-center gap-3">
          {/* Pincode Location Indicator */}
          <div className="hidden xl:flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 px-2.5 py-1.5 rounded-md border border-gray-200">
            <MapPin className="w-3.5 h-3.5 text-[#ff3f6c]" />
            <span className="font-semibold text-gray-800">{userProfile.locationPincode || '560001'}</span>
          </div>

          {/* Compare Drawer Trigger */}
          <button
            onClick={onOpenCompare}
            className="relative p-2 text-gray-700 hover:text-[#ff3f6c] hover:bg-gray-50 rounded-lg transition-colors flex flex-col items-center"
            title="Compare Products"
          >
            <SlidersHorizontal className="w-5 h-5" />
            <span className="text-[10px] font-semibold mt-0.5 hidden sm:block">Compare</span>
            {compareCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#ff3f6c] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {compareCount}
              </span>
            )}
          </button>

          {/* Wishlist */}
          <button
            onClick={onOpenDashboard}
            className="relative p-2 text-gray-700 hover:text-[#ff3f6c] hover:bg-gray-50 rounded-lg transition-colors flex flex-col items-center"
            title="Wishlist"
          >
            <Heart className="w-5 h-5" />
            <span className="text-[10px] font-semibold mt-0.5 hidden sm:block">Wishlist</span>
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#ff3f6c] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Bag */}
          <button
            onClick={() => setActiveView('bag')}
            className={`relative p-2 hover:text-[#ff3f6c] hover:bg-gray-50 rounded-lg transition-colors flex flex-col items-center cursor-pointer ${
              activeView === 'bag' ? 'text-[#ff3f6c]' : 'text-gray-700'
            }`}
            title="Bag"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="text-[10px] font-semibold mt-0.5 hidden sm:block">Bag</span>
            {bagCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#ff3f6c] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {bagCount}
              </span>
            )}
          </button>

          {/* User Fit Profile Chip */}
          <button
            onClick={onOpenOnboarding}
            className="flex items-center gap-2 bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 border border-purple-200 text-[#531253] px-3 py-1.5 rounded-full transition-all shadow-2xs group cursor-pointer"
          >
            <div className="w-6 h-6 rounded-full bg-[#ff3f6c] text-white flex items-center justify-center font-bold text-xs">
              {userProfile.name ? userProfile.name[0].toUpperCase() : 'U'}
            </div>
            <div className="text-left hidden sm:block">
              <div className="text-[11px] font-bold flex items-center gap-1 leading-none">
                <span>{userProfile.name || 'Set Up Profile'}</span>
                <UserCheck className="w-3 h-3 text-[#ff3f6c]" />
              </div>
              <span className="text-[9px] text-gray-500 font-semibold leading-tight">
                {userProfile.isProfileComplete ? 'Fit Profile 100%' : 'Update Fit Data'}
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Categories Bar */}
      <div className="bg-[#f5f5f6] border-t border-gray-200 py-2 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 sm:gap-4">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setActiveView('shop');
                }}
                className={`text-xs font-bold px-3 py-1.5 rounded-full transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#ff3f6c] text-white shadow-xs'
                    : 'text-gray-700 hover:bg-white hover:text-[#ff3f6c]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3 text-xs text-gray-500 font-medium">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Live Fit Calibration
            </span>
            <span>•</span>
            <span>Real Measurement Scoring</span>
          </div>
        </div>
      </div>
    </header>
  );
};
