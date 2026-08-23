import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  OrbitControls,
  RoundedBox,
  Text,
} from "@react-three/drei";
import { useEffect, useRef } from "react";
import * as THREE from "three";

/* ================= VIDEO SCREEN ================= */

function VideoScreen() {
  const videoRef = useRef(null);
  const textureRef = useRef(null);
  const screenRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const video = document.createElement("video");

    video.src = "/watch-party.mp4";
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.autoplay = true;

    const texture = new THREE.VideoTexture(video);

    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;

    videoRef.current = video;
    textureRef.current = texture;

    video.play().catch(() => {});

    return () => {
      video.pause();
      video.removeAttribute("src");
      video.load();
      texture.dispose();
    };
  }, []);

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    if (screenRef.current) {
      screenRef.current.rotation.y =
        Math.sin(time * 0.5) * 0.045;

      screenRef.current.rotation.x =
        Math.sin(time * 0.35) * 0.015;
    }

    if (glowRef.current) {
      glowRef.current.material.opacity =
        0.05 + Math.sin(time * 2) * 0.025;
    }
  });

  return (
    <Float
      speed={1.4}
      rotationIntensity={0.08}
      floatIntensity={0.45}
    >
      <group ref={screenRef}>

        {/* Outer glow */}
        <mesh ref={glowRef} position={[0, 0, -0.18]}>
          <boxGeometry args={[5.3, 3.3, 0.05]} />

          <meshBasicMaterial
            color="#8b5cf6"
            transparent
            opacity={0.06}
          />
        </mesh>

        {/* Screen body */}
        <RoundedBox
          args={[5, 3, 0.25]}
          radius={0.2}
          smoothness={5}
        >
          <meshStandardMaterial
            color="#0d0915"
            metalness={0.7}
            roughness={0.22}
          />
        </RoundedBox>

        {/* Video */}
        {textureRef.current && (
          <mesh position={[0, 0, 0.14]}>
            <planeGeometry args={[4.65, 2.6]} />

            <meshBasicMaterial
              map={textureRef.current}
              toneMapped={false}
            />
          </mesh>
        )}

        {/* Screen reflection */}
        <mesh position={[0, 0, 0.17]}>
          <planeGeometry args={[4.65, 2.6]} />

          <meshBasicMaterial
            color="#ffffff"
            transparent
            opacity={0.025}
          />
        </mesh>

        {/* Bottom label */}
        <Text
          position={[0, -1.65, 0.2]}
          fontSize={0.17}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          WATCH PARTY
        </Text>

      </group>
    </Float>
  );
}

/* ================= PARTICIPANTS ================= */

function Avatar({ position, color, label }) {
  const ref = useRef(null);

  useFrame((state) => {
    if (!ref.current) return;

    const time = state.clock.elapsedTime;

    ref.current.position.y =
      position[1] +
      Math.sin(time * 1.5 + position[0]) * 0.1;

    ref.current.rotation.y =
      Math.sin(time * 0.8) * 0.15;
  });

  return (
    <group ref={ref} position={position}>

      {/* Outer glow */}
      <mesh>
        <sphereGeometry args={[0.52, 24, 24]} />

        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.08}
        />
      </mesh>

      {/* Avatar */}
      <mesh>
        <sphereGeometry args={[0.28, 32, 32]} />

        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.4}
          roughness={0.25}
        />
      </mesh>

      {/* Name */}
      <Text
        position={[0, -0.58, 0]}
        fontSize={0.14}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>

    </group>
  );
}

/* ================= CONNECTION ================= */

function Connection({ start, end, color }) {
  const ref = useRef(null);

  const points = [
    new THREE.Vector3(...start),
    new THREE.Vector3(...end),
  ];

  const geometry =
    new THREE.BufferGeometry().setFromPoints(points);

  useFrame((state) => {
    if (!ref.current) return;

    ref.current.material.opacity =
      0.18 +
      Math.sin(state.clock.elapsedTime * 2) * 0.12;
  });

  return (
    <line ref={ref} geometry={geometry}>
      <lineBasicMaterial
        color={color}
        transparent
        opacity={0.25}
      />
    </line>
  );
}

/* ================= PARTICLES ================= */

function Particles() {
  const ref = useRef(null);

  const particles = Array.from(
    { length: 45 },
    (_, index) => {
      const angle =
        (index / 45) * Math.PI * 2;

      const radius =
        3.4 + (index % 5) * 0.35;

      return [
        Math.cos(angle) * radius,
        Math.sin(angle * 2) * 1.8,
        Math.sin(angle) * radius * 0.4,
      ];
    }
  );

  useFrame((state) => {
    if (!ref.current) return;

    const time = state.clock.elapsedTime;

    ref.current.rotation.y = time * 0.035;

    ref.current.rotation.x =
      Math.sin(time * 0.2) * 0.08;
  });

  return (
    <group ref={ref}>
      {particles.map((position, index) => (
        <mesh
          key={index}
          position={position}
        >
          <sphereGeometry args={[0.018, 8, 8]} />

          <meshBasicMaterial
            color={
              index % 2
                ? "#8b5cf6"
                : "#ec4899"
            }
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ================= SCENE ================= */

function Scene() {
  return (
    <>
      <ambientLight intensity={0.65} />

      <pointLight
        position={[4, 4, 5]}
        intensity={18}
        distance={10}
        color="#8b5cf6"
      />

      <pointLight
        position={[-4, -2, 3]}
        intensity={14}
        distance={8}
        color="#ec4899"
      />

      <pointLight
        position={[0, 0, 3]}
        intensity={7}
        distance={6}
        color="#6366f1"
      />

      {/* Main screen */}
      <VideoScreen />

      {/* Participants */}
      <Avatar
        position={[-3, 1.3, 0]}
        color="#8b5cf6"
        label="Alex"
      />

      <Avatar
        position={[3, 1, 0]}
        color="#ec4899"
        label="Sam"
      />

      <Avatar
        position={[-2.8, -1.5, 0.2]}
        color="#06b6d4"
        label="John"
      />

      <Avatar
        position={[2.8, -1.4, 0.2]}
        color="#a855f7"
        label="Maya"
      />

      {/* Connections */}
      <Connection
        start={[-2.7, 1.1, 0]}
        end={[-2, 0.8, 0]}
        color="#8b5cf6"
      />

      <Connection
        start={[2.7, 0.8, 0]}
        end={[2, 0.7, 0]}
        color="#ec4899"
      />

      <Connection
        start={[-2.5, -1.2, 0]}
        end={[-1.8, -0.8, 0]}
        color="#06b6d4"
      />

      <Connection
        start={[2.5, -1.1, 0]}
        end={[1.8, -0.8, 0]}
        color="#a855f7"
      />

      <Particles />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.18}
        minPolarAngle={Math.PI / 2.5}
        maxPolarAngle={Math.PI / 1.7}
      />
    </>
  );
}

/* ================= MAIN COMPONENT ================= */

function WatchPartyScene() {
  return (
    <div className="w-full h-[420px] sm:h-[500px]">
      <Canvas
        camera={{
          position: [0, 0, 8],
          fov: 45,
        }}
        dpr={[1, 2]}
      >
        <Scene />
      </Canvas>
    </div>
  );
}

export default WatchPartyScene;
