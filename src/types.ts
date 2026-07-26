export type Gender = 'Men' | 'Women' | 'Unisex';

export type SkinTone = 'Fair' | 'Medium' | 'Olive' | 'Brown' | 'Dark';

export type ShoppingPurpose = 'Casual' | 'Office' | 'Festive' | 'Workout' | 'Party' | 'Travel';

export interface PastPurchase {
  id: string;
  item: string;
  brand: string;
  sizeBought: string;
  fitRating: 'Tight' | 'Perfect' | 'Loose';
}

export interface UserProfile {
  name: string;
  age: number;
  gender: Gender;
  heightCm: number;
  weightKg: number;
  chestInches: number;
  waistInches: number;
  hipInches: number;
  shoulderWidthInches: number;
  footLengthCm: number;
  skinTone: SkinTone;
  preferredColours: string[];
  shoppingPurpose: ShoppingPurpose;
  budgetMin: number;
  budgetMax: number;
  pastPurchases: PastPurchase[];
  brandPreferences: string[];
  locationPincode: string;
  locationCity: string;
  isProfileComplete: boolean;
}

export interface SizeChartEntry {
  size: string; // e.g. 'S', 'M', 'L', 'XL', 'UK 8', 'UK 9'
  chestInches?: [number, number]; // range [min, max]
  waistInches?: [number, number];
  hipInches?: [number, number];
  shoulderInches?: [number, number];
  footLengthCm?: [number, number];
  garmentLengthInches?: number;
}

export interface SellerInfo {
  id: string;
  name: string;
  rating: number; // e.g. 4.8
  totalOrders: number; // e.g. 125000
  cancellationRatePct: number; // e.g. 0.5
  returnRatePct: number; // e.g. 2.8
  verifiedBadge: boolean;
  trustScore: number; // 0 - 100
  riskLevel: 'Very Low' | 'Low' | 'Moderate' | 'High';
}

export interface DeliveryInfo {
  estimatedDays: number; // e.g. 2
  onTimeProbabilityPct: number; // e.g. 96
  lateDeliveryRiskPct: number; // e.g. 4
  courierName: string; // e.g. 'Blue Dart Express'
  courierRating: number; // e.g. 4.9
  pincode: string;
  shippingFee: number; // 0 for free
}

export interface ReviewItem {
  id: string;
  userName: string;
  userRating: number;
  date: string;
  sizeBought: string;
  comment: string;
  fitFeedback: 'Runs Small' | 'True to Size' | 'Runs Large';
  verifiedPurchase: boolean;
  likes: number;
}

export interface ProductReviewAnalysis {
  positivePct: number;
  neutralPct: number;
  negativePct: number;
  mostLovedFeatures: { feature: string; count: number }[];
  commonComplaints: { complaint: string; count: number }[];
  aiSummary: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  subCategory: string;
  price: number;
  originalPrice: number;
  discountPct: number;
  rating: number;
  reviewCount: number;
  availableSizes: string[];
  availableColors: { name: string; hex: string }[];
  images: string[];
  imagesByColor?: Record<string, string[]>;
  description: string;
  material: string;
  washCare: string;
  returnPolicyDays: number;
  gender: Gender;
  seller: SellerInfo;
  delivery: DeliveryInfo;
  sizeChart: SizeChartEntry[];
  recommendedSkinTones: SkinTone[];
  primaryColor: string;
  primaryColorHex: string;
  reviews: ReviewItem[];
  reviewAnalysis: ProductReviewAnalysis;
  specifications?: Record<string, string>;
  tag?: string; // e.g. 'BESTSELLER', 'NEW ARRIVAL', 'TRENDING'
}

export interface FactorBreakdown {
  name: string;
  score: number; // 0-100
  weightPct: number;
  status: 'Excellent' | 'Good' | 'Moderate' | 'Poor';
  explanation: string;
}

export interface ConfidenceResult {
  productId: string;
  overallScore: number; // 0 - 100
  confidenceCategory: 'Highly Recommended' | 'Recommended' | 'Buy with Caution' | 'Not Recommended';
  recommendedSize: string;
  recommendedSizeConfidencePct: number;
  alternativeSize?: string;
  alternativeSizeReason?: string;
  factors: {
    sizeFitMatch: FactorBreakdown;
    proportionsFitMatch: FactorBreakdown;
    skinToneCompatibility: FactorBreakdown;
    reviewSentiment: FactorBreakdown;
    sellerTrust: FactorBreakdown;
    deliveryConfidence: FactorBreakdown;
    returnRateRisk: FactorBreakdown;
    occasionMatch: FactorBreakdown;
    previousPurchaseSimilarity: FactorBreakdown;
  };
  advantages: string[];
  potentialRisks: string[];
  colorAdvice: {
    isRecommended: boolean;
    reason: string;
    bestColoursForUser: string[];
    coloursToAvoid: string[];
    outfitSuggestions: string[];
  };
  aiInsightQuote: string;
}

export interface BagItem {
  id: string;
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

export interface ConfidenceHistoryItem {
  timestamp: string;
  product: Product;
  confidenceResult: ConfidenceResult;
  actionTaken?: 'viewed' | 'added_to_bag' | 'wishlisted';
}
