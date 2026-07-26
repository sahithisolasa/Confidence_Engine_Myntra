import React, { useState } from 'react';
import { X, Sparkles, Check, Ruler, Palette, User, ShoppingBag, Plus, Trash2 } from 'lucide-react';
import { UserProfile, SkinTone, ShoppingPurpose, PastPurchase } from '../types';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onSaveProfile: (profile: UserProfile) => void;
}

const SKIN_TONES: { tone: SkinTone; hex: string; desc: string }[] = [
  { tone: 'Fair', hex: '#FBE3D5', desc: 'Cool/Pinkish undertones' },
  { tone: 'Medium', hex: '#E0AC69', desc: 'Neutral/Warm undertones' },
  { tone: 'Olive', hex: '#C68642', desc: 'Golden/Greenish undertones' },
  { tone: 'Brown', hex: '#8D5524', desc: 'Rich Warm undertones' },
  { tone: 'Dark', hex: '#3C2006', desc: 'Deep Ebony undertones' }
];

const PURPOSES: ShoppingPurpose[] = ['Casual', 'Office', 'Festive', 'Workout', 'Party', 'Travel'];

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onSaveProfile,
}) => {
  const [formData, setFormData] = useState<UserProfile>({ ...userProfile });
  const [activeStep, setActiveStep] = useState<1 | 2 | 3>(1);

  // New past purchase entry state
  const [newPastItem, setNewPastItem] = useState({
    item: '',
    brand: '',
    sizeBought: '',
    fitRating: 'Perfect' as 'Tight' | 'Perfect' | 'Loose'
  });

  if (!isOpen) return null;

  const handleAddPastPurchase = () => {
    if (!newPastItem.item || !newPastItem.brand) return;
    const newEntry: PastPurchase = {
      id: `past-${Date.now()}`,
      ...newPastItem
    };
    setFormData({
      ...formData,
      pastPurchases: [...formData.pastPurchases, newEntry]
    });
    setNewPastItem({ item: '', brand: '', sizeBought: '', fitRating: 'Perfect' });
  };

  const handleRemovePastPurchase = (id: string) => {
    setFormData({
      ...formData,
      pastPurchases: formData.pastPurchases.filter((p) => p.id !== id)
    });
  };

  const handleSave = () => {
    const updated = {
      ...formData,
      isProfileComplete: true
    };
    onSaveProfile(updated);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden my-8 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-gradient-to-tr from-[#282C3F] via-[#424553] to-[#FF3F6C] p-6 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
              <Sparkles className="w-6 h-6 text-yellow-300" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold uppercase tracking-wider">Myntra AI Fit & Measurement Profile</h2>
              <p className="text-xs text-pink-100 font-medium">
                Accurate physical measurements power real non-random AI Confidence Scores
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

        {/* Step Tabs */}
        <div className="bg-gray-50 border-b border-gray-200 px-6 py-3 flex items-center justify-between text-xs font-bold text-gray-600">
          <button
            onClick={() => setActiveStep(1)}
            className={`flex items-center gap-1.5 py-1.5 px-3.5 rounded-full transition-colors cursor-pointer ${
              activeStep === 1 ? 'bg-white text-[#FF3F6C] shadow-xs border border-gray-200' : 'hover:bg-gray-100'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>1. Identity</span>
          </button>
          <button
            onClick={() => setActiveStep(2)}
            className={`flex items-center gap-1.5 py-1.5 px-3.5 rounded-full transition-colors cursor-pointer ${
              activeStep === 2 ? 'bg-white text-[#FF3F6C] shadow-xs border border-gray-200' : 'hover:bg-gray-100'
            }`}
          >
            <Ruler className="w-3.5 h-3.5" />
            <span>2. Body Measurements</span>
          </button>
          <button
            onClick={() => setActiveStep(3)}
            className={`flex items-center gap-1.5 py-1.5 px-3.5 rounded-full transition-colors cursor-pointer ${
              activeStep === 3 ? 'bg-white text-[#FF3F6C] shadow-xs border border-gray-200' : 'hover:bg-gray-100'
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
            <span>3. Skin Tone & Style</span>
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* STEP 1: IDENTITY & BASIC INFO */}
          {activeStep === 1 && (
            <div className="space-y-4 animate-in fade-in">
              <h3 className="text-sm font-bold text-[#282c3f] uppercase tracking-wider">
                Basic Demographics & Delivery Context
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Preethi Sharma"
                    className="w-full text-xs p-2.5 rounded-lg border border-gray-300 focus:border-[#ff3f6c] outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Age</label>
                  <input
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 24 })}
                    className="w-full text-xs p-2.5 rounded-lg border border-gray-300 focus:border-[#ff3f6c] outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Gender Preference</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                    className="w-full text-xs p-2.5 rounded-lg border border-gray-300 focus:border-[#ff3f6c] outline-hidden bg-white"
                  >
                    <option value="Women">Women</option>
                    <option value="Men">Men</option>
                    <option value="Unisex">Unisex</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Delivery Pincode & City</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={formData.locationPincode}
                      onChange={(e) => setFormData({ ...formData, locationPincode: e.target.value })}
                      placeholder="e.g. 560001"
                      className="w-1/2 text-xs p-2.5 rounded-lg border border-gray-300 focus:border-[#ff3f6c] outline-hidden"
                    />
                    <input
                      type="text"
                      value={formData.locationCity}
                      onChange={(e) => setFormData({ ...formData, locationCity: e.target.value })}
                      placeholder="e.g. Bangalore"
                      className="w-1/2 text-xs p-2.5 rounded-lg border border-gray-300 focus:border-[#ff3f6c] outline-hidden"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: BODY MEASUREMENTS */}
          {activeStep === 2 && (
            <div className="space-y-4 animate-in fade-in">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#282c3f] uppercase tracking-wider">
                  Precise Physical Body Measurements
                </h3>
                <span className="text-[11px] text-[#ff3f6c] font-semibold">
                  Used for Brand Size Chart Matching
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="bg-gray-50 p-3 rounded-xl border border-gray-200">
                  <label className="block text-[11px] font-bold text-gray-700 mb-1">Height (cm)</label>
                  <input
                    type="number"
                    value={formData.heightCm}
                    onChange={(e) => setFormData({ ...formData, heightCm: parseFloat(e.target.value) || 168 })}
                    className="w-full text-xs font-bold p-2 bg-white rounded-md border border-gray-300"
                  />
                  <span className="text-[10px] text-gray-500 mt-1 block">~ {Math.floor(formData.heightCm / 30.48)}' {Math.round((formData.heightCm % 30.48) / 2.54)}"</span>
                </div>

                <div className="bg-gray-50 p-3 rounded-xl border border-gray-200">
                  <label className="block text-[11px] font-bold text-gray-700 mb-1">Weight (kg)</label>
                  <input
                    type="number"
                    value={formData.weightKg}
                    onChange={(e) => setFormData({ ...formData, weightKg: parseFloat(e.target.value) || 62 })}
                    className="w-full text-xs font-bold p-2 bg-white rounded-md border border-gray-300"
                  />
                  <span className="text-[10px] text-gray-500 mt-1 block">BMI ~ {((formData.weightKg / Math.pow(formData.heightCm/100, 2))).toFixed(1)}</span>
                </div>

                <div className="bg-gray-50 p-3 rounded-xl border border-gray-200">
                  <label className="block text-[11px] font-bold text-gray-700 mb-1">Chest (Inches)</label>
                  <input
                    type="number"
                    value={formData.chestInches}
                    onChange={(e) => setFormData({ ...formData, chestInches: parseFloat(e.target.value) || 38 })}
                    className="w-full text-xs font-bold p-2 bg-white rounded-md border border-gray-300"
                  />
                  <span className="text-[10px] text-gray-500 mt-1 block">Fullest part of chest</span>
                </div>

                <div className="bg-gray-50 p-3 rounded-xl border border-gray-200">
                  <label className="block text-[11px] font-bold text-gray-700 mb-1">Waist (Inches)</label>
                  <input
                    type="number"
                    value={formData.waistInches}
                    onChange={(e) => setFormData({ ...formData, waistInches: parseFloat(e.target.value) || 30 })}
                    className="w-full text-xs font-bold p-2 bg-white rounded-md border border-gray-300"
                  />
                  <span className="text-[10px] text-gray-500 mt-1 block">Natural waistline</span>
                </div>

                <div className="bg-gray-50 p-3 rounded-xl border border-gray-200">
                  <label className="block text-[11px] font-bold text-gray-700 mb-1">Hip (Inches)</label>
                  <input
                    type="number"
                    value={formData.hipInches}
                    onChange={(e) => setFormData({ ...formData, hipInches: parseFloat(e.target.value) || 38 })}
                    className="w-full text-xs font-bold p-2 bg-white rounded-md border border-gray-300"
                  />
                  <span className="text-[10px] text-gray-500 mt-1 block">Fullest hip curve</span>
                </div>

                <div className="bg-gray-50 p-3 rounded-xl border border-gray-200">
                  <label className="block text-[11px] font-bold text-gray-700 mb-1">Shoulder Width (Inches)</label>
                  <input
                    type="number"
                    value={formData.shoulderWidthInches}
                    onChange={(e) => setFormData({ ...formData, shoulderWidthInches: parseFloat(e.target.value) || 17 })}
                    className="w-full text-xs font-bold p-2 bg-white rounded-md border border-gray-300"
                  />
                  <span className="text-[10px] text-gray-500 mt-1 block">Acromion to acromion</span>
                </div>

                <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 col-span-2 sm:col-span-1">
                  <label className="block text-[11px] font-bold text-gray-700 mb-1">Foot Length (cm)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.footLengthCm}
                    onChange={(e) => setFormData({ ...formData, footLengthCm: parseFloat(e.target.value) || 26.5 })}
                    className="w-full text-xs font-bold p-2 bg-white rounded-md border border-gray-300"
                  />
                  <span className="text-[10px] text-gray-500 mt-1 block">Heel to longest toe</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: SKIN TONE & STYLE PREFERENCES */}
          {activeStep === 3 && (
            <div className="space-y-6 animate-in fade-in">
              {/* Skin Tone Selector */}
              <div>
                <h3 className="text-xs font-bold text-[#282c3f] uppercase tracking-wider mb-2">
                  Select Skin Tone Complexion
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {SKIN_TONES.map((item) => (
                    <button
                      key={item.tone}
                      onClick={() => setFormData({ ...formData, skinTone: item.tone })}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col items-center text-center ${
                        formData.skinTone === item.tone
                          ? 'border-[#ff3f6c] bg-pink-50/50 ring-2 ring-[#ff3f6c]/30'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div
                        className="w-10 h-10 rounded-full border-2 border-white shadow-md mb-2"
                        style={{ backgroundColor: item.hex }}
                      ></div>
                      <span className="text-xs font-bold text-gray-800">{item.tone}</span>
                      <span className="text-[9px] text-gray-500 font-medium leading-tight mt-0.5">
                        {item.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Purpose & Budget */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#282c3f] uppercase mb-1">
                    Primary Shopping Purpose
                  </label>
                  <select
                    value={formData.shoppingPurpose}
                    onChange={(e) => setFormData({ ...formData, shoppingPurpose: e.target.value as any })}
                    className="w-full text-xs p-2.5 rounded-lg border border-gray-300 focus:border-[#ff3f6c] outline-hidden bg-white font-semibold"
                  >
                    {PURPOSES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#282c3f] uppercase mb-1">
                    Target Budget Range (₹)
                  </label>
                  <div className="flex gap-2 items-center">
                    <input
                      type="number"
                      value={formData.budgetMin}
                      onChange={(e) => setFormData({ ...formData, budgetMin: parseInt(e.target.value) || 500 })}
                      className="w-1/2 text-xs p-2 rounded-lg border border-gray-300"
                    />
                    <span className="text-xs text-gray-500 font-bold">to</span>
                    <input
                      type="number"
                      value={formData.budgetMax}
                      onChange={(e) => setFormData({ ...formData, budgetMax: parseInt(e.target.value) || 15000 })}
                      className="w-1/2 text-xs p-2 rounded-lg border border-gray-300"
                    />
                  </div>
                </div>
              </div>

              {/* Past Purchases History Log */}
              <div>
                <h3 className="text-xs font-bold text-[#282c3f] uppercase tracking-wider mb-2">
                  Past Successful Purchases (Improves Fit Engine)
                </h3>

                <div className="space-y-2 mb-3">
                  {formData.pastPurchases.map((purchase) => (
                    <div
                      key={purchase.id}
                      className="flex items-center justify-between p-2.5 bg-gray-50 rounded-lg border border-gray-200 text-xs"
                    >
                      <div>
                        <span className="font-bold text-gray-800">{purchase.brand}</span>{' '}
                        <span className="text-gray-600">— {purchase.item}</span>{' '}
                        <span className="bg-gray-200 px-1.5 py-0.5 rounded-xs font-bold text-[10px]">
                          Size {purchase.sizeBought}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            purchase.fitRating === 'Perfect'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {purchase.fitRating} Fit
                        </span>
                        <button
                          onClick={() => handleRemovePastPurchase(purchase.id)}
                          className="text-gray-400 hover:text-red-500 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add Purchase Form */}
                <div className="bg-pink-50/40 p-3 rounded-xl border border-pink-200 grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
                  <input
                    type="text"
                    placeholder="Brand (e.g. Levis)"
                    value={newPastItem.brand}
                    onChange={(e) => setNewPastItem({ ...newPastItem, brand: e.target.value })}
                    className="p-2 bg-white rounded-md border border-gray-300"
                  />
                  <input
                    type="text"
                    placeholder="Item (e.g. 511 Jeans)"
                    value={newPastItem.item}
                    onChange={(e) => setNewPastItem({ ...newPastItem, item: e.target.value })}
                    className="p-2 bg-white rounded-md border border-gray-300"
                  />
                  <input
                    type="text"
                    placeholder="Size (e.g. 32)"
                    value={newPastItem.sizeBought}
                    onChange={(e) => setNewPastItem({ ...newPastItem, sizeBought: e.target.value })}
                    className="p-2 bg-white rounded-md border border-gray-300"
                  />
                  <button
                    onClick={handleAddPastPurchase}
                    className="bg-[#ff3f6c] text-white font-bold py-2 px-3 rounded-md hover:bg-[#e0355c] transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Log</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="bg-gray-100 border-t border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="text-xs text-gray-500 font-medium">
            Step <span className="font-bold text-gray-800">{activeStep}</span> of 3
          </div>

          <div className="flex gap-2.5">
            {activeStep > 1 && (
              <button
                onClick={() => setActiveStep((prev) => (prev - 1) as any)}
                className="px-5 py-2.5 text-xs font-bold text-gray-700 hover:bg-gray-200 rounded-2xl transition-colors cursor-pointer uppercase tracking-wider"
              >
                Previous
              </button>
            )}

            {activeStep < 3 ? (
              <button
                onClick={() => setActiveStep((prev) => (prev + 1) as any)}
                className="px-6 py-2.5 text-xs font-bold text-white bg-[#282C3F] hover:bg-black rounded-2xl transition-colors cursor-pointer uppercase tracking-wider"
              >
                Next Step
              </button>
            ) : (
              <button
                onClick={handleSave}
                className="px-7 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-[#FF3F6C] to-[#FF809B] hover:opacity-95 rounded-2xl transition-opacity flex items-center gap-1.5 shadow-md cursor-pointer uppercase tracking-wider"
              >
                <Check className="w-4 h-4" />
                <span>Save Fit Profile</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
