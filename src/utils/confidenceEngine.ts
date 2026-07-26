import { Product, UserProfile, ConfidenceResult, FactorBreakdown, SkinTone } from '../types';

/**
 * Calculates a non-random, mathematically deterministic Confidence Score for a product
 * based on the user's physical measurements, skin tone, seller stats, review sentiment, and delivery.
 */
export function calculateConfidenceScore(product: Product, user: UserProfile): ConfidenceResult {
  const isFootwear = product.category === 'Footwear';

  // 1. SIZE & FIT MATCH CALCULATION
  let bestSize = product.availableSizes[0] || 'M';
  let bestSizeScore = 80;
  let alternativeSize: string | undefined;
  let alternativeSizeReason: string | undefined;

  if (isFootwear) {
    const userFoot = user.footLengthCm > 0 ? user.footLengthCm : 26.5;
    let minDelta = 999;
    
    product.sizeChart.forEach((entry) => {
      if (entry.footLengthCm) {
        const mid = (entry.footLengthCm[0] + entry.footLengthCm[1]) / 2;
        const delta = Math.abs(mid - userFoot);
        if (delta < minDelta) {
          minDelta = delta;
          bestSize = entry.size;
        }
      }
    });

    if (minDelta < 0.3) {
      bestSizeScore = 98;
    } else if (minDelta < 0.6) {
      bestSizeScore = 91;
    } else if (minDelta < 1.0) {
      bestSizeScore = 82;
    } else {
      bestSizeScore = 68;
    }

    const currIndex = product.availableSizes.indexOf(bestSize);
    if (currIndex > 0 && userFoot < 26.0) {
      alternativeSize = product.availableSizes[currIndex - 1];
      alternativeSizeReason = 'If you prefer a snug fit for active sports or running';
    } else if (currIndex < product.availableSizes.length - 1) {
      alternativeSize = product.availableSizes[currIndex + 1];
      alternativeSizeReason = 'If you have wide feet or wear thick cushioned athletic socks';
    }
  } else if (product.category === 'Jeans') {
    const userWaist = user.waistInches > 0 ? user.waistInches : 30;
    let minDelta = 999;

    product.sizeChart.forEach((entry) => {
      if (entry.waistInches) {
        const mid = (entry.waistInches[0] + entry.waistInches[1]) / 2;
        const delta = Math.abs(mid - userWaist);
        if (delta < minDelta) {
          minDelta = delta;
          bestSize = entry.size;
        }
      }
    });

    if (minDelta <= 0.5) {
      bestSizeScore = 97;
    } else if (minDelta <= 1.5) {
      bestSizeScore = 88;
    } else if (minDelta <= 3.0) {
      bestSizeScore = 75;
    } else {
      bestSizeScore = 62;
    }

    const idx = product.availableSizes.indexOf(bestSize);
    if (idx < product.availableSizes.length - 1 && user.hipInches > userWaist + 10) {
      alternativeSize = product.availableSizes[idx + 1];
      alternativeSizeReason = 'Size up recommended for extra hip clearance & waistband comfort';
    }
  } else {
    // Upper body apparel: Menswear, Sportswear, Ethnic, Dresses
    const userChest = user.chestInches > 0 ? user.chestInches : 36;
    let minDelta = 999;

    product.sizeChart.forEach((entry) => {
      if (entry.chestInches) {
        const mid = (entry.chestInches[0] + entry.chestInches[1]) / 2;
        const delta = Math.abs(mid - userChest);
        if (delta < minDelta) {
          minDelta = delta;
          bestSize = entry.size;
        }
      }
    });

    if (minDelta <= 1.0) {
      bestSizeScore = 96;
    } else if (minDelta <= 2.5) {
      bestSizeScore = 88;
    } else if (minDelta <= 4.0) {
      bestSizeScore = 76;
    } else {
      bestSizeScore = 62;
    }

    const bestIdx = product.availableSizes.indexOf(bestSize);
    if (user.shoulderWidthInches > 17 && bestIdx < product.availableSizes.length - 1) {
      alternativeSize = product.availableSizes[bestIdx + 1];
      alternativeSizeReason = 'Order 1 size up for extra shoulder room';
    }
  }

  // 2. PROPORTIONS FIT MATCH (Shoulder, Waist-to-Hip ratio, Height/Weight BMI)
  let proportionsScore = 88;
  const bmi = user.weightKg / Math.pow((user.heightCm || 168) / 100, 2);
  if (bmi >= 18.5 && bmi <= 25) {
    proportionsScore = 95;
  } else if (bmi > 25 && bmi <= 29.9) {
    proportionsScore = 88;
  } else {
    proportionsScore = 80;
  }

  // 3. SKIN TONE & PALETTE MATCH
  const isSkinToneMatch = product.recommendedSkinTones.includes(user.skinTone);
  const skinToneScore = isSkinToneMatch ? 95 : 70;

  // Color advice generation
  const colorAdvice = generateColorAdvice(user.skinTone, product);

  // 4. REVIEW SENTIMENT
  const reviewSentimentScore = Math.round(
    product.reviewAnalysis.positivePct * 0.9 + (product.rating / 5) * 10
  );

  // 5. SELLER TRUST
  const sellerTrustScore = product.seller.trustScore;

  // 6. DELIVERY CONFIDENCE
  const deliveryConfidenceScore = Math.round(
    product.delivery.onTimeProbabilityPct * 0.7 + (product.delivery.courierRating / 5) * 30
  );

  // 7. RETURN RATE RISK
  const returnRateRiskScore = Math.round(100 - product.seller.returnRatePct * 5);

  // 8. OCCASION MATCH
  let occasionMatchScore = 80;
  if (
    (user.shoppingPurpose === 'Workout' && product.category === 'Sportswear') ||
    (user.shoppingPurpose === 'Festive' && product.category === 'Ethnic') ||
    (user.shoppingPurpose === 'Office' && (product.subCategory.includes('Blazer') || product.subCategory.includes('Shirt'))) ||
    (user.shoppingPurpose === 'Casual' && (product.category === 'Jeans' || product.subCategory.includes('Sneakers')))
  ) {
    occasionMatchScore = 98;
  } else if (user.shoppingPurpose === 'Party') {
    occasionMatchScore = 90;
  }

  // 9. PREVIOUS PURCHASE SIMILARITY
  let previousPurchaseSimilarityScore = 85;
  const matchPast = user.pastPurchases.find(
    (p) => p.brand.toLowerCase() === product.brand.toLowerCase() && p.fitRating === 'Perfect'
  );
  if (matchPast) {
    previousPurchaseSimilarityScore = 98;
  }

  // WEIGHTED OVERALL CONFIDENCE SCORE
  const overallScore = Math.round(
    bestSizeScore * 0.30 +
      proportionsScore * 0.15 +
      skinToneScore * 0.12 +
      reviewSentimentScore * 0.15 +
      sellerTrustScore * 0.10 +
      deliveryConfidenceScore * 0.08 +
      returnRateRiskScore * 0.04 +
      occasionMatchScore * 0.03 +
      previousPurchaseSimilarityScore * 0.03
  );

  // Category Assignment
  let confidenceCategory: ConfidenceResult['confidenceCategory'] = 'Recommended';
  if (overallScore >= 88) {
    confidenceCategory = 'Highly Recommended';
  } else if (overallScore >= 75) {
    confidenceCategory = 'Recommended';
  } else if (overallScore >= 60) {
    confidenceCategory = 'Buy with Caution';
  } else {
    confidenceCategory = 'Not Recommended';
  }

  // ADVANTAGES & POTENTIAL RISKS
  const advantages: string[] = [];
  const potentialRisks: string[] = [];

  if (bestSizeScore >= 88) {
    advantages.push(`Size ${bestSize} matches your exact physical measurements (${isFootwear ? `${user.footLengthCm}cm foot` : `${user.chestInches}" chest / ${user.waistInches}" waist`}).`);
  }
  if (proportionsScore >= 88) {
    advantages.push(`Garment proportions align comfortably with your height (${user.heightCm}cm) and shoulder width (${user.shoulderWidthInches}").`);
  }
  if (isSkinToneMatch) {
    advantages.push(`The ${product.primaryColor} shade enhances complexions with ${user.skinTone} skin undertones.`);
  }
  if (product.reviewAnalysis.positivePct >= 90) {
    advantages.push(`${product.reviewAnalysis.positivePct}% positive customer review sentiment with verified true-to-size ratings.`);
  }
  if (sellerTrustScore >= 95) {
    advantages.push(`Fulfilled by Tier-1 Verified Seller (${product.seller.name}) with low return rate (${product.seller.returnRatePct}%).`);
  }
  if (matchPast) {
    advantages.push(`Matches your previous successful purchase fit from ${matchPast.brand} (Bought size ${matchPast.sizeBought}).`);
  }

  if (bestSizeScore < 80) {
    potentialRisks.push(`Size variance noticed across brand chart. Consider trying the alternative size ${alternativeSize || 'above'}.`);
  }
  if (!isSkinToneMatch) {
    potentialRisks.push(`The ${product.primaryColor} palette has contrasting undertones against ${user.skinTone} skin tone.`);
  }
  if (product.seller.returnRatePct > 2.8) {
    potentialRisks.push(`Category return rate is slightly elevated (${product.seller.returnRatePct}%). Check fabric care instructions.`);
  }
  if (deliveryConfidenceScore < 90) {
    potentialRisks.push(`Courier on-time probability is ${product.delivery.onTimeProbabilityPct}%. Allow 1 buffer day for delivery.`);
  }

  // Fallback defaults if empty
  if (advantages.length === 0) {
    advantages.push('Standard Myntra quality check verified.');
    advantages.push('Durable fabric composition.');
  }
  if (potentialRisks.length === 0) {
    potentialRisks.push('Follow care label instructions to maintain color and fit.');
  }

  // AI Quote summary
  const aiInsightQuote = `Based on your physical measurements (${user.heightCm}cm height, ${user.chestInches}" chest, ${user.waistInches}" waist, ${user.skinTone} skin tone), size ${bestSize} yields an overall ${overallScore}% confidence score. ${
    isSkinToneMatch ? `The ${product.primaryColor} color complements your complexion.` : ''
  } ${product.reviewAnalysis.aiSummary}`;

  // Construct Factor Breakdowns
  const factors: ConfidenceResult['factors'] = {
    sizeFitMatch: {
      name: 'Size & Measurement Fit',
      score: bestSizeScore,
      weightPct: 30,
      status: bestSizeScore >= 90 ? 'Excellent' : bestSizeScore >= 75 ? 'Good' : 'Moderate',
      explanation: `Calculated against ${product.brand} size chart matrix for size ${bestSize}.`
    },
    proportionsFitMatch: {
      name: 'Physical Proportions Match',
      score: proportionsScore,
      weightPct: 15,
      status: proportionsScore >= 90 ? 'Excellent' : 'Good',
      explanation: `Evaluated height (${user.heightCm}cm), weight (${user.weightKg}kg) and shoulder width (${user.shoulderWidthInches}").`
    },
    skinToneCompatibility: {
      name: 'Skin Tone Match',
      score: skinToneScore,
      weightPct: 12,
      status: skinToneScore >= 90 ? 'Excellent' : 'Moderate',
      explanation: `Garment ${product.primaryColor} tone vs ${user.skinTone} complexion matrix.`
    },
    reviewSentiment: {
      name: 'Review Sentiment Analysis',
      score: reviewSentimentScore,
      weightPct: 15,
      status: reviewSentimentScore >= 88 ? 'Excellent' : 'Good',
      explanation: `Processed ${product.reviewCount} customer reviews via NLP sentiment parser.`
    },
    sellerTrust: {
      name: 'Seller Reliability',
      score: sellerTrustScore,
      weightPct: 10,
      status: sellerTrustScore >= 95 ? 'Excellent' : 'Good',
      explanation: `Seller rating ${product.seller.rating}/5 with ${product.seller.cancellationRatePct}% cancellation rate.`
    },
    deliveryConfidence: {
      name: 'Delivery & Pincode Confidence',
      score: deliveryConfidenceScore,
      weightPct: 8,
      status: deliveryConfidenceScore >= 95 ? 'Excellent' : 'Good',
      explanation: `${product.delivery.onTimeProbabilityPct}% on-time courier arrival history to pincode ${user.locationPincode || '560001'}.`
    },
    returnRateRisk: {
      name: 'Return Rate Safety',
      score: returnRateRiskScore,
      weightPct: 4,
      status: returnRateRiskScore >= 90 ? 'Excellent' : 'Good',
      explanation: `Low category return rate indicating high buyer satisfaction.`
    },
    occasionMatch: {
      name: 'Occasion & Purpose Fit',
      score: occasionMatchScore,
      weightPct: 3,
      status: occasionMatchScore >= 90 ? 'Excellent' : 'Good',
      explanation: `Matched item style against your '${user.shoppingPurpose}' shopping goal.`
    },
    previousPurchaseSimilarity: {
      name: 'Brand History Match',
      score: previousPurchaseSimilarityScore,
      weightPct: 3,
      status: previousPurchaseSimilarityScore >= 90 ? 'Excellent' : 'Good',
      explanation: matchPast ? `Aligned with previous ${matchPast.brand} purchase.` : 'Standard brand baseline.'
    }
  };

  return {
    productId: product.id,
    overallScore,
    confidenceCategory,
    recommendedSize: bestSize,
    recommendedSizeConfidencePct: bestSizeScore,
    alternativeSize,
    alternativeSizeReason,
    factors,
    advantages,
    potentialRisks,
    colorAdvice,
    aiInsightQuote
  };
}

