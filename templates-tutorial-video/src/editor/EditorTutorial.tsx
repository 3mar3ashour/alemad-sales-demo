import React, {useEffect, useState} from "react";
import {AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, Sequence, Series, spring, staticFile, useCurrentFrame, useDelayRender, useVideoConfig} from "remotion";
import "@fontsource/cairo/arabic-500.css";
import "@fontsource/cairo/arabic-600.css";
import "@fontsource/cairo/arabic-700.css";
import "@fontsource/cairo/arabic-800.css";
import "@fontsource/cairo/arabic-900.css";
import "@fontsource/cairo/latin-500.css";
import "@fontsource/cairo/latin-700.css";
import "@fontsource/cairo/latin-800.css";
import {Background} from "../components";
import {C, FONT} from "../theme";
import {fr, StepScene, VO_DELAY} from "./kit";
import {STEPS} from "./scenes";

const cl = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const white = "brightness(0) invert(1)";

const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const move = interpolate(f, [72, 100], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
  const t = (d: number) => spring({frame: f - d, fps, config: {damping: 15}});
  return (
    <AbsoluteFill style={{fontFamily: FONT, direction: "rtl", color: C.white, textAlign: "center"}}>
      <Background />
      <div style={{position: "absolute", left: 140, top: 720 - 420 * move, width: 800, height: 480, transform: `scale(${1.1 - 0.3 * move})`}}>
        <OffthreadVideo src={staticFile("midad-logo.webm")} transparent muted style={{width: 800, height: 480, filter: white}} />
      </div>
      <div style={{position: "absolute", left: 80, right: 80, top: 860}}>
        <div style={{fontSize: 50, fontWeight: 600, color: C.goldSoft, opacity: t(90)}}>دليل الفروع</div>
        <div style={{fontSize: 128, fontWeight: 900, lineHeight: 1.35, opacity: t(98), transform: `translateY(${(1 - t(98)) * 40}px)`}}>محرّر الفيديو</div>
        <div style={{fontSize: 50, fontWeight: 500, color: C.muted, lineHeight: 1.6, marginTop: 16, opacity: t(110)}}>
          شرح خطوة بخطوة<br />من فيديو جديد إلى التصدير
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = (d: number) => spring({frame: f - d, fps, config: {damping: 14}});
  return (
    <AbsoluteFill style={{fontFamily: FONT, direction: "rtl", color: C.white, textAlign: "center"}}>
      <Background />
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
        <div style={{width: 220, height: 220, borderRadius: 110, background: `linear-gradient(135deg, ${C.gold}, #d9822b)`, display: "flex",
          alignItems: "center", justifyContent: "center", transform: `scale(${t(0)})`}}>
          <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke={C.bg1} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
            strokeDasharray={30} strokeDashoffset={interpolate(f, [8, 28], [30, 0], cl)}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        </div>
        <div style={{fontSize: 100, fontWeight: 900, marginTop: 56, opacity: t(14)}}>فيديو فرعك جاهز!</div>
        <div style={{fontSize: 50, fontWeight: 500, color: C.muted, opacity: t(24)}}>بهوية المعهد المتوسط للعلوم الشرعية</div>
        <Img src={staticFile("midad-logo.png")} style={{width: 460, marginTop: 110, filter: white, opacity: t(60)}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// voiceover lengths in seconds (public/vo3/NN.mp3)
const VO = [13.40, 6.77, 11.00, 13.56, 18.36, 13.01, 11.00, 12.93, 16.59, 13.24, 13.01, 11.96, 13.32, 6.53];
const SCENES = VO.map((sec, i) => ({
  id: i === 0 ? "Intro" : i === 13 ? "Outro" : `Step${i}`,
  vo: `vo3/${String(i).padStart(2, "0")}.mp3`,
  dur: fr(sec) + (i === 13 ? 45 : 12),
}));
export const EDITOR_TOTAL = SCENES.reduce((a, s) => a + s.dur, 0);
export const EDITOR_STARTS = SCENES.map((_, i) => SCENES.slice(0, i).reduce((a, s) => a + s.dur, 0));

const Fade: React.FC<{dur: number; children: React.ReactNode}> = ({dur, children}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{opacity: interpolate(f, [0, 6, dur - 6, dur], [0, 1, 1, 0], cl)}}>{children}</AbsoluteFill>;
};

export const EditorTutorial: React.FC = () => {
  const {delayRender, continueRender} = useDelayRender();
  const [handle] = useState(() => delayRender("fonts"));
  useEffect(() => {
    Promise.all([500, 600, 700, 800, 900].map((w) => document.fonts.load(`${w} 40px Cairo`, "قالب"))).finally(() => continueRender(handle));
  }, [handle, continueRender]);
  return (
    <AbsoluteFill style={{background: "#371f13"}}>
      <Series>
        {SCENES.map(({id, vo, dur}, i) => (
          <Series.Sequence key={id} name={id} durationInFrames={dur}>
            <Fade dur={dur}>
              {i === 0 ? <Intro /> : i === 13 ? <Outro /> : <StepScene spec={STEPS[i - 1]} total={STEPS.length} />}
            </Fade>
            <Sequence from={VO_DELAY}><Audio src={staticFile(vo)} volume={0.88} /></Sequence>
          </Series.Sequence>
        ))}
      </Series>
    </AbsoluteFill>
  );
};
