import { motion } from 'framer-motion';
import { useGame } from '../game/store';
import type { Player, PlayerStats } from '../game/types';
const TITLES: { key: keyof PlayerStats; title: string; en: string; desc: string }[] = [
  { key: 'done', title: 'Chiến Binh Bất Bại', en: 'The Champion', desc: 'hoàn thành nhiều thử thách nhất' },
  { key: 'refused', title: 'Kẻ Né Tránh Huyền Thoại', en: 'The Escapist', desc: 'chịu phạt nhiều nhất' },
  { key: 'itemsUsed', title: 'Pháp Sư Quyền Năng', en: 'The Archmage', desc: 'dùng nhiều thẻ quyền năng nhất' },
  { key: 'drawn', title: 'Con Cưng Định Mệnh', en: 'Fate’s Favourite', desc: 'rút nhiều lá nhất' },
];

function leader(players: Player[], key: keyof PlayerStats) {
  const best = Math.max(...players.map((p) => p.stats[key]));
  if (best <= 0) return null;
  return { names: players.filter((p) => p.stats[key] === best).map((p) => p.name), value: best };
}

export function EndScreen() {
  const players = useGame((s) => s.players);
  const vibes = useGame((s) => s.vibes);
  const intensity = useGame((s) => s.intensity);
  const turnCount = useGame((s) => s.turnCount);
  const startedAt = useGame((s) => s.startedAt);
  const { startGame, resetAll } = useGame.getState();
  const minutes = startedAt ? Math.max(1, Math.round((Date.now() - startedAt) / 60000)) : 0;

  return (
    <div className="screen end">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <p className="eyebrow">✦ Hành trình khép lại ✦</p>
        <h2 className="h2 center">Bảng Vinh Danh</h2>
        <p className="muted center small">
          {turnCount} lá đã được lật · {minutes} phút phiêu lưu · {players.length} lữ khách
        </p>
      </motion.div>

      <div className="honors">
        {TITLES.map((t, i) => {
          const l = leader(players, t.key);
          return (
            <motion.div
              key={t.key}
              className="honor"
              initial={{ opacity: 0, rotateY: -90 }}
              animate={{ opacity: 1, rotateY: 0 }}
              transition={{ delay: 0.3 + i * 0.15, duration: 0.6 }}
            >
              <span className="honor-en">{t.en}</span>
              <strong className="honor-title">{t.title}</strong>
              <span className="honor-name">{l ? l.names.join(' & ') : '—'}</span>
              <span className="muted small">{l ? `${t.desc} (${l.value})` : 'chưa có ai'}</span>
            </motion.div>
          );
        })}
      </div>

      <table className="stats">
        <thead>
          <tr>
            <th>Lữ khách</th>
            <th>Rút</th>
            <th>Xong</th>
            <th>Phạt</th>
            <th>Ngụm phạt</th>
          </tr>
        </thead>
        <tbody>
          {players.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.stats.drawn}</td>
              <td>{p.stats.done}</td>
              <td>{p.stats.refused}</td>
              <td>{p.stats.sips}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="end-actions">
        <button className="btn btn-primary btn-glow wide" onClick={() => startGame(players.map((p) => p.name), vibes, intensity)}>
          Ván mới cùng đoàn này
        </button>
        <button className="btn btn-link" onClick={resetAll}>
          Về màn hình chính
        </button>
      </div>
    </div>
  );
}
