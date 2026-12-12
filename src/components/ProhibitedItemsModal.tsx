'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Search, AlertOctagon, X, Ban, AlertTriangle, FileText } from 'lucide-react';
import { prohibitedItemsList } from '../data/prohibitedItems';

interface ProhibitedItemsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProhibitedItemsModal: React.FC<ProhibitedItemsModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [search, setSearch] = useState('');

  if (!isOpen) return null;

  const filteredItems = prohibitedItemsList.filter(
    (item) =>
      item.nameEn.toLowerCase().includes(search.toLowerCase()) ||
      item.nameBn.includes(search) ||
      item.reason.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-2xl w-full p-6 relative overflow-hidden my-6"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-red-50 text-china-red rounded-xl">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-black text-lg text-slate-900">
                  Customs Prohibited & Restricted Items
                </h3>
                <p className="text-xs text-slate-500">
                  Bangladesh Customs & Aviation Authority Banned Import List (আমদানি নিষিদ্ধ তালিকা)
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search Box */}
          <div className="relative mb-4">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search prohibited item (e.g. Drone, lighter, cream, weapon)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20"
            />
          </div>

          {/* List of items */}
          <div className="max-h-96 overflow-y-auto space-y-2.5 pr-1">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="p-3 bg-red-50/50 border border-red-100 rounded-xl flex items-start gap-3"
              >
                <div className="p-2 bg-red-100 text-china-red rounded-lg shrink-0 mt-0.5">
                  <Ban className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-bold text-slate-900">
                      {item.nameEn}
                    </h4>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-red-200/80 text-china-darkred shrink-0">
                      {item.category.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-china-red mt-0.5">
                    {item.nameBn}
                  </p>
                  <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                    {item.reason}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Warning Footer */}
          <div className="mt-4 p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-[11px] leading-tight">
              <strong>Notice:</strong> Shipping banned items may result in customs confiscation, legal penalty, or airport detention. For questions on sensitive products, contact our support team.
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
