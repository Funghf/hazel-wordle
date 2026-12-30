import React from 'react';
import { TreeProgress } from '../types';
import { TreeGroveModal } from './TreeGroveModal';

interface LevelMapModalProps {
  currentLevel: number;
  currentWordIndex: number;
  solvedWordKeys: string[];
  treeProgress: TreeProgress;
  onSelectLevelAndWord: (levelNumber: number, wordIndex: number) => void;
  onClose: () => void;
  onPlayNextLevel?: () => void;
}

export const LevelMapModal: React.FC<LevelMapModalProps> = ({
  currentLevel,
  currentWordIndex,
  solvedWordKeys,
  treeProgress,
  onSelectLevelAndWord,
  onClose,
  onPlayNextLevel
}) => {
  return (
    <TreeGroveModal
      treeProgress={treeProgress}
      currentLevel={currentLevel}
      currentWordIndex={currentWordIndex}
      solvedWordKeys={solvedWordKeys}
      initialTab="levels"
      onSelectLevelAndWord={onSelectLevelAndWord}
      onClose={onClose}
      onPlayNextLevel={onPlayNextLevel}
    />
  );
};

