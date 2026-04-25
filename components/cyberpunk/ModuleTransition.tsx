"use client";
import { useEffect, useState } from "react";

export default function ModuleTransition({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const raf = requestAnimationFrame(() => setActive(true));
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className={`module${active ? " active" : ""}`}>
      {children}
    </div>
  );
}
