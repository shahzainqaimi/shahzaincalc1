"use client";

import { useCallback, useEffect, useReducer } from "react";

type Operator = "+" | "-" | "×" | "÷";

interface CalcState {
  current: string;
  prev: string | null;
  op: Operator | null;
  overwrite: boolean;
}

type Action =
  | { type: "digit"; digit: string }
  | { type: "dot" }
  | { type: "operator"; op: Operator }
  | { type: "equals" }
  | { type: "clear" }
  | { type: "backspace" }
  | { type: "percent" }
  | { type: "toggleSign" };

const round = (n: number) => parseFloat(n.toFixed(12));

function calculate(a: number, b: number, op: Operator): number | null {
  switch (op) {
    case "+":
      return round(a + b);
    case "-":
      return round(a - b);
    case "×":
      return round(a * b);
    case "÷":
      return b === 0 ? null : round(a / b);
  }
}

function formatNumber(value: string): string {
  if (value === "Error") return value;
  const [intPart, decPart] = value.split(".");
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return decPart !== undefined ? `${grouped}.${decPart}` : grouped;
}

const initialState: CalcState = {
  current: "0",
  prev: null,
  op: null,
  overwrite: false,
};

function reducer(state: CalcState, action: Action): CalcState {
  switch (action.type) {
    case "digit": {
      const { digit } = action;
      if (state.current === "Error") {
        return { ...state, current: digit, overwrite: false };
      }
      if (state.overwrite) {
        return { ...state, current: digit, overwrite: false };
      }
      if (state.current.replace("-", "").replace(".", "").length >= 15) return state;
      const next = state.current === "0" ? digit : state.current + digit;
      return { ...state, current: next === "-0" ? "0" : next };
    }
    case "dot": {
      if (state.current === "Error") {
        return { ...state, current: "0.", overwrite: false };
      }
      if (state.overwrite) {
        return { ...state, current: "0.", overwrite: false };
      }
      if (state.current.includes(".")) return state;
      return { ...state, current: state.current + "." };
    }
    case "operator": {
      const { op } = action;
      if (state.current === "Error") {
        return { ...state, prev: null, op, overwrite: true };
      }
      if (state.prev !== null && state.op !== null && !state.overwrite) {
        const result = calculate(parseFloat(state.prev), parseFloat(state.current), state.op);
        if (result === null) {
          return { ...state, current: "Error", prev: null, op, overwrite: true };
        }
        return { ...state, prev: String(result), op, overwrite: true };
      }
      return { ...state, prev: state.current, op, overwrite: true };
    }
    case "equals": {
      if (state.op === null || state.prev === null) return state;
      const result = calculate(parseFloat(state.prev), parseFloat(state.current), state.op);
      if (result === null) {
        return { ...state, current: "Error", prev: null, op: null, overwrite: false };
      }
      return {
        ...state,
        current: String(result),
        prev: null,
        op: null,
        overwrite: true,
      };
    }
    case "clear":
      return initialState;
    case "backspace": {
      if (state.current === "Error") {
        return { ...state, current: "0", overwrite: false };
      }
      if (state.overwrite) {
        return { ...state, current: "0", overwrite: false };
      }
      const next = state.current.slice(0, -1);
      if (next === "" || next === "-") {
        return { ...state, current: "0" };
      }
      return { ...state, current: next };
    }
    case "percent": {
      const value = parseFloat(state.current);
      if (!Number.isFinite(value)) return state;
      return { ...state, current: String(round(value / 100)), overwrite: false };
    }
    case "toggleSign": {
      if (state.current === "Error" || state.current === "0") return state;
      const next = state.current.startsWith("-")
        ? state.current.slice(1)
        : `-${state.current}`;
      return { ...state, current: next };
    }
  }
}

const BackspaceIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="rotate-180"
  >
    <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
    <path d="M18 9l-6 6" />
    <path d="M12 9l6 6" />
  </svg>
);

interface KeyProps {
  label: React.ReactNode;
  onClick: () => void;
  className?: string;
  ariaLabel?: string;
}

function Key({ label, onClick, className = "", ariaLabel }: KeyProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`flex h-11 select-none items-center justify-center rounded-xl text-lg font-semibold tracking-wide transition-all duration-150 active:scale-95 focus-visible:ring-2 focus-visible:ring-violet-400/70 focus-visible:outline-none sm:h-12 ${className}`}
    >
      {label}
    </button>
  );
}

