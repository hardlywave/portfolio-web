"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { SCENE_CONFIG, SCENE_CONFIG_MOBILE } from "@/constants/sceneConfig";

declare global {
  interface Window {
    __sceneOverride?: {
      camera: [number, number, number];
      left: [number, number];
      right: [number, number];
    } | null;
  }
}

function pathnameToModule(p: string): string {
  if (p === "/") return "hero";
  if (p.startsWith("/expertise")) return "expertise";
  if (p.startsWith("/projects")) return "projects";
  if (p.startsWith("/contact")) return "contact";
  if (p.startsWith("/about")) return "about";
  return "hero";
}

function Slider({
  label,
  value,
  min,
  max,
  step = 0.5,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
}) {
  return (
    <label
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        fontSize: 10,
        color: "var(--fg-dim)",
        letterSpacing: "0.2em",
      }}
    >
      <span style={{ width: 18, color: "var(--neon-2)", flexShrink: 0 }}>
        {label}
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        style={{ flex: 1, accentColor: "var(--neon-2)", cursor: "pointer" }}
      />
      <span
        style={{
          width: 38,
          textAlign: "right",
          color: "var(--fg)",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {value.toFixed(1)}
      </span>
    </label>
  );
}

function Section({
  title,
  color,
  children,
}: {
  title: string;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div
        style={{
          fontSize: 9,
          letterSpacing: "0.35em",
          color,
          marginBottom: 6,
          borderBottom: `1px solid ${color}40`,
          paddingBottom: 4,
        }}
      >
        {title}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
        {children}
      </div>
    </div>
  );
}

export default function SceneDebug() {
  const pathname = usePathname();
  const moduleKey = pathnameToModule(pathname);

  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [copied, setCopied] = useState(false);

  const [cam, setCam] = useState<[number, number, number]>([0, 2, 14]);
  const [left, setLeft] = useState<[number, number]>([0, 0]);
  const [right, setRight] = useState<[number, number]>([0, 0]);

  // Toggle with backtick `
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (
        e.key === "`" &&
        !["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)
      ) {
        setOpen((v) => !v);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Detect mobile
  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Reset sliders when module or mobile flag changes
  useEffect(() => {
    const cfg =
      (mobile ? SCENE_CONFIG_MOBILE : SCENE_CONFIG)[moduleKey] ??
      SCENE_CONFIG.hero;
    setCam([...cfg.camera] as [number, number, number]);
    setLeft([...cfg.left] as [number, number]);
    setRight([...cfg.right] as [number, number]);
    window.__sceneOverride = null;
  }, [moduleKey, mobile]);

  // Push override on every slider change
  useEffect(() => {
    window.__sceneOverride = { camera: cam, left, right };
  }, [cam, left, right]);

  // Clean up on unmount
  useEffect(
    () => () => {
      window.__sceneOverride = null;
    },
    [],
  );

  function copy() {
    const key = mobile ? "SCENE_CONFIG_MOBILE" : "SCENE_CONFIG";
    const text = `// ${key}.${moduleKey}
camera: [${cam.map((v) => v.toFixed(1)).join(", ")}],
left:   [${left.map((v) => v.toFixed(1)).join(", ")}],
right:  [${right.map((v) => v.toFixed(1)).join(", ")}],`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  const panelStyle: React.CSSProperties = {
    position: "fixed",
    top: 72,
    right: 0,
    zIndex: 9998,
    width: 260,
    background: "rgba(5,6,10,0.96)",
    border: "1px solid rgba(0,240,255,0.25)",
    borderRight: "none",
    opacity: 0.9,
    padding: "12px 14px",
    fontFamily: "var(--font-jetbrains-mono), monospace",
    backdropFilter: "blur(8px)",
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        style={{
          position: "fixed",
          top: 120,
          right: 0,
          zIndex: 9998,
          background: "rgba(5,6,10,0.9)",
          border: "1px solid rgba(0,240,255,0.25)",
          borderRight: "none",
          color: "var(--neon-2)",
          fontSize: 9,
          opacity: 0.8,
          letterSpacing: "0.3em",
          padding: "6px 10px",
          cursor: "pointer",
          fontFamily: "var(--font-jetbrains-mono), monospace",
        }}
      >
        PLAY WITH `
      </button>
    );
  }

  return (
    <div style={panelStyle}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 10,
        }}
      >
        <span
          style={{
            fontSize: 9,
            letterSpacing: "0.35em",
            color: "var(--neon-2)",
          }}
        >
          SCENE.DEBUG · {moduleKey.toUpperCase()} · {mobile ? "MOB" : "DSK"}
        </span>
        <button
          onClick={() => setOpen(false)}
          style={{
            background: "none",
            border: "none",
            color: "var(--fg-dim)",
            cursor: "pointer",
            fontSize: 12,
            padding: 0,
          }}
        >
          ×
        </button>
      </div>

      {/* Camera */}
      <Section title="CAMERA" color="var(--neon-2)">
        <Slider
          label="X"
          value={cam[0]}
          min={-20}
          max={20}
          onChange={(v) => setCam([v, cam[1], cam[2]])}
        />
        <Slider
          label="Y"
          value={cam[1]}
          min={-10}
          max={20}
          onChange={(v) => setCam([cam[0], v, cam[2]])}
        />
        <Slider
          label="Z"
          value={cam[2]}
          min={5}
          max={30}
          onChange={(v) => setCam([cam[0], cam[1], v])}
        />
      </Section>

      {/* Left cluster */}
      <Section title="LEFT CLUSTER" color="var(--neon-1)">
        <Slider
          label="X"
          value={left[0]}
          min={-15}
          max={15}
          onChange={(v) => setLeft([v, left[1]])}
        />
        <Slider
          label="Y"
          value={left[1]}
          min={-15}
          max={15}
          onChange={(v) => setLeft([left[0], v])}
        />
      </Section>

      {/* Right cluster */}
      <Section title="RIGHT CLUSTER" color="var(--neon-3)">
        <Slider
          label="X"
          value={right[0]}
          min={-15}
          max={15}
          onChange={(v) => setRight([v, right[1]])}
        />
        <Slider
          label="Y"
          value={right[1]}
          min={-15}
          max={15}
          onChange={(v) => setRight([right[0], v])}
        />
      </Section>

      {/* Copy */}
      <button
        onClick={copy}
        style={{
          width: "100%",
          marginTop: 4,
          background: copied ? "rgba(0,240,255,0.15)" : "transparent",
          border: "1px solid rgba(0,240,255,0.3)",
          color: copied ? "var(--neon-2)" : "var(--fg-dim)",
          fontSize: 9,
          letterSpacing: "0.3em",
          padding: "7px 0",
          cursor: "pointer",
          transition: "all 200ms ease",
          fontFamily: "var(--font-jetbrains-mono), monospace",
        }}
      >
        {copied ? "✓ COPIED" : "COPY CONFIG →"}
      </button>
    </div>
  );
}
