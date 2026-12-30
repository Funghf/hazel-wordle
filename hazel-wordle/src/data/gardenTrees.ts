import { WORDS_PER_LEVEL } from './discoveries';

export const WORDS_PER_TREE = 18;
export const GARDEN_TREE_COUNT = 5;

export interface GardenTreeDefinition {
  id: string;
  name: string;
  emoji: string;
  subtitle: string;
  globalRange: [number, number];
}

/** Five plantable grove trees — 18 words each across the full 90-word garden. */
export const GARDEN_TREES: GardenTreeDefinition[] = [
  {
    id: 'grove-1',
    name: 'Sprout Grove',
    emoji: '🌱',
    subtitle: 'First roots of discovery',
    globalRange: [0, 17],
  },
  {
    id: 'grove-2',
    name: 'Canopy Grove',
    emoji: '🌿',
    subtitle: 'Branching scholarly paths',
    globalRange: [18, 35],
  },
  {
    id: 'grove-3',
    name: 'Bloom Grove',
    emoji: '🌸',
    subtitle: 'Flowering breakthroughs',
    globalRange: [36, 53],
  },
  {
    id: 'grove-4',
    name: 'Harvest Grove',
    emoji: '🌰',
    subtitle: 'Ripening knowledge nuts',
    globalRange: [54, 71],
  },
  {
    id: 'grove-5',
    name: 'Celestial Grove',
    emoji: '✨',
    subtitle: 'Ancient wisdom canopy',
    globalRange: [72, 89],
  },
];

export function globalIndexToWordKey(globalIdx: number): string {
  const level = Math.floor(globalIdx / WORDS_PER_LEVEL) + 1;
  const wordIdx = (globalIdx % WORDS_PER_LEVEL) + 1;
  return `${level}-${wordIdx}`;
}

export function wordKeyToGlobalIndex(wordKey: string): number {
  const [levelStr, wordStr] = wordKey.split('-');
  const level = Number(levelStr);
  const wordIdx = Number(wordStr);
  return (level - 1) * WORDS_PER_LEVEL + (wordIdx - 1);
}

export function getTreeDefinition(treeId: string): GardenTreeDefinition | undefined {
  return GARDEN_TREES.find(t => t.id === treeId);
}

export function getTreeForGlobalIndex(globalIdx: number): GardenTreeDefinition {
  return GARDEN_TREES.find(
    t => globalIdx >= t.globalRange[0] && globalIdx <= t.globalRange[1]
  ) || GARDEN_TREES[0];
}

export function isGlobalIndexInTree(globalIdx: number, treeId: string): boolean {
  const tree = getTreeDefinition(treeId);
  if (!tree) return false;
  return globalIdx >= tree.globalRange[0] && globalIdx <= tree.globalRange[1];
}

export function getWordKeysForTree(treeId: string): string[] {
  const tree = getTreeDefinition(treeId);
  if (!tree) return [];
  const keys: string[] = [];
  for (let i = tree.globalRange[0]; i <= tree.globalRange[1]; i++) {
    keys.push(globalIndexToWordKey(i));
  }
  return keys;
}

export function isTreeComplete(treeId: string, solvedWordKeys: string[]): boolean {
  const required = getWordKeysForTree(treeId);
  return required.length > 0 && required.every(key => solvedWordKeys.includes(key));
}

export function getNextTreeDefinition(treeId: string): GardenTreeDefinition | undefined {
  const idx = GARDEN_TREES.findIndex(t => t.id === treeId);
  if (idx === -1 || idx >= GARDEN_TREES.length - 1) return undefined;
  return GARDEN_TREES[idx + 1];
}
