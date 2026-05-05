/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import React from 'react';
import { Category } from '../types';

interface BabyCharacterProps {
  skinColor: string;
  items: Partial<Record<Category, string>>;
}

export default function BabyCharacter({ skinColor, items }: BabyCharacterProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-8">
      <motion.svg
        viewBox="0 0 200 300"
        className="w-full h-full max-h-[600px] drop-shadow-2xl"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Shadow */}
        <ellipse cx="100" cy="280" rx="60" ry="15" fill="black" opacity="0.1" />

        {/* Legs */}
        <rect x="75" y="240" width="20" height="30" rx="10" fill={skinColor} />
        <rect x="105" y="240" width="20" height="30" rx="10" fill={skinColor} />

        {/* Feet/Shoes */}
        {items.shoes === 'socks' && (
          <>
            <rect x="73" y="260" width="24" height="15" rx="7" fill="white" />
            <rect x="103" y="260" width="24" height="15" rx="7" fill="white" />
          </>
        )}
        {items.shoes === 'booties' && (
          <>
            <rect x="70" y="255" width="30" height="20" rx="10" fill="#FFADAD" />
            <rect x="100" y="255" width="30" height="20" rx="10" fill="#FFADAD" />
          </>
        )}

        {/* Body */}
        <rect x="60" y="160" width="80" height="90" rx="40" fill={skinColor} />

        {/* Arms */}
        <motion.rect
          x="40" y="170" width="30" height="15" rx="7.5"
          fill={skinColor}
          animate={{ rotate: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          style={{ originX: '70px', originY: '177px' }}
        />
        <motion.rect
          x="130" y="170" width="30" height="15" rx="7.5"
          fill={skinColor}
          animate={{ rotate: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          style={{ originX: '130px', originY: '177px' }}
        />

        {/* Head */}
        <circle cx="100" cy="120" r="55" fill={skinColor} />

        {/* Face */}
        {/* Blush */}
        <circle cx="70" cy="135" r="8" fill="#FFB6C1" opacity="0.4" />
        <circle cx="130" cy="135" r="8" fill="#FFB6C1" opacity="0.4" />

        {/* Eyes */}
        <motion.g
          animate={{ scaleY: [1, 0.1, 1] }}
          transition={{ repeat: Infinity, duration: 4, times: [0, 0.05, 0.1] }}
          style={{ originX: '100px', originY: '125px' }}
        >
          <circle cx="80" cy="125" r="5" fill="#1a1a1a" />
          <circle cx="120" cy="125" r="5" fill="#1a1a1a" />
          <circle cx="82" cy="122" r="2" fill="white" />
          <circle cx="122" cy="122" r="2" fill="white" />
        </motion.g>

        {/* Mouth */}
        <path d="M 85 145 Q 100 155 115 145" stroke="#1a1a1a" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* CLOTHING LAYERS */}

        {/* Bottoms */}
        {items.bottoms === 'diaper' && (
          <path d="M 60 210 Q 100 260 140 210 L 140 250 L 60 250 Z" fill="white" />
        )}
        {items.bottoms === 'shorts' && (
          <rect x="60" y="210" width="80" height="40" rx="10" fill="#9BFBC0" />
        )}
        {items.bottoms === 'skirt' && (
          <path d="M 60 210 L 40 260 L 160 260 L 140 210 Z" fill="#FFC6FF" />
        )}

        {/* Tops */}
        {items.tops === 'onesie' && (
          <path d="M 60 160 L 140 160 L 140 250 Q 100 270 60 250 Z" fill="#A0C4FF" />
        )}
        {items.tops === 'tshirt' && (
          <g>
            <rect x="60" y="160" width="80" height="60" rx="5" fill="#CAFFBF" />
            <rect x="45" y="160" width="110" height="25" rx="5" fill="#CAFFBF" />
          </g>
        )}
        {items.tops === 'hoodie' && (
          <g>
            <rect x="60" y="160" width="80" height="70" rx="10" fill="#BDB2FF" />
            <circle cx="100" cy="140" r="45" fill="#BDB2FF" opacity="0.3" />
            <rect x="80" y="210" width="40" height="20" rx="10" fill="rgba(0,0,0,0.1)" />
          </g>
        )}

        {/* Accessories */}
        {items.accessories === 'pacifier' && (
          <g>
             <circle cx="100" cy="150" r="10" fill="#A0C4FF" />
             <path d="M 95 150 Q 100 160 105 150" stroke="white" strokeWidth="2" fill="none" />
          </g>
        )}
        {items.accessories === 'glasses' && (
          <g>
            <circle cx="80" cy="125" r="12" stroke="#1a1a1a" strokeWidth="3" fill="none" />
            <circle cx="120" cy="125" r="12" stroke="#1a1a1a" strokeWidth="3" fill="none" />
            <line x1="92" y1="125" x2="108" y2="125" stroke="#1a1a1a" strokeWidth="3" />
          </g>
        )}

        {/* Hats */}
        {items.hats === 'beanie' && (
          <path d="M 45 120 Q 100 20 155 120 Z" fill="#FFADAD" />
        )}
        {items.hats === 'sunhat' && (
          <g>
            <ellipse cx="100" cy="100" rx="80" ry="30" fill="#FFD6A5" />
            <path d="M 55 100 Q 100 30 145 100" fill="#FFD6A5" />
          </g>
        )}
        {items.hats === 'crown' && (
          <path d="M 60 100 L 70 60 L 90 85 L 100 50 L 110 85 L 130 60 L 140 100 Z" fill="#FDFFB6" stroke="#DAA520" strokeWidth="2" />
        )}

      </motion.svg>
    </div>
  );
}
