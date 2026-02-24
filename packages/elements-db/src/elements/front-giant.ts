import type { Element } from "../types";
import { symmetricPose } from "../helpers";

/**
 * Front giant swing: full 360-degree forward rotation around the bar.
 * Mirror of the back giant with the gymnast rotating in the opposite direction.
 */
export const frontGiant: Element = {
  id: "front-giant",
  name: "Front Giant Swing",
  figCode: "I.2",
  difficulty: "A",
  apparatus: "high-bar",
  description: "Full forward rotation around the bar (riesenfelge vw.)",
  phases: [
    {
      name: "descend-hollow",
      pose: symmetricPose({
        shoulder: Math.PI,
        elbow: 0,
        hip: 0.2,
        knee: 0,
        stiffness: 300,
        damping: 60,
      }),
      grip: "both",
      transition: { type: "bar-angle", threshold: Math.PI * 0.4, direction: "cw" },
    },
    {
      name: "tap-arch",
      pose: symmetricPose({
        shoulder: Math.PI,
        elbow: 0,
        hip: 0.5,
        knee: 0,
        stiffness: 350,
        damping: 50,
      }),
      grip: "both",
      transition: { type: "bar-angle", threshold: Math.PI * 0.55, direction: "cw" },
    },
    {
      name: "tap-open",
      pose: symmetricPose({
        shoulder: Math.PI,
        elbow: 0,
        hip: -0.3,
        knee: 0,
        stiffness: 400,
        damping: 60,
      }),
      grip: "both",
      transition: { type: "bar-angle", threshold: -Math.PI * 0.5, direction: "ccw" },
    },
    {
      name: "rise",
      pose: symmetricPose({
        shoulder: Math.PI,
        elbow: 0,
        hip: 0,
        knee: 0,
        stiffness: 300,
        damping: 60,
      }),
      grip: "both",
      transition: { type: "bar-angle", threshold: -Math.PI * 0.85, direction: "ccw" },
    },
    {
      name: "handstand",
      pose: symmetricPose({
        shoulder: Math.PI,
        elbow: 0,
        hip: 0,
        knee: 0,
        stiffness: 250,
        damping: 70,
      }),
      grip: "both",
      transition: { type: "bar-angle", threshold: -Math.PI * 0.15, direction: "cw" },
    },
  ],
  entryCondition: {
    barAngleRange: [-Math.PI, -Math.PI * 0.7],
    grip: "both",
  },
  exitState: {
    barAngleRange: [-Math.PI, -Math.PI * 0.7],
    grip: "both",
  },
};
