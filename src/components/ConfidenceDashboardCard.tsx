import React, { useState } from 'react';
import { Sparkles, ShieldCheck, AlertTriangle, CheckCircle2, Info, ChevronDown, ChevronUp, Scale, Sparkle } from 'lucide-react';
import { ConfidenceResult, Product, UserProfile, FactorBreakdown } from '../types';

interface ConfidenceDashboardCardProps {
  confidence: ConfidenceResult;
  product: Product;
  userProfile: UserProfile;
}

export const ConfidenceDashboardCard: React.FC<ConfidenceDashboardCardProps> = ({
  confidence,
  product,
  userProfile,
}) => {
  const [showAllFactors, setShowAllFactors] = useState(false);

  // Badge Color according to category
  const getCategoryTheme = (category: ConfidenceResult['confidenceCategory']) => {
    switch (category) {
      case 'Highly Recommended':
        return {
          bg: 'bg-emerald-50 text-emerald-800 border-emerald-300',
          ring: 'stroke-emerald-500',
          badgeBg: 'bg-emerald-500',
          text: 'text-emerald-700'
        };
      case 'Recommended':
        return {
          bg: 'bg-sky-50 text-sky-800 border-sky-300',
          ring: 'stroke-sky-500',
          badgeBg: 'bg-sky-500',
          text: 'text-sky-700'
        };
      case 'Buy with Caution':
        return {
          bg: 'bg-amber-50 text-amber-800 border-amber-300',
          ring: 'stroke-amber-500',
          badgeBg: 'bg-amber-500',
          text: 'text-amber-700'
        };
      case 'Not Recommended':
        return {
          bg: 'bg-rose-50 text-rose-800 border-rose-300',
          ring: 'stroke-rose-500',
          badgeBg: 'bg-rose-500',
          text: 'text-rose-700'
        };
    }
  };

  const theme = getCategoryTheme(confidence.confidenceCategory);

  // SVG Gauge Calculations
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (confidence.overallScore / 100) * circumference;

  const factorsList = Object.values(confidence.factors) as FactorBreakdown[];

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden p-6 sm:p-7 space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#FF3F6C] to-[#FF809B] flex items-center justify-center text-white shadow-md">
            <Sparkles className="w-6 h-6 text-yellow-200" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-lg text-[#282C3F]">AI CONFIDENCE ENGINE</h3>
              <span className={`text-[11px] font-extrabold px-3 py-1 rounded-full border ${theme.bg}`}>
                {confidence.confidenceCategory}
              </span>
            </div>
            <p className="text-xs text-gray-500 font-medium">
              Calculated for <span className="font-bold text-gray-800">{userProfile.name}</span> ({userProfile.bodyType}, {userProfile.skinTone} skin)
            </p>
          </div>
        </div>

        {/* Recommended Size Box */}
        <div className="bg-gradient-to-r from-pink-50/80 to-rose-50/80 border border-pink-200/80 rounded-2xl p-3.5 flex items-center gap-4">
          <div className="text-center pr-3 border-r border-pink-200">
            <span className="text-[10px] text-[#FF3F6C] font-extrabold uppercase block tracking-wider">RECOMMENDED SIZE</span>
            <span className="text-2xl font-black text-[#FF3F6C]">{confidence.recommendedSize}</span>
          </div>
          <div>
            <span className="text-xs font-bold text-gray-800 block">
              {confidence.recommendedSizeConfidencePct}% Fit Match
            </span>
            {confidence.alternativeSize && (
              <span className="text-[10px] text-gray-500 block font-medium">
                Alt: <strong className="text-gray-800">{confidence.alternativeSize}</strong> ({confidence.alternativeSizeReason})
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Score Overview Gauge & Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center bg-[#282C3F] p-5 rounded-3xl text-white shadow-lg">
        {/* Gauge Center */}
        <div className="flex flex-col items-center justify-center text-center">
          <div className="relative w-28 h-28 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r={radius}
                className="stroke-gray-700"
                strokeWidth="10"
                fill="transparent"
              />
              <circle
                cx="50"
                cy="50"
                r={radius}
                className="stroke-[#FF3F6C] transition-all duration-1000 ease-out"
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-2xl font-black text-white">{confidence.overallScore}%</span>
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Confidence</span>
            </div>
          </div>
          <span className="text-xs font-bold text-gray-300 mt-2">
            Non-Random Mathematical Score
          </span>
        </div>

        {/* AI Insight Summary Paragraph */}
        <div className="md:col-span-2 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-pink-300">
            <Sparkle className="w-4 h-4 text-[#FF3F6C]" />
            <span>AI Stylist & Fit Assessment</span>
          </div>
          <p className="text-xs text-gray-200 leading-relaxed font-medium bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/10">
            "{confidence.aiInsightQuote}"
          </p>
          <div className="flex items-center gap-3 text-[11px] text-gray-400 pt-1">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Verified Seller ({product.seller.trustScore}/100)
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Scale className="w-3.5 h-3.5 text-sky-400" />
              {product.reviewAnalysis.positivePct}% True-to-Size Feedback
            </span>
          </div>
        </div>
      </div>

      {/* Advantages & Risks Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        {/* Key Advantages */}
        <div className="bg-emerald-50/50 border border-emerald-200 rounded-xl p-4 space-y-2">
          <div className="flex items-center gap-1.5 text-emerald-800 font-bold">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>KEY ADVANTAGES FOR YOU</span>
          </div>
          <ul className="space-y-1.5 text-gray-700 pl-1">
            {confidence.advantages.map((adv, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">•</span>
                <span>{adv}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Potential Risks */}
        <div className="bg-amber-50/50 border border-amber-200 rounded-xl p-4 space-y-2">
          <div className="flex items-center gap-1.5 text-amber-800 font-bold">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <span>POTENTIAL FIT & COLOR RISKS</span>
          </div>
          <ul className="space-y-1.5 text-gray-700 pl-1">
            {confidence.potentialRisks.map((risk, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-amber-600 font-bold">•</span>
                <span>{risk}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 9-Factor Detailed Breakdown Accordion */}
      <div className="border-t border-gray-100 pt-4">
        <button
          onClick={() => setShowAllFactors(!showAllFactors)}
          className="w-full flex items-center justify-between text-xs font-bold text-gray-700 hover:text-[#ff3f6c] transition-colors py-2 cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-[#ff3f6c]" />
            <span>HOW WAS THIS SCORE CALCULATED? (9-FACTOR BREAKDOWN)</span>
          </div>
          {showAllFactors ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showAllFactors && (
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs animate-in fade-in">
            {factorsList.map((factor, i) => (
              <div key={i} className="p-3 bg-gray-50 rounded-xl border border-gray-200 space-y-1">
                <div className="flex items-center justify-between font-bold text-gray-800">
                  <span>{factor.name}</span>
                  <span className="text-[#ff3f6c]">{factor.score}%</span>
                </div>
                <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#ff3f6c] to-[#531253] rounded-full"
                    style={{ width: `${factor.score}%` }}
                  ></div>
                </div>
                <p className="text-[10px] text-gray-500">{factor.explanation}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
