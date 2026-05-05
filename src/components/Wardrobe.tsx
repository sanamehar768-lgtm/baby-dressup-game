/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { Shirt, Footprints, Baby, GraduationCap, Package, Palette, Image } from 'lucide-react';
import React, { useState } from 'react';
import { Category, WardrobeItem } from '../types';
import { WARDROBE_ITEMS, COLORS } from '../constants';

interface WardrobeProps {
  onSelectItem: (category: Category, itemId: string | undefined) => void;
  onSetSkin: (color: string) => void;
  onSetBackground: (bg: string) => void;
  selectedItems: Partial<Record<Category, string>>;
  currentSkin: string;
}

const CATEGORIES: { id: Category; name: string; icon: any }[] = [
  { id: 'hats', name: 'Hats', icon: GraduationCap },
  { id: 'tops', name: 'Tops', icon: Shirt },
  { id: 'bottoms', name: 'Bottoms', icon: Baby },
  { id: 'shoes', name: 'Shoes', icon: Footprints },
  { id: 'accessories', name: 'Items', icon: Package },
];

export default function Wardrobe({ onSelectItem, onSetSkin, onSetBackground, selectedItems, currentSkin }: WardrobeProps) {
  const [activeTab, setActiveTab] = useState<Category | 'style'>('tops');

  return (
    <div className="flex flex-col h-full bg-white rounded-[40px] shadow-[0_10px_30px_rgba(139,126,116,0.1)] overflow-hidden border border-natural-secondary">
      {/* Category Tabs */}
      <div className="flex bg-natural-secondary p-2 gap-1 overflow-x-auto no-scrollbar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveTab(cat.id)}
            className={`flex-1 flex flex-col items-center justify-center p-3 rounded-[24px] transition-all min-w-[70px] ${
              activeTab === cat.id ? 'bg-natural-accent shadow-sm text-white' : 'text-natural-header/60 hover:text-natural-header'
            }`}
          >
            <cat.icon size={20} />
            <span className="text-[9px] font-bold mt-1 uppercase tracking-wider">{cat.name}</span>
          </button>
        ))}
        <button
          onClick={() => setActiveTab('style')}
          className={`flex-1 flex flex-col items-center justify-center p-3 rounded-[24px] transition-all min-w-[70px] ${
            activeTab === 'style' ? 'bg-natural-accent shadow-sm text-white' : 'text-natural-header/60 hover:text-natural-header'
          }`}
        >
          <Palette size={20} />
          <span className="text-[9px] font-bold mt-1 uppercase tracking-wider">Style</span>
        </button>
      </div>

      {/* Item Selection Area */}
      <div className="flex-1 overflow-y-auto p-6 scrollbar-hide bg-natural-paper">
        <AnimatePresence mode="wait">
          {activeTab === 'style' ? (
            <motion.div
              key="style"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-xs font-bold text-natural-header/40 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Palette size={12} /> Skin Tone
                </h3>
                <div className="grid grid-cols-5 gap-3">
                  {COLORS.skin.map((color) => (
                    <button
                      key={color}
                      onClick={() => onSetSkin(color)}
                      className={`w-10 h-10 rounded-full border-4 transition-transform active:scale-95 ${
                        currentSkin === color ? 'border-natural-accent scale-110' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold text-natural-header/40 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Image size={12} /> Environment
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {COLORS.backgrounds.map((bg, idx) => (
                    <button
                      key={idx}
                      onClick={() => onSetBackground(bg)}
                      className="h-20 rounded-2xl border-4 border-white shadow-sm hover:border-natural-accent/20 transition-all overflow-hidden"
                      style={{ background: bg }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-2 gap-4"
            >
              {/* None option */}
              <button
                onClick={() => onSelectItem(activeTab as Category, undefined)}
                className={`flex flex-col items-center justify-center aspect-square rounded-[20px] border-2 transition-all ${
                  !selectedItems[activeTab as Category] ? 'border-natural-accent bg-white shadow-md' : 'border-natural-secondary bg-natural-bg/50'
                }`}
              >
                <div className="w-8 h-8 rounded-full border-2 border-dashed border-natural-header/20 flex items-center justify-center mb-2">
                   <div className="w-4 h-[2px] bg-natural-header/20 rotate-45" />
                </div>
                <span className="text-natural-header/40 font-bold text-[10px] uppercase tracking-widest">Clear</span>
              </button>

              {WARDROBE_ITEMS.filter((item) => item.category === activeTab).map((item) => (
                <button
                  key={item.id}
                  onClick={() => onSelectItem(item.category, item.id)}
                  className={`flex flex-col items-center justify-center aspect-square rounded-[20px] border-2 p-2 transition-all ${
                    selectedItems[item.category] === item.id ? 'border-natural-accent bg-white shadow-md' : 'border-natural-secondary bg-natural-bg/50 hover:bg-white'
                  }`}
                >
                  <div 
                    className="w-14 h-14 rounded-full mb-2 flex items-center justify-center shadow-inner brightness-105"
                    style={{ backgroundColor: item.color }}
                  >
                     <div className="w-4 h-4 rounded-full bg-white/30" />
                  </div>
                  <span className="text-[10px] font-bold text-natural-header truncate w-full text-center uppercase tracking-wider">{item.name}</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
