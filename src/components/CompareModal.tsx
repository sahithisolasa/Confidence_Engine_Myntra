import React from 'react';
import { X, Sparkles, Trophy, Trash2, ArrowRight } from 'lucide-react';
import { Product, UserProfile } from '../types';
import { calculateConfidenceScore } from '../utils/confidenceEngine';

interface CompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  compareList: Product[];
  userProfile: UserProfile;
  onRemoveCompare: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  isOpen,
  onClose,
  compareList,
  userProfile,
  onRemoveCompare,
  onSelectProduct,
}) => {
  if (!isOpen) return null;

  const compareScores = compareList.map((p) => ({
    product: p,
    confidence: calculateConfidenceScore(p, userProfile)
  }));

  // Find best score item
  const winner = compareScores.reduce(
    (prev, current) => (current.confidence.overallScore > prev.confidence.overallScore ? current : prev),
    compareScores[0]
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden my-6 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-gradient-to-tr from-[#282C3F] via-[#424553] to-[#FF3F6C] p-6 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
              <Sparkles className="w-6 h-6 text-yellow-300" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold uppercase tracking-wider">AI Product Comparison Matrix</h2>
              <p className="text-xs text-pink-100 font-medium">
                Side-by-side decision support for {userProfile.name}'s fit measurements & complexion
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {compareList.length === 0 ? (
          <div className="p-12 text-center text-gray-500 space-y-3">
            <p className="text-sm font-bold">No products selected for comparison yet.</p>
            <p className="text-xs">Click "+ Compare" on any product card in the catalogue to add up to 3 items!</p>
          </div>
        ) : (
          <div className="p-6 overflow-y-auto flex-1 space-y-6">
            {/* Top Winner Highlight */}
            {winner && (
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 p-5 rounded-3xl flex items-center gap-4 text-emerald-900 shadow-xs">
                <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center flex-shrink-0 shadow-md">
                  <Trophy className="w-6 h-6" />
                </div>
                <div className="flex-1 text-xs">
                  <span className="font-extrabold text-emerald-800 text-xs uppercase tracking-wider block">
                    AI TOP RECOMMENDATION FOR YOU
                  </span>
                  <p className="font-semibold text-gray-800 mt-1 leading-relaxed">
                    <strong>{winner.product.brand} {winner.product.name}</strong> achieves the highest fit confidence score of{' '}
                    <strong className="text-emerald-700 font-black">{winner.confidence.overallScore}%</strong> based on size match, skin tone harmony, and seller reliability!
                  </p>
                </div>
              </div>
            )}

            {/* Side-by-side Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="p-3 text-left w-44 font-bold text-gray-400 uppercase tracking-wider">Metrics</th>
                    {compareScores.map(({ product, confidence }) => (
                      <th key={product.id} className="p-3 text-center min-w-56 align-top">
                        <div className="relative bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-2.5">
                          <button
                            onClick={() => onRemoveCompare(product.id)}
                            className="absolute top-2 right-2 text-gray-400 hover:text-rose-500 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-20 h-24 object-cover rounded-xl mx-auto shadow-xs cursor-pointer"
                            onClick={() => {
                              onSelectProduct(product);
                              onClose();
                            }}
                          />
                          <div>
                            <span className="font-black text-gray-900 uppercase block">{product.brand}</span>
                            <span className="text-[11px] text-gray-600 line-clamp-1 font-medium">{product.name}</span>
                            <span className="text-xs font-black text-[#FF3F6C] mt-1 block">₹{product.price.toLocaleString()}</span>
                          </div>

                          <button
                            onClick={() => {
                              onSelectProduct(product);
                              onClose();
                            }}
                            className="w-full bg-[#282C3F] hover:bg-black text-white text-[11px] font-bold py-2 rounded-xl flex items-center justify-center gap-1 cursor-pointer uppercase tracking-wider"
                          >
                            <span>View Item</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100 font-semibold text-gray-800">
                  {/* Confidence Score */}
                  <tr className="bg-pink-50/50">
                    <td className="p-3 font-bold text-[#FF3F6C]">AI Confidence Score</td>
                    {compareScores.map(({ product, confidence }) => (
                      <td key={product.id} className="p-3 text-center">
                        <span className="inline-block bg-gradient-to-r from-[#FF3F6C] to-[#FF809B] text-white text-xs font-black px-3.5 py-1 rounded-full shadow-xs uppercase tracking-wider">
                          {confidence.overallScore}% ({confidence.confidenceCategory})
                        </span>
                      </td>
                    ))}
                  </tr>

                  {/* Recommended Size */}
                  <tr>
                    <td className="p-3 font-bold text-gray-600">Recommended Size</td>
                    {compareScores.map(({ product, confidence }) => (
                      <td key={product.id} className="p-3 text-center font-extrabold text-[#FF3F6C]">
                        Size {confidence.recommendedSize}
                      </td>
                    ))}
                  </tr>

                  {/* Size Fit Score */}
                  <tr>
                    <td className="p-3 font-bold text-gray-600">Measurement Match %</td>
                    {compareScores.map(({ product, confidence }) => (
                      <td key={product.id} className="p-3 text-center">
                        {confidence.factors.sizeFitMatch.score}% Fit Match
                      </td>
                    ))}
                  </tr>

                  {/* Skin Tone Harmony */}
                  <tr>
                    <td className="p-3 font-bold text-gray-600">Skin Tone Compatibility</td>
                    {compareScores.map(({ product, confidence }) => (
                      <td key={product.id} className="p-3 text-center">
                        <span
                          className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                            confidence.colorAdvice.isRecommended
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {confidence.colorAdvice.isRecommended ? 'High Harmony' : 'Moderate'}
                        </span>
                      </td>
                    ))}
                  </tr>

                  {/* Fabric & Material */}
                  <tr>
                    <td className="p-3 font-bold text-gray-600">Material Composition</td>
                    {compareScores.map(({ product }) => (
                      <td key={product.id} className="p-3 text-center text-[11px] text-gray-600">
                        {product.material}
                      </td>
                    ))}
                  </tr>

                  {/* Review Sentiment */}
                  <tr>
                    <td className="p-3 font-bold text-gray-600">Customer Positive %</td>
                    {compareScores.map(({ product }) => (
                      <td key={product.id} className="p-3 text-center text-emerald-700 font-bold">
                        {product.reviewAnalysis.positivePct}% Positive
                      </td>
                    ))}
                  </tr>

                  {/* Seller Trust */}
                  <tr>
                    <td className="p-3 font-bold text-gray-600">Seller Trust Rating</td>
                    {compareScores.map(({ product }) => (
                      <td key={product.id} className="p-3 text-center">
                        {product.seller.trustScore}/100 ({product.seller.name})
                      </td>
                    ))}
                  </tr>

                  {/* Delivery ETA */}
                  <tr>
                    <td className="p-3 font-bold text-gray-600">Delivery ETA</td>
                    {compareScores.map(({ product }) => (
                      <td key={product.id} className="p-3 text-center font-bold text-sky-700">
                        {product.delivery.estimatedDays} Days ({product.delivery.onTimeProbabilityPct}% on-time)
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
