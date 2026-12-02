import React from "react";
import {Composition} from "remotion";
import {TemplatesTutorial, TOTAL} from "./Video";

export const RemotionRoot: React.FC = () => (
  <Composition id="TemplatesTutorial" component={TemplatesTutorial} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
);
