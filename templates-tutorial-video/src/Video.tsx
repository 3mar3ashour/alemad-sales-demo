import React, {useEffect, useState} from "react";
import {AbsoluteFill, Audio, Sequence, Series, continueRender, delayRender, interpolate, staticFile, useCurrentFrame} from "remotion";
import "@fontsource/cairo/arabic-500.css";
import "@fontsource/cairo/arabic-600.css";
import "@fontsource/cairo/arabic-700.css";
import "@fontsource/cairo/arabic-800.css";
import "@fontsource/cairo/arabic-900.css";
import "@fontsource/cairo/latin-500.css";
import "@fontsource/cairo/latin-800.css";
import {Intro} from "./scenes/Intro";
import {Step1, Step2, Step3, Step4, Step5, Step6} from "./scenes/Steps";
import {Outro} from "./scenes/Outro";

export const SCENES: {id: string; C: React.FC; vo: string; dur: number}[] = [
  {id: "Intro", C: Intro, vo: "vo/0-intro.mp3", dur: 402},
  {id: "Step1", C: Step1, vo: "vo/1.mp3", dur: 258},
  {id: "Step2", C: Step2, vo: "vo/2.mp3", dur: 300},
  {id: "Step3", C: Step3, vo: "vo/3.mp3", dur: 462},
  {id: "Step4", C: Step4, vo: "vo/4.mp3", dur: 330},
  {id: "Step5", C: Step5, vo: "vo/5.mp3", dur: 390},
  {id: "Step6", C: Step6, vo: "vo/6.mp3", dur: 594},
  {id: "Outro", C: Outro, vo: "vo/7-outro.mp3", dur: 450},
];
export const TOTAL = SCENES.reduce((a, s) => a + s.dur, 0);

const FadeWrap: React.FC<{dur: number; children: React.ReactNode}> = ({dur, children}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 8, dur - 8, dur], [0, 1, 1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};

export const TemplatesTutorial: React.FC = () => {
  const [handle] = useState(() => delayRender("fonts"));
  useEffect(() => {
    Promise.all(["500", "600", "700", "800", "900"].map((w) => document.fonts.load(`${w} 40px Cairo`, "قالب")))
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  }, [handle]);
  return (
    <AbsoluteFill style={{background: "#0b1220"}}>
      <Series>
        {SCENES.map(({id, C, vo, dur}) => (
          <Series.Sequence key={id} name={id} durationInFrames={dur}>
            <FadeWrap dur={dur}><C /></FadeWrap>
            <Sequence from={6}><Audio src={staticFile(vo)} /></Sequence>
          </Series.Sequence>
        ))}
      </Series>
    </AbsoluteFill>
  );
};
