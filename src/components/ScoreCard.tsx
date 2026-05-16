import type { Player } from "../types";

interface ScoreCardProps {
  player: Player;
  score: number;
  isActive: boolean;
  isWinner: boolean;
}

const playerConfig = {
  X: {
    color: "text-[#e8445a]",
    border: "border-[rgba(232,68,90,0.35)]",
    glow: "shadow-[0_0_20px_rgba(232,68,90,0.15)]",
    bg: "bg-[rgba(232,68,90,0.05)]",
    dot: "bg-[#e8445a]",
  },
  O: {
    color: "text-[#4da8f5]",
    border: "border-[rgba(77,168,245,0.35)]",
    glow: "shadow-[0_0_20px_rgba(77,168,245,0.15)]",
    bg: "bg-[rgba(77,168,245,0.05)]",
    dot: "bg-[#4da8f5]",
  },
};

export function ScoreCard({
  player,
  score,
  isActive,
  isWinner,
}: ScoreCardProps) {
  const cfg = playerConfig[player];

  return (
    <div
      className={[
        "flex flex-col items-center gap-1 px-6 py-4 rounded-2xl border transition-all duration-300",
        "bg-[#13131a]",
        isActive ? `${cfg.border} ${cfg.glow} ${cfg.bg}` : "border-[#1e1e2e]",
        isWinner ? "scale-105" : "",
      ].join(" ")}
    >
      <div className="flex items-center gap-2 mb-1">
        <div
          className={[
            "w-2 h-2 rounded-full transition-all duration-300",
            isActive ? cfg.dot : "bg-[#2a2a3e]",
          ].join(" ")}
        />
        <span className={`display-font text-2xl tracking-widest ${cfg.color}`}>
          {player}
        </span>
      </div>
      <span className="text-3xl font-semibold text-white tabular-nums">
        {score}
      </span>
      <span className="text-xs text-[#4a4a5e] uppercase tracking-widest">
        {player === "X" ? "Player 1" : "Player 2"}
      </span>
    </div>
  );
}
