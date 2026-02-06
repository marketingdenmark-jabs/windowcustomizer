import { forwardRef, useImperativeHandle, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls, ContactShadows } from '@react-three/drei';
import WindowModel from './WindowModel.jsx';

const WindowScene = forwardRef(function WindowScene({ config }, ref) {
  const glRef = useRef(null);

  useImperativeHandle(ref, () => ({
    capture: () => {
      // Canvas capture for the export button.
      if (!glRef.current) return null;
      return glRef.current.domElement.toDataURL('image/png');
    },
  }));

  const shadowY = -config.height / 2 - 0.04;
  const shadowScale = Math.max(config.width, config.height) * 3;

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [2.4, 1.6, 2.6], fov: 45 }}
      gl={{ preserveDrawingBuffer: true, antialias: true }}
      onCreated={({ gl }) => {
        glRef.current = gl;
        gl.setClearColor('#f4f2ed', 1);
      }}
    >
      <ambientLight intensity={0.45} />
      <directionalLight
        castShadow
        position={[4, 6, 4]}
        intensity={1.1}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[-3, 2, -2]} intensity={0.6} />

      <group position={[0, 0, 0]}>
        <WindowModel config={config} />
      </group>

      <ContactShadows
        position={[0, shadowY, 0]}
        opacity={0.45}
        scale={shadowScale}
        blur={2.4}
        far={shadowScale}
      />
      <Environment preset="city" />
      <OrbitControls enableDamping dampingFactor={0.08} />
    </Canvas>
  );
});

export default WindowScene;
