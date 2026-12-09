import { motion } from 'framer-motion';
import { useGame } from '../game/store';
import { cupLabel } from '../game/text';
import type { Player, PlayerStats } from '../game/types';
const TITLES: { key: keyof PlayerStats; title: string; tag: string; desc: string }[] = [
  { key: 'done', title: 'Chiến Thần Bàn Nhậu', tag: 'Bất bại', desc: 'hoàn thành nhiều thử thách nhất' },
  { key: 'sips', title: 'Tửu Lượng Vô Đối', tag: 'Uống nhiều nhất', desc: 'uống phạt nhiều ly nhất' },
  { key: 'refused', title: 'Vua Né Kèo', tag: 'Chịu phạt', desc: 'từ chối thử thách nhiều nhất' },
  { key: 'itemsUsed', title: 'Cao Thủ Chơi Chiêu', tag: 'Đặc quyền', desc: 'dùng nhiều thẻ nhất' },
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
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <p className="eyebrow">✦ Tàn cuộc ✦</p>
        <h2 className="h2 center">Bảng Vinh Danh</h2>
        <p className="muted center small">
          {turnCount} lá đã được lật · {minutes} phút quẩy · {players.length} chiến hữu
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
              transition={{ delay: 0.12 + i * 0.08, duration: 0.4 }}
            >
              <span className="honor-en">{t.tag}</span>
              <strong className="honor-title">{t.title}</strong>
              <span className="honor-name">{l ? l.names.join(' & ') : '—'}</span>
              <span className="muted small">{l ? `${t.desc} (${t.key === 'sips' ? cupLabel(l.value) : l.value})` : 'chưa có ai'}</span>
            </motion.div>
          );
        })}
      </div>

      <table className="stats">
        <thead>
          <tr>
            <th>Chiến hữu</th>
            <th>Rút</th>
            <th>Xong</th>
            <th>Né</th>
            <th>Ly phạt</th>
          </tr>
        </thead>
        <tbody>
          {players.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.stats.drawn}</td>
              <td>{p.stats.done}</td>
              <td>{p.stats.refused}</td>
              <td>{p.stats.sips.toLocaleString('vi-VN')}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="end-actions">
        <button className="btn btn-primary btn-glow wide" onClick={() => startGame(players.map((p) => p.name), vibes, intensity)}>
          Làm ván nữa cùng hội này
        </button>
        <button className="btn btn-link" onClick={resetAll}>
          Về màn hình chính
        </button>
      </div>
    </div>
  );
}
