import React from "react";
import {AbsoluteFill, Easing, interpolate, OffthreadVideo, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {Background} from "../components";
import {C, FONT} from "../theme";

export const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  // logo animates in the center, then moves up to make room for the title
  const move = interpolate(f, [80, 110], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic)});
  const logoTop = interpolate(move, [0, 1], [720, 170]);
  const logoScale = interpolate(move, [0, 1], [1.15, 0.75]);
  const t1 = spring({frame: f - 100, fps, config: {damping: 14}});
  const t2 = spring({frame: f - 110, fps, config: {damping: 14}});
  const t3 = spring({frame: f - 125, fps, config: {damping: 14}});
  return (
    <AbsoluteFill style={{fontFamily: FONT, direction: "rtl", color: C.white}}>
      <Background />
      <div style={{position: "absolute", left: 140, top: logoTop, width: 800, height: 480, transform: `scale(${logoScale})`}}>
        <OffthreadVideo src={staticFile("midad-logo.webm")} transparent muted
          style={{width: 800, height: 480, filter: "brightness(0) invert(1)"}} />
      </div>
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center", flexDirection: "column", padding: 80, paddingTop: 300}}>
        <div style={{fontSize: 46, fontWeight: 600, color: C.goldSoft, opacity: t1, transform: `translateY(${(1 - t1) * 30}px)`}}>
          دليل الفروع
        </div>
        <div style={{fontSize: 110, fontWeight: 900, lineHeight: 1.2, textAlign: "center", opacity: t2, transform: `translateY(${(1 - t2) * 40}px)`}}>
          قوالب الصور
        </div>
        <div style={{fontSize: 48, fontWeight: 500, color: C.muted, textAlign: "center", lineHeight: 1.55, marginTop: 20, opacity: t3}}>
          كيف تضع صورك داخل قالب المعهد
          <br />وترسل طلب النشر في أقل من دقيقة
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
