import React from 'react';
import { ThumbsUp, ThumbsDown, MessageSquare, Star, Sparkles, CheckCircle } from 'lucide-react';
import { ProductReviewAnalysis, ReviewItem } from '../types';

interface ReviewAnalysisViewProps {
  analysis: ProductReviewAnalysis;
  reviews: ReviewItem[];
  rating: number;
  reviewCount: number;
}

export const ReviewAnalysisView: React.FC<ReviewAnalysisViewProps> = ({
  analysis,
  reviews,
  rating,
  reviewCount,
}) => {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-6 sm:p-7 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FF3F6C] to-[#FF809B] text-white flex items-center justify-center shadow-md">
            <MessageSquare className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-extrabold text-[#282C3F] text-base">AI REVIEW SENTIMENT & FIT ANALYSIS</h3>
            <p className="text-xs text-gray-500 font-medium">
              NLP analysis of {reviewCount.toLocaleString()} customer ratings for fit, comfort & fabric
            </p>
          </div>
        </div>

        {/* Rating Badge */}
        <div className="flex items-center gap-2.5 bg-gray-50 border border-gray-200 px-4 py-2 rounded-2xl">
          <div className="flex items-center gap-1 font-black text-lg text-gray-900">
            <span>{rating}</span>
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          </div>
          <div className="text-[10px] text-gray-500 font-bold border-l border-gray-200 pl-2.5">
            <span>{reviewCount.toLocaleString()} Reviews</span>
          </div>
        </div>
      </div>

      {/* AI Sentiment Split Progress Bars */}
      <div className="bg-gray-50/80 p-5 rounded-2xl border border-gray-200/80 space-y-3">
        <div className="flex items-center justify-between text-xs font-bold text-gray-700">
          <span>Overall Customer Sentiment Breakdown</span>
          <span className="text-emerald-700 font-extrabold">{analysis.positivePct}% Positive</span>
        </div>

        {/* Multi-segment sentiment bar */}
        <div className="w-full h-3.5 bg-gray-200 rounded-full overflow-hidden flex">
          <div
            className="bg-emerald-500 h-full transition-all"
            style={{ width: `${analysis.positivePct}%` }}
            title={`Positive: ${analysis.positivePct}%`}
          ></div>
          <div
            className="bg-sky-400 h-full transition-all"
            style={{ width: `${analysis.neutralPct}%` }}
            title={`Neutral: ${analysis.neutralPct}%`}
          ></div>
          <div
            className="bg-rose-500 h-full transition-all"
            style={{ width: `${analysis.negativePct}%` }}
            title={`Negative: ${analysis.negativePct}%`}
          ></div>
        </div>

        <div className="flex items-center justify-between text-[11px] font-semibold text-gray-600 pt-1">
          <span className="flex items-center gap-1 text-emerald-700 font-bold">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            Positive ({analysis.positivePct}%)
          </span>
          <span className="flex items-center gap-1 text-sky-700 font-bold">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400"></span>
            Neutral ({analysis.neutralPct}%)
          </span>
          <span className="flex items-center gap-1 text-rose-700 font-bold">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
            Negative ({analysis.negativePct}%)
          </span>
        </div>
      </div>

      {/* AI Summary Statement */}
      <div className="bg-pink-50/50 border border-pink-200 p-4.5 rounded-2xl text-xs space-y-1.5">
        <div className="flex items-center gap-1.5 font-extrabold text-[#FF3F6C]">
          <Sparkles className="w-4 h-4" />
          <span>AI-GENERATED SYNTHESIS</span>
        </div>
        <p className="text-gray-800 font-medium leading-relaxed">{analysis.aiSummary}</p>
      </div>

      {/* Most Loved Features & Common Complaints */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        {/* Loved Features */}
        <div className="p-4 bg-emerald-50/50 border border-emerald-200 rounded-2xl space-y-2.5">
          <div className="flex items-center gap-1.5 font-bold text-emerald-800">
            <ThumbsUp className="w-4 h-4 text-emerald-600" />
            <span>MOST LOVED FEATURES</span>
          </div>
          <div className="space-y-2">
            {analysis.mostLovedFeatures.map((feat, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between bg-white px-3 py-2 rounded-xl border border-emerald-100 text-gray-800 font-semibold shadow-2xs"
              >
                <span>{feat.feature}</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-extrabold px-2 py-0.5 rounded-full">
                  {feat.count}+
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Common Complaints */}
        <div className="p-4 bg-rose-50/50 border border-rose-200 rounded-2xl space-y-2.5">
          <div className="flex items-center gap-1.5 font-bold text-rose-800">
            <ThumbsDown className="w-4 h-4 text-rose-600" />
            <span>COMMON CRITIQUES / NOTES</span>
          </div>
          <div className="space-y-2">
            {analysis.commonComplaints.map((comp, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between bg-white px-3 py-2 rounded-xl border border-rose-100 text-gray-800 font-semibold shadow-2xs"
              >
                <span>{comp.complaint}</span>
                <span className="text-[10px] bg-rose-100 text-rose-800 font-extrabold px-2 py-0.5 rounded-full">
                  {comp.count} buyers
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Individual Verified Reviews List */}
      <div className="space-y-3 pt-2">
        <h4 className="text-xs font-bold text-[#282C3F] uppercase tracking-wider">
          Verified Buyer Reviews
        </h4>
        <div className="space-y-3">
          {reviews.map((rev) => (
            <div key={rev.id} className="p-4 bg-gray-50 rounded-2xl border border-gray-200 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gray-900">{rev.userName}</span>
                  {rev.verifiedPurchase && (
                    <span className="flex items-center gap-0.5 text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                      <CheckCircle className="w-3 h-3 text-emerald-600" />
                      Verified
                    </span>
                  )}
                </div>
                <span className="text-gray-400 text-[10px]">{rev.date}</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center bg-emerald-600 text-white font-black text-[10px] px-2 py-0.5 rounded-md gap-0.5">
                  <span>{rev.userRating}</span>
                  <Star className="w-3 h-3 fill-white" />
                </div>
                <span className="text-[11px] font-semibold text-gray-600">
                  Bought Size: <strong className="text-gray-800">{rev.sizeBought}</strong>
                </span>
                <span className="text-[10px] bg-gray-200 text-gray-700 px-2 py-0.5 rounded-full font-bold">
                  {rev.fitFeedback}
                </span>
              </div>

              <p className="text-gray-700 leading-relaxed">{rev.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
