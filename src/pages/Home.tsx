import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useGameStore } from '@/stores/gameStore';
import { PlayCircle, Award, TrendingUp } from 'lucide-react';

export function Home() {
  const navigate = useNavigate();
  const progress = useGameStore((state) => state.progress);
  const statistics = useGameStore((state) => state.statistics);

  const handleStart = () => {
    navigate(`/game/${progress.currentLevel}`);
  };

  const handleLevelSelect = () => {
    navigate('/levels');
  };

  return (
    <div className="home min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
            VimQuest
          </h1>
          <p className="text-2xl text-gray-300 mb-8">
            Learn VIM through interactive challenges
          </p>
          <div className="flex gap-4 justify-center">
            <Button onClick={handleStart} variant="primary" size="lg">
              <PlayCircle size={24} className="inline mr-2" />
              {progress.completedLevels.length > 0 ? 'Continue' : 'Start Learning'}
            </Button>
            <Button onClick={handleLevelSelect} variant="secondary" size="lg">
              Select Level
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        {statistics.totalLevelsCompleted > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Levels Completed</p>
                  <p className="text-3xl font-bold">{statistics.totalLevelsCompleted}/15</p>
                </div>
                <Award size={48} className="text-primary-500" />
              </div>
            </Card>

            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Total Stars</p>
                  <p className="text-3xl font-bold">{statistics.totalStarsEarned}/45</p>
                </div>
                <TrendingUp size={48} className="text-yellow-500" />
              </div>
            </Card>

            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Average Stars</p>
                  <p className="text-3xl font-bold">
                    {statistics.averageStarsPerLevel.toFixed(1)}
                  </p>
                </div>
                <Award size={48} className="text-green-500" />
              </div>
            </Card>
          </div>
        )}

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card>
            <h3 className="text-xl font-bold mb-3">🎮 Interactive Learning</h3>
            <p className="text-gray-300">
              Learn VIM commands through hands-on practice with real editor feedback
            </p>
          </Card>

          <Card>
            <h3 className="text-xl font-bold mb-3">⭐ Progressive Difficulty</h3>
            <p className="text-gray-300">
              15 carefully designed levels from beginner to advanced, each teaching essential VIM
              skills
            </p>
          </Card>

          <Card>
            <h3 className="text-xl font-bold mb-3">🏆 Track Progress</h3>
            <p className="text-gray-300">
              Earn stars for efficient solutions and unlock achievements as you master VIM
            </p>
          </Card>
        </div>

        {/* Quick Start Guide */}
        <Card className="mt-12">
          <h2 className="text-2xl font-bold mb-4">Getting Started</h2>
          <div className="space-y-3 text-gray-300">
            <p>1. Click "Start Learning" to begin with Level 1</p>
            <p>2. Read the goal and hints carefully</p>
            <p>3. Use VIM commands to transform the text to match the goal</p>
            <p>4. Complete levels efficiently to earn 3 stars!</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
