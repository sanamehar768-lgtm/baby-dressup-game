/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { WardrobeItem } from './types';

export const COLORS = {
  skin: ['#FAD4C0', '#F1C27D', '#E0AC69', '#8D5524', '#C68642'],
  items: ['#D4A373', '#CCD5AE', '#E9EDC9', '#FAEDCD', '#A3B18A', '#FEFAE0', '#8B7E74'],
  backgrounds: [
    'radial-gradient(circle at 50% 50%, #FDFBF7 0%, #E7EAE0 100%)',
    'linear-gradient(to bottom, #FAEDCD 0%, #FDFBF7 100%)',
    'linear-gradient(to top, #CCD5AE 0%, #E9EDC9 100%)',
    'linear-gradient(120deg, #F8F5F2 0%, #E7EAE0 100%)',
  ],
};

export const WARDROBE_ITEMS: WardrobeItem[] = [
  // Hats
  { id: 'beanie', name: 'Beanie', category: 'hats', color: '#8B7E74' },
  { id: 'sunhat', name: 'Sun Hat', category: 'hats', color: '#D4A373' },
  { id: 'crown', name: 'Crown', category: 'hats', color: '#FAEDCD' },
  
  // Tops
  { id: 'onesie', name: 'Onesie', category: 'tops', color: '#CCD5AE' },
  { id: 'tshirt', name: 'T-Shirt', category: 'tops', color: '#D4A373' },
  { id: 'hoodie', name: 'Hoodie', category: 'tops', color: '#A3B18A' },

  // Bottoms
  { id: 'diaper', name: 'Diaper', category: 'bottoms', color: '#FFFFFF' },
  { id: 'shorts', name: 'Shorts', category: 'bottoms', color: '#E9EDC9' },
  { id: 'skirt', name: 'Skirt', category: 'bottoms', color: '#FAEDCD' },

  // Shoes
  { id: 'socks', name: 'Socks', category: 'shoes', color: '#E7EAE0' },
  { id: 'booties', name: 'Booties', category: 'shoes', color: '#8B7E74' },

  // Accessories
  { id: 'pacifier', name: 'Pacifier', category: 'accessories', color: '#D4A373' },
  { id: 'glasses', name: 'Glasses', category: 'accessories', color: '#5D5C55' },
  { id: 'toy', name: 'Toy Bear', category: 'accessories', color: '#8B7E74' },
];
