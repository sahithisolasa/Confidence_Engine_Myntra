import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { OnboardingModal } from './components/OnboardingModal';
import { ProductCard } from './components/ProductCard';
import { ProductDetailView } from './components/ProductDetailView';
import { CompareModal } from './components/CompareModal';
import { DashboardView } from './components/DashboardView';
import { BagView } from './components/BagView';
import { Footer } from './components/Footer';
import { SAMPLE_PRODUCTS } from './data/products';
import { Product, UserProfile, ConfidenceHistoryItem, BagItem } from './types';
import { calculateConfidenceScore } from './utils/confidenceEngine';
import { Sparkles, SlidersHorizontal, ArrowUpRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

const DEFAULT_PROFILE: UserProfile = {
  name: 'Preethi Sharma',
  age: 24,
  gender: 'Women',
  heightCm: 168,
  weightKg: 62,
  chestInches: 36,
  waistInches: 29,
  hipInches: 39,
  shoulderWidthInches: 16.5,
  footLengthCm: 26.5,
  skinTone: 'Medium',
  preferredColours: ['Navy Blue', 'Olive Green', 'Magenta', 'White'],
  shoppingPurpose: 'Casual',
  budgetMin: 500,
  budgetMax: 15000,
  pastPurchases: [
    {
      id: 'p-1',
      brand: "Levi's",
      item: 'Mid Rise Slim Jeans',
      sizeBought: '32',
      fitRating: 'Perfect'
    },
    {
      id: 'p-2',
      brand: 'Nike',
      item: 'Pegasus Running Shoes',
      sizeBought: 'UK 9',
      fitRating: 'Perfect'
    }
  ],
  brandPreferences: ['Nike', 'Levis', 'Biba', 'Roadster', 'HRX'],
  locationPincode: '560001',
  locationCity: 'Bangalore',
  isProfileComplete: true
};

export default function App() {
  // User Profile
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('myntra_ai_profile');
    return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
  });

  // UI Views & Modals
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [activeView, setActiveView] = useState<'shop' | 'dashboard' | 'bag'>('shop');

  // Products & Filtering
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Wishlist, Bag, Compare, History
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [bag, setBag] = useState<BagItem[]>([]);
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [confidenceHistory, setConfidenceHistory] = useState<ConfidenceHistoryItem[]>([]);

  // Persist User Profile
  useEffect(() => {
    localStorage.setItem('myntra_ai_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  // Open Onboarding if profile not complete
  useEffect(() => {
    if (!userProfile.isProfileComplete) {
      setIsOnboardingOpen(true);
    }
  }, [userProfile.isProfileComplete]);

  // Handle selecting a product
  const handleSelectProduct = (prod: Product) => {
    setSelectedProduct(prod);

    // Record confidence scan in history log
    const result = calculateConfidenceScore(prod, userProfile);
    const newHistoryItem: ConfidenceHistoryItem = {
      timestamp: new Date().toISOString(),
      product: prod,
      confidenceResult: result,
      actionTaken: 'viewed'
    };

    setConfidenceHistory((prev) => [newHistoryItem, ...prev.filter((h) => h.product.id !== prod.id)]);
  };

  // Toggle Wishlist
  const handleToggleWishlist = (prod: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === prod.id);
      if (exists) return prev.filter((item) => item.id !== prod.id);
      return [...prev, prod];
    });
  };

  // Toggle Compare List (Max 3)
  const handleToggleCompare = (prod: Product) => {
    setCompareList((prev) => {
      const exists = prev.some((item) => item.id === prod.id);
      if (exists) return prev.filter((item) => item.id !== prod.id);
      if (prev.length >= 3) {
        alert('You can compare up to 3 products at a time!');
        return prev;
      }
      return [...prev, prod];
    });
  };

  // Add to Bag
  const handleAddToBag = (prod: Product, size: string, color?: string) => {
    const targetColor = color || prod.availableColors[0]?.name || 'Default';
    setBag((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === prod.id && item.size === size && item.color === targetColor
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      const newItem: BagItem = {
        id: `bag-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
        product: prod,
        size,
        color: targetColor,
        quantity: 1
      };
      return [...prev, newItem];
    });
  };

  // Bag Operations
  const handleUpdateBagQuantity = (id: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as BagItem[]
    );
  };

  const handleRemoveBagItem = (id: string) => {
    setBag((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearBag = () => {
    setBag([]);
  };

  // Total items in bag
  const totalBagItemsCount = bag.reduce((acc, item) => acc + item.quantity, 0);

  // Filter catalogue
  const filteredProducts = SAMPLE_PRODUCTS.filter((prod) => {
    let matchesCategory = true;
    if (selectedCategory !== 'All') {
      const cat = selectedCategory.toLowerCase().trim();
      const prodCat = prod.category.toLowerCase().trim();
      const prodSubCat = (prod.subCategory || '').toLowerCase().trim();

      if (cat === 'random dresses' || cat === 'dresses') {
        matchesCategory = prodCat === 'dresses' || prodSubCat.includes('dress');
      } else if (cat === 'shoes') {
        matchesCategory = prodCat === 'footwear' || prodCat === 'shoes' || prodSubCat.includes('shoe') || prodSubCat.includes('sneaker');
      } else if (cat === 'footwear') {
        matchesCategory = prodCat === 'footwear' || prodCat === 'shoes';
      } else {
        matchesCategory =
          prodCat === cat ||
          prodSubCat === cat ||
          prodCat.includes(cat) ||
          prodSubCat.includes(cat) ||
          prod.name.toLowerCase().includes(cat);
      }
    }

    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      prod.name.toLowerCase().includes(query) ||
      prod.brand.toLowerCase().includes(query) ||
      prod.category.toLowerCase().includes(query) ||
      prod.description.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#f5f5f6] text-[#282c3f] flex flex-col font-sans selection:bg-[#ff3f6c] selection:text-white">
      {/* Myntra Official Styled Header */}
      <Header
        userProfile={userProfile}
        onOpenOnboarding={() => setIsOnboardingOpen(true)}
        onOpenDashboard={() => {
          setSelectedProduct(null);
          setActiveView('dashboard');
        }}
        onOpenCompare={() => setIsCompareOpen(true)}
        compareCount={compareList.length}
        wishlistCount={wishlist.length}
        bagCount={totalBagItemsCount}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={(cat) => {
          setSelectedCategory(cat);
          setSelectedProduct(null);
          setActiveView('shop');
        }}
        activeView={activeView}
        setActiveView={(view) => {
          setSelectedProduct(null);
          setActiveView(view);
        }}
      />

      {/* Main Body View */}
      <main className="flex-1">
        {selectedProduct ? (
          /* Product Detail Page View */
          <ProductDetailView
            product={selectedProduct}
            userProfile={userProfile}
            onBack={() => setSelectedProduct(null)}
            onAddToBag={handleAddToBag}
            onToggleWishlist={handleToggleWishlist}
            isWishlisted={wishlist.some((item) => item.id === selectedProduct.id)}
          />
        ) : activeView === 'bag' ? (
          /* Shopping Bag Page View */
          <BagView
            bagItems={bag}
            userProfile={userProfile}
            onUpdateQuantity={handleUpdateBagQuantity}
            onRemoveItem={handleRemoveBagItem}
            onClearBag={handleClearBag}
            onContinueShopping={() => setActiveView('shop')}
          />
        ) : activeView === 'dashboard' ? (
          /* AI Shopping Dashboard & Insights Hub */
          <DashboardView
            userProfile={userProfile}
            confidenceHistory={confidenceHistory}
            wishlist={wishlist}
            recommendedProducts={SAMPLE_PRODUCTS.slice(0, 4)}
            onSelectProduct={handleSelectProduct}
            onOpenOnboarding={() => setIsOnboardingOpen(true)}
            onToggleWishlist={handleToggleWishlist}
            onToggleCompare={handleToggleCompare}
            compareIds={compareList.map((c) => c.id)}
          />
        ) : (
          /* Main Shopping Catalogue View */
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in">
            {/* Hero AI Fit Callout Banner */}
            <div className="bg-gradient-to-r from-[#282c3f] via-[#531253] to-[#ff3f6c] rounded-2xl text-white p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
              <div className="space-y-2 relative z-10 max-w-2xl">
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-extrabold text-pink-200 border border-white/20">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
                  <span>Myntra HackerRamp 2026 AI Innovation</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
                  Shop Fashion with 100% Fit & Style Confidence
                </h1>
                <p className="text-xs sm:text-sm text-pink-100 font-medium leading-relaxed">
                  Every product card displays a real mathematical AI Match Score computed using your body measurements ({userProfile.heightCm}cm height, {userProfile.chestInches}" chest, {userProfile.skinTone} skin tone). No more returns or size confusion!
                </p>
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                <button
                  onClick={() => setIsOnboardingOpen(true)}
                  className="bg-white text-[#282c3f] hover:bg-pink-50 font-extrabold text-xs px-5 py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#ff3f6c]" />
                  <span>Calibrate Fit Profile</span>
                </button>
                {compareList.length > 0 && (
                  <button
                    onClick={() => setIsCompareOpen(true)}
                    className="bg-white/20 hover:bg-white/30 text-white font-bold text-xs px-4 py-3 rounded-xl backdrop-blur-md border border-white/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                    <span>Compare ({compareList.length})</span>
                  </button>
                )}
              </div>
            </div>

            {/* Filter Bar Summary */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-2xs">
              <div>
                <h2 className="text-sm font-extrabold text-[#282c3f] uppercase tracking-wider">
                  {selectedCategory === 'All' ? 'ALL FASHION CATALOGUE' : `${selectedCategory.toUpperCase()} COLLECTION`}
                </h2>
                <p className="text-xs text-gray-500 font-medium">
                  Showing {filteredProducts.length} verified products from top brands
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold text-gray-600">
                <span className="flex items-center gap-1 bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-md border border-emerald-200">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Real Size Matrix Active
                </span>
              </div>
            </div>

            {/* Product Catalogue Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  userProfile={userProfile}
                  onSelectProduct={handleSelectProduct}
                  onToggleWishlist={handleToggleWishlist}
                  isWishlisted={wishlist.some((item) => item.id === product.id)}
                  onToggleCompare={handleToggleCompare}
                  isCompared={compareList.some((item) => item.id === product.id)}
                />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center text-gray-500 space-y-3">
                <p className="text-sm font-bold text-gray-800">No products found matching "{searchQuery}".</p>
                <p className="text-xs">Try searching for Nike, Roadster, Levis, Kurtas, or select 'All' categories.</p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Modals & Drawers */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        userProfile={userProfile}
        onSaveProfile={setUserProfile}
      />

      <CompareModal
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        compareList={compareList}
        userProfile={userProfile}
        onRemoveCompare={(id) => setCompareList((prev) => prev.filter((p) => p.id !== id))}
        onSelectProduct={handleSelectProduct}
      />

      {/* Official Myntra Footer */}
      <Footer />
    </div>
  );
}