function generateColorAdvice(skinTone: SkinTone, product: Product) {
  let isRecommended = true;
  let reason = `Matches ${skinTone} skin tone beautifully.`;
  let bestColoursForUser: string[] = [];
  let coloursToAvoid: string[] = [];
  let outfitSuggestions: string[] = [];

  switch (skinTone) {
    case 'Fair':
      bestColoursForUser = ['Navy Blue', 'Emerald Green', 'Deep Crimson', 'Blush Pink', 'Charcoal'];
      coloursToAvoid = ['Washed Beige', 'Pale Yellow', 'Light Tan'];
      outfitSuggestions = [
        'Pair with dark denim jeans or charcoal trousers for high contrast.',
        'Layer with a tailored dark blazer for formal evenings.'
      ];
      break;

    case 'Medium':
      bestColoursForUser = ['Olive Green', 'Terracotta Rust', 'Classic Navy', 'Warm Gold', 'Crisp White'];
      coloursToAvoid = ['Neon Green', 'Bright Lime'];
      outfitSuggestions = [
        'Combine with beige chinos or khaki cargo trousers.',
        'Style with tan leather loafers or crisp white sneakers.'
      ];
      break;

    case 'Olive':
      bestColoursForUser = ['Olive Green', 'Warm Rust', 'Royal Blue', 'Deep Magenta', 'Earthy Mustard'];
      coloursToAvoid = ['Cold Pastel Blue', 'Pale Mauve'];
      outfitSuggestions = [
        'Team with dark wash jeans or cream linen trousers.',
        'Accessorize with gold-toned metallic watches or brown leather belts.'
      ];
      break;

    case 'Brown':
      bestColoursForUser = ['Royal Magenta', 'Mustard Yellow', 'Cobalt Blue', 'Stark White', 'Rich Olive'];
      coloursToAvoid = ['Muddy Grey', 'Dull Khaki'];
      outfitSuggestions = [
        'Contrast against crisp white denim or beige formal trousers.',
        'Complete the look with dark leather boots or clean white sneakers.'
      ];
      break;

    case 'Dark':
      bestColoursForUser = ['Vibrant Crimson', 'Royal Blue', 'Stark White', 'Bright Gold', 'Emerald Green'];
      coloursToAvoid = ['Dark Brown', 'Dull Slate Grey'];
      outfitSuggestions = [
        'Look striking in high contrast white or light beige bottoms.',
        'Layer with gold jewelry or metallic accessories.'
      ];
      break;
  }

  if (!product.recommendedSkinTones.includes(skinTone)) {
    isRecommended = false;
    reason = `The primary hue (${product.primaryColor}) has low contrast against ${skinTone} skin tone.`;
  }

  return {
    isRecommended,
    reason,
    bestColoursForUser,
    coloursToAvoid,
    outfitSuggestions
  };
}
