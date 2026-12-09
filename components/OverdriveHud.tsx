"use client";

interface OverdriveHudProps {
  active: boolean;
  combo: number;
  onExit: () => void;
}

export default function OverdriveHud({ active, combo, onExit }: OverdriveHudProps) {
  if (!active) return null;

  return (
    <div
      className="overdrive-hud"
      role="region"
      aria-label="오버드라이브 이스터에그 상태"
    >
      <div className="overdrive-hud-left">
        <span className="overdrive-pulse" aria-hidden="true" />
        <span className="overdrive-badge">OVERDRIVE MODE</span>
        <span className="overdrive-score">
          BURST COMBO <strong>{combo}</strong>
        </span>
      </div>
      <button type="button" className="overdrive-exit" onClick={onExit}>
        일반 모드로 복귀
      </button>
    </div>
  );
}
