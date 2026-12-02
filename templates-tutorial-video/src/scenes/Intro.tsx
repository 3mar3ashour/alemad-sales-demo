import React from "react";
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {Background} from "../components";
import {C, FONT} from "../theme";

export const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const icon = spring({frame: f, fps, config: {damping: 10}});
  const t1 = spring({frame: f - 12, fps, config: {damping: 14}});
  const t2 = spring({frame: f - 24, fps, config: {damping: 14}});
  const t3 = spring({frame: f - 40, fps, config: {damping: 14}});
  const rot = interpolate(f, [0, 120], [0, 45]);
  return (
    <AbsoluteFill style={{fontFamily: FONT, direction: "rtl", color: C.white}}>
      <Background />
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center", flexDirection: "column", padding: 80}}>
        <div style={{position: "relative", width: 300, height: 300, transform: `scale(${icon})`}}>
          <div style={{position: "absolute", inset: 0, borderRadius: 70, transform: `rotate(${rot}deg)`,
            border: `6px solid ${C.gold}`, opacity: 0.5}} />
          <div style={{position: "absolute", inset: 30, borderRadius: 60, background: `linear-gradient(135deg, ${C.gold}, #d9822b)`,
            display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 20px 80px rgba(242,169,59,0.5)"}}>
            {/* image-in-frame icon */}
            <svg width="140" height="140" viewBox="0 0 24 24" fill="none" stroke={C.bg1} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <circle cx="9" cy="9" r="2" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
          </div>
        </div>
        <div style={{fontSize: 46, fontWeight: 600, color: C.goldSoft, marginTop: 70, opacity: t1, transform: `translateY(${(1 - t1) * 30}px)`}}>
          دليل الفروع
        </div>
        <div style={{fontSize: 110, fontWeight: 900, lineHeight: 1.2, textAlign: "center", opacity: t2, transform: `translateY(${(1 - t2) * 40}px)`}}>
          قوالب الصور
        </div>
        <div style={{fontSize: 48, fontWeight: 500, color: C.muted, textAlign: "center", lineHeight: 1.55, marginTop: 20, opacity: t3}}>
          كيف تضع صورك داخل قالب المعهد
          <br />وتنشرها باحترافية في أقل من دقيقة
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
