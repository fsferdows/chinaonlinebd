'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, Send, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { siteConfig } from '../../data/siteConfig';
import { CartItem } from '../../types';
import { CartDrawer } from '../../components/CartDrawer';
import { ShippingCalculator } from '../../components/ShippingCalculator';
import { LiveTracker } from '../../components/LiveTracker';
import { ProhibitedItemsModal } from '../../components/ProhibitedItemsModal';
import { BookingService } from '../../components/BookingService';

export default function ContactPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currency, setCurrency] = useState<'BDT' | 'RMB'>('BDT');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [isProhibitedOpen, setIsProhibitedOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f9fafb]">
      <Navbar
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCalculator={() => setIsCalculatorOpen(true)}
        onOpenTracker={() => setIsTrackerOpen(true)}
        onOpenProhibited={() => setIsProhibitedOpen(true)}
        onOpenBooking={() => setIsBookingOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        currency={currency}
        setCurrency={setCurrency}
        onImportLink={() => {}}
      />

      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-2.5 text-xs text-gray-500 flex items-center gap-1.5">
          <Link href="/" className="hover:text-[#de1849]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-[#de1849] font-medium">Contact Us</span>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 py-10 w-full flex-1">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#de1849] bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
            We are here to help
          </span>
          <h1 className="text-3xl font-extrabold text-[#101828] mt-3">Contact China Online BD</h1>
          <p className="text-sm text-gray-600 mt-2">
            Have questions about product sourcing, shipping rates, or order tracking? Contact our Uttara Dhaka headquarters or live support.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm space-y-5">
              <h2 className="text-lg font-bold text-[#101828] border-b pb-3">Head Office & Contact Details</h2>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-full bg-rose-50 text-[#de1849] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-gray-500 uppercase">Dhaka Head Office</h3>
                  <p className="text-sm text-gray-800 font-medium mt-0.5">
                    House - 07, Road - 2/A, Sector - 4, Uttara, Dhaka - 1230
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-full bg-rose-50 text-[#de1849] flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-gray-500 uppercase">Direct Hotline & WhatsApp</h3>
                  <a href="tel:+8801811677154" className="text-sm text-[#de1849] font-bold mt-0.5 hover:underline block">
                    +8801811677154
                  </a>
                  <p className="text-xs text-gray-500 mt-0.5">Available 9:00 AM - 9:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-full bg-rose-50 text-[#de1849] flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-gray-500 uppercase">Official Support Email</h3>
                  <a href="mailto:info@chinaonlinebd.com" className="text-sm text-gray-800 font-medium mt-0.5 hover:text-[#de1849] block">
                    info@chinaonlinebd.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-full bg-rose-50 text-[#de1849] flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-gray-500 uppercase">Office Hours</h3>
                  <p className="text-sm text-gray-800 font-medium mt-0.5">
                    Saturday - Thursday: 10:00 AM - 8:00 PM (Friday Closed)
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm">
              <h2 className="text-lg font-bold text-[#101828] mb-1">Send us an Inquiry</h2>
              <p className="text-xs text-gray-500 mb-6">Fill out this form and our support manager will call you back within 30 minutes.</p>

              {formSubmitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 text-center">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
                  <h3 className="text-base font-bold text-emerald-800">Message Sent Successfully!</h3>
                  <p className="text-xs text-emerald-700 mt-1">
                    Thank you {name}. Our specialist will contact you on {phone} shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Md. Ashraful Alam"
                        className="w-full px-3.5 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#de1849]/30 focus:border-[#de1849]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Phone Number (bKash/WhatsApp) *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="01811677154"
                        className="w-full px-3.5 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#de1849]/30 focus:border-[#de1849]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Inquiry Topic</label>
                    <select className="w-full px-3.5 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#de1849]/30 focus:border-[#de1849]">
                      <option>1688 / Taobao Product Sourcing</option>
                      <option>Air Cargo Shipment Status</option>
                      <option>Sea Freight Booking (CBM)</option>
                      <option>Customs Duty & Clearance Question</option>
                      <option>Payment / SSLCommerz Refund Issue</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Your Message or 1688 Link *</label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Paste your product link or write details about your consignment..."
                      className="w-full px-3.5 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#de1849]/30 focus:border-[#de1849]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 bg-[#de1849] hover:bg-[#bc2444] text-white font-bold text-sm rounded-md transition-colors flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer
        onOpenCalculator={() => setIsCalculatorOpen(true)}
        onOpenTracker={() => setIsTrackerOpen(true)}
        onOpenProhibited={() => setIsProhibitedOpen(true)}
        onOpenBooking={() => setIsBookingOpen(true)}
      />

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} cart={cart} onUpdateQuantity={() => {}} onRemoveItem={() => {}} onCheckout={() => {}} />
      <ShippingCalculator isOpen={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} />
      <LiveTracker isOpen={isTrackerOpen} onClose={() => setIsTrackerOpen(false)} />
      <ProhibitedItemsModal isOpen={isProhibitedOpen} onClose={() => setIsProhibitedOpen(false)} />
      <BookingService isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
}
