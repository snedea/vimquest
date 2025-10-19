import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { VimEditor } from '@/components/VimEditor/VimEditor';
import { StatusBar } from '@/components/VimEditor/StatusBar';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { useLevelStore } from '@/stores/levelStore';
import { useGameStore } from '@/stores/gameStore';
import { getLevelById } from '@/data/levels';
import { EditorState } from '@codemirror/state';
import { Star, RotateCcw, Home, ChevronRight } from 'lucide-react';
import { calculateStars } from '@/lib/scoring/stars';
import { msToSeconds } from '@/lib/utils/formatters';
import confetti from 'canvas-confetti';

export function Game() {
  const { levelId } = useParams<{ levelId: string }>();
  const navigate = useNavigate();
  const level = getLevelById(Number(levelId));

  const [initialText, setInitialText] = useState('');
  const [currentText, setCurrentText] = useState('');
  const [showCompletion, setShowCompletion] = useState(false);
  const [completionStars, setCompletionStars] = useState<1 | 2 | 3>(1);

  const startLevel = useLevelStore((state) => state.startLevel);
  const recordCommand = useLevelStore((state) => state.recordCommand);
  const setMode = useLevelStore((state) => state.setMode);
  const completeLevel = useLevelStore((state) => state.completeLevel);
  const resetLevel = useLevelStore((state) => state.resetLevel);
  const moveCount = useLevelStore((state) => state.moveCount);
  const sessionStartTime = useLevelStore((state) => state.sessionStartTime);

  const completeLevelInStore = useGameStore((state) => state.completeLevel);

  useEffect(() => {
    if (!level) {
      navigate('/');
      return;
    }

    startLevel(level.id);
    setInitialText(level.initialText);
    setCurrentText(level.initialText);
  }, [level, levelId]);

  useEffect(() => {
    if (!level || !currentText) return;

    // Check if level is complete
    const initialState = EditorState.create({ doc: level.initialText });
    const finalState = EditorState.create({ doc: currentText });

    const result = level.validator.validate(initialState, finalState, []);

    if (result.passed) {
      const timeElapsed = sessionStartTime
        ? msToSeconds(Date.now() - sessionStartTime)
        : 0;
      const stars = calculateStars(moveCount, level.optimalMoves);

      setCompletionStars(stars);
      completeLevel();

      // Save to game store
      completeLevelInStore(level.id, stars, moveCount, timeElapsed);

      // Show completion modal
      setTimeout(() => {
        setShowCompletion(true);

        // Trigger confetti for 3 stars
        if (stars === 3) {
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
          });
        }
      }, 500);
    }
  }, [currentText, level, moveCount]);

  const handleReset = () => {
    resetLevel();
    setCurrentText(level?.initialText || '');
    setInitialText(level?.initialText || '');
    setShowCompletion(false);
  };

  const handleNext = () => {
    if (!level) return;
    const nextLevelId = level.id + 1;
    navigate(`/game/${nextLevelId}`);
    setShowCompletion(false);
  };

  if (!level) {
    return <div>Level not found</div>;
  }

  return (
    <div className="game-page min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Level {level.id}: {level.title}
            </h1>
            <p className="text-gray-400">{level.description}</p>
          </div>
          <Button variant="secondary" onClick={() => navigate('/')}>
            <Home size={20} className="inline mr-2" />
            Home
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main editor area */}
          <div className="lg:col-span-2">
            <Card padding={false}>
              <div className="p-4 border-b border-gray-700">
                <h3 className="font-semibold text-lg">Goal</h3>
                <pre className="mt-2 p-3 bg-gray-900 rounded text-sm overflow-x-auto">
                  {level.goalText}
                </pre>
              </div>
              <VimEditor
                initialText={initialText}
                onDocumentChange={setCurrentText}
                onCommandExecuted={recordCommand}
                onModeChange={setMode}
                className="border-none"
              />
              <StatusBar />
            </Card>

            <div className="mt-4 flex gap-4">
              <Button onClick={handleReset} variant="secondary">
                <RotateCcw size={20} className="inline mr-2" />
                Reset
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <h3 className="font-semibold text-lg mb-4">Hints</h3>
              <div className="space-y-2">
                {level.hints.map((hint, index) => (
                  <div key={index} className="p-3 bg-gray-900 rounded text-sm">
                    <span className="text-primary-400 font-semibold">#{index + 1}:</span>{' '}
                    {hint}
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h3 className="font-semibold text-lg mb-2">Target</h3>
              <div className="text-gray-300">
                <div className="flex justify-between mb-2">
                  <span>Optimal moves:</span>
                  <span className="font-semibold text-primary-400">{level.optimalMoves}</span>
                </div>
                <div className="flex justify-between">
                  <span>Your moves:</span>
                  <span
                    className={`font-semibold ${moveCount <= level.optimalMoves ? 'text-green-400' : 'text-yellow-400'}`}
                  >
                    {moveCount}
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Completion Modal */}
      <Modal
        isOpen={showCompletion}
        onClose={() => setShowCompletion(false)}
        title="Level Complete!"
      >
        <div className="text-center py-8">
          <div className="flex justify-center gap-2 mb-6">
            {[1, 2, 3].map((star) => (
              <Star
                key={star}
                size={48}
                className={
                  star <= completionStars
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-gray-600'
                }
              />
            ))}
          </div>

          <h2 className="text-2xl font-bold mb-4">
            {completionStars === 3
              ? 'Perfect!'
              : completionStars === 2
                ? 'Great Job!'
                : 'Completed!'}
          </h2>

          <p className="text-gray-300 mb-8">
            Completed in {moveCount} moves (optimal: {level.optimalMoves})
          </p>

          <div className="flex gap-4 justify-center">
            <Button onClick={handleReset} variant="secondary">
              <RotateCcw size={20} className="inline mr-2" />
              Try Again
            </Button>
            <Button onClick={handleNext} variant="primary">
              Next Level
              <ChevronRight size={20} className="inline ml-2" />
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
