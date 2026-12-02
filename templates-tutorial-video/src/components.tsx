import React from "react";
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from "remotion";
import {C, FONT, K, PHONE_W, SCREEN_H, SHOT_CROP_TOP} from "./theme";

export const Background: React.FC = () => {
  const f = useCurrentFrame();
  const a = f * 0.4;
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 30%, ${C.bg2} 0%, #371f13 55%, ${C.bg1} 100%)`, overflow: "hidden"}}>
      {/* Islamic-geometry inspired soft shapes */}
      {[0, 1, 2].map((i) => (
        <div key={i} style={{
          position: "absolute",
          width: 700 + i * 260, height: 700 + i * 260,
          left: 540 - (700 + i * 260) / 2, top: 960 - (700 + i * 260) / 2,
          border: `2px solid rgba(242,169,59,${0.10 - i * 0.025})`,
          transform: `rotate(${a * (i % 2 ? -1 : 1) + i * 22.5}deg)`,
          borderRadius: 40,
        }} />
      ))}
      <div style={{position: "absolute", width: 900, height: 900, borderRadius: 450, right: -450, top: -300,
        background: "radial-gradient(circle, rgba(242,169,59,0.18), transparent 65%)"}} />
      <div style={{position: "absolute", width: 900, height: 900, borderRadius: 450, left: -450, bottom: -300,
        background: "radial-gradient(circle, rgba(201,162,122,0.16), transparent 65%)"}} />
    </AbsoluteFill>
  );
};

export const StepHeader: React.FC<{n: number; title: string; sub: string}> = ({n, title, sub}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 14}});
  const s2 = spring({frame: f - 6, fps, config: {damping: 16}});
  return (
    <div style={{position: "absolute", zIndex: 10, top: 90, left: 80, right: 80, direction: "rtl", fontFamily: FONT, color: C.white}}>
      <div style={{display: "flex", alignItems: "center", gap: 24, transform: `translateX(${(1 - s) * 120}px)`, opacity: s}}>
        <div style={{width: 96, height: 96, borderRadius: 28, background: `linear-gradient(135deg, ${C.gold}, #d9822b)`,
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 58, fontWeight: 800, color: C.bg1,
          boxShadow: "0 12px 40px rgba(242,169,59,0.45)"}}>{n}</div>
        <div style={{fontSize: 40, fontWeight: 600, color: C.goldSoft}}>الخطوة {["","الأولى","الثانية","الثالثة","الرابعة","الخامسة","السادسة","الأخيرة"][n]}</div>
      </div>
      <div style={{fontSize: 72, fontWeight: 800, marginTop: 22, lineHeight: 1.25, opacity: s2, transform: `translateY(${(1 - s2) * 40}px)`}}>{title}</div>
      <div style={{fontSize: 40, fontWeight: 500, color: C.muted, marginTop: 10, lineHeight: 1.45, opacity: s2}}>{sub}</div>
    </div>
  );
};

/** Phone mockup showing a cropped screenshot. scrollY in screenshot px. */
export const Phone: React.FC<{
  src: string; top?: number; children?: React.ReactNode; scrollY?: number;
  zoom?: number; focus?: [number, number]; overlaySrc?: string; overlayOpacity?: number;
}> = ({src, top = 520, children, scrollY = 0, zoom = 1, focus = [540, 1073], overlaySrc, overlayOpacity = 0}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame: f, fps, config: {damping: 15}, durationInFrames: 25});
  const screenH = SCREEN_H * K;
  const bez = 18;
  const imgStyle: React.CSSProperties = {position: "absolute", width: PHONE_W, top: (-SHOT_CROP_TOP - scrollY) * K, left: 0};
  return (
    <div style={{position: "absolute", left: (1080 - PHONE_W) / 2 - bez, top,
      transform: `translateY(${(1 - enter) * 300}px) scale(${zoom})`,
      transformOrigin: `${bez + focus[0] * K}px ${bez + focus[1] * K}px`,
      opacity: enter}}>
      <div style={{padding: bez, borderRadius: 64, background: "linear-gradient(160deg,#5a3824,#1e0f07)",
        boxShadow: "0 40px 120px rgba(0,0,0,0.6), inset 0 0 0 2px rgba(255,255,255,0.08)"}}>
        <div style={{width: PHONE_W, height: screenH, borderRadius: 46, overflow: "hidden", position: "relative", background: "#000"}}>
          <Img src={staticFile(src)} style={imgStyle} />
          {overlaySrc ? <Img src={staticFile(overlaySrc)} style={{...imgStyle, opacity: overlayOpacity}} /> : null}
          <div style={{position: "absolute", inset: 0, top: -scrollY * K}}>{children}</div>
        </div>
      </div>
    </div>
  );
};

