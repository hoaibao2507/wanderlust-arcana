import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ALL_CARDS, CARD_MAP } from '../data/cards';
import { scaleSips } from './text';
import type { ActiveEffect, DrawnCard, Intensity, InvItem, Player, Vibe } from './types';

export type Phase = 'landing' | 'setup' | 'game' | 'end' | 'gallery';
export type Outcome = 'done' | 'refused' | 'ok' | 'equip' | 'nullified';

const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function buildDeck(vibes: Vibe[]): string[] {
  const pool = ALL_CARDS.filter((c) => c.vibes.some((v) => vibes.includes(v)));
  const instances = pool.flatMap((c) => Array.from({ length: c.copies ?? 1 }, (_, k) => `${c.id}#${k}`));
  return shuffle(instances);
}

export const deckSizeFor = (vibes: Vibe[]) =>
  ALL_CARDS.filter((c) => c.vibes.some((v) => vibes.includes(v))).reduce((n, c) => n + (c.copies ?? 1), 0);

const newPlayer = (name: string, i: number): Player => ({
  id: uid(),
  name,
  hue: (i * 47 + 200) % 360,
  inventory: [],
  stats: { drawn: 0, done: 0, refused: 0, sips: 0, itemsUsed: 0 },
});

interface GameData {
  phase: Phase;
  players: Player[];
  vibes: Vibe[];
  intensity: Intensity;
  deck: string[];
  deckTotal: number;
  cycles: number;
  currentIndex: number;
  direction: 1 | -1;
  turnCount: number;
  drawn: DrawnCard | null;
  /** Shared Cup fill level (0 = no cup on the table). */
  cup: number;
  effects: ActiveEffect[];
  forcedNext: string | null;
  sound: boolean;
  startedAt: number;
}

interface GameActions {
  goTo: (phase: Phase) => void;
  startGame: (names: string[], vibes: Vibe[], intensity: Intensity) => void;
  draw: () => DrawnCard | null;
  resolve: (outcome: Outcome) => void;
  addBond: (partnerId: string, rounds: number) => void;
  addRule: (title: string, text: string, rounds: number) => void;
  removeEffect: (id: string) => void;
  useItem: (ownerId: string, itemUid: string, opts?: { targetId?: string; ruleText?: string }) => string;
  addPlayer: (name: string) => void;
  removePlayer: (id: string) => void;
  renamePlayer: (id: string, name: string) => void;
  setIntensity: (i: Intensity) => void;
  toggleSound: () => void;
  endGame: () => void;
  resetAll: () => void;
}

export type GameStore = GameData & GameActions;

const initial: GameData = {
  phase: 'landing',
  players: [],
  vibes: ['CHILL', 'PARTY', 'OUTDOOR'],
  intensity: 'FUN',
  deck: [],
  deckTotal: 0,
  cycles: 0,
  currentIndex: 0,
  direction: 1,
  turnCount: 0,
  drawn: null,
  cup: 0,
  effects: [],
  forcedNext: null,
  sound: true,
  startedAt: 0,
};

const mod = (n: number, m: number) => ((n % m) + m) % m;

