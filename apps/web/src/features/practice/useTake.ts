import { useCallback, useState } from "react";
import type { Take, TakeInput } from "./take/take";

export function useTake() {
  const [take, setTake] = useState<Take | null>(null);
  const [resetCount, setResetCount] = useState(0);

  const acceptTake = useCallback((input: TakeInput) => {
    setTake({ id: crypto.randomUUID(), ...input });
  }, []);

  const discardTake = useCallback(() => {
    setTake(null);
    setResetCount((count) => count + 1);
  }, []);

  return { take, resetCount, acceptTake, discardTake };
}
