import { useRef, useEffect, useCallback, forwardRef, useImperativeHandle, createRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import {
  RigidBody,
  useRevoluteJoint,
  useFixedJoint,
  interactionGroups,
  type RapierRigidBody,
} from "@react-three/rapier";
import { SEGMENTS, JOINTS, getHangingPositions, getStandingPositions } from "./skeleton";
import type { JointName, PoseMap, GripState } from "./types";

const BAR_HEIGHT = 2.8;

const GYMNAST_GROUPS = interactionGroups([1], [0]);

interface SegmentMeshProps {
  size: readonly [number, number, number];
  color: string;
}

function SegmentMesh({ size, color }: SegmentMeshProps) {
  return (
    <mesh>
      <boxGeometry args={[size[0] * 2, size[1] * 2, size[2] * 2]} />
      <meshStandardMaterial color={color} roughness={0.6} />
    </mesh>
  );
}

export interface GymnastHandle {
  setPose: (pose: PoseMap) => void;
  setGrip: (grip: GripState) => void;
  getBarAngle: () => number;
  getAngularVelocity: () => number;
  getCenterOfMass: () => [number, number, number];
  getBodyAngle: () => number;
  getLinearVelocity: () => [number, number, number];
  reset: () => void;
}

export type GymnastMode = "hanging" | "standing";

interface GymnastProps {
  barHeight?: number;
  barRef?: RefObject<RapierRigidBody | null>;
  mode?: GymnastMode;
}

type BodyRef = RefObject<RapierRigidBody>;

function asBodyRef(r: RefObject<RapierRigidBody | null>): BodyRef {
  return r as BodyRef;
}

function JointWiring({
  refs,
  onReady,
}: {
  refs: Record<string, RefObject<RapierRigidBody | null>>;
  onReady: (joints: Record<JointName, RefObject<{ configureMotorPosition(pos: number, stiffness: number, damping: number): void; setLimits(min: number, max: number): void } | undefined>>) => void;
}) {
  const neck = useRevoluteJoint(asBodyRef(refs["torso-upper"]!), asBodyRef(refs["head"]!), [
    [0, 0.14, 0], [0, -0.08, 0], [0, 0, 1],
  ]);
  const shoulderL = useRevoluteJoint(asBodyRef(refs["torso-upper"]!), asBodyRef(refs["upper-arm-L"]!), [
    [-0.16, 0.10, 0], [0, 0.12, 0], [0, 0, 1],
  ]);
  const shoulderR = useRevoluteJoint(asBodyRef(refs["torso-upper"]!), asBodyRef(refs["upper-arm-R"]!), [
    [0.16, 0.10, 0], [0, 0.12, 0], [0, 0, 1],
  ]);
  const elbowL = useRevoluteJoint(asBodyRef(refs["upper-arm-L"]!), asBodyRef(refs["forearm-L"]!), [
    [0, -0.12, 0], [0, 0.11, 0], [0, 0, 1],
  ]);
  const elbowR = useRevoluteJoint(asBodyRef(refs["upper-arm-R"]!), asBodyRef(refs["forearm-R"]!), [
    [0, -0.12, 0], [0, 0.11, 0], [0, 0, 1],
  ]);
  const hipL = useRevoluteJoint(asBodyRef(refs["torso-lower"]!), asBodyRef(refs["thigh-L"]!), [
    [-0.07, -0.10, 0], [0, 0.17, 0], [0, 0, 1],
  ]);
  const hipR = useRevoluteJoint(asBodyRef(refs["torso-lower"]!), asBodyRef(refs["thigh-R"]!), [
    [0.07, -0.10, 0], [0, 0.17, 0], [0, 0, 1],
  ]);
  const kneeL = useRevoluteJoint(asBodyRef(refs["thigh-L"]!), asBodyRef(refs["shin-L"]!), [
    [0, -0.17, 0], [0, 0.18, 0], [0, 0, 1],
  ]);
  const kneeR = useRevoluteJoint(asBodyRef(refs["thigh-R"]!), asBodyRef(refs["shin-R"]!), [
    [0, -0.17, 0], [0, 0.18, 0], [0, 0, 1],
  ]);

  useFixedJoint(asBodyRef(refs["torso-upper"]!), asBodyRef(refs["torso-lower"]!), [
    [0, -0.14, 0], [0, 0, 0, 1],
    [0, 0.10, 0], [0, 0, 0, 1],
  ]);

  useEffect(() => {
    const joints = {
      "neck": neck,
      "shoulder-L": shoulderL,
      "shoulder-R": shoulderR,
      "elbow-L": elbowL,
      "elbow-R": elbowR,
      "hip-L": hipL,
      "hip-R": hipR,
      "knee-L": kneeL,
      "knee-R": kneeR,
    } as Record<JointName, RefObject<{ configureMotorPosition(pos: number, stiffness: number, damping: number): void; setLimits(min: number, max: number): void } | undefined>>;

    for (const jDef of JOINTS) {
      const j = joints[jDef.name];
      if (j?.current && typeof j.current.setLimits === "function") {
        j.current.setLimits(jDef.limits[0], jDef.limits[1]);
      }
    }

    onReady(joints);
  }, [neck, shoulderL, shoulderR, elbowL, elbowR, hipL, hipR, kneeL, kneeR, onReady]);

  return null;
}

function GripWiring({
  barRef,
  forearmLRef,
  forearmRRef,
}: {
  barRef: RefObject<RapierRigidBody | null>;
  forearmLRef: RefObject<RapierRigidBody | null>;
  forearmRRef: RefObject<RapierRigidBody | null>;
}) {
  useFixedJoint(asBodyRef(forearmLRef), asBodyRef(barRef), [
    [0, 0.11, 0], [0, 0, 0, 1],
    [-0.16, 0, 0], [0, 0, 0, 1],
  ]);
  useFixedJoint(asBodyRef(forearmRRef), asBodyRef(barRef), [
    [0, 0.11, 0], [0, 0, 0, 1],
    [0.16, 0, 0], [0, 0, 0, 1],
  ]);
  return null;
}

type MotorJointRef = RefObject<{ configureMotorPosition(pos: number, stiffness: number, damping: number): void; setLimits(min: number, max: number): void } | undefined>;

export const Gymnast = forwardRef<GymnastHandle, GymnastProps>(
  function Gymnast({ barHeight = BAR_HEIGHT, barRef, mode = "hanging" }, ref) {
    const positions = mode === "hanging"
      ? getHangingPositions(barHeight)
      : getStandingPositions();
    const currentPose = useRef<PoseMap>({} as PoseMap);
    const gripState = useRef<GripState>(mode === "hanging" ? "both" : "none");
    const jointsMap = useRef<Record<JointName, MotorJointRef> | null>(null);

    const segmentRefs = useRef<Record<string, RefObject<RapierRigidBody | null>>>(
      Object.fromEntries(SEGMENTS.map((s) => [s.name, createRef<RapierRigidBody>()])),
    ).current;

    const onJointsReady = useCallback((joints: Record<JointName, MotorJointRef>) => {
      jointsMap.current = joints;
    }, []);

    const setPose = useCallback((pose: PoseMap) => {
      currentPose.current = pose;
    }, []);

    const getBarAngle = useCallback((): number => {
      const torso = segmentRefs["torso-upper"]?.current;
      if (!torso) return 0;
      const pos = torso.translation();
      return Math.atan2(pos.x, -(pos.y - barHeight));
    }, [segmentRefs, barHeight]);

    const getAngularVelocity = useCallback((): number => {
      const torso = segmentRefs["torso-upper"]?.current;
      if (!torso) return 0;
      return torso.angvel().z;
    }, [segmentRefs]);

    const getCenterOfMass = useCallback((): [number, number, number] => {
      let totalMass = 0;
      let cx = 0, cy = 0, cz = 0;
      for (const seg of SEGMENTS) {
        const body = segmentRefs[seg.name]?.current;
        if (!body) continue;
        const p = body.translation();
        cx += p.x * seg.mass;
        cy += p.y * seg.mass;
        cz += p.z * seg.mass;
        totalMass += seg.mass;
      }
      if (totalMass === 0) return [0, 0, 0];
      return [cx / totalMass, cy / totalMass, cz / totalMass];
    }, [segmentRefs]);

    const getBodyAngle = useCallback((): number => {
      const torso = segmentRefs["torso-upper"]?.current;
      if (!torso) return 0;
      const rot = torso.rotation();
      return 2 * Math.atan2(rot.z, rot.w);
    }, [segmentRefs]);

    const getLinearVelocity = useCallback((): [number, number, number] => {
      let totalMass = 0;
      let vx = 0, vy = 0, vz = 0;
      for (const seg of SEGMENTS) {
        const body = segmentRefs[seg.name]?.current;
        if (!body) continue;
        const v = body.linvel();
        vx += v.x * seg.mass;
        vy += v.y * seg.mass;
        vz += v.z * seg.mass;
        totalMass += seg.mass;
      }
      if (totalMass === 0) return [0, 0, 0];
      return [vx / totalMass, vy / totalMass, vz / totalMass];
    }, [segmentRefs]);

    const reset = useCallback(() => {
      const resetPositions = mode === "hanging"
        ? getHangingPositions(barHeight)
        : getStandingPositions();
      for (const seg of SEGMENTS) {
        const body = segmentRefs[seg.name]?.current;
        const pos = resetPositions[seg.name];
        if (body && pos) {
          body.setTranslation({ x: pos[0], y: pos[1], z: pos[2] }, true);
          body.setRotation({ x: 0, y: 0, z: 0, w: 1 }, true);
          body.setLinvel({ x: 0, y: 0, z: 0 }, true);
          body.setAngvel({ x: 0, y: 0, z: 0 }, true);
        }
      }
      currentPose.current = {} as PoseMap;
      gripState.current = mode === "hanging" ? "both" : "none";
    }, [segmentRefs, barHeight, mode]);

    useImperativeHandle(ref, () => ({
      setPose,
      setGrip: (g: GripState) => { gripState.current = g; },
      getBarAngle,
      getAngularVelocity,
      getCenterOfMass,
      getBodyAngle,
      getLinearVelocity,
      reset,
    }), [setPose, getBarAngle, getAngularVelocity, getCenterOfMass, getBodyAngle, getLinearVelocity, reset]);

    useFrame(() => {
      const pose = currentPose.current;
      const joints = jointsMap.current;
      if (!joints) return;

      for (const [name, target] of Object.entries(pose)) {
        if (!target) continue;
        const jRef = joints[name as JointName];
        if (jRef?.current && typeof jRef.current.configureMotorPosition === "function") {
          jRef.current.configureMotorPosition(target.angle, target.stiffness, target.damping);
        }
      }
    });

    return (
      <group>
        {SEGMENTS.map((seg) => {
          const pos = positions[seg.name] ?? [0, 0, 0];
          return (
            <RigidBody
              key={seg.name}
              ref={segmentRefs[seg.name] as React.Ref<RapierRigidBody>}
              position={pos as [number, number, number]}
              mass={seg.mass}
              colliders="cuboid"
              collisionGroups={GYMNAST_GROUPS}
              linearDamping={0.5}
              angularDamping={1.0}
            >
              <SegmentMesh size={seg.size} color={seg.color} />
            </RigidBody>
          );
        })}

        <JointWiring refs={segmentRefs} onReady={onJointsReady} />

        {barRef && gripState.current === "both" && (
          <GripWiring
            barRef={barRef}
            forearmLRef={segmentRefs["forearm-L"]!}
            forearmRRef={segmentRefs["forearm-R"]!}
          />
        )}
      </group>
    );
  },
);
