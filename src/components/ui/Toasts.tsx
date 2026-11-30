import { AnimatePresence, motion } from 'framer-motion';
import { create } from 'zustand';

interface Toast {
  id: number;
  text: string;
  tone: 'gold' | 'emerald' | 'violet' | 'ruby';
}

const useToasts = create<{ list: Toast[]; push: (text: string, tone?: Toast['tone']) => void; drop: (id: number) => void }>((set) => ({
  list: [],
  push: (text, tone = 'gold') => {
    const id = Date.now() + Math.random();
    set((s) => ({ list: [...s.list.slice(-2), { id, text, tone }] }));
    setTimeout(() => set((s) => ({ list: s.list.filter((t) => t.id !== id) })), 3800);
  },
  drop: (id) => set((s) => ({ list: s.list.filter((t) => t.id !== id) })),
}));

export const toast = (text: string, tone?: Toast['tone']) => useToasts.getState().push(text, tone);

export function Toasts() {
  const list = useToasts((s) => s.list);
  const drop = useToasts((s) => s.drop);
  return (
    <div className="toasts" aria-live="polite">
      <AnimatePresence>
        {list.map((t) => (
          <motion.button
            key={t.id}
            className={`toast tone-${t.tone}`}
            onClick={() => drop(t.id)}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.95 }}
          >
            {t.text}
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  );
}
