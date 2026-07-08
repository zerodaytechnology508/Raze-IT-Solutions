"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/* Network globe: nodes distributed on a sphere, arcs between close    */
/* nodes, slowly rotating — the "worldwide network" signature element. */
/* ------------------------------------------------------------------ */

const NODE_COUNT = 220;
const RADIUS = 2.1;

function fibonacciSphere(count: number, radius: number) {
  const points: THREE.Vector3[] = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = phi * i;
    points.push(
      new THREE.Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius)
    );
  }
  return points;
}

function NetworkGlobe() {
  const group = useRef<THREE.Group>(null);

  const { nodeGeometry, lineGeometry } = useMemo(() => {
    const nodes = fibonacciSphere(NODE_COUNT, RADIUS);

    const nodeGeometry = new THREE.BufferGeometry();
    nodeGeometry.setFromPoints(nodes);

    const linePositions: number[] = [];
    const maxDist = 0.85;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < maxDist) {
          linePositions.push(
            nodes[i].x, nodes[i].y, nodes[i].z,
            nodes[j].x, nodes[j].y, nodes[j].z
          );
        }
      }
    }
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));

    return { nodeGeometry, lineGeometry };
  }, []);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.08;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.08;
  });

  return (
    <group ref={group}>
      <points geometry={nodeGeometry}>
        <pointsMaterial
          color="#44D68A"
          size={0.045}
          sizeAttenuation
          transparent
          opacity={0.95}
          depthWrite={false}
        />
      </points>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#1B9C68" transparent opacity={0.22} depthWrite={false} />
      </lineSegments>
      {/* Inner glowing core */}
      <mesh>
        <sphereGeometry args={[1.15, 32, 32]} />
        <meshStandardMaterial
          color="#0D2C22"
          emissive="#1B9C68"
          emissiveIntensity={0.5}
          roughness={0.25}
          metalness={0.75}
          transparent
          opacity={0.85}
        />
      </mesh>
    </group>
  );
}

/* Holographic rings orbiting the globe */
function Rings() {
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const ring3 = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ring1.current) ring1.current.rotation.z += delta * 0.25;
    if (ring2.current) {
      ring2.current.rotation.z -= delta * 0.18;
      ring2.current.rotation.x += delta * 0.06;
    }
    if (ring3.current) ring3.current.rotation.y += delta * 0.12;
  });

  return (
    <>
      <mesh ref={ring1} rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[2.9, 0.008, 8, 128]} />
        <meshBasicMaterial color="#44D68A" transparent opacity={0.5} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 1.8, -0.4, 0.4]}>
        <torusGeometry args={[3.3, 0.005, 8, 128]} />
        <meshBasicMaterial color="#B7FFD8" transparent opacity={0.3} />
      </mesh>
      <mesh ref={ring3} rotation={[Math.PI / 2.6, 0.6, -0.3]}>
        <torusGeometry args={[3.7, 0.003, 8, 128]} />
        <meshBasicMaterial color="#1B9C68" transparent opacity={0.35} />
      </mesh>
    </>
  );
}

/* Ambient particle field / data dust */
function Particles({ count = 600 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [count]);

  useFrame((state) => {
    if (!points.current) return;
    points.current.rotation.y = state.clock.elapsedTime * 0.015;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        color="#B7FFD8"
        size={0.02}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  );
}

/* Floating geometric satellites */
function Satellites() {
  return (
    <>
      <Float speed={1.6} rotationIntensity={1.2} floatIntensity={1.6}>
        <mesh position={[3.4, 1.3, -0.6]}>
          <octahedronGeometry args={[0.22]} />
          <meshStandardMaterial color="#44D68A" emissive="#1B9C68" emissiveIntensity={1.4} roughness={0.2} metalness={0.8} wireframe />
        </mesh>
      </Float>
      <Float speed={1.2} rotationIntensity={0.9} floatIntensity={1.2}>
        <mesh position={[-3.6, -1, 0.4]}>
          <icosahedronGeometry args={[0.28]} />
          <meshStandardMaterial color="#B7FFD8" emissive="#44D68A" emissiveIntensity={0.9} roughness={0.15} metalness={0.85} wireframe />
        </mesh>
      </Float>
      <Float speed={2} rotationIntensity={1.4} floatIntensity={2}>
        <mesh position={[2.6, -1.8, 1]}>
          <tetrahedronGeometry args={[0.16]} />
          <meshStandardMaterial color="#1B9C68" emissive="#44D68A" emissiveIntensity={1.6} roughness={0.3} metalness={0.7} />
        </mesh>
      </Float>
    </>
  );
}

/* Camera & light rig that reacts to the mouse */
function Rig() {
  const light = useRef<THREE.PointLight>(null);
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, 7));

  useFrame(() => {
    target.current.x = pointer.x * 0.6;
    target.current.y = pointer.y * 0.4;
    camera.position.lerp(new THREE.Vector3(target.current.x, target.current.y, 7), 0.04);
    camera.lookAt(0, 0, 0);
    if (light.current) {
      light.current.position.lerp(
        new THREE.Vector3(pointer.x * 6, pointer.y * 5, 4),
        0.08
      );
    }
  });

  return <pointLight ref={light} position={[3, 3, 4]} intensity={40} color="#44D68A" distance={20} />;
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 42 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="!absolute inset-0"
      aria-hidden
    >
      <ambientLight intensity={0.35} color="#B7FFD8" />
      <directionalLight position={[-4, 2, 5]} intensity={0.8} color="#1B9C68" />
      <Rig />
      <NetworkGlobe />
      <Rings />
      <Particles />
      <Satellites />
      <fog attach="fog" args={["#071A16", 8, 16]} />
    </Canvas>
  );
}
