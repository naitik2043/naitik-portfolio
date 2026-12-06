import { Html, OrbitControls, useProgress } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

import Computer from "./Computer";

const ContactSceneLoader = () => {
  const { active, progress } = useProgress();

  if (!active) return null;

  return (
    <Html center>
      <div className="contact-scene-loading" role="status" aria-live="polite">
        <span className="contact-scene-spinner" />
        Loading 3D workspace · {Math.round(progress)}%
      </div>
    </Html>
  );
};

const ContactExperience = () => {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [0, 3, 7], fov: 45 }}
      style={{ display: "block", width: "100%", height: "100%" }}
    >
      <color attach="background" args={["#111b2a"]} />
      <ambientLight intensity={0.5} color="#fff4e6" />

      <directionalLight position={[5, 5, 3]} intensity={2.5} color="#ffd9b3" />

      <directionalLight
        position={[5, 9, 1]}
        castShadow
        intensity={2.5}
        color="#ffd9b3"
      />

      <ContactSceneLoader />
      <OrbitControls
        enableZoom={false}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2}
      />

      <mesh
        receiveShadow
        position={[0, -1.5, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#a46b2d" />
      </mesh>

      <group scale={0.03} position={[0, -1.49, -2]} castShadow>
        <Computer />
      </group>
    </Canvas>
  );
};

export default ContactExperience;
