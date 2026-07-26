import React, { useState } from 'react';
import { ShoppingBag, Trash2, Plus, Minus, ArrowLeft, ShieldCheck, Check, Tag, Truck, CreditCard, Sparkles, MapPin, X, ChevronRight, CheckCircle2 } from 'lucide-react';
import { BagItem, UserProfile } from '../types';

interface BagViewProps {
  bagItems: BagItem[];
  userProfile: UserProfile;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearBag: () => void;
  onContinueShopping: () => void;
}

export const BagView: React.FC<BagViewProps> = ({
  bagItems,
  userProfile,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
  onContinueShopping,
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>('MYNTRA15');
  const [couponError, setCouponError] = useState('');
  
  // Checkout Modal State
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [orderPlacedSuccess, setOrderPlacedSuccess] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState('');

  // Calculations
  const totalMRP = bagItems.reduce((acc, item) => acc + item.product.originalPrice * item.quantity, 0);
  const productDiscount = bagItems.reduce(
    (acc, item) => acc + (item.product.originalPrice - item.product.price) * item.quantity,
    0
  );
  const priceAfterProductDiscount = totalMRP - productDiscount;

  // Coupon discount logic
  let couponDiscount = 0;
  if (appliedCoupon === 'MYNTRA15') {
    couponDiscount = Math.round(priceAfterProductDiscount * 0.15);
  } else if (appliedCoupon === 'CONFIDENCE20') {
    couponDiscount = Math.round(priceAfterProductDiscount * 0.20);
  }

  const deliveryFee = priceAfterProductDiscount > 999 ? 0 : 99;
  const totalAmount = Math.max(0, priceAfterProductDiscount - couponDiscount + deliveryFee);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const code = couponCode.trim().toUpperCase();
    if (code === 'MYNTRA15' || code === 'CONFIDENCE20' || code === 'MYNTRAAI15') {
      setAppliedCoupon(code === 'CONFIDENCE20' ? 'CONFIDENCE20' : 'MYNTRA15');
      setCouponCode('');
    } else {
      setCouponError('Invalid coupon code. Try MYNTRA15 or CONFIDENCE20');
    }
  };

  const handlePlaceOrder = () => {
    const orderId = `MYN-ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    setPlacedOrderId(orderId);
    setOrderPlacedSuccess(true);
  };

  const handleOrderSuccessDone = () => {
    onClearBag();
    setIsCheckoutOpen(false);
    setOrderPlacedSuccess(false);
    onContinueShopping();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8 animate-in fade-in">
      {/* Top Header & Breadcrumb */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <button
            onClick={onContinueShopping}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer text-gray-700"
            title="Continue Shopping"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-black text-[#282C3F] uppercase tracking-wider flex items-center gap-2">
              <span>SHOPPING BAG</span>
              <span className="text-xs font-bold bg-pink-100 text-[#FF3F6C] px-2.5 py-0.5 rounded-full">
                {bagItems.reduce((acc, item) => acc + item.quantity, 0)} ITEMS
              </span>
            </h1>
            <p className="text-xs text-gray-500 font-medium">
              Deliver to: <strong className="text-gray-800">{userProfile.name}</strong> • {userProfile.locationCity} ({userProfile.locationPincode || '560001'})
            </p>
          </div>
        </div>

        {bagItems.length > 0 && (
          <button
            onClick={onClearBag}
            className="text-xs font-bold text-gray-500 hover:text-red-600 transition-colors cursor-pointer flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Empty Bag</span>
          </button>
        )}
      </div>

      {bagItems.length === 0 ? (
        /* Empty Bag View */
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-12 text-center space-y-5 max-w-md mx-auto my-12">
          <div className="w-20 h-20 mx-auto rounded-full bg-pink-50 flex items-center justify-center text-[#FF3F6C]">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <div>
            <h3 className="text-lg font-black text-[#282C3F] uppercase">Your Shopping Bag is Empty</h3>
            <p className="text-xs text-gray-500 font-medium mt-1">
              Explore AI Confidence recommendations and add items to your cart!
            </p>
          </div>
          <button
            onClick={onContinueShopping}
            className="w-full bg-gradient-to-tr from-[#FF3F6C] to-[#FF809B] text-white py-3.5 px-6 rounded-2xl font-extrabold text-xs uppercase tracking-widest hover:opacity-95 transition-opacity shadow-md cursor-pointer"
          >
            START SHOPPING NOW
          </button>
        </div>
      ) : (
        /* Bag Layout with Left Items & Right Summary */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Bag Items List (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Offer Banner */}
            <div className="bg-gradient-to-r from-pink-50 to-orange-50 border border-pink-200/80 p-4 rounded-2xl flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-gray-800">
                <Tag className="w-4 h-4 text-[#FF3F6C] flex-shrink-0" />
                <span>
                  Extra <strong>15% Instant Discount</strong> with AI promo code <strong>MYNTRA15</strong>
                </span>
              </div>
              {appliedCoupon === 'MYNTRA15' && (
                <span className="text-[10px] bg-emerald-600 text-white font-extrabold px-2 py-0.5 rounded-full uppercase">
                  Applied
                </span>
              )}
            </div>

            {/* Bag Item Cards */}
            <div className="space-y-3">
              {bagItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-4 sm:p-5 flex gap-4 relative"
                >
                  {/* Item Image */}
                  <div className="w-24 sm:w-28 aspect-3/4 rounded-2xl overflow-hidden bg-gray-100 border border-gray-200 flex-shrink-0">
                    <img
                      src={
                        item.product.imagesByColor?.[item.color]?.[0] || item.product.images[0]
                      }
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Item Details */}
                  <div className="flex-1 space-y-2 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-xs font-black text-[#282C3F] uppercase tracking-wider block">
                            {item.product.brand}
                          </span>
                          <h4 className="text-xs text-gray-700 font-medium line-clamp-1">{item.product.name}</h4>
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-gray-400 hover:text-red-600 transition-colors p-1 cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Selected Size & Color Pill */}
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[11px] bg-gray-100 text-gray-800 font-bold px-2.5 py-0.5 rounded-lg border border-gray-200">
                          Size: {item.size}
                        </span>
                        <span className="text-[11px] bg-gray-100 text-gray-800 font-bold px-2.5 py-0.5 rounded-lg border border-gray-200 flex items-center gap-1">
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-gray-300"
                            style={{
                              backgroundColor:
                                item.product.availableColors.find((c) => c.name === item.color)?.hex || '#000'
                            }}
                          ></span>
                          <span>{item.color}</span>
                        </span>
                      </div>
                    </div>

                    {/* Price & Quantity Controls */}
                    <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                      {/* Price */}
                      <div className="flex items-baseline gap-2">
                        <span className="text-base font-black text-[#282C3F]">
                          ₹{(item.product.price * item.quantity).toLocaleString()}
                        </span>
                        <span className="text-xs text-gray-400 line-through">
                          ₹{(item.product.originalPrice * item.quantity).toLocaleString()}
                        </span>
                        <span className="text-xs font-bold text-orange-600">
                          ({item.product.discountPct}% OFF)
                        </span>
                      </div>

                      {/* Quantity Spinner */}
                      <div className="flex items-center border border-gray-300 rounded-xl bg-gray-50 overflow-hidden text-xs font-bold">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="px-2.5 py-1 text-gray-700 hover:bg-gray-200 transition-colors cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 py-1 bg-white text-gray-900 border-x border-gray-200 font-black">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="px-2.5 py-1 text-gray-700 hover:bg-gray-200 transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Delivery Assurance */}
            <div className="bg-emerald-50/60 border border-emerald-200 p-4 rounded-2xl flex items-center gap-3 text-xs text-emerald-900 font-medium">
              <Truck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <div>
                <span className="font-bold block text-emerald-950">Express Delivery Guaranteed</span>
                <span className="text-[11px] text-emerald-800">
                  Estimated arrival by {new Date(Date.now() + 2 * 86400000).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Price Details & Coupons (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            {/* Coupon Box */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-5 space-y-3">
              <h3 className="text-xs font-black text-[#282C3F] uppercase tracking-wider flex items-center gap-1.5">
                <Tag className="w-4 h-4 text-[#FF3F6C]" />
                <span>COUPONS & OFFERS</span>
              </h3>

              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter Coupon Code"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 text-xs p-2.5 uppercase font-bold rounded-xl border border-gray-300 focus:border-[#FF3F6C] outline-hidden"
                />
                <button
                  type="submit"
                  className="bg-[#282C3F] hover:bg-black text-white text-xs font-extrabold px-4 py-2.5 rounded-xl uppercase tracking-wider cursor-pointer"
                >
                  APPLY
                </button>
              </form>

              {couponError && <p className="text-[10px] font-bold text-rose-600">{couponError}</p>}

              {appliedCoupon && (
                <div className="flex items-center justify-between text-xs bg-emerald-50 border border-emerald-200 p-2.5 rounded-xl text-emerald-900">
                  <span>Coupon <strong>{appliedCoupon}</strong> Applied (-₹{couponDiscount.toLocaleString()})</span>
                  <button
                    onClick={() => setAppliedCoupon(null)}
                    className="text-emerald-700 hover:text-red-600 font-bold text-[10px] cursor-pointer"
                  >
                    REMOVE
                  </button>
                </div>
              )}
            </div>

            {/* Price Summary Breakdown */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-6 space-y-4">
              <h3 className="text-xs font-black text-[#282C3F] uppercase tracking-wider pb-3 border-b border-gray-100">
                PRICE DETAILS ({bagItems.reduce((acc, item) => acc + item.quantity, 0)} Items)
              </h3>

              <div className="space-y-2.5 text-xs text-gray-700 font-medium">
                <div className="flex items-center justify-between">
                  <span>Total MRP</span>
                  <span>₹{totalMRP.toLocaleString()}</span>
                </div>

                <div className="flex items-center justify-between text-emerald-700 font-semibold">
                  <span>Discount on MRP</span>
                  <span>-₹{productDiscount.toLocaleString()}</span>
                </div>

                {appliedCoupon && (
                  <div className="flex items-center justify-between text-emerald-700 font-semibold">
                    <span>Coupon Discount ({appliedCoupon})</span>
                    <span>-₹{couponDiscount.toLocaleString()}</span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span>Convenience / Delivery Fee</span>
                  {deliveryFee === 0 ? (
                    <span className="text-emerald-700 font-bold uppercase text-[11px]">FREE</span>
                  ) : (
                    <span>₹{deliveryFee}</span>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-gray-200 flex items-center justify-between text-sm font-black text-[#282C3F]">
                <span>TOTAL AMOUNT</span>
                <span className="text-lg text-[#FF3F6C]">₹{totalAmount.toLocaleString()}</span>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={() => setIsCheckoutOpen(true)}
                className="w-full bg-gradient-to-tr from-[#FF3F6C] to-[#FF809B] hover:opacity-95 text-white py-4 px-6 rounded-2xl font-extrabold text-xs uppercase tracking-widest shadow-lg shadow-[#FF3F6C]/20 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span>PLACE ORDER</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-gray-500 font-bold uppercase tracking-wider pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>100% Safe & Secure Payments</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CHECKOUT MODAL */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden my-8 flex flex-col">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#282C3F] to-[#FF3F6C] p-5 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-6 h-6 text-emerald-400" />
                <h3 className="font-extrabold text-base uppercase tracking-wider">
                  {orderPlacedSuccess ? 'ORDER CONFIRMED!' : 'MYNTRA CHECKOUT'}
                </h3>
              </div>
              <button
                onClick={() => setIsCheckoutOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6 overflow-y-auto max-h-[80vh]">
              {orderPlacedSuccess ? (
                /* Order Placed Confirmation Screen */
                <div className="text-center space-y-5 py-4">
                  <div className="w-20 h-20 mx-auto rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 animate-bounce">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>

                  <div>
                    <span className="text-xs bg-emerald-100 text-emerald-800 font-black px-3 py-1 rounded-full uppercase tracking-widest">
                      Payment Received • Order # {placedOrderId}
                    </span>
                    <h3 className="text-xl font-black text-[#282C3F] uppercase mt-2">
                      Thank You, {userProfile.name}!
                    </h3>
                    <p className="text-xs text-gray-600 font-medium mt-1">
                      Your order has been placed successfully and is being packed. Express delivery scheduled for {userProfile.locationCity}.
                    </p>
                  </div>

                  <div className="bg-gray-50 border border-gray-200 p-4 rounded-2xl text-left text-xs space-y-2">
                    <div className="flex items-center justify-between font-bold text-gray-800">
                      <span>Total Paid</span>
                      <span className="text-[#FF3F6C] font-black text-sm">₹{totalAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between text-gray-600">
                      <span>Payment Mode</span>
                      <span className="uppercase font-extrabold">{paymentMethod}</span>
                    </div>
                    <div className="flex items-center justify-between text-gray-600">
                      <span>Delivery Address</span>
                      <span>{userProfile.locationCity} - {userProfile.locationPincode || '560001'}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleOrderSuccessDone}
                    className="w-full bg-[#282C3F] hover:bg-black text-white py-3.5 px-6 rounded-2xl font-extrabold text-xs uppercase tracking-widest transition-colors cursor-pointer"
                  >
                    RETURN TO CATALOGUE
                  </button>
                </div>
              ) : (
                /* Checkout Details Form */
                <>
                  {/* Delivery Address Review */}
                  <div className="bg-pink-50/50 border border-pink-200 p-4 rounded-2xl space-y-1.5 text-xs">
                    <div className="flex items-center justify-between font-extrabold text-gray-900">
                      <span className="flex items-center gap-1.5 text-[#FF3F6C]">
                        <MapPin className="w-4 h-4" />
                        DELIVERY ADDRESS
                      </span>
                      <span className="text-[10px] bg-pink-100 text-[#FF3F6C] px-2 py-0.5 rounded-full uppercase">
                        Default
                      </span>
                    </div>
                    <p className="font-bold text-gray-800">{userProfile.name}</p>
                    <p className="text-gray-600">
                      #42, Sector 4, {userProfile.locationCity}, India - {userProfile.locationPincode || '560001'}
                    </p>
                  </div>

                  {/* Payment Method Selection */}
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-[#282C3F] uppercase tracking-wider block">
                      SELECT PAYMENT METHOD
                    </label>

                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('upi')}
                        className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between cursor-pointer transition-all ${
                          paymentMethod === 'upi'
                            ? 'border-[#FF3F6C] bg-pink-50/60 ring-2 ring-[#FF3F6C]/20'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Sparkles className="w-5 h-5 text-purple-600" />
                          <div>
                            <span className="text-xs font-black text-gray-800 block">UPI Instant Payment (GPay / PhonePe / Paytm)</span>
                            <span className="text-[10px] text-gray-500 font-medium">Fastest processing & instant refund guarantee</span>
                          </div>
                        </div>
                        {paymentMethod === 'upi' && <Check className="w-4 h-4 text-[#FF3F6C]" />}
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod('card')}
                        className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between cursor-pointer transition-all ${
                          paymentMethod === 'card'
                            ? 'border-[#FF3F6C] bg-pink-50/60 ring-2 ring-[#FF3F6C]/20'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <CreditCard className="w-5 h-5 text-sky-600" />
                          <div>
                            <span className="text-xs font-black text-gray-800 block">Credit / Debit Card</span>
                            <span className="text-[10px] text-gray-500 font-medium">Visa, Mastercard, RuPay, Amex</span>
                          </div>
                        </div>
                        {paymentMethod === 'card' && <Check className="w-4 h-4 text-[#FF3F6C]" />}
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod('cod')}
                        className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between cursor-pointer transition-all ${
                          paymentMethod === 'cod'
                            ? 'border-[#FF3F6C] bg-pink-50/60 ring-2 ring-[#FF3F6C]/20'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Truck className="w-5 h-5 text-emerald-600" />
                          <div>
                            <span className="text-xs font-black text-gray-800 block">Cash On Delivery (COD)</span>
                            <span className="text-[10px] text-gray-500 font-medium">Pay cash/UPI at doorstep</span>
                          </div>
                        </div>
                        {paymentMethod === 'cod' && <Check className="w-4 h-4 text-[#FF3F6C]" />}
                      </button>
                    </div>
                  </div>

                  {/* Order Total Overview */}
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-gray-500 font-semibold block">Total Payable Amount</span>
                      <span className="text-lg font-black text-[#FF3F6C]">₹{totalAmount.toLocaleString()}</span>
                    </div>
                    <button
                      onClick={handlePlaceOrder}
                      className="bg-gradient-to-tr from-[#FF3F6C] to-[#FF809B] text-white py-3 px-6 rounded-xl font-black text-xs uppercase tracking-widest shadow-md hover:opacity-95 cursor-pointer"
                    >
                      PAY & CONFIRM
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
