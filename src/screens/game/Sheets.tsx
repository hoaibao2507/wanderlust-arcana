import { useState } from 'react';
import { sfx } from '../../audio/sfx';
import { CardFront } from '../../components/cards/CardFaces';
import { CategoryIcon } from '../../components/art/CategoryIcon';
import { MiniCard } from '../../components/ui/MiniCard';
import { Sheet } from '../../components/ui/Sheet';
import { toast } from '../../components/ui/Toasts';
import { PlayerPicker } from '../../components/ui/Widgets';
import { ALL_CARDS, CARD_MAP, CATEGORY_INFO } from '../../data/cards';
import { useGame } from '../../game/store';
import { INTENSITY_INFO } from '../../game/text';
import type { Category, Intensity } from '../../game/types';

/* ───────────── Using an item from someone's inventory ───────────── */
export function ItemSheet({ target, onClose }: { target: { ownerId: string; uid: string } | null; onClose: () => void }) {
  const players = useGame((s) => s.players);
  const intensity = useGame((s) => s.intensity);
  const drawn = useGame((s) => s.drawn);
  const useItem = useGame((s) => s.useItem);
  const [pick, setPick] = useState<string | null>(null);
  const [rule, setRule] = useState('');

  const owner = players.find((p) => p.id === target?.ownerId);
  const item = owner?.inventory.find((i) => i.uid === target?.uid);
  const card = item ? CARD_MAP[item.cardId] : null;

  const close = () => {
    setPick(null);
    setRule('');
    onClose();
  };

  const others = players.filter((p) => p.id !== owner?.id);
  const victims = others.filter((p) => p.inventory.length > 0);
  const needsPick = card?.power === 'hermes' || card?.power === 'compass';
  const cosmosActive = drawn && CARD_MAP[drawn.cardId].category === 'COSMOS';

  const activate = () => {
    if (!owner || !item) return;
    const msg = useItem(owner.id, item.uid, { targetId: pick ?? undefined, ruleText: rule });
    sfx.activate();
    if (msg) toast(msg, 'emerald');
    close();
  };

  return (
    <Sheet open={!!card} onClose={close} title={owner ? `Túi đồ của ${owner.name}` : 'Túi đồ'}>
      {card && owner && (
        <div className="item-sheet">
          <div className="item-preview">
            <CardFront card={card} intensity={intensity} />
          </div>
          {card.power === 'hermes' &&
            (victims.length ? (
              <PlayerPicker players={victims} selected={pick} onPick={setPick} label="Móc túi của:" />
            ) : (
              <p className="muted small center">Chưa ai có thẻ trong túi để móc.</p>
            ))}
          {card.power === 'compass' && <PlayerPicker players={players} selected={pick} onPick={setPick} label="Người rút lá tiếp theo:" />}
          {card.power === 'scepter' && (
            <label className="field">
              <span>Luật Cấm của bạn (hiệu lực 2 vòng)</span>
              <input value={rule} onChange={(e) => setRule(e.target.value)} placeholder="VD: Cấm nói chữ “Không”" maxLength={70} />
            </label>
          )}
          {card.power === 'talisman' && (
            <p className={`notice ${cosmosActive ? 'notice-violet' : ''}`}>
              {cosmosActive ? `Sẽ hủy ngay lá “${CARD_MAP[drawn!.cardId].name}” đang diễn ra.` : 'Dùng khi một lá Cả Bàn vừa được lật.'}
            </p>
          )}
          <button className="btn btn-emerald wide" onClick={activate} disabled={needsPick && !pick}>
            {needsPick && !pick ? 'Chọn một người' : 'Dùng thẻ ✦'}
          </button>
        </div>
      )}
    </Sheet>
  );
}

/* ───────────── Every player's inventory ───────────── */
export function AllInventorySheet({ open, onClose, onUse }: { open: boolean; onClose: () => void; onUse: (ownerId: string, uid: string) => void }) {
  const players = useGame((s) => s.players);
  const total = players.reduce((n, p) => n + p.inventory.length, 0);
  return (
    <Sheet open={open} onClose={onClose} title="Túi đồ cả bàn">
      <p className="muted small">Thẻ Miễn Phạt & Đặc Quyền có thể dùng bất cứ lúc nào — kể cả khi chưa tới lượt. Chạm vào thẻ để dùng.</p>
      {total === 0 && <p className="empty">Chưa ai có thẻ nào trong túi. Rút tiếp đi!</p>}
      <div className="inv-list">
        {players
          .filter((p) => p.inventory.length)
          .map((p) => (
            <div key={p.id} className="inv-row">
              <div className="inv-owner" style={{ ['--hue' as string]: p.hue }}>
                <span className="chip-dot" />
                {p.name}
              </div>
              <div className="inv-items">
                {p.inventory.map((it) => (
                  <MiniCard key={it.uid} card={CARD_MAP[it.cardId]} onClick={() => onUse(p.id, it.uid)} />
                ))}
              </div>
            </div>
          ))}
      </div>
    </Sheet>
  );
}

