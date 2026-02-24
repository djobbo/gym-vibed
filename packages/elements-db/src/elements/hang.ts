import type { Element } from "../types";
import { symmetricPose } from "../helpers";

/**
 * Static hang below the bar. The starting position for most high bar work.
 * Arms extended above, body straight and relaxed.
 */
export const hang: Element = {
  id: "hang",
  name: "Hang",
  figCode: "-",
  difficulty: "A",
  apparatus: "high-bar",
  description: "Static hang below the bar with body extended",
  phases: [
    {
      name: "hang",
      pose: symmetricPose({
        shoulder: Math.PI,
        elbow: 0,
        hip: 0,
        knee: 0,
        neck: 0,
        stiffness: 100,
        damping: 40,
      }),
      grip: "both",
      transition: { type: "duration", ms: 2000 },
    },
  ],
  entryCondition: {
    barAngleRange: [-0.3, 0.3],
    grip: "both",
  },
  exitState: {
    barAngleRange: [-0.3, 0.3],
    grip: "both",
  },
};