export const useGame = create<GameStore>()(
  persist(
    (set, get) => {
      const patchPlayer = (id: string, fn: (p: Player) => Player) =>
        set((s) => ({ players: s.players.map((p) => (p.id === id ? fn(p) : p)) }));

      const advanceTurn = () =>
        set((s) => {
          const n = s.players.length;
          const turnCount = s.turnCount + 1;
          let currentIndex = mod(s.currentIndex + s.direction, n);
          if (s.forcedNext) {
            const idx = s.players.findIndex((p) => p.id === s.forcedNext);
            if (idx >= 0) currentIndex = idx;
          }
          return {
            turnCount,
            currentIndex,
            forcedNext: null,
            drawn: null,
            effects: s.effects.filter((e) => e.untilTurn > turnCount),
          };
        });

      return {
        ...initial,

        goTo: (phase) => set({ phase }),

        startGame: (names, vibes, intensity) => {
          const deck = buildDeck(vibes);
          set({
            ...initial,
            sound: get().sound,
            phase: 'game',
            players: names.map(newPlayer),
            vibes,
            intensity,
            deck,
            deckTotal: deck.length,
            startedAt: Date.now(),
          });
        },

        draw: () => {
          const s = get();
          if (s.drawn || s.players.length === 0) return null;
          let deck = s.deck;
          let cycles = s.cycles;
          if (deck.length === 0) {
            deck = buildDeck(s.vibes);
            cycles += 1;
          }
          const instance = deck[deck.length - 1];
          const cardId = instance.split('#')[0];
          const card = CARD_MAP[cardId];

          let cup = s.cup;
          let cupOverflow = false;
          if (card.category === 'CHALICE') {
            if (cup > 0) cup += 1;
            else if (card.effect?.kind === 'cup') cup = 1;
            if (cup >= 4) {
              cupOverflow = true;
            }
          }
          const drawn: DrawnCard = { instance, cardId, cupOverflow, cupLevel: cup };
          const current = s.players[s.currentIndex];
          set({
            deck: deck.slice(0, -1),
            deckTotal: s.deck.length === 0 ? deck.length : s.deckTotal,
            cycles,
            cup: cupOverflow ? 0 : cup,
            drawn,
            direction: card.effect?.kind === 'reverse' ? ((-s.direction) as 1 | -1) : s.direction,
          });
          patchPlayer(current.id, (p) => ({ ...p, stats: { ...p.stats, drawn: p.stats.drawn + 1 } }));
          return drawn;
        },

        resolve: (outcome) => {
          const s = get();
          if (!s.drawn) return;
          const card = CARD_MAP[s.drawn.cardId];
          const current = s.players[s.currentIndex];
          if (outcome === 'done') {
            patchPlayer(current.id, (p) => ({ ...p, stats: { ...p.stats, done: p.stats.done + 1 } }));
          } else if (outcome === 'refused') {
            const sips = scaleSips(card.penalty ?? 2, s.intensity);
            patchPlayer(current.id, (p) => ({
              ...p,
              stats: { ...p.stats, refused: p.stats.refused + 1, sips: p.stats.sips + sips },
            }));
          } else if (outcome === 'equip') {
            const item: InvItem = { uid: uid(), cardId: card.id };
            patchPlayer(current.id, (p) => ({ ...p, inventory: [...p.inventory, item] }));
          }
          advanceTurn();
        },

        addBond: (partnerId, rounds) => {
          const s = get();
          const me = s.players[s.currentIndex];
          const partner = s.players.find((p) => p.id === partnerId);
          if (!partner) return;
          set({
            effects: [
              ...s.effects,
              {
                id: uid(),
                kind: 'bond',
                title: 'Lời Thề Lữ Khách',
                text: `${me.name} ⟷ ${partner.name}: một người uống, người kia uống cùng.`,
                // +1 so the effect survives the turn on which it is created.
                untilTurn: s.turnCount + 1 + rounds * s.players.length,
                playerIds: [me.id, partner.id],
              },
            ],
          });
        },

        addRule: (title, text, rounds) => {
          const s = get();
          const me = s.players[s.currentIndex];
          set({
            effects: [
              ...s.effects,
              {
                id: uid(),
                kind: 'rule',
                title,
                text,
                untilTurn: s.turnCount + 1 + rounds * s.players.length,
                playerIds: me ? [me.id] : [],
              },
            ],
          });
        },

        removeEffect: (id) => set((s) => ({ effects: s.effects.filter((e) => e.id !== id) })),

        useItem: (ownerId, itemUid, opts = {}) => {
          const s = get();
          const owner = s.players.find((p) => p.id === ownerId);
          const item = owner?.inventory.find((i) => i.uid === itemUid);
          if (!owner || !item) return '';
          const card = CARD_MAP[item.cardId];
          patchPlayer(ownerId, (p) => ({
            ...p,
            inventory: p.inventory.filter((i) => i.uid !== itemUid),
            stats: { ...p.stats, itemsUsed: p.stats.itemsUsed + 1 },
          }));

          switch (card.power) {
            case 'aegis':
              return `${owner.name} giương Khiên Ánh Trăng — miễn nhiễm 1 hình phạt!`;
            case 'mirror':
              return `${owner.name} bật Tấm Gương Phản Chiếu — hiệu ứng dội ngược về kẻ chỉ định!`;
            case 'dice':
              return `${owner.name} tung Xúc Xắc Định Mệnh — số ngụm vừa phạt được nhân đôi!`;
            case 'talisman': {
              const drawnCard = s.drawn ? CARD_MAP[s.drawn.cardId] : null;
              if (drawnCard?.category === 'COSMOS') {
                get().resolve('nullified');
                return `${owner.name} dán Lá Bùa Bình An — sự kiện “${drawnCard.name}” đã bị hóa giải!`;
              }
              return `${owner.name} dán Lá Bùa Bình An — sự kiện toàn bàn bị hóa giải!`;
            }
            case 'hourglass': {
              // Reversing makes the previous player the next one to draw — that is their "extra" card.
              const prev = s.players[mod(s.currentIndex - s.direction, s.players.length)];
              set((st) => ({ direction: (-st.direction) as 1 | -1 }));
              return `Thời gian chảy ngược! Chiều chơi đã đảo — ${prev.name} phải rút thêm một lá.`;
            }
            case 'compass': {
              const target = s.players.find((p) => p.id === opts.targetId);
              if (!target) return '';
              if (s.drawn) set({ forcedNext: target.id });
              else set({ currentIndex: s.players.indexOf(target) });
              return `La Bàn Chỉ Lối quay về phía ${target.name} — người rút lá tiếp theo!`;
            }
            case 'hermes': {
              const target = get().players.find((p) => p.id === opts.targetId);
              if (!target || target.inventory.length === 0) return `${owner.name} phóng Đôi Hài Hermes… nhưng chẳng cướp được gì.`;
              const stolen = target.inventory[Math.floor(Math.random() * target.inventory.length)];
              patchPlayer(target.id, (p) => ({ ...p, inventory: p.inventory.filter((i) => i.uid !== stolen.uid) }));
              patchPlayer(ownerId, (p) => ({ ...p, inventory: [...p.inventory, stolen] }));
              return `${owner.name} cướp “${CARD_MAP[stolen.cardId].name}” từ túi của ${target.name}!`;
            }
            case 'scepter': {
              const rule = (opts.ruleText ?? '').trim() || 'Cấm nói chữ “Không”';
              set((st) => ({
                effects: [
                  ...st.effects,
                  {
                    id: uid(),
                    kind: 'rule',
                    title: `Luật Cấm của ${owner.name}`,
                    text: `${rule} — vi phạm uống ${scaleSips(1, st.intensity)} ngụm.`,
                    untilTurn: st.turnCount + 1 + 2 * st.players.length,
                    playerIds: [owner.id],
                  },
                ],
              }));
              return `${owner.name} giơ cao Quyền Trượng: “${rule}”!`;
            }
            default:
              return '';
          }
        },

        addPlayer: (name) =>
          set((s) => {
            if (s.players.length >= 15) return {};
            return { players: [...s.players, newPlayer(name, s.players.length)] };
          }),

        removePlayer: (id) =>
          set((s) => {
            if (s.players.length <= 2) return {};
            const idx = s.players.findIndex((p) => p.id === id);
            if (idx < 0) return {};
            const players = s.players.filter((p) => p.id !== id);
            let currentIndex = s.currentIndex;
            if (idx < currentIndex) currentIndex -= 1;
            currentIndex = mod(currentIndex, players.length);
            return {
              players,
              currentIndex,
              forcedNext: s.forcedNext === id ? null : s.forcedNext,
              effects: s.effects.filter((e) => !e.playerIds.includes(id) || e.kind === 'rule'),
            };
          }),

        renamePlayer: (id, name) => patchPlayer(id, (p) => ({ ...p, name })),

        setIntensity: (intensity) => set({ intensity }),

        toggleSound: () => set((s) => ({ sound: !s.sound })),

        endGame: () => set({ phase: 'end', drawn: null }),

        resetAll: () => set({ ...initial, sound: get().sound }),
      };
    },
    { name: 'wanderlust-arcana-save-v1', version: 1 },
  ),
);

export const currentPlayer = (s: GameStore) => s.players[s.currentIndex];
