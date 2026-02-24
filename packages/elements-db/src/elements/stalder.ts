import type { Element } from "../types";
import { symmetricPose } from "../helpers";

/**
 * Stalder circle: a giant swing performed in a straddle or pike position.
 * The gymnast passes through the bottom of the swing in a deep pike,
 * then opens to handstand. This is a D-difficulty element.
 */
export const stalder: Element = {
  id: "stalder",
  name: "Stalder Circle",
  figCode: "II.14",
  difficulty: "D",
  apparatus: "high-bar",
  description: "Giant swing in pike/straddle position (stalder)",
  phases: [
    {
      name: "descend-pike",
      pose: symmetricPose({
        shoulder: Math.PI,
        elbow: 0,
        hip: -2.5,
        knee: 0,
        stiffness: 400,
        damping: 60,
      }),
      grip: "both",
      transition: { type: "bar-angle", threshold: -Math.PI * 0.5, direction: "ccw" },
    },
    {
      name: "deep-pike-bottom",
      pose: symmetricPose({
        shoulder: Math.PI,
        elbow: 0,
        hip: -2.8,
        knee: 0,
        stiffness: 500,
        damping: 50,
      }),
      grip: "both",
      transition: { type: "bar-angle", threshold: Math.PI * 0.3, direction: "cw" },
    },
    {
      name: "open-rise",
      pose: symmetricPose({
        shoulder: Math.PI,
        elbow: 0,
        hip: -0.5,
        knee: 0,
        stiffness: 400,
        damping: 60,
      }),
      grip: "both",
      transition: { type: "bar-angle", threshold: Math.PI * 0.7, direction: "cw" },
    },
    {
      name: "handstand",
      pose: symmetricPose({
        shoulder: Math.PI,
        elbow: 0,
        hip: 0,
        knee: 0,
        stiffness: 300,
        damping: 70,
      }),
      grip: "both",
      transition: { type: "bar-angle", threshold: Math.PI * 0.15, direction: "ccw" },
    },
  ],
  entryCondition: {
    barAngleRange: [Math.PI * 0.7, Math.PI],
    grip: "both",
  },
  exitState: {
    barAngleRange: [Math.PI * 0.7, Math.PI],
    grip: "both",
  },
};
