import React from 'react';
import { Star, Heart, Sparkles, SlidersHorizontal } from 'lucide-react';
import { Product, UserProfile } from '../types';
import { calculateConfidenceScore } from '../utils/confidenceEngine';

interface ProductCardProps {
  product: Product;
  userProfile: UserProfile;
  onSelectProduct: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onToggleCompare: (product: Product) => void;
  isCompared: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  userProfile,
  onSelectProduct,
  onToggleWishlist,
  isWishlisted,
  onToggleCompare,
  isCompared,
}) => {
  // Calculate instant AI confidence score for this user
  const confidence = calculateConfidenceScore(product, userProfile);

  const getScoreColor = (score: number) => {
    if (score >= 88) return 'bg-emerald-600 text-white';
    if (score >= 75) return 'bg-sky-600 text-white';
    if (score >= 60) return 'bg-amber-500 text-white';
    return 'bg-rose-600 text-white';
  };

  return (
    <div className="group bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col relative">
      {/* Product Image Box */}
      <div className="relative aspect-3/4 bg-gray-100 overflow-hidden cursor-pointer" onClick={() => onSelectProduct(product)}>
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* AI Confidence Badge */}
        <div className="absolute top-3 left-3 z-10">
          <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black shadow-md backdrop-blur-md ${getScoreColor(confidence.overallScore)}`}>
            <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
            <span>{confidence.overallScore}% AI MATCH</span>
          </div>
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
            isWishlisted ? 'bg-[#FF3F6C] text-white shadow-md' : 'bg-white/80 hover:bg-white text-gray-700 backdrop-blur-xs'
          }`}
          title="Wishlist"
        >
          <Heart className={`w-4.5 h-4.5 ${isWishlisted ? 'fill-white' : ''}`} />
        </button>

        {/* Compare Checkbox */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleCompare(product);
          }}
          className={`absolute bottom-3 right-3 z-10 px-2.5 py-1.5 rounded-xl text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
            isCompared
              ? 'bg-[#282C3F] text-white shadow-md'
              : 'bg-white/90 text-gray-800 hover:bg-white shadow-xs'
          }`}
        >
          <SlidersHorizontal className="w-3 h-3" />
          <span>{isCompared ? 'Comparing' : '+ Compare'}</span>
        </button>

        {/* Rating Badge */}
        <div className="absolute bottom-3 left-3 z-10 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-lg text-[11px] font-black text-gray-800 flex items-center gap-1 shadow-xs">
          <span>{product.rating}</span>
          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
          <span className="text-gray-400 font-medium">| {product.reviewCount}</span>
        </div>
      </div>

      {/* Content Details */}
      <div className="p-5 flex-1 flex flex-col justify-between cursor-pointer" onClick={() => onSelectProduct(product)}>
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-[#282C3F] uppercase tracking-wider">{product.brand}</span>
            {product.tag && (
              <span className="text-[9px] font-extrabold text-[#FF3F6C] bg-pink-50 px-2 py-0.5 rounded-full border border-pink-100">
                {product.tag}
              </span>
            )}
          </div>
          <h4 className="text-xs text-gray-700 font-medium line-clamp-1 group-hover:text-[#FF3F6C] transition-colors">
            {product.name}
          </h4>
        </div>

        <div className="pt-3 space-y-2">
          {/* Price & Discounts */}
          <div className="flex items-baseline gap-2">
            <span className="text-base font-black text-[#282C3F]">₹{product.price.toLocaleString()}</span>
            <span className="text-xs text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
            <span className="text-xs font-bold text-orange-600">({product.discountPct}% OFF)</span>
          </div>

          {/* AI Recommended Size Chip */}
          <div className="text-[10px] text-gray-600 bg-gray-50 px-2.5 py-1 rounded-xl flex items-center justify-between font-semibold border border-gray-100">
            <span>Rec. Size: <strong className="text-[#FF3F6C] font-extrabold">{confidence.recommendedSize}</strong></span>
            <span className="text-emerald-700 font-bold">{confidence.confidenceCategory}</span>
          </div>

          {/* Explicit Buy / View Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectProduct(product);
            }}
            className="w-full mt-1 bg-[#282C3F] hover:bg-[#FF3F6C] text-white text-xs font-bold py-2.5 px-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-2xs hover:shadow-md"
          >
            <span>View Details / Buy</span>
          </button>
        </div>
      </div>
    </div>
  );
};
