import React, {createContext, useContext} from "react";
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {Background} from "../components";
import {C, FONT} from "../theme";

/** All scene times are seconds in the voiceover; the audio starts VO_DELAY frames into the scene. */
export const VO_DELAY = 8;
export const fr = (s: number) => Math.round(s * 30) + VO_DELAY;

// Screen space = screenshot px (900 wide) with the phone's status bar and browser bar cropped off.
export const SW = 900;
export const SH = 1788;
const PW = 680;
const K = PW / SW;
const PH = SH * K;

export type Box = [number, number, number, number]; // x, y, w, h
export type SceneSpec = {
  n: number;
  title: string;
  sub: string;
  shots: {s: number; src: string; crop?: number}[];
  cam?: {s: number; x: number; y: number; z: number}[];
  focus?: {s: number; box: Box | null}[];
  taps?: {s: number; x: number; y: number}[];
  captions?: {s: number; text: string}[];
  overlay?: React.ReactNode;
};

const ease = {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic)} as const;
const ZoomCtx = createContext(1);

const useKeyframes = (keys: {s: number; v: number[]}[], move: number) => {
  const f = useCurrentFrame();
  let cur = keys[0].v;
  for (let i = 1; i < keys.length; i++) {
    const p = interpolate(f, [fr(keys[i].s), fr(keys[i].s) + move], [0, 1], ease);
    cur = cur.map((a, j) => a + (keys[i].v[j] - a) * p);
  }
  return cur;
};

const Focus: React.FC<{keys: NonNullable<SceneSpec["focus"]>}> = ({keys}) => {
  const f = useCurrentFrame();
  const z = useContext(ZoomCtx);
  const boxed = keys.filter((k) => k.box) as {s: number; box: Box}[];
  const [x, y, w, h] = useKeyframes(boxed.map((k) => ({s: k.s, v: k.box})), 12);
  let o = 0;
  for (const k of keys) o += ((k.box ? 1 : 0) - o) * interpolate(f, [fr(k.s), fr(k.s) + 9], [0, 1], ease);
  const pulse = 0.5 + 0.5 * Math.sin(f / 6);
  const pad = 6;
  return (
    <div style={{position: "absolute", left: x - pad, top: y - pad, width: w + pad * 2, height: h + pad * 2, borderRadius: 26 / z,
      boxSizing: "border-box", border: `${6 / z}px solid ${C.gold}`, opacity: o,
      boxShadow: `0 0 0 4000px rgba(12,6,3,0.52), 0 0 ${(16 + pulse * 26) / z}px rgba(242,169,59,0.9)`}} />
  );
};

export const Finger: React.FC<{x: number; y: number; o?: number; press?: number}> = ({x, y, o = 1, press = 1}) => {
  const z = useContext(ZoomCtx);
  const r = 44 / z;
  return (
    <div style={{position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, boxSizing: "border-box", borderRadius: "50%",
      background: "rgba(255,255,255,0.45)", border: `${6 / z}px solid #fff`, opacity: o, transform: `scale(${press})`,
      boxShadow: `0 ${6 / z}px ${22 / z}px rgba(0,0,0,0.55)`}} />
  );
};

