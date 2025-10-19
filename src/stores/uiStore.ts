import { create } from 'zustand';

interface Toast {
  id: string;
  type: 'success' | 'error' | 'info' | 'achievement';
  message: string;
  duration?: number;
}

interface UIStore {
  // State
  sidebarCollapsed: boolean;
  cheatSheetVisible: boolean;
  toasts: Toast[];
  modalOpen: string | null;

  // Actions
  toggleSidebar: () => void;
  toggleCheatSheet: () => void;
  showToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  openModal: (modalId: string) => void;
  closeModal: () => void;
}

export const useUIStore = create<UIStore>((set, get) => ({
  // State
  sidebarCollapsed: false,
  cheatSheetVisible: false,
  toasts: [],
  modalOpen: null,

  // Actions
  toggleSidebar() {
    set({ sidebarCollapsed: !get().sidebarCollapsed });
  },

  toggleCheatSheet() {
    set({ cheatSheetVisible: !get().cheatSheetVisible });
  },

  showToast(toast) {
    const id = `toast-${Date.now()}-${Math.random()}`;
    const newToast = { ...toast, id };

    set({ toasts: [...get().toasts, newToast] });

    // Auto-remove after duration
    const duration = toast.duration || 3000;
    setTimeout(() => {
      get().removeToast(id);
    }, duration);
  },

  removeToast(id) {
    set({ toasts: get().toasts.filter((t) => t.id !== id) });
  },

  openModal(modalId) {
    set({ modalOpen: modalId });
  },

  closeModal() {
    set({ modalOpen: null });
  },
}));
