import type { Element } from "../types";
import { symmetricPose } from "../helpers";

/**
 * Basic flyaway dismount (salto rw. gestreckt).
 * The gymnast releases at the top of a back swing, performs a
 * tucked backflip, and lands.
 */
export const basicDismount: Element = {
  id: "basic-dismount",
  name: "Flyaway (Tucked)",
  figCode: "III.1",
  difficulty: "A",
  apparatus: "high-bar",
  description: "Release at handstand, tucked backflip to landing",
  phases: [
    {
      name: "pre-release",
      pose: symmetricPose({
        shoulder: Math.PI,
        elbow: 0,
        hip: 0,
        knee: 0,
        stiffness: 300,
        damping: 60,
      }),
      grip: "both",
      transition: { type: "bar-angle", threshold: Math.PI * 0.75, direction: "cw" },
    },
    {
      name: "release",
      pose: symmetricPose({
        shoulder: Math.PI * 0.5,
        elbow: 0,
        hip: 0,
        knee: 0,
        stiffness: 200,
        damping: 40,
      }),
      grip: "none",
      transition: { type: "duration", ms: 200 },
    },
    {
      name: "tuck",
      pose: symmetricPose({
        shoulder: Math.PI * 0.3,
        elbow: -1.5,
        hip: -2.2,
        knee: 2.2,
        stiffness: 500,
        damping: 40,
      }),
      grip: "none",
      transition: { type: "duration", ms: 600 },
    },
    {
      name: "open",
      pose: symmetricPose({
        shoulder: Math.PI * 0.3,
        elbow: 0,
        hip: 0,
        knee: 0,
        stiffness: 400,
        damping: 80,
      }),
      grip: "none",
      transition: { type: "height", threshold: 0.5, comparison: "below" },
    },
    {
      name: "land",
      pose: symmetricPose({
        shoulder: Math.PI * 0.4,
        elbow: 0,
        hip: -0.3,
        knee: 0.3,
        stiffness: 500,
        damping: 100,
      }),
      grip: "none",
      transition: { type: "duration", ms: 1000 },
    },
  ],
  entryCondition: {
    barAngleRange: [Math.PI * 0.5, Math.PI],
    grip: "both",
  },
  exitState: {
    barAngleRange: [0, 0],
    grip: "none",
  },
};
