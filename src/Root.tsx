import React from "react";
import { Composition } from "remotion";
import { WhileYouWereSleeping } from "./WhileYouWereSleeping";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="WhileYouWereSleeping"
        component={WhileYouWereSleeping}
        durationInFrames={2640}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