/* ───────────── Quick settings ───────────── */
export function SettingsSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const players = useGame((s) => s.players);
  const intensity = useGame((s) => s.intensity);
  const sound = useGame((s) => s.sound);
  const { addPlayer, removePlayer, setIntensity, toggleSound, endGame, goTo } = useGame.getState();
  const [draft, setDraft] = useState('');
  const [confirmEnd, setConfirmEnd] = useState(false);

  const add = () => {
    const n = draft.trim().slice(0, 18);
    if (!n) return;
    addPlayer(n);
    setDraft('');
    toast(`${n} đã nhập hội — rót thêm ly đi!`);
  };

  return (
    <Sheet open={open} onClose={onClose} title="Cài đặt nhanh">
      <div className="settings">
        <div className="panel-title">
          <span>Thành viên</span>
          <span className="muted">{players.length}/15</span>
        </div>
        <div className="chips">
          {players.map((p) => (
            <button
              key={p.id}
              className="chip"
              style={{ ['--hue' as string]: p.hue }}
              disabled={players.length <= 2}
              onClick={() => {
                removePlayer(p.id);
                toast(`${p.name} đã rời bàn.`, 'ruby');
              }}
            >
              <span className="chip-dot" />
              {p.name}
              <span className="chip-x">×</span>
            </button>
          ))}
        </div>
        <form className="name-input" onSubmit={(e) => { e.preventDefault(); add(); }}>
          <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Thêm người chơi…" maxLength={18} />
          <button type="submit" className="btn btn-small" disabled={!draft.trim() || players.length >= 15}>Thêm</button>
        </form>

        <div className="panel-title"><span>Mức độ “Đô”</span></div>
        <div className="segmented">
          {(Object.keys(INTENSITY_INFO) as Intensity[]).map((k) => (
            <button key={k} className={intensity === k ? 'on' : ''} onClick={() => setIntensity(k)}>{INTENSITY_INFO[k].label}</button>
          ))}
        </div>

        <div className="settings-row">
          <span>Âm thanh</span>
          <button className={`toggle ${sound ? 'on' : ''}`} onClick={toggleSound} aria-pressed={sound} aria-label="Bật/tắt âm thanh">
            <span />
          </button>
        </div>

        <div className="settings-actions">
          {!confirmEnd ? (
            <button className="btn btn-ghost wide" onClick={() => setConfirmEnd(true)}>Tàn cuộc</button>
          ) : (
            <div className="confirm">
              <span>Tàn cuộc và xem bảng vinh danh?</span>
              <div className="action-row">
                <button className="btn btn-ghost" onClick={() => setConfirmEnd(false)}>Chưa</button>
                <button className="btn btn-primary" onClick={() => { setConfirmEnd(false); onClose(); endGame(); }}>Kết thúc</button>
              </div>
            </div>
          )}
          <button className="btn btn-link" onClick={() => { onClose(); goTo('landing'); }}>Về màn hình chính (ván được lưu)</button>
        </div>
      </div>
    </Sheet>
  );
}

/* ───────────── How to play ───────────── */
const CATS: Category[] = ['TRIAL', 'TRUTH', 'CHALICE', 'COSMOS', 'SHIELD', 'ARTIFACT'];

export function RulesSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const counts = CATS.map((c) => ALL_CARDS.filter((x) => x.category === c).reduce((n, x) => n + (x.copies ?? 1), 0));  return (
    <Sheet open={open} onClose={onClose} title="Luật chơi">
      <div className="rules">
        <ol>
          <li>Chuyền điện thoại theo vòng. Tới lượt ai, người đó <strong>chạm vào bộ bài</strong> để rút một lá.</li>
          <li>Đọc to lá bài cho cả bàn. Làm theo, hoặc <strong>chịu phạt</strong> bằng số ly ghi trên nút.</li>
          <li>Lá <strong>Miễn Phạt / Đặc Quyền</strong> được cất vào túi đồ — dùng bất cứ lúc nào, kể cả ngoài lượt.</li>
          <li>Luật tạm thời (Cặp Bài Trùng, Vua Bia, Trưởng Đoàn…) hiện ở thanh trên cùng, tự hết hạn sau số vòng ghi trên thẻ.</li>
          <li>Bộ bài cạn sẽ được xào lại — chơi bao lâu tùy thích!</li>
        </ol>
        <div className="rule-cats">
          {CATS.map((c, i) => (
            <div key={c} className="rule-cat" style={{ ['--accent' as string]: CATEGORY_INFO[c].color }}>
              <CategoryIcon category={c} color={CATEGORY_INFO[c].color} size={22} />
              <div>
                <strong>{CATEGORY_INFO[c].label}</strong> <span className="muted">· {counts[i]} lá</span>
                <p className="muted small">{CATEGORY_INFO[c].blurb}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="muted small">
          “Ly” là ly của bất kỳ đồ uống nào — bia, nước ngọt, trà hay nước lọc. Mỗi lần phạt chỉ nửa ly hoặc 1 ly: mức “Đô” Nhẹ nhàng thì luôn nửa ly, Tới bến thì luôn 1 ly. Người cầm lái luôn chỉ uống nước. Ai không muốn tham gia thử thách nào cũng được tôn trọng: vui là chính!
        </p>
      </div>
    </Sheet>
  );
}
