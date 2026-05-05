/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, RefreshCcw, Sparkles, Heart } from 'lucide-react';
import BabyCharacter from './components/BabyCharacter';
import Wardrobe from './components/Wardrobe';
import { GameState, Category } from './types';
import { COLORS } from './constants';

export default function App() {
  const [state, setState] = useState<GameState>({
    selectedItems: {
      bottoms: 'diaper',
      tops: 'onesie',
    },
    babyColor: COLORS.skin[0],
    background: COLORS.backgrounds[0],
  });

  const [showFlash, setShowFlash] = useState(false);

  const handleSelectItem = (category: Category, itemId: string | undefined) => {
    setState((prev) => ({
      ...prev,
      selectedItems: {
        ...prev.selectedItems,
        [category]: itemId,
      },
    }));
  };

  const handleReset = () => {
    setState({
      selectedItems: {
        bottoms: 'diaper',
        tops: 'onesie',
      },
      babyColor: COLORS.skin[0],
      background: COLORS.backgrounds[0],
    });
  };

  const handleCapture = () => {
    setShowFlash(true);
    setTimeout(() => setShowFlash(false), 200);
  };

  return (
    <div 
      className="min-h-screen w-full flex flex-col bg-natural-bg p-4 md:p-6 transition-all duration-700 ease-in-out font-sans overflow-hidden"
    >
      {/* Header */}
      <header className="h-20 flex justify-between items-center px-4 mb-4">
        <motion.div 
          initial={{ y: -20, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }}
        >
          <h1 className="font-serif italic text-4xl text-natural-header">
            Tiny Closet
          </h1>
          <div className="flex items-center gap-2 mt-1">
             <div className="w-2 h-2 rounded-full bg-natural-accent" />
             <span className="text-[10px] uppercase tracking-widest font-bold text-natural-header/60">Room: Nursery</span>
          </div>
        </motion.div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex flex-col items-end mr-2">
            <span className="text-[10px] uppercase tracking-widest font-bold text-natural-header/60">Active Style</span>
            <span className="text-xs font-bold text-natural-header">Natural Tones</span>
          </div>
          <div className="w-10 h-10 bg-natural-secondary rounded-full border-2 border-white shadow-sm" />
        </div>
      </header>

      {/* Photo Flash Overlay */}
      <AnimatePresence>
        {showFlash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white z-50 pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Main Game Shell */}
      <main className="flex-1 flex flex-col md:flex-row gap-6 h-[calc(100vh-200px)]">
        {/* Character Viewport (Preview Area) */}
        <div 
          className="flex-1 min-h-[400px] bg-white rounded-[40px] shadow-[0_10px_30px_rgba(139,126,116,0.1)] border border-natural-secondary relative overflow-hidden flex items-center justify-center p-8"
          style={{ background: state.background }}
        >
          <div className="w-full h-full max-w-sm flex items-center justify-center">
             <BabyCharacter skinColor={state.babyColor} items={state.selectedItems} />
          </div>
        </div>

        {/* Wardrobe Controls (Panel) */}
        <div className="w-full md:w-[450px] flex flex-col">
          <Wardrobe
            onSelectItem={handleSelectItem}
            onSetSkin={(color) => setState(prev => ({ ...prev, babyColor: color }))}
            onSetBackground={(bg) => setState(prev => ({ ...prev, background: bg }))}
            selectedItems={state.selectedItems}
            currentSkin={state.babyColor}
          />
        </div>
      </main>

      {/* Footer Actions */}
      <footer className="h-24 mt-4 flex justify-center items-center gap-4 px-4 overflow-x-auto no-scrollbar">
        <button
          onClick={handleReset}
          className="px-8 h-14 bg-natural-secondary hover:bg-natural-secondary/80 rounded-full text-natural-header font-bold text-sm transition-all active:scale-95 flex items-center gap-2 min-w-fit"
        >
          <RefreshCcw size={18} />
          Reset Look
        </button>
        <button 
          onClick={handleCapture}
          className="px-10 h-14 bg-natural-header hover:bg-natural-header/90 rounded-full text-white font-bold text-sm shadow-lg shadow-natural-header/20 transition-all active:scale-95 flex items-center gap-2 min-w-fit"
        >
          <Camera size={18} />
          Snap Photo
        </button>
        <button 
          className="px-8 h-14 bg-[#A3B18A] hover:bg-[#A3B18A]/90 rounded-full text-white font-bold text-sm shadow-lg shadow-[#A3B18A]/20 transition-all active:scale-95 flex items-center gap-2 min-w-fit"
        >
          <Heart size={18} />
          Save Outfit
        </button>
      </footer>

      {/* Global CSS for scrollbars */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}

