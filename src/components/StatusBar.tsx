import type { Player } from "../types";

interface StatusBarProps {
  winner: Player | "Draw" | null;
  currentPlayer: Player;
}

export function StatusBar({ winner, currentPlayer }: StatusBarProps) {
  let message: string;
  let subtext: string;
  let colorClass: string;

  if (winner === "Draw") {
    message = "It's a Draw!";
    subtext = "Great game — evenly matched!";
    colorClass = "text-yellow-400";
  } else if (winner) {
    message = `Player ${winner === "X" ? "1" : "2"} Wins!`;
    subtext = `${winner} takes the round`;
    colorClass = winner === "X" ? "text-[#e8445a]" : "text-[#4da8f5]";
  } else {
    message = `Player ${currentPlayer === "X" ? "1" : "2"}'s Turn`;
    subtext = `Mark your ${currentPlayer}`;
    colorClass = currentPlayer === "X" ? "text-[#e8445a]" : "text-[#4da8f5]";
  }

  return (
    <div key={message} className="text-center animate-fade-in">
      <p
        className={`display-font text-3xl sm:text-4xl tracking-wider ${colorClass} transition-colors duration-300`}
      >
        {message}
      </p>
      <p className="text-sm text-[#4a4a5e] mt-1 tracking-wide">{subtext}</p>
    </div>
  );
}
