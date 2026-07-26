import React, { useState } from 'react';
import { ArrowLeft, ShoppingBag, Heart, ShieldCheck, RefreshCw, Star, Tag, Ruler, Sparkles, Check } from 'lucide-react';
import { Product, UserProfile } from '../types';
import { calculateConfidenceScore } from '../utils/confidenceEngine';
import { ConfidenceDashboardCard } from './ConfidenceDashboardCard';
import { SkinToneVisualizer } from './SkinToneVisualizer';
import { ReviewAnalysisView } from './ReviewAnalysisView';
import { SellerDeliveryView } from './SellerDeliveryView';

interface ProductDetailViewProps {
  product: Product;
  userProfile: UserProfile;
  onBack: () => void;
  onAddToBag: (product: Product, size: string, color?: string) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  userProfile,
  onBack,
  onAddToBag,
  onToggleWishlist,
  isWishlisted,
}) => {
  const [selectedImage, setSelectedImage] = useState(0);

  // Calculate live confidence for current user profile
  const confidence = calculateConfidenceScore(product, userProfile);
  const [selectedSize, setSelectedSize] = useState<string>(confidence.recommendedSize || product.availableSizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.availableColors[0]?.name || '');
  const [activeTab, setActiveStepTab] = useState<'ai' | 'skin' | 'reviews' | 'seller' | 'sizechart'>('ai');

  // Active images based on selected color variant
  const activeImages = (selectedColor && product.imagesByColor?.[selectedColor]) || product.images;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8 animate-in fade-in">
      {/* Back Breadcrumb Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-xs font-bold text-gray-700 hover:text-[#FF3F6C] transition-colors py-1 cursor-pointer uppercase tracking-wider"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Catalogue</span>
      </button>

      {/* Main Product Layout Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Image Gallery (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          {/* Main Hero Image */}
          <div className="relative aspect-3/4 rounded-3xl overflow-hidden bg-gray-100 border border-gray-200 shadow-lg">
            <img
              src={activeImages[selectedImage] || activeImages[0]}
              alt={product.name}
              className="w-full h-full object-cover"
              loading="eager"
            />
            {/* AI Fit Match Badge */}
            <div className="absolute top-4 left-4 bg-gradient-to-tr from-[#FF3F6C] to-[#FF809B] text-white px-3.5 py-1.5 rounded-full text-xs font-black shadow-lg flex items-center gap-1.5 z-10">
              <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
              <span>{confidence.overallScore}% CONFIDENCE MATCH</span>
            </div>
            <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full z-10">
              {selectedImage + 1} / {activeImages.length}
            </div>
          </div>

          {/* All 5 Product Images Displayed & Loaded Simultaneously */}
          <div className="grid grid-cols-5 gap-2 pt-1">
            {activeImages.slice(0, 5).map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedImage(idx)}
                className={`relative aspect-3/4 rounded-2xl overflow-hidden border-2 transition-all cursor-pointer bg-gray-50 ${
                  selectedImage === idx
                    ? 'border-[#FF3F6C] ring-2 ring-[#FF3F6C]/30 scale-[1.03] shadow-xs'
                    : 'border-gray-200 opacity-80 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt={`${product.name} view ${idx + 1}`}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Title, Pricing, Sizes & CTAs (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Brand & Title */}
          <div>
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-black text-[#282C3F] uppercase tracking-wider">{product.brand}</h1>
              <span className="text-xs bg-pink-50 text-[#FF3F6C] font-extrabold px-3 py-1 rounded-full border border-pink-200 uppercase tracking-wider">
                {product.category}
              </span>
            </div>
            <h2 className="text-base text-gray-700 font-medium mt-1">{product.name}</h2>

            {/* Rating */}
            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center gap-1 bg-emerald-600 text-white font-bold text-xs px-2.5 py-0.5 rounded-md">
                <span>{product.rating}</span>
                <Star className="w-3.5 h-3.5 fill-white" />
              </div>
              <span className="text-xs text-gray-500 font-medium">
                {product.reviewCount.toLocaleString()} Verified Customer Ratings
              </span>
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* Pricing & Offers */}
          <div className="space-y-2">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-[#282C3F]">₹{product.price.toLocaleString()}</span>
              <span className="text-sm text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
              <span className="text-sm font-extrabold text-orange-600">({product.discountPct}% OFF)</span>
            </div>
            <span className="text-[11px] text-emerald-700 font-bold block">Inclusive of all taxes</span>

            {/* Offer Chip */}
            <div className="bg-orange-50 border border-orange-200 p-3 rounded-2xl flex items-center gap-2 text-xs text-orange-900 font-medium">
              <Tag className="w-4 h-4 text-orange-600 flex-shrink-0" />
              <span>Use code <strong>MYNTRAAI15</strong> for extra 15% instant discount at checkout.</span>
            </div>
          </div>

          {/* Size Selection */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#282C3F] uppercase tracking-wider flex items-center gap-2">
                <span>SELECT SIZE</span>
                <span className="bg-pink-100 text-[#FF3F6C] text-[10px] px-2.5 py-0.5 rounded-full font-bold">
                  AI Rec: {confidence.recommendedSize}
                </span>
              </label>
              <button
                onClick={() => setActiveStepTab('sizechart')}
                className="text-xs font-bold text-[#FF3F6C] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Ruler className="w-3.5 h-3.5" />
                <span>Brand Size Chart</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {product.availableSizes.map((sz) => {
                const isRec = sz === confidence.recommendedSize;
                const isSelected = sz === selectedSize;

                return (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`relative min-w-12 h-11 px-3.5 rounded-2xl border text-xs font-extrabold transition-all cursor-pointer flex flex-col items-center justify-center ${
                      isSelected
                        ? 'border-[#FF3F6C] bg-[#FF3F6C] text-white shadow-md'
                        : isRec
                        ? 'border-pink-300 bg-pink-50 text-[#FF3F6C] ring-2 ring-[#FF3F6C]/30'
                        : 'border-gray-200 bg-white text-gray-800 hover:border-gray-300'
                    }`}
                  >
                    <span>{sz}</span>
                    {isRec && (
                      <span className="text-[8px] uppercase tracking-widest font-black block leading-none mt-0.5">
                        {isSelected ? 'Rec' : 'Match'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => onAddToBag(product, selectedSize, selectedColor)}
              className="flex-1 bg-gradient-to-tr from-[#FF3F6C] to-[#FF809B] hover:opacity-95 text-white py-4 px-6 rounded-2xl font-extrabold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-[#FF3F6C]/20 transition-all cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>ADD TO BAG</span>
            </button>

            <button
              onClick={() => onToggleWishlist(product)}
              className={`p-4 rounded-2xl border font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                isWishlisted
                  ? 'bg-pink-50 border-[#FF3F6C] text-[#FF3F6C]'
                  : 'bg-white border-gray-300 text-gray-800 hover:bg-gray-50'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#FF3F6C] text-[#FF3F6C]' : ''}`} />
              <span className="hidden sm:inline">{isWishlisted ? 'WISHLISTED' : 'WISHLIST'}</span>
            </button>
          </div>

          {/* Guarantees */}
          <div className="grid grid-cols-2 gap-3 text-xs pt-2">
            <div className="flex items-center gap-2 text-gray-700 bg-gray-50 p-2.5 rounded-xl border border-gray-200">
              <RefreshCw className="w-4 h-4 text-[#FF3F6C]" />
              <span>{product.returnPolicyDays} Days Hassle-Free Returns</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700 bg-gray-50 p-2.5 rounded-xl border border-gray-200">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>100% Original Brand Guarantee</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI ENGINE SECTION NAVIGATION TABS */}
      <div className="pt-6 border-t border-gray-200">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-gray-200 pb-3">
          <button
            onClick={() => setActiveStepTab('ai')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'ai'
                ? 'bg-gradient-to-tr from-[#282C3F] to-[#424553] text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            AI Confidence Dashboard
          </button>
          <button
            onClick={() => setActiveStepTab('reviews')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'reviews'
                ? 'bg-gradient-to-tr from-[#282C3F] to-[#424553] text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Review Sentiment
          </button>
          <button
            onClick={() => setActiveStepTab('seller')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'seller'
                ? 'bg-gradient-to-tr from-[#282C3F] to-[#424553] text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Seller Trust
          </button>
          <button
            onClick={() => setActiveStepTab('sizechart')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'sizechart'
                ? 'bg-gradient-to-tr from-[#282C3F] to-[#424553] text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Size Chart
          </button>
        </div>

        {/* Tab Content Display */}
        <div className="pt-6">
          {activeTab === 'ai' && (
            <ConfidenceDashboardCard confidence={confidence} product={product} userProfile={userProfile} />
          )}

          {activeTab === 'reviews' && (
            <ReviewAnalysisView
              analysis={product.reviewAnalysis}
              reviews={product.reviews}
              rating={product.rating}
              reviewCount={product.reviewCount}
            />
          )}

          {activeTab === 'seller' && (
            <SellerDeliveryView seller={product.seller} delivery={product.delivery} />
          )}

          {activeTab === 'sizechart' && (
            <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-[#282C3F] text-sm uppercase tracking-wider">
                  {product.brand} Official Size Chart Matrix
                </h3>
                <span className="text-xs text-gray-500 font-medium">All measurements in inches / cm</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-gray-800 border-b border-gray-200 uppercase tracking-wider font-extrabold">
                      <th className="p-3 font-bold">Size</th>
                      {product.sizeChart[0]?.chestInches && <th className="p-3 font-bold">Chest (Inches)</th>}
                      {product.sizeChart[0]?.waistInches && <th className="p-3 font-bold">Waist (Inches)</th>}
                      {product.sizeChart[0]?.hipInches && <th className="p-3 font-bold">Hip (Inches)</th>}
                      {product.sizeChart[0]?.shoulderInches && <th className="p-3 font-bold">Shoulder (Inches)</th>}
                      {product.sizeChart[0]?.footLengthCm && <th className="p-3 font-bold">Foot Length (cm)</th>}
                      <th className="p-3 font-bold">Your Fit Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.sizeChart.map((row) => {
                      const isRec = row.size === confidence.recommendedSize;
                      return (
                        <tr
                          key={row.size}
                          className={`border-b border-gray-100 ${
                            isRec ? 'bg-pink-50/80 font-bold text-[#FF3F6C]' : 'hover:bg-gray-50'
                          }`}
                        >
                          <td className="p-3 font-bold text-gray-900">{row.size}</td>
                          {row.chestInches && <td className="p-3">{row.chestInches[0]}" - {row.chestInches[1]}"</td>}
                          {row.waistInches && <td className="p-3">{row.waistInches[0]}" - {row.waistInches[1]}"</td>}
                          {row.hipInches && <td className="p-3">{row.hipInches[0]}" - {row.hipInches[1]}"</td>}
                          {row.shoulderInches && <td className="p-3">{row.shoulderInches[0]}" - {row.shoulderInches[1]}"</td>}
                          {row.footLengthCm && <td className="p-3">{row.footLengthCm[0]} - {row.footLengthCm[1]} cm</td>}
                          <td className="p-3">
                            {isRec ? (
                              <span className="flex items-center gap-1 text-emerald-700 font-extrabold text-[11px]">
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                                Recommended Size
                              </span>
                            ) : (
                              <span className="text-gray-400 text-[11px]">Standard</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Specifications & Description */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-6 sm:p-7 space-y-4">
        <h3 className="font-extrabold text-[#282C3F] text-sm uppercase tracking-wider">Product Specifications</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
            <span className="text-gray-400 font-semibold block mb-0.5 uppercase tracking-wider text-[10px]">Material Composition</span>
            <span className="font-bold text-gray-800">{product.material}</span>
          </div>
          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
            <span className="text-gray-400 font-semibold block mb-0.5 uppercase tracking-wider text-[10px]">Wash Care</span>
            <span className="font-bold text-gray-800">{product.washCare}</span>
          </div>
          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
            <span className="text-gray-400 font-semibold block mb-0.5 uppercase tracking-wider text-[10px]">Gender & Fit Type</span>
            <span className="font-bold text-gray-800">{product.gender} • {product.specifications?.fit || 'Regular Fit'}</span>
          </div>
        </div>
        <p className="text-xs text-gray-600 leading-relaxed pt-2">{product.description}</p>
      </div>
    </div>
  );
};
