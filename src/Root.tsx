import React from "react";
import { Composition } from "remotion";
import { WhileYouWereSleeping } from "./WhileYouWereSleeping";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="WhileYouWereSleeping"
        component={WhileYouWereSleeping}
        durationInFrames={3210}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
