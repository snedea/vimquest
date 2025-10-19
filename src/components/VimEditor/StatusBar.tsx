import { VimMode } from '@/types/vim';
import { useLevelStore } from '@/stores/levelStore';

interface StatusBarProps {
  mode?: VimMode;
}

export function StatusBar({ mode }: StatusBarProps) {
  const moveCount = useLevelStore((state) => state.moveCount);
  const storeModeValue = useLevelStore((state) => state.currentMode);
  const currentMode = mode ?? storeModeValue;

  const getModeColor = (mode: VimMode): string => {
    switch (mode) {
      case 'insert':
        return 'bg-vim-insert text-white';
      case 'visual':
      case 'visual-line':
      case 'visual-block':
        return 'bg-vim-visual text-white';
      case 'command':
        return 'bg-vim-command text-white';
      case 'normal':
      default:
        return 'bg-vim-normal text-white';
    }
  };

  const getModeLabel = (mode: VimMode): string => {
    switch (mode) {
      case 'normal':
        return 'NORMAL';
      case 'insert':
        return 'INSERT';
      case 'visual':
        return 'VISUAL';
      case 'visual-line':
        return 'VISUAL LINE';
      case 'visual-block':
        return 'VISUAL BLOCK';
      case 'command':
        return 'COMMAND';
      default:
        return 'NORMAL';
    }
  };

  return (
    <div className="status-bar flex items-center justify-between bg-gray-800 text-white px-4 py-2 text-sm">
      <div className="flex items-center gap-4">
        <div
          className={`mode-indicator px-3 py-1 rounded font-bold ${getModeColor(currentMode)}`}
          data-testid="mode-indicator"
        >
          {getModeLabel(currentMode)}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="moves text-gray-300">
          <span className="font-semibold">{moveCount}</span> moves
        </div>
      </div>
    </div>
  );
}
