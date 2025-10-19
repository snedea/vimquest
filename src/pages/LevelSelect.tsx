import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useGameStore } from '@/stores/gameStore';
import { getAllLevels, isLevelUnlocked } from '@/data/levels';
import { Star, Lock, Home } from 'lucide-react';

export function LevelSelect() {
  const navigate = useNavigate();
  const progress = useGameStore((state) => state.progress);
  const levels = getAllLevels();

  const getTierLevels = (tier: 'beginner' | 'intermediate' | 'advanced') => {
    return levels.filter((l) => l.tier === tier);
  };

  const getLevelStars = (levelId: number): number => {
    return progress.levelScores[levelId]?.stars || 0;
  };

  const renderLevel = (level: typeof levels[0]) => {
    const unlocked = isLevelUnlocked(level.id, progress.completedLevels);
    const stars = getLevelStars(level.id);
    const completed = progress.completedLevels.includes(level.id);

    return (
      <Card
        key={level.id}
        className={`cursor-pointer transition-transform hover:scale-105 ${
          !unlocked ? 'opacity-50' : ''
        }`}
        onClick={() => unlocked && navigate(`/game/${level.id}`)}
      >
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="text-sm text-gray-400">Level {level.id}</div>
            <h3 className="text-lg font-bold">{level.title}</h3>
          </div>
          {!unlocked && <Lock size={20} className="text-gray-500" />}
        </div>

        <p className="text-sm text-gray-300 mb-4">{level.description}</p>

        {completed && (
          <div className="flex gap-1">
            {[1, 2, 3].map((star) => (
              <Star
                key={star}
                size={20}
                className={star <= stars ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'}
              />
            ))}
          </div>
        )}

        {!unlocked && (
          <div className="text-sm text-gray-500 mt-2">
            Complete previous levels to unlock
          </div>
        )}
      </Card>
    );
  };

  return (
    <div className="level-select min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold">Select a Level</h1>
          <Button variant="secondary" onClick={() => navigate('/')}>
            <Home size={20} className="inline mr-2" />
            Home
          </Button>
        </div>

        {/* Beginner Levels */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-green-400">Beginner Levels</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {getTierLevels('beginner').map(renderLevel)}
          </div>
        </div>

        {/* Intermediate Levels */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-yellow-400">Intermediate Levels</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {getTierLevels('intermediate').map(renderLevel)}
          </div>
        </div>

        {/* Advanced Levels */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-red-400">Advanced Levels</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {getTierLevels('advanced').map(renderLevel)}
          </div>
        </div>
      </div>
    </div>
  );
}
