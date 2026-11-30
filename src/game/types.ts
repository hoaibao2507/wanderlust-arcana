export type Category = 'TRIAL' | 'TRUTH' | 'CHALICE' | 'SHIELD' | 'ARTIFACT' | 'COSMOS';
export type Vibe = 'CHILL' | 'PARTY' | 'OUTDOOR';
export type Intensity = 'LIGHT' | 'FUN' | 'WILD';

export type Scene = 'stars' | 'mountains' | 'sea' | 'forest' | 'desert' | 'city' | 'clouds';

export type Motif =
  | 'compass' | 'map' | 'moon' | 'sun' | 'star' | 'chalice' | 'mug' | 'shield'
  | 'mirror' | 'hourglass' | 'scepter' | 'wing' | 'dice' | 'camera' | 'mask'
  | 'mountain' | 'wave' | 'campfire' | 'key' | 'eye' | 'crown' | 'feather'
  | 'lantern' | 'bus' | 'balloon' | 'music' | 'scroll' | 'heart' | 'plane'
  | 'suitcase' | 'bell' | 'tent'
  | 'speech' | 'phone' | 'mic' | 'guitar' | 'palm' | 'scooter' | 'cheers' | 'bottle'
  | 'ring' | 'sunglasses' | 'ticket' | 'skewer' | 'lock' | 'clock' | 'pin';

/** In-app helpers a card can trigger when it is revealed. */
export type CardEffect =
  | { kind: 'timer'; seconds: number }
  | { kind: 'bond'; rounds: number }
  | { kind: 'rule'; rounds: number; rule: string }
  | { kind: 'cup' }
  | { kind: 'reverse' }
  | { kind: 'coin' }
  | { kind: 'roulette' };

/** Behaviour of equippable (keep-in-inventory) cards when activated. */
export type ItemPower = 'aegis' | 'mirror' | 'talisman' | 'hourglass' | 'scepter' | 'hermes' | 'dice' | 'compass';

export interface CardDef {
  id: string;
  name: string;
  category: Category;
  vibes: Vibe[];
  motif: Motif;
  scene: Scene;
  /** Rule text. `**bold**` marks keywords, `{n}` is a number of cups (ly) scaled by intensity. */
  text: string;
  flavor: string;
  /** Cups (ly) drunk when a Trial is refused, before intensity scaling. Defaults to 1. */
  penalty?: number;
  effect?: CardEffect;
  power?: ItemPower;
  copies?: number;
}

export interface InvItem {
  uid: string;
  cardId: string;
}

export interface PlayerStats {
  drawn: number;
  done: number;
  refused: number;
  /** Penalty cups drunk (kept as `sips` so existing saves still load). */
  sips: number;
  itemsUsed: number;
}

export interface Player {
  id: string;
  name: string;
  hue: number;
  inventory: InvItem[];
  stats: PlayerStats;
}

export interface ActiveEffect {
  id: string;
  kind: 'bond' | 'rule';
  title: string;
  text: string;
  /** Effect expires once the global turn counter reaches this value. */
  untilTurn: number;
  playerIds: string[];
}

export interface DrawnCard {
  instance: string;
  cardId: string;
  /** Set when this draw filled the Shared Cup to the brim. */
  cupOverflow?: boolean;
  cupLevel?: number;
}
