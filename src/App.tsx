import "./index.css";
import { useGameState } from "./useGameState";
import { Board } from "./components/Board";
import { ScoreCard } from "./components/ScoreCard";
import { StatusBar } from "./components/StatusBar";

export default function App() {
  const { state, makeMove, resetGame, resetAll } = useGameState();
  const { board, currentPlayer, winner, winningLine, scores, draws, gameOver } =
    state;

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col items-center justify-center px-4 py-10 relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[rgba(232,68,90,0.04)] blur-[80px]" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-[rgba(77,168,245,0.04)] blur-[80px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[rgba(77,68,245,0.02)] blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-sm animate-slide-up">
        <div className="text-center mb-8">
          <h1 className="display-font text-6xl sm:text-7xl tracking-[0.15em] text-white">
            TIC<span className="text-[#e8445a]">·</span>TAC
            <span className="text-[#4da8f5]">·</span>TOE
          </h1>
          <p className="text-[#3a3a52] text-xs tracking-[0.3em] uppercase mt-2 font-medium">
            Two Player Classic
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 mb-6">
          <ScoreCard
            player="X"
            score={scores.X}
            isActive={!gameOver && currentPlayer === "X"}
            isWinner={winner === "X"}
          />

          <div className="flex flex-col items-center px-4 py-4 rounded-2xl border border-[#1e1e2e] bg-[#13131a] flex-1">
            <span className="text-2xl font-semibold text-white tabular-nums">
              {draws}
            </span>
            <span className="text-xs text-[#4a4a5e] uppercase tracking-widest mt-1">
              Draw
            </span>
          </div>

          <ScoreCard
            player="O"
            score={scores.O}
            isActive={!gameOver && currentPlayer === "O"}
            isWinner={winner === "O"}
          />
        </div>

        <div className="mb-6">
          <StatusBar winner={winner} currentPlayer={currentPlayer} />
        </div>

        <div className="mb-8">
          <Board
            board={board}
            winningLine={winningLine}
            gameOver={gameOver}
            onCellClick={makeMove}
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={resetGame}
            className="flex-1 py-3.5 rounded-2xl bg-white text-[#0a0a0f] font-semibold text-sm tracking-wide
                       hover:bg-gray-100 active:scale-[0.97] transition-all duration-150 cursor-pointer"
          >
            New Round
          </button>
          <button
            onClick={resetAll}
            className="px-5 py-3.5 rounded-2xl border border-[#1e1e2e] bg-[#13131a] text-[#4a4a5e] font-medium text-sm
                       hover:border-[#2e2e44] hover:text-[#7a7a9e] active:scale-[0.97] transition-all duration-150 cursor-pointer"
            title="Reset scores"
          >
            Reset All
          </button>
        </div>

        <p className="text-center text-[#2a2a3e] text-xs mt-8 tracking-widest uppercase">
          vs · local · multiplayer
        </p>
      </div>
    </div>
  );
}
