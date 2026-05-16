import { useState, useCallback } from 'react';
import type { GameState } from './types';
import { checkWinner, checkDraw } from './gameLogic';

const initialState = (): GameState => ({
  board: Array(9).fill(null),
  currentPlayer: 'X',
  winner: null,
  winningLine: null,
  scores: { X: 0, O: 0 },
  draws: 0,
  gameOver: false,
});

export function useGameState() {
  const [state, setState] = useState<GameState>(initialState());

  const makeMove = useCallback((index: number) => {
    setState((prev) => {
      if (prev.gameOver || prev.board[index]) return prev;

      const newBoard = [...prev.board];
      newBoard[index] = prev.currentPlayer;

      const result = checkWinner(newBoard);
      if (result) {
        return {
          ...prev,
          board: newBoard,
          winner: result.winner,
          winningLine: result.line,
          gameOver: true,
          scores: { ...prev.scores, [result.winner]: prev.scores[result.winner] + 1 },
        };
      }

      if (checkDraw(newBoard)) {
        return { ...prev, board: newBoard, winner: 'Draw', gameOver: true, draws: prev.draws + 1 };
      }

      return {
        ...prev,
        board: newBoard,
        currentPlayer: prev.currentPlayer === 'X' ? 'O' : 'X',
      };
    });
  }, []);

  const resetGame = useCallback(() => {
    setState((prev) => ({
      ...prev,
      board: Array(9).fill(null),
      currentPlayer: 'X',
      winner: null,
      winningLine: null,
      gameOver: false,
    }));
  }, []);

  const resetAll = useCallback(() => {
    setState(initialState());
  }, []);

  return { state, makeMove, resetGame, resetAll };
}