export default function Calculator() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleKey = useCallback((e: KeyboardEvent) => {
    const { key } = e;
    if (/^[0-9]$/.test(key)) {
      e.preventDefault();
      dispatch({ type: "digit", digit: key });
    } else if (key === ".") {
      e.preventDefault();
      dispatch({ type: "dot" });
    } else if (key === "+") {
      e.preventDefault();
      dispatch({ type: "operator", op: "+" });
    } else if (key === "-") {
      e.preventDefault();
      dispatch({ type: "operator", op: "-" });
    } else if (key === "*" || key === "x" || key === "X") {
      e.preventDefault();
      dispatch({ type: "operator", op: "×" });
    } else if (key === "/") {
      e.preventDefault();
      dispatch({ type: "operator", op: "÷" });
    } else if (key === "%") {
      e.preventDefault();
      dispatch({ type: "percent" });
    } else if (key === "Enter" || key === "=") {
      e.preventDefault();
      dispatch({ type: "equals" });
    } else if (key === "Backspace") {
      e.preventDefault();
      dispatch({ type: "backspace" });
    } else if (key === "Escape") {
      e.preventDefault();
      dispatch({ type: "clear" });
    }
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  const displayValue = formatNumber(state.current);
  const exprLine =
    state.prev !== null && state.op !== null
      ? `${formatNumber(state.prev)} ${state.op}`
      : "";
  const fontClass =
    displayValue.length > 15
      ? "text-xl sm:text-2xl"
      : displayValue.length > 9
        ? "text-3xl sm:text-4xl"
        : "text-4xl sm:text-5xl";

  const opClass = (op: Operator) =>
    state.op === op && state.overwrite
      ? "border-transparent bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-lg shadow-violet-500/30"
      : "border-white/[0.06] bg-white/[0.06] text-violet-300 hover:bg-violet-500/15";

  return (
    <section
      aria-label="Shahzain calculator"
      className="m-auto w-full max-w-[21rem] rounded-[1.6rem] border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-black/50 backdrop-blur-xl"
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-400" />
          Standard
        </div>
      </div>

      <div
        aria-live="polite"
        key={state.current}
        className="mb-4 flex min-h-[4.75rem] flex-col items-end justify-end gap-0.5 overflow-hidden rounded-xl border border-white/5 bg-black/40 px-4 py-3 shadow-inner"
      >
        <div className="h-4 max-w-full truncate font-mono text-xs text-zinc-500">
          {exprLine || "\u00A0"}
        </div>
        <div
          className={`animate-pop max-w-full break-all text-right font-mono font-medium leading-none tracking-tight text-white tabular-nums ${fontClass}`}
        >
          {displayValue}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        <Key
          label="AC"
          ariaLabel="All clear"
          onClick={() => dispatch({ type: "clear" })}
          className="border border-rose-400/10 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20"
        />
        <Key
          label={<BackspaceIcon />}
          ariaLabel="Backspace"
          onClick={() => dispatch({ type: "backspace" })}
          className="border border-amber-400/10 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20"
        />
        <Key
          label="%"
          ariaLabel="Percent"
          onClick={() => dispatch({ type: "percent" })}
          className="border border-amber-400/10 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20"
        />
        <Key
          label="÷"
          ariaLabel="Divide"
          onClick={() => dispatch({ type: "operator", op: "÷" })}
          className={`border ${opClass("÷")}`}
        />

        {["7", "8", "9"].map((d) => (
          <Key
            key={d}
            label={d}
            onClick={() => dispatch({ type: "digit", digit: d })}
            className="border border-white/[0.06] bg-white/[0.06] text-zinc-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:bg-white/[0.12]"
          />
        ))}
        <Key
          label="×"
          ariaLabel="Multiply"
          onClick={() => dispatch({ type: "operator", op: "×" })}
          className={`border ${opClass("×")}`}
        />

        {["4", "5", "6"].map((d) => (
          <Key
            key={d}
            label={d}
            onClick={() => dispatch({ type: "digit", digit: d })}
            className="border border-white/[0.06] bg-white/[0.06] text-zinc-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:bg-white/[0.12]"
          />
        ))}
        <Key
          label="−"
          ariaLabel="Subtract"
          onClick={() => dispatch({ type: "operator", op: "-" })}
          className={`border ${opClass("-")}`}
        />

        {["1", "2", "3"].map((d) => (
          <Key
            key={d}
            label={d}
            onClick={() => dispatch({ type: "digit", digit: d })}
            className="border border-white/[0.06] bg-white/[0.06] text-zinc-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:bg-white/[0.12]"
          />
        ))}
        <Key
          label="+"
          ariaLabel="Add"
          onClick={() => dispatch({ type: "operator", op: "+" })}
          className={`border ${opClass("+")}`}
        />

        <Key
          label="±"
          ariaLabel="Toggle negative"
          onClick={() => dispatch({ type: "toggleSign" })}
          className="border border-white/[0.06] bg-white/[0.06] text-zinc-100 hover:bg-white/[0.12]"
        />
        <Key
          label="0"
          onClick={() => dispatch({ type: "digit", digit: "0" })}
          className="border border-white/[0.06] bg-white/[0.06] text-zinc-100 hover:bg-white/[0.12]"
        />
        <Key
          label="."
          ariaLabel="Decimal point"
          onClick={() => dispatch({ type: "dot" })}
          className="border border-white/[0.06] bg-white/[0.06] text-zinc-100 hover:bg-white/[0.12]"
        />
        <Key
          label="="
          ariaLabel="Equals"
          onClick={() => dispatch({ type: "equals" })}
          className="border border-white/10 bg-gradient-to-br from-violet-500 via-indigo-500 to-fuchsia-500 text-white shadow-lg shadow-indigo-500/40 hover:brightness-110"
        />
      </div>
    </section>
  );
}