const Tap: React.FC<{s: number; x: number; y: number}> = ({s, x, y}) => {
  const f = useCurrentFrame() - fr(s);
  const z = useContext(ZoomCtx);
  if (f < -16 || f > 26) return null;
  const come = interpolate(f, [-16, -3], [1, 0], ease);
  const o = interpolate(f, [-16, -6, 14, 24], [0, 1, 1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const press = interpolate(f, [-3, 1, 8], [1.15, 0.78, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <>
      {[0, 7].map((d) => {
        const r = interpolate(f, [d, d + 18], [30, 130], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}) / z;
        const ro = interpolate(f, [d - 1, d, d + 18], [0, 0.95, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
        return <div key={d} style={{position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, boxSizing: "border-box",
          borderRadius: "50%", border: `${7 / z}px solid ${C.gold}`, opacity: ro}} />;
      })}
      <Finger x={x + (come * 90) / z} y={y + (come * 130) / z} o={o} press={press} />
    </>
  );
};

const Phone: React.FC<{spec: SceneSpec}> = ({spec}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame: f, fps, config: {damping: 18}});
  const cam = spec.cam ?? [];
  const [cx, cy, z] = useKeyframes([{s: -1, v: [SW / 2, SH / 2, 1]}, ...cam.map((c) => ({s: c.s, v: [c.x, c.y, c.z]}))], 24);
  // keep the camera inside the screen
  const hw = SW / 2 / z;
  const hh = SH / 2 / z;
  const x = Math.min(Math.max(cx, hw), SW - hw);
  const y = Math.min(Math.max(cy, hh), SH - hh);
  const bez = 16;
  return (
    <div style={{position: "absolute", left: (1080 - PW) / 2 - bez, top: 372, padding: bez, borderRadius: 62,
      background: "linear-gradient(160deg,#6b4530,#1e0f07)", opacity: enter, transform: `translateY(${(1 - enter) * 120}px)`,
      boxShadow: "0 40px 110px rgba(0,0,0,0.6), inset 0 0 0 2px rgba(255,255,255,0.10)"}}>
      <div style={{width: PW, height: PH, borderRadius: 46, overflow: "hidden", position: "relative", background: "#111"}}>
        <div style={{position: "absolute", left: 0, top: 0, width: SW, height: SH, transformOrigin: "0 0",
          transform: `scale(${K * z}) translate(${hw - x}px, ${hh - y}px)`}}>
          {spec.shots.map((sh, i) => (
            <Img key={i} src={staticFile(sh.src)} style={{position: "absolute", left: 0, top: -(sh.crop ?? 70), width: SW,
              opacity: i === 0 ? 1 : interpolate(f, [fr(sh.s), fr(sh.s) + 9], [0, 1], ease)}} />
          ))}
          <ZoomCtx.Provider value={z}>
            {spec.overlay}
            {spec.focus ? <Focus keys={spec.focus} /> : null}
            {(spec.taps ?? []).map((t) => <Tap key={t.s} {...t} />)}
          </ZoomCtx.Provider>
        </div>
      </div>
    </div>
  );
};

const Header: React.FC<{n: number; title: string; sub: string}> = ({n, title, sub}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = spring({frame: f, fps, config: {damping: 14}});
  const b = spring({frame: f - 5, fps, config: {damping: 16}});
  return (
    <div style={{position: "absolute", top: 92, left: 70, right: 70, direction: "rtl", fontFamily: FONT, color: C.white,
      display: "flex", gap: 28, alignItems: "center"}}>
      <div style={{width: 148, height: 148, flexShrink: 0, borderRadius: 40, background: `linear-gradient(135deg, ${C.gold}, #d9822b)`,
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 84, fontWeight: 800, color: C.bg1, transform: `scale(${a})`,
        boxShadow: "0 12px 40px rgba(242,169,59,0.35)"}}>{n}</div>
      <div style={{opacity: b, transform: `translateX(${(1 - b) * 60}px)`}}>
        <div style={{fontSize: 70, fontWeight: 800, lineHeight: 1.3, whiteSpace: "nowrap"}}>{title}</div>
        <div style={{fontSize: 38, fontWeight: 500, color: C.muted, lineHeight: 1.45, whiteSpace: "nowrap"}}>{sub}</div>
      </div>
    </div>
  );
};

const Captions: React.FC<{items: NonNullable<SceneSpec["captions"]>}> = ({items}) => {
  const f = useCurrentFrame();
  const idx = items.reduce((acc, it, i) => (f >= fr(it.s) ? i : acc), -1);
  if (idx < 0) return null;
  const p = interpolate(f - fr(items[idx].s), [0, 9], [0, 1], ease);
  return (
    <div style={{position: "absolute", left: 40, right: 40, top: 1772, display: "flex", justifyContent: "center"}}>
      <div style={{opacity: p, transform: `translateY(${(1 - p) * 18}px)`, color: C.goldSoft, fontFamily: FONT, fontSize: 42, fontWeight: 700,
        direction: "rtl", whiteSpace: "nowrap", lineHeight: 1.5}}>{items[idx].text}</div>
    </div>
  );
};

export const StepScene: React.FC<{spec: SceneSpec; total: number}> = ({spec, total}) => (
  <AbsoluteFill>
    <Background />
    <Phone spec={spec} />
    <Header n={spec.n} title={spec.title} sub={spec.sub} />
    {spec.captions ? <Captions items={spec.captions} /> : null}
    <div style={{position: "absolute", bottom: 48, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 12, direction: "rtl"}}>
      {Array.from({length: total}).map((_, i) => (
        <div key={i} style={{width: i + 1 === spec.n ? 60 : 22, height: 10, borderRadius: 5,
          background: i < spec.n ? C.gold : "rgba(255,255,255,0.2)"}} />
      ))}
    </div>
  </AbsoluteFill>
);
