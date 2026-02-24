import type { Element } from "../types";
import { symmetricPose } from "../helpers";

/**
 * Basic forward swing from hang. Builds up momentum for a back giant.
 * Uses a tap technique to pump energy into the system.
 */
export const swing: Element = {
  id: "swing",
  name: "Tap Swing",
  figCode: "-",
  difficulty: "A",
  apparatus: "high-bar",
  description: "Forward swing with tap to build momentum",
  phases: [
    {
      name: "hollow",
      pose: symmetricPose({
        shoulder: Math.PI,
        elbow: 0,
        hip: -0.4,
        knee: 0,
        stiffness: 250,
        damping: 50,
      }),
      grip: "both",
      transition: { type: "bar-angle", threshold: -Math.PI * 0.25, direction: "ccw" },
    },
    {
      name: "arch",
      pose: symmetricPose({
        shoulder: Math.PI,
        elbow: 0,
        hip: 0.4,
        knee: 0,
        stiffness: 300,
        damping: 50,
      }),
      grip: "both",
      transition: { type: "bar-angle", threshold: 0, direction: "cw" },
    },
    {
      name: "return",
      pose: symmetricPose({
        shoulder: Math.PI,
        elbow: 0,
        hip: 0,
        knee: 0,
        stiffness: 200,
        damping: 60,
      }),
      grip: "both",
      transition: { type: "bar-angle", threshold: 0.1, direction: "cw" },
    },
  ],
  entryCondition: {
    barAngleRange: [-0.5, 0.5],
    grip: "both",
  },
  exitState: {
    barAngleRange: [-0.5, 0.5],
    grip: "both",
  },
};
