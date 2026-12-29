import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Compass, DoorOpen } from 'lucide-react';

const DOOR_STOPS = [
  { id: 'about', index: '01', label: 'About', progress: 0.14 },
  { id: 'skills', index: '02', label: 'Skills', progress: 0.36 },
  { id: 'projects', index: '03', label: 'Projects', progress: 0.58 },
  { id: 'achievements', index: '04', label: 'Achievements', progress: 0.8 },
  { id: 'contact', index: '05', label: 'Contact', progress: 1.0 },
];

export function HallwayHUD({
  activeScene,
  hallwayProgress,
  onSetProgress,
  onSelectRoom,
  onReturnEntrance,
}) {
  if (activeScene !== 'hallway' && activeScene !== 'entrance') return null;

  return (
    <motion.aside
      className="hallway-hud ui-interactive"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 18 }}
      transition={{ duration: 0.45 }}
      aria-label="Hallway navigation controls"
    >
      <div className="hallway-hud-top">
        <div className="hallway-hint">
          <Compass size={15} />
          <span>
            {activeScene === 'entrance'
              ? 'Opening architectural entrance doors…'
              : 'Scroll to walk through the corridor · Click any 3D door to enter'}
          </span>
        </div>

        <button
          type="button"
          className="hud-back-btn"
          onClick={onReturnEntrance}
        >
          <ArrowLeft size={14} />
          <span>Return to Entrance</span>
        </button>
      </div>

      {activeScene === 'hallway' && (
        <div className="hallway-controls">
          <input
            type="range"
            min="0"
            max="1"
            step="0.005"
            value={hallwayProgress}
            onChange={(e) => onSetProgress(parseFloat(e.target.value))}
            className="hallway-slider"
            aria-label="Move along architectural hallway"
          />

          <div className="hallway-door-pills">
            {DOOR_STOPS.map((stop) => (
              <button
                key={stop.id}
                type="button"
                className="door-pill"
                onClick={() => onSelectRoom(stop.id)}
              >
                <DoorOpen size={13} />
                <span className="door-pill-idx">{stop.index}</span>
                <span>{stop.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </motion.aside>
  );
}
