import { Cell } from './Cell';
import type { Board as BoardType } from '../types';

interface BoardProps {
  board: BoardType;
  winningLine: number[] | null;
  gameOver: boolean;
  onCellClick: (index: number) => void;
}

export function Board({ board, winningLine, gameOver, onCellClick }: BoardProps) {
  return (
    <div className="relative p-2">
      <div className="absolute inset-0 rounded-3xl bg-linear-to-br from-[#e8445a08] to-[#4da8f508] blur-2xl" />

      <div className="relative grid grid-cols-3 gap-3">
        {board.map((cell, i) => (
          <Cell
            key={i}
            index={i}
            value={cell}
            isWinner={winningLine?.includes(i) ?? false}
            disabled={gameOver}
            onClick={() => onCellClick(i)}
          />
        ))}
      </div>
    </div>
  );
}
