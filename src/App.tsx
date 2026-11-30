import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { setSoundEnabled } from './audio/sfx';
import { GlobalDefs } from './components/art/GlobalDefs';
import { Starfield } from './components/Starfield';
import { Toasts } from './components/ui/Toasts';
import { useGame } from './game/store';
import { useDeviceTilt } from './hooks/useDeviceTilt';
import { EndScreen } from './screens/EndScreen';
import { Gallery } from './screens/Gallery';
import { Game } from './screens/game/Game';
import { Landing } from './screens/Landing';
import { Setup } from './screens/Setup';

export default function App() {
  const phase = useGame((s) => s.phase);
  const sound = useGame((s) => s.sound);
  const hasPlayers = useGame((s) => s.players.length >= 2);

  useDeviceTilt();
  useEffect(() => setSoundEnabled(sound), [sound]);

  // Re-opening the app always lands on the title screen, which offers to resume a saved game.
  useEffect(() => {
    if (phase === 'game' || phase === 'end') useGame.getState().goTo('landing');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const view = phase === 'game' && !hasPlayers ? 'landing' : phase;

  return (
    <>
      <GlobalDefs />
      <Starfield />
      <div className="vignette" />
      <AnimatePresence mode="wait">
        <motion.main
          key={view}
          className="app"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          {view === 'landing' && <Landing />}
          {view === 'setup' && <Setup />}
          {view === 'game' && <Game />}
          {view === 'end' && <EndScreen />}
          {view === 'gallery' && <Gallery />}
        </motion.main>
      </AnimatePresence>
      <Toasts />
    </>
  );
}
