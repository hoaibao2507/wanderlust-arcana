import { motion } from 'framer-motion';
import { primeAudio, sfx } from '../audio/sfx';
import { CardBack } from '../components/cards/CardFaces';
import { useGame } from '../game/store';
import { requestTiltPermission } from '../hooks/useDeviceTilt';

export function Landing() {
  const goTo = useGame((s) => s.goTo);
  const hasSave = useGame((s) => s.players.length > 0 && s.deckTotal > 0);
  const resetAll = useGame((s) => s.resetAll);

  const begin = async (resume: boolean) => {
    primeAudio();
    sfx.equip();
    await requestTiltPermission();
    if (!resume) resetAll();
    goTo(resume ? 'game' : 'setup');
  };

  return (
    <div className="screen landing">
      <motion.div
        className="landing-fan"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {[-14, 0, 14].map((r, i) => (
          <motion.div
            key={r}
            className="landing-card"
            style={{ zIndex: i === 1 ? 2 : 1 }}
            initial={{ rotate: 0, x: 0 }}
            animate={{ rotate: r, x: r * 4.2, y: i === 1 ? -10 : 6 }}
            transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <CardBack />
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        className="landing-copy"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 1 }}
      >
        <p className="eyebrow">✦ Bộ bài của những lữ khách ✦</p>
        <h1 className="logo">
          Wanderlust
          <span>Arcana</span>
        </h1>
        <p className="tagline">Rút một lá, mở một lời tiên tri — thử thách, chén phạt và những quyền năng bí ẩn cho chuyến đi của cả nhóm.</p>
      </motion.div>

      <motion.div
        className="landing-actions"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        {hasSave && (
          <button className="btn btn-primary btn-glow" onClick={() => begin(true)}>
            Tiếp tục hành trình
          </button>
        )}
        <button className={`btn ${hasSave ? 'btn-ghost' : 'btn-primary btn-glow'}`} onClick={() => begin(false)}>
          {hasSave ? 'Hành trình mới' : 'Bắt đầu hành trình'}
        </button>
        <button className="btn btn-link" onClick={() => goTo('gallery')}>
          Xem thư viện bộ bài
        </button>
        <p className="fineprint">Vui vẻ & văn minh · Uống có trách nhiệm · Đồ uống gì cũng được</p>
      </motion.div>
    </div>
  );
}
