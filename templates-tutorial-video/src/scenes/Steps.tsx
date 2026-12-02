import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from "remotion";
import {Background, Caption, Highlight, Phone, ProgressBar, Spotlight, StepHeader, Tap} from "../components";

const Frame: React.FC<{step: number; children: React.ReactNode}> = ({step, children}) => (
  <AbsoluteFill>
    <Background />
    {children}
    <ProgressBar step={step} />
  </AbsoluteFill>
);

const ease = {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic)} as const;

export const Step1: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [100, 130], [1, 1.15], ease);
  return (
    <Frame step={1}>
      <StepHeader n={1} title="اضغط زر ( + )" sub="من الصفحة الرئيسية لفرعك، أسفل الشاشة" />
      <Phone src="shots/1-feed.jpg" zoom={zoom} focus={[156, 1990]}>
        <Spotlight x={72} y={1906} w={168} h={168} at={100} />
        <Tap x={156} y={1990} at={130} label="إنشاء منشور" />
      </Phone>
    </Frame>
  );
};

export const Step2: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [185, 215], [1, 1.2], ease);
  return (
    <Frame step={2}>
      <StepHeader n={2} title="اختر أيقونة القوالب ✨" sub="من شريط «إضافة إلى منشورك»" />
      <Phone src="shots/2-create.jpg" zoom={zoom} focus={[400, 1800]}>
        <Highlight x={50} y={1714} w={980} h={175} at={130} radius={40} />
        <Tap x={152} y={1802} at={210} label="القوالب" />
      </Phone>
    </Frame>
  );
};

export const Step3: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [110, 140], [1, 1.15], ease);
  const second = f >= 262;
  return (
    <Frame step={3}>
      <StepHeader n={3} title="اختر القالب المناسب" sub="«قوالب الصور المفرغة» لوضع صورتك داخل إطار المعهد" />
      <Phone src="shots/3-menu.jpg" zoom={zoom} focus={[380, 1200]}>
        {!second ? (
          <>
            <Spotlight x={50} y={958} w={656} h={204} at={120} />
            <Highlight x={50} y={958} w={656} h={204} at={120} />
            <Tap x={420} y={1060} at={175} />
          </>
        ) : (
          <>
            <Spotlight x={50} y={1306} w={656} h={384} at={262} />
            <Highlight x={50} y={1306} w={656} h={384} at={262} />
          </>
        )}
      </Phone>
      <Caption text="قوالب جاهزة: إعلان • تنويه • تعزية" at={270} />
    </Frame>
  );
};

export const Step4: React.FC = () => {
  const f = useCurrentFrame();
  const swap = interpolate(f, [180, 200], [0, 1], ease);
  return (
    <Frame step={4}>
      <StepHeader n={4} title="ارفع صورتك" sub="انقر داخل الإطار لاختيار صورة أو عدة صور" />
      <Phone src="shots/4-editor.jpg" overlaySrc="shots/5-photo.jpg" overlayOpacity={swap}>
        {f < 182 ? <Tap x={540} y={830} at={70} label="اختيار الصور" labelSide="left" /> : null}
      </Phone>
      <Caption text="تُوضع الصورة تلقائياً تحت إطار القالب ✔" at={192} />
    </Frame>
  );
};

/** finger drag across the photo */
const Drag: React.FC<{from: [number, number]; to: [number, number]; start: number; end: number}> = ({from, to, start, end}) => {
  const f = useCurrentFrame();
  if (f < start - 8 || f > end + 12) return null;
  const t = interpolate(f, [start, end], [0, 1], ease);
  const x = from[0] + (to[0] - from[0]) * t;
  const y = from[1] + (to[1] - from[1]) * t;
  const o = interpolate(f, [start - 8, start, end, end + 12], [0, 1, 1, 0]);
  const K = 600 / 1080;
  return (
    <>
      <svg style={{position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o * 0.8}} width={1} height={1}>
        <line x1={from[0] * K} y1={from[1] * K} x2={x * K} y2={y * K} stroke="#f2a93b" strokeWidth={6} strokeDasharray="12 10" strokeLinecap="round" />
      </svg>
      <div style={{position: "absolute", left: x * K - 34, top: y * K - 34, width: 68, height: 68, borderRadius: "50%",
        background: "rgba(255,255,255,0.85)", border: "6px solid #f2a93b", opacity: o, boxShadow: "0 6px 24px rgba(0,0,0,0.5)"}} />
    </>
  );
};

export const Step5: React.FC = () => {
  return (
    <Frame step={5}>
      <StepHeader n={5} title="اضبط الصورة" sub="اسحب لتحريكها، واستخدم شريط التكبير لضبط الحجم" />
      <Phone src="shots/5-photo.jpg">
        <Drag from={[640, 980]} to={[460, 760]} start={58} end={110} />
        <Highlight x={72} y={1530} w={936} h={140} at={128} radius={30} />
        <Tap x={732} y={1378} at={222} label="أضف صوراً أخرى" labelSide="left" />
      </Phone>
      <Caption text="أضف عدة صور واضبط كل واحدة على حدة" at={222} />
    </Frame>
  );
};

export const Step6: React.FC = () => {
  return (
    <Frame step={6}>
      <StepHeader n={6} title="راجع البيانات ثم أدرج" sub="بيانات فرعك تُضاف تلقائياً داخل القالب" />
      <Phone src="shots/6-texts.jpg">
        <Highlight x={91} y={636} w={898} h={118} at={20} />
        <Highlight x={91} y={1008} w={898} h={382} at={54} />
        <Highlight x={91} y={1440} w={898} h={118} at={300} />
        <Tap x={840} y={1804} at={425} label="تحميل PNG" labelSide="left" />
        <Tap x={798} y={2057} at={505} label="إدراج في المنشور" labelSide="left" />
      </Phone>
      <Caption text="اكتب «موقع الفرع» بنص مخصص أو اتركه فارغاً" at={300} />
    </Frame>
  );
};
