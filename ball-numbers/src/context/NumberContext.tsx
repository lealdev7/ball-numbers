import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

interface NumberContextType {
  numbers: string[];
  setInput: (value: string) => void;
}

const NumberContext = createContext<NumberContextType | undefined>(undefined);

export function NumberProvider({ children }: { children: ReactNode }) {
  const [numbers, setNumbers] = useState<string[]>([]);

  const setInput = (value: string) => {
    const parsed = value
      .trim()
      .split(/\s+/)
      .filter((n) => n !== "")
      .slice(0, 6); // máximo 6 bolas
    setNumbers(parsed);
  };

  return (
    <NumberContext.Provider value={{ numbers, setInput }}>
      {children}
    </NumberContext.Provider>
  );
}

export function useNumbers() {
  const context = useContext(NumberContext);
  if (!context) throw new Error("useNumbers must be used within NumberProvider");
  return context;
}