'use client';

import React from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  Plane,
  Ship,
  Sparkles,
  ExternalLink,
  Facebook,
  Youtube
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface FooterProps {
  onOpenCalculator: () => void;
  onOpenTracker: () => void;
  onOpenProhibited: () => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenCalculator,
  onOpenTracker,
  onOpenProhibited,
  onOpenBooking,
}) => {
  return (
    <footer className="bg-[#101828] text-slate-300 border-t border-slate-900 pt-14 pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Top Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          {/* Col 1: About & Authentic Logo */}
          <div className="space-y-4">
            <a href="/" className="flex items-center">
              <img
                src="/logo/logo-1.svg"
                alt="China Online BD"
                className="h-10 w-auto object-contain brightness-110"
              />
            </a>
            <p className="text-xs text-slate-400 leading-relaxed">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={siteConfig.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-[#de1849] text-slate-400 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Facebook Page"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-[#de1849] text-slate-400 hover:text-white flex items-center justify-center transition-colors"
                aria-label="YouTube Channel"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Services & Quick Tools */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider">
              Customer Services
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={onOpenCalculator} className="hover:text-[#de1849] transition-colors">
                  Air & Sea Rate Calculator
                </button>
              </li>
              <li>
                <button onClick={onOpenTracker} className="hover:text-[#de1849] transition-colors">
                  Flight & Parcel Tracking
                </button>
              </li>
              <li>
                <button onClick={onOpenBooking} className="hover:text-[#de1849] transition-colors">
                  China Warehouse Self-Shipping
                </button>
              </li>
              <li>
                <button onClick={onOpenProhibited} className="hover:text-red-400 transition-colors">
                  Customs Prohibited Items List
                </button>
              </li>
              <li>
                <a href="#catalog" className="hover:text-[#de1849] transition-colors">
                  1688 Factory Wholesale Directory
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Logistics Warehouses */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider">
              Offices & Hubs
            </h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div>
                <strong className="text-slate-200 block">Dhaka Head Office:</strong>
                <span>{siteConfig.offices.dhakaHeadquarters.address}</span>
              </div>
              <div>
                <strong className="text-slate-200 block">Guangzhou Airport Hub:</strong>
                <span>{siteConfig.offices.guangzhouWarehouse.addressEn}</span>
              </div>
              <div>
                <strong className="text-slate-200 block">Yiwu Port Hub:</strong>
                <span>{siteConfig.offices.yiwuWarehouse.addressEn}</span>
              </div>
            </div>
          </div>

          {/* Col 4: Contact & Payment Partners */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider">
              Direct Contact
            </h4>
            <div className="space-y-2 text-xs">
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center gap-2 text-[#de1849] hover:text-red-400 font-bold text-sm"
              >
                <Phone className="w-4 h-4" />
                <span>{siteConfig.phone}</span>
              </a>
              <p className="flex items-center gap-2 text-slate-400">
                <Clock className="w-4 h-4 text-slate-500" />
                <span>{siteConfig.offices.dhakaHeadquarters.hours}</span>
              </p>
              <p className="flex items-center gap-2 text-slate-400">
                <Mail className="w-4 h-4 text-slate-500" />
                <span>{siteConfig.email}</span>
              </p>
            </div>

            {/* Official SSLCommerz / Payment Partners WebP Banner */}
            <div className="pt-2">
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block mb-1.5">
                Verified Payment Partners
              </span>
              <div className="rounded-lg overflow-hidden border border-slate-800 bg-white/95 p-1">
                <img
                  src="/ssl.webp"
                  alt="bKash, Nagad, Visa, Mastercard, DBBL Payment Partners"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} China Online BD. All rights reserved. Wholesale buy from China & 1688 in Bangladesh.
          </p>
          <div className="flex items-center gap-4">
            <a href="/privacy-policy" className="hover:text-slate-400">Privacy Policy</a>
            <span>•</span>
            <a href="/return-refund" className="hover:text-slate-400">Return & Refund</a>
            <span>•</span>
            <a href="/cancellation-policy" className="hover:text-slate-400">Cancellation Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
