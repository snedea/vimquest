import { useEffect, useRef, useState } from 'react';
import { EditorView, basicSetup } from 'codemirror';
import { EditorState } from '@codemirror/state';
import { vim } from '@replit/codemirror-vim';
import { VimMode, Command, Position } from '@/types/vim';
import { createCommand } from '@/lib/vim/commandParser';

interface VimEditorProps {
  initialText: string;
  readOnly?: boolean;
  onCommandExecuted?: (cmd: Command) => void;
  onModeChange?: (mode: VimMode) => void;
  onDocumentChange?: (text: string) => void;
  onCursorMove?: (pos: Position) => void;
  className?: string;
}

export function VimEditor({
  initialText,
  readOnly = false,
  onCommandExecuted,
  onModeChange,
  onDocumentChange,
  onCursorMove,
  className = '',
}: VimEditorProps) {
  const editorRef = useRef<EditorView | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentMode, setCurrentMode] = useState<VimMode>('normal');

  useEffect(() => {
    if (!containerRef.current) return;

    // Create editor extensions
    const extensions = [
      basicSetup,
      vim(),
      EditorView.editable.of(!readOnly),
      EditorView.theme({
        '&': { height: '100%', fontSize: '14px' },
        '.cm-scroller': { overflow: 'auto' },
        '.cm-content': { padding: '10px' },
        '.cm-cursor': { borderLeftColor: '#4CAF50' },
      }),
      EditorView.updateListener.of((update) => {
        // Track document changes
        if (update.docChanged) {
          const text = update.state.doc.toString();
          onDocumentChange?.(text);

          // Create a command for the change
          if (onCommandExecuted) {
            const cursor = update.state.selection.main.head;
            const line = update.state.doc.lineAt(cursor);
            const position: Position = {
              line: line.number - 1,
              column: cursor - line.from,
            };

            // Simple command tracking
            const command = createCommand(
              'edit', // placeholder for actual keystroke tracking
              currentMode,
              position,
              position
            );
            onCommandExecuted(command);
          }
        }

        // Track cursor movements
        if (update.selectionSet) {
          const cursor = update.state.selection.main.head;
          const line = update.state.doc.lineAt(cursor);
          const position: Position = {
            line: line.number - 1,
            column: cursor - line.from,
          };
          onCursorMove?.(position);
        }
      }),
    ];

    // Create editor state
    const state = EditorState.create({
      doc: initialText,
      extensions,
    });

    // Create editor view
    const view = new EditorView({
      state,
      parent: containerRef.current,
    });

    editorRef.current = view;

    // Try to detect VIM mode changes
    // Note: This is a simplified version. Full VIM mode detection
    // would require deeper integration with @replit/codemirror-vim
    const checkMode = setInterval(() => {
      // In a full implementation, we would extract the actual VIM mode
      // For now, we'll use a simplified approach
      const vim = (view as any).cm?.state?.vim;
      if (vim) {
        const mode = vim.mode as VimMode;
        if (mode !== currentMode) {
          setCurrentMode(mode);
          onModeChange?.(mode);
        }
      }
    }, 100);

    // Cleanup
    return () => {
      clearInterval(checkMode);
      view.destroy();
    };
  }, [initialText]); // Only recreate on initial text change

  // Expose editor methods if needed
  useEffect(() => {
    if (editorRef.current) {
      // Any additional setup after editor creation
    }
  }, [editorRef.current]);

  return (
    <div
      ref={containerRef}
      className={`vim-editor border border-gray-700 rounded-lg overflow-hidden ${className}`}
      style={{ height: '400px' }}
    />
  );
}
