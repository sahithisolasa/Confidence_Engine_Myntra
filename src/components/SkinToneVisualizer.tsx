import React from 'react';
import { Palette, Check, XCircle, Shirt, Sparkles } from 'lucide-react';
import { Product, SkinTone } from '../types';

interface SkinToneVisualizerProps {
  skinTone: SkinTone;
  product: Product;
  colorAdvice: {
    isRecommended: boolean;
    reason: string;
    bestColoursForUser: string[];
    coloursToAvoid: string[];
    outfitSuggestions: string[];
  };
}

const SKIN_TONE_HEX: Record<SkinTone, string> = {
  Fair: '#FBE3D5',
  Medium: '#E0AC69',
  Olive: '#C68642',
  Brown: '#8D5524',
  Dark: '#3C2006'
};

export const SkinToneVisualizer: React.FC<SkinToneVisualizerProps> = ({
  skinTone,
  product,
  colorAdvice,
}) => {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-6 sm:p-7 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FF3F6C] to-[#FF809B] text-white flex items-center justify-center shadow-md">
            <Palette className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-[#282C3F]">AI SKIN TONE & COMPLEXION MATCHING</h3>
            <p className="text-[11px] text-gray-500 font-medium">
              Calculates color harmony between garment RGB and user melanin undertones
            </p>
          </div>
        </div>

        {/* User Skin Swatch */}
        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 px-4 py-2 rounded-full text-xs">
          <span
            className="w-4 h-4 rounded-full border border-gray-300 shadow-xs"
            style={{ backgroundColor: SKIN_TONE_HEX[skinTone] }}
          ></span>
          <span className="font-bold text-gray-800">{skinTone} Skin Tone</span>
        </div>
      </div>

      {/* Garment Color Match Callout */}
      <div
        className={`p-4 rounded-2xl border flex items-start gap-3.5 text-xs ${
          colorAdvice.isRecommended
            ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
            : 'bg-amber-50/70 border-amber-200 text-amber-900'
        }`}
      >
        <div
          className="w-10 h-10 rounded-xl border border-gray-300 shadow-xs flex-shrink-0"
          style={{ backgroundColor: product.primaryColorHex }}
        ></div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm">
              {product.primaryColor} Garment Tone
            </span>
            <span
              className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                colorAdvice.isRecommended ? 'bg-emerald-200 text-emerald-900' : 'bg-amber-200 text-amber-900'
              }`}
            >
              {colorAdvice.isRecommended ? 'HIGH HARMONY MATCH' : 'MODERATE CONTRAST'}
            </span>
          </div>
          <p className="mt-1 leading-relaxed">{colorAdvice.reason}</p>
        </div>
      </div>

      {/* Best Colors vs Colors to Avoid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        {/* Best Colors */}
        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-2">
          <div className="flex items-center gap-1.5 font-bold text-emerald-700">
            <Check className="w-4 h-4 text-emerald-600" />
            <span>BEST COLOURS FOR {skinTone.toUpperCase()} SKIN TONE</span>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            {colorAdvice.bestColoursForUser.map((col, idx) => (
              <span
                key={idx}
                className="bg-white border border-gray-200 text-gray-800 font-semibold px-3 py-1 rounded-full shadow-xs text-[11px]"
              >
                {col}
              </span>
            ))}
          </div>
        </div>

        {/* Colours to Avoid */}
        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-2">
          <div className="flex items-center gap-1.5 font-bold text-rose-700">
            <XCircle className="w-4 h-4 text-rose-600" />
            <span>COLOURS TO AVOID / USE WITH CAUTION</span>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            {colorAdvice.coloursToAvoid.map((col, idx) => (
              <span
                key={idx}
                className="bg-white border border-rose-200 text-rose-800 font-semibold px-3 py-1 rounded-full shadow-xs text-[11px]"
              >
                {col}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Styling & Outfit Suggestions */}
      <div className="bg-pink-50/50 border border-pink-100 rounded-2xl p-4 text-xs space-y-2">
        <div className="flex items-center gap-1.5 font-bold text-[#282C3F]">
          <Shirt className="w-4 h-4 text-[#FF3F6C]" />
          <span>AI STYLING & OUTFIT SUGGESTIONS</span>
        </div>
        <ul className="space-y-1.5 text-gray-700 pl-1">
          {colorAdvice.outfitSuggestions.map((sug, i) => (
            <li key={i} className="flex items-start gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#FF3F6C] mt-0.5 flex-shrink-0" />
              <span>{sug}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
