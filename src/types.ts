/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Category = 'hats' | 'tops' | 'bottoms' | 'shoes' | 'accessories';

export interface WardrobeItem {
  id: string;
  name: string;
  category: Category;
  color: string;
  // If we had external assets, we'd use icons or images,
  // but since we're using SVGs, we'll use IDs to render specific components.
}

export interface GameState {
  selectedItems: Partial<Record<Category, string>>;
  babyColor: string;
  background: string;
}
