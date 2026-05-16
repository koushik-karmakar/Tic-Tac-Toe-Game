import type { CellValue } from "../types";

interface CellProps {
  value: CellValue;
  index: number;
  isWinner: boolean;
  disabled: boolean;
  onClick: () => void;
}

export function Cell({ value, isWinner, disabled, onClick }: CellProps) {
  const isEmpty = value === null;

  return (
    <button
      onClick={onClick}
      disabled={disabled || !isEmpty}
      className={[
        "relative flex items-center justify-center",
        "rounded-2xl transition-all duration-200",
        "h-24 w-24 sm:h-28 sm:w-28",
        isWinner ? "cell-winner" : "bg-[#13131a] border border-[#1e1e2e]",
        isEmpty && !disabled
          ? "hover:bg-[#1a1a26] hover:border-[#2e2e44] hover:scale-[1.04] cursor-pointer"
          : "cursor-default",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label={value ? `Cell: ${value}` : "Empty cell"}
    >
      {value && (
        <span
          className={`display-font text-5xl sm:text-6xl ${value === "X" ? "mark-x" : "mark-o"}`}
        >
          {value}
        </span>
      )}
    </button>
  );
}