/** Animated finger tap at screenshot coordinates (x, y relative to cropped screen). */
export const Tap: React.FC<{x: number; y: number; at: number; label?: string; labelSide?: "left" | "right"}> = ({x, y, at, label, labelSide = "right"}) => {
  const f = useCurrentFrame() - at;
  const {fps} = useVideoConfig();
  if (f < -12) return null;
  const appear = spring({frame: f + 12, fps, config: {damping: 12}});
  const press = interpolate(f, [0, 4, 10], [1, 0.8, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const rings = [0, 12, 24].map((d) => {
    const t = ((f - d) % 36 + 36) % 36;
    const on = f - d >= 0;
    return {r: interpolate(t, [0, 36], [20, 110]), o: on ? interpolate(t, [0, 36], [0.8, 0]) : 0};
  });
  const px = x * K, py = y * K;
  const ls = spring({frame: f - 4, fps, config: {damping: 14}});
  return (
    <>
      {rings.map((r, i) => (
        <div key={i} style={{position: "absolute", left: px - r.r, top: py - r.r, width: r.r * 2, height: r.r * 2,
          borderRadius: "50%", border: `5px solid ${C.gold}`, opacity: r.o}} />
      ))}
      <div style={{position: "absolute", left: px - 34, top: py - 34, width: 68, height: 68, borderRadius: "50%",
        background: "rgba(255,255,255,0.85)", border: `6px solid ${C.gold}`,
        transform: `scale(${appear * press})`, boxShadow: "0 6px 24px rgba(0,0,0,0.5)"}} />
      {label ? (
        <div style={{position: "absolute", top: py - 34,
          ...(labelSide === "right" ? {left: px + 60} : {right: PHONE_W - px + 60}),
          background: C.gold, color: C.bg1, fontFamily: FONT, fontWeight: 800, fontSize: 30, padding: "8px 22px",
          borderRadius: 18, whiteSpace: "nowrap", direction: "rtl", opacity: ls, transform: `scale(${ls})`,
          boxShadow: "0 8px 24px rgba(0,0,0,0.4)"}}>{label}</div>
      ) : null}
    </>
  );
};

/** Highlight box in screenshot coordinates. */
export const Highlight: React.FC<{x: number; y: number; w: number; h: number; at: number; radius?: number}> = ({x, y, w, h, at, radius = 24}) => {
  const f = useCurrentFrame() - at;
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 13}});
  const pulse = 0.5 + 0.5 * Math.sin(f / 5);
  if (f < 0) return null;
  return (
    <div style={{position: "absolute", left: x * K, top: y * K, width: w * K, height: h * K, borderRadius: radius,
      border: `5px solid ${C.gold}`, boxShadow: `0 0 ${20 + pulse * 30}px rgba(242,169,59,0.8), inset 0 0 30px rgba(242,169,59,0.25)`,
      opacity: s, transform: `scale(${interpolate(s, [0, 1], [1.15, 1])})`}} />
  );
};

/** Dim everything except a region (spotlight). */
export const Spotlight: React.FC<{x: number; y: number; w: number; h: number; at: number}> = ({x, y, w, h, at}) => {
  const f = useCurrentFrame() - at;
  const o = interpolate(f, [0, 12], [0, 0.55], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad)});
  return (
    <div style={{position: "absolute", left: x * K, top: y * K, width: w * K, height: h * K, borderRadius: 24,
      boxShadow: `0 0 0 3000px rgba(5,10,20,${o})`}} />
  );
};

export const Caption: React.FC<{text: string; at: number; y?: number}> = ({text, at, y = 1785}) => {
  const f = useCurrentFrame() - at;
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 15}});
  if (f < 0) return null;
  return (
    <div style={{position: "absolute", left: 60, right: 60, top: y, display: "flex", justifyContent: "center",
      opacity: s, transform: `translateY(${(1 - s) * 30}px)`}}>
      <div style={{background: "rgba(42,22,12,0.94)", border: `2px solid rgba(242,169,59,0.5)`, color: C.white,
        fontFamily: FONT, fontSize: 36, fontWeight: 600, padding: "12px 30px", borderRadius: 22, direction: "rtl"}}>{text}</div>
    </div>
  );
};

export const ProgressBar: React.FC<{step: number; total?: number}> = ({step, total = 6}) => {
  return (
    <div style={{position: "absolute", bottom: 28, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 14, direction: "rtl"}}>
      {Array.from({length: total}).map((_, i) => (
        <div key={i} style={{width: i + 1 === step ? 70 : 22, height: 12, borderRadius: 6,
          background: i + 1 <= step ? C.gold : "rgba(255,255,255,0.18)"}} />
      ))}
    </div>
  );
};
