import { useEffect, useState } from "react";

type Advice = {
  id: number;
  advice: string;
};

export function useAdvice() {
  const [advice, setAdvice] = useState<Advice | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchAdvice = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        `https://api.adviceslip.com/advice?timestamp=${Date.now()}`
      );
      const data = await res.json();
      setAdvice(data.slip);
    } catch (error) {
      console.error("Failed to fetch advice", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdvice();
  }, []);

  return { advice, loading, fetchAdvice };
}
