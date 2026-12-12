'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  CheckCircle2,
  MapPin,
  CreditCard,
  Plane,
  Ship,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Building2,
  Smartphone,
  Copy,
  Lock,
  Download,
  Printer,
  MessageCircle,
  FileText
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CartItem } from '../types';
import { siteConfig } from '../data/siteConfig';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onOrderComplete: (orderNumber: string) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  onOrderComplete,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState('Dhaka');
  const [address, setAddress] = useState('');
  const [shippingMethod, setShippingMethod] = useState<'air' | 'sea'>('air');
  const [paymentGateway, setPaymentGateway] = useState<'bkash' | 'nagad' | 'rocket' | 'card' | 'bank'>('bkash');

  // PGW simulated inputs
  const [bkashNumber, setBkashNumber] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [pgwStage, setPgwStage] = useState<'select' | 'otp' | 'pin'>('select');
  const [isProcessing, setIsProcessing] = useState(false);

  const [confirmedOrderNo, setConfirmedOrderNo] = useState('');
  const [confirmedTrxId, setConfirmedTrxId] = useState('');

  const subtotalBdt = cart.reduce(
    (sum, item) => sum + item.product.priceBdt * item.quantity,
    0
  );
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const bdDistricts = [
    'Dhaka', 'Chittagong', 'Sylhet', 'Rajshahi', 'Khulna', 'Barisal', 'Rangpur', 'Mymensingh',
    'Gazipur', 'Narayanganj', 'Comilla', 'Bogra', 'Jessore', "Cox's Bazar", 'Kushtia', 'Dinajpur',
    'Tangail', 'Feni', 'Noakhali', 'Brahmanbaria', 'Jamalpur', 'Pabna', 'Faridpur'
  ];

  const handleSimulatePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      const newOrderNo = `COBD-${Math.floor(10000 + Math.random() * 90000)}`;
      const newTrxId = `TRX${Math.floor(10000000 + Math.random() * 90000000)}`;
      setConfirmedOrderNo(newOrderNo);
      setConfirmedTrxId(newTrxId);

      try {
        confetti({
          particleCount: 120,
          spread: 75,
          origin: { y: 0.6 }
        });
      } catch (err) {}

      setStep(3);
      onOrderComplete(newOrderNo);
    }, 1200);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-2xl shadow-2xl border border-gray-200 max-w-xl w-full p-6 relative overflow-hidden my-6"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
            <div>
              <h3 className="font-heading font-black text-lg text-gray-900">
                {step === 3 ? 'Order & Payment Confirmed!' : 'China Online BD Checkout'}
              </h3>
              <p className="text-xs text-gray-500">
                {step === 1 && 'Step 1 of 2: Delivery address & shipping method'}
                {step === 2 && 'Step 2 of 2: Secure SSLCommerz / bKash Payment Gateway'}
                {step === 3 && 'Payment verified successfully with 1688 procurement order'}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* STEP 1: Address & Route */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Customer Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tanzilur Rahman"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#de1849]/30"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Contact Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="018XXXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#de1849]/30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    District in Bangladesh *
                  </label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#de1849]/30 font-medium"
                  >
                    {bdDistricts.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Shipping Method *
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setShippingMethod('air')}
                      className={`p-2 rounded-xl text-xs font-bold border flex items-center justify-center gap-1 transition-all ${
                        shippingMethod === 'air'
                          ? 'border-[#de1849] bg-[#fdf2f4] text-[#de1849]'
                          : 'border-gray-200 text-gray-600'
                      }`}
                    >
                      <Plane className="w-3.5 h-3.5" />
                      <span>Air (7-12d)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShippingMethod('sea')}
                      className={`p-2 rounded-xl text-xs font-bold border flex items-center justify-center gap-1 transition-all ${
                        shippingMethod === 'sea'
                          ? 'border-blue-500 bg-blue-50 text-blue-600'
                          : 'border-gray-200 text-gray-600'
                      }`}
                    >
                      <Ship className="w-3.5 h-3.5" />
                      <span>Sea (25-35d)</span>
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Full Delivery Address *
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="House #, Road #, Thana, Post Code..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#de1849]/30"
                />
              </div>

              {/* Order preview */}
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 flex items-center justify-between text-xs">
                <div>
                  <span className="text-gray-500 block">Total Cartons / Items:</span>
                  <span className="font-bold text-gray-800">{totalItems} items ({cart.length} wholesale lines)</span>
                </div>
                <div className="text-right">
                  <span className="text-gray-500 block">1st Payment Due:</span>
                  <span className="text-lg font-heading font-black text-[#de1849]">
                    ৳{subtotalBdt.toLocaleString()} BDT
                  </span>
                </div>
              </div>

              <button
                type="button"
                disabled={!customerName || !phone || !address}
                onClick={() => setStep(2)}
                className="w-full py-3 bg-[#de1849] hover:bg-[#bc2444] disabled:opacity-50 text-white font-bold text-sm rounded-xl shadow-md flex items-center justify-center gap-2 transition-all"
              >
                <span>Proceed to Payment Gateway</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* STEP 2: Live Payment Gateway (SSLCommerz / bKash / Nagad) */}
          {step === 2 && (
            <form onSubmit={handleSimulatePayment} className="space-y-4">
              {/* Payment Summary */}
              <div className="p-3 bg-[#fdf2f4] rounded-xl border border-[#de1849]/20 flex items-center justify-between">
                <div>
                  <span className="text-xs text-gray-600 block">Payable Wholesale Amount:</span>
                  <span className="text-xl font-heading font-black text-[#de1849]">
                    ৳{subtotalBdt.toLocaleString()} BDT
                  </span>
                </div>
                <div className="text-right text-[11px] text-gray-500">
                  <span className="flex items-center gap-1 font-semibold text-emerald-700">
                    <Lock className="w-3 h-3" />
                    SSL 256-Bit Encrypted
                  </span>
                  <span>100% Protected Gateway</span>
                </div>
              </div>

              {/* Gateway Channel Selector */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2">
                  Choose Payment Method:
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'bkash', name: 'bKash', color: '#E2136E', badge: 'Instant' },
                    { id: 'nagad', name: 'Nagad', color: '#F7931E', badge: 'Instant' },
                    { id: 'rocket', name: 'Rocket', color: '#8C3494', badge: 'DBBL' },
                    { id: 'card', name: 'Cards', color: '#00579F', badge: 'Visa/MC' },
                  ].map((gw) => (
                    <button
                      key={gw.id}
                      type="button"
                      onClick={() => setPaymentGateway(gw.id as any)}
                      className={`p-2.5 rounded-xl border text-center transition-all ${
                        paymentGateway === gw.id
                          ? 'border-[#de1849] bg-[#fdf2f4] ring-1 ring-[#de1849]'
                          : 'border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <span className="block text-xs font-black text-gray-900">{gw.name}</span>
                      <span className="text-[10px] text-gray-500 block">{gw.badge}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Gateway Inputs */}
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3">
                {paymentGateway === 'bkash' && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#E2136E]">bKash Direct Checkout</span>
                      <span className="text-[10px] text-gray-400">Merchant Account: 01811677154</span>
                    </div>
                    <input
                      type="tel"
                      placeholder="Enter bKash Account Number (01XXXXXXXXX)"
                      value={bkashNumber}
                      onChange={(e) => setBkashNumber(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs font-mono font-semibold"
                    />
                    <input
                      type="password"
                      maxLength={5}
                      placeholder="Enter bKash PIN (Simulated Gateway)"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs font-mono text-center tracking-widest"
                    />
                  </div>
                )}

                {paymentGateway === 'nagad' && (
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-[#F7931E] block">Nagad Payment Gateway</span>
                    <input
                      type="tel"
                      placeholder="Enter Nagad Wallet Number"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs font-mono font-semibold"
                    />
                    <input
                      type="password"
                      maxLength={4}
                      placeholder="Enter 4-Digit Nagad PIN"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs font-mono text-center tracking-widest"
                    />
                  </div>
                )}

                {paymentGateway === 'card' && (
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-blue-700 block">Credit / Debit Card (Visa / Mastercard)</span>
                    <input
                      type="text"
                      placeholder="Card Number: 4111 2222 3333 4444"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs font-mono"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-center font-mono"
                      />
                      <input
                        type="password"
                        maxLength={3}
                        placeholder="CVV"
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-center font-mono"
                      />
                    </div>
                  </div>
                )}

                {paymentGateway === 'rocket' && (
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-purple-700 block">Rocket / DBBL Mobile Banking</span>
                    <input
                      type="tel"
                      placeholder="Enter Rocket Account (12 Digits)"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs font-mono"
                    />
                  </div>
                )}
              </div>

              {/* Official SSLCommerz / Payment Partners Banner */}
              <div className="rounded-lg overflow-hidden border border-gray-200">
                <img
                  src="/ssl.webp"
                  alt="Verified Payment Partners (bKash, Nagad, Visa, Mastercard)"
                  className="w-full h-auto object-contain bg-white"
                />
              </div>

              {/* Action buttons */}
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-3 border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold text-xs rounded-xl"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="flex-1 py-3 bg-[#de1849] hover:bg-[#bc2444] disabled:opacity-50 text-white font-bold text-sm rounded-xl shadow-md flex items-center justify-center gap-2 transition-all"
                >
                  {isProcessing ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>Confirm ৳{subtotalBdt.toLocaleString()} BDT Payment</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: Order Confirmation & Invoice */}
          {step === 3 && (
            <div className="py-4 flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-sm">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h4 className="text-xl font-heading font-black text-gray-900">
                  Payment Successful!
                </h4>
                <p className="text-xs text-gray-500 mt-1 max-w-sm">
                  We have received your 1st payment of <strong>৳{subtotalBdt.toLocaleString()} BDT</strong>. 1688 factory purchase order has been placed.
                </p>
              </div>

              {/* Tracking & Receipt Box */}
              <div className="p-4 bg-[#101828] text-white rounded-xl w-full max-w-md text-left space-y-2 font-mono text-xs">
                <div className="flex justify-between border-b border-gray-800 pb-1.5">
                  <span className="text-gray-400">Tracking Number:</span>
                  <span className="text-[#de1849] font-bold">{confirmedOrderNo}</span>
                </div>
                <div className="flex justify-between border-b border-gray-800 pb-1.5">
                  <span className="text-gray-400">Transaction ID:</span>
                  <span className="text-emerald-400">{confirmedTrxId}</span>
                </div>
                <div className="flex justify-between border-b border-gray-800 pb-1.5">
                  <span className="text-gray-400">Shipping Route:</span>
                  <span>{shippingMethod === 'air' ? 'Air Cargo (7-12d)' : 'Sea Freight (25-35d)'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Customer:</span>
                  <span>{customerName} ({district})</span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-2 w-full max-w-md pt-2">
                <button
                  onClick={onClose}
                  className="flex-1 py-2.5 bg-gray-900 text-white font-bold text-xs rounded-xl hover:bg-gray-800 transition-colors"
                >
                  Back to Store
                </button>
                <a
                  href={`https://wa.me/8801811677154?text=Hello%20China%20Online%20BD,%20I%20have%20paid%20order%20${confirmedOrderNo}%20via%20${paymentGateway}.%20TrxID:%20${confirmedTrxId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Receipt</span>
                </a>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
