import React from "react";
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Sequence} from "remotion";
import {Background, Phone, StepHeader, Tap} from "../components";
import {C, FONT, K} from "../theme";

const POST = "صور من أجواء الدراسة في فرعنا اليوم 🌿";

const Publish: React.FC = () => {
  const f = useCurrentFrame();
  const chars = Math.floor(interpolate(f, [30, 95], [0, POST.length], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  const caret = Math.floor(f / 8) % 2 === 0;
  return (
    <AbsoluteFill>
      <Background />
      <StepHeader n={7} title="اكتب النص وأرسل الطلب" sub="اضغط «طلب إنشاء منشور» ليصل طلبك للإدارة" />
      <Phone src="shots/2-create.jpg">
        {f >= 25 ? (
          <div style={{position: "absolute", left: 40 * K, top: 270 * K, width: 1000 * K, height: 100 * K, background: "rgb(61,64,73)",
            fontFamily: FONT, color: "#fff", fontSize: 26, direction: "rtl", textAlign: "right", paddingTop: 10}}>
            {POST.slice(0, chars)}{caret ? "|" : ""}
          </div>
        ) : null}
        {/* branch accounts see «طلب إنشاء منشور» instead of the admin's publish button */}
        <div style={{position: "absolute", left: 150 * K, top: 1980 * K, width: 780 * K, height: 100 * K, background: "rgb(122,150,189)",
          display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: 27,
          color: "#fff", direction: "rtl"}}>طلب إنشاء منشور</div>
        <Tap x={540} y={2023} at={100} />
        {f >= 150 ? (
          <div style={{position: "absolute", left: 90 * K, right: 90 * K, top: 1000 * K, display: "flex", justifyContent: "center",
            opacity: interpolate(f, [150, 162], [0, 1], {extrapolateRight: "clamp"}),
            transform: `translateY(${interpolate(f, [150, 162], [20, 0], {extrapolateRight: "clamp"})}px)`}}>
            <div style={{background: C.gold, color: C.bg1, fontFamily: FONT, fontWeight: 800, fontSize: 30, padding: "14px 28px",
              borderRadius: 16, direction: "rtl", boxShadow: "0 8px 24px rgba(0,0,0,0.4)"}}>✔ تم إرسال الطلب إلى الإدارة</div>
          </div>
        ) : null}
      </Phone>
    </AbsoluteFill>
  );
};

const steps = ["زر +", "أيقونة القوالب", "اختيار القالب", "رفع الصور", "الضبط", "إدراج وطلب النشر"];

const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 11}});
  const t = spring({frame: f - 10, fps, config: {damping: 14}});
  return (
    <AbsoluteFill style={{fontFamily: FONT, direction: "rtl", color: C.white}}>
      <Background />
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center", flexDirection: "column", padding: 80}}>
        <div style={{width: 220, height: 220, borderRadius: 110, background: `linear-gradient(135deg, ${C.gold}, #d9822b)`,
          display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${s})`, boxShadow: "0 20px 80px rgba(242,169,59,0.5)"}}>
          <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke={C.bg1} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
            style={{strokeDasharray: 30, strokeDashoffset: interpolate(f, [8, 30], [30, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})}}>
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
        <div style={{fontSize: 96, fontWeight: 900, marginTop: 60, opacity: t, transform: `translateY(${(1 - t) * 40}px)`}}>منشورك جاهز!</div>
        <div style={{fontSize: 46, color: C.muted, marginTop: 10, opacity: t, textAlign: "center", lineHeight: 1.5}}>باسم فرعك… وبهوية المعهد</div>
        <div style={{display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 18, marginTop: 70, maxWidth: 900}}>
          {steps.map((st, i) => {
            const c = spring({frame: f - 30 - i * 6, fps, config: {damping: 14}});
            return (
              <div key={st} style={{display: "flex", alignItems: "center", gap: 14, padding: "14px 28px", borderRadius: 50,
                background: "rgba(255,255,255,0.07)", border: "2px solid rgba(242,169,59,0.45)", fontSize: 36, fontWeight: 700,
                opacity: c, transform: `scale(${c})`}}>
                <span style={{color: C.gold}}>{i + 1}</span>{st}
              </div>
            );
          })}
        </div>
        <Img src={staticFile("midad-logo.png")} style={{width: 400, marginTop: 60, filter: "brightness(0) invert(1)",
          opacity: interpolate(f, [70, 90], [0, 0.9], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Outro: React.FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={228}><Publish /></Sequence>
    <Sequence from={228}><EndCard /></Sequence>
  </AbsoluteFill>
);
