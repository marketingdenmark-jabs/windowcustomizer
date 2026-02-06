import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { damp } from '../utils/animation.js';

const clamp = (value, min) => Math.max(value, min);

const getLayout = (layout) => {
  switch (layout) {
    case 'double-vertical':
      return { rows: 1, cols: 2 };
    case 'double-horizontal':
      return { rows: 2, cols: 1 };
    case 'grid-2x2':
      return { rows: 2, cols: 2 };
    case 'grid-3x3':
      return { rows: 3, cols: 3 };
    case 'single':
    default:
      return { rows: 1, cols: 1 };
  }
};

const getFrameMaterialProps = (material, color) => {
  switch (material) {
    case 'aluminum':
      return { color, metalness: 0.9, roughness: 0.25 };
    case 'pvc':
      return { color, metalness: 0.05, roughness: 0.65 };
    case 'wood':
    default:
      return { color, metalness: 0.1, roughness: 0.7 };
  }
};

const getGlassProps = (type, opacity) => {
  switch (type) {
    case 'frosted':
      return {
        color: '#f1f5f9',
        roughness: 0.55,
        transmission: opacity * 0.75,
        opacity: opacity * 0.9,
      };
    case 'tinted':
      return {
        color: '#d6f0ff',
        roughness: 0.2,
        transmission: opacity * 0.85,
        opacity: opacity * 0.9,
        attenuationColor: '#7aa0b8',
      };
    case 'clear':
    default:
      return {
        color: '#ffffff',
        roughness: 0.08,
        transmission: opacity,
        opacity,
      };
  }
};

export default function WindowModel({ config }) {
  const frameRefs = useRef({});
  const muntinRefs = useRef({ vertical: [], horizontal: [] });
  const paneRefs = useRef([]);
  const pivotRef = useRef(null);
  const glassGroupRef = useRef(null);

  const layout = useMemo(() => getLayout(config.paneLayout), [config.paneLayout]);
  const paneIndices = useMemo(
    () => Array.from({ length: layout.rows * layout.cols }, (_, index) => index),
    [layout]
  );
  const verticalIndices = useMemo(
    () => Array.from({ length: Math.max(layout.cols - 1, 0) }, (_, index) => index),
    [layout]
  );
  const horizontalIndices = useMemo(
    () => Array.from({ length: Math.max(layout.rows - 1, 0) }, (_, index) => index),
    [layout]
  );

  const frameMaterialProps = useMemo(
    () => getFrameMaterialProps(config.frameMaterial, config.frameColor),
    [config.frameMaterial, config.frameColor]
  );
  const glassProps = useMemo(
    () => getGlassProps(config.glassType, config.glassOpacity),
    [config.glassType, config.glassOpacity]
  );

  const smooth = useRef({
    w: config.width,
    h: config.height,
    d: config.depth,
    t: config.frameThickness,
    gt: config.glassThickness,
    pivotX: 0,
    pivotY: 0,
    pivotZ: 0,
    localX: 0,
    localY: 0,
    localZ: 0,
    rotX: 0,
    rotY: 0,
    rotZ: 0,
  });

  useFrame((state, delta) => {
    // Dampen geometry changes for smooth transitions.
    const s = smooth.current;

    s.w = damp(s.w, config.width, 6, delta);
    s.h = damp(s.h, config.height, 6, delta);
    s.d = damp(s.d, config.depth, 6, delta);
    s.t = damp(s.t, config.frameThickness, 6, delta);
    s.gt = damp(s.gt, config.glassThickness, 6, delta);

    const frameWidth = clamp(s.w, 0.6);
    const frameHeight = clamp(s.h, 0.6);
    const frameDepth = clamp(s.d, 0.05);
    const frameThickness = clamp(Math.min(s.t, frameWidth * 0.3, frameHeight * 0.3), 0.02);

    const innerWidth = clamp(frameWidth - frameThickness * 2, 0.2);
    const innerHeight = clamp(frameHeight - frameThickness * 2, 0.2);
    const glassDepth = clamp(Math.min(s.gt, frameDepth * 0.8), 0.004);
    const muntin = clamp(frameThickness * 0.35, 0.01);

    const left = frameRefs.current.left;
    const right = frameRefs.current.right;
    const top = frameRefs.current.top;
    const bottom = frameRefs.current.bottom;

    if (left && right && top && bottom) {
      left.scale.set(frameThickness, frameHeight, frameDepth);
      right.scale.set(frameThickness, frameHeight, frameDepth);
      top.scale.set(frameWidth - frameThickness * 2, frameThickness, frameDepth);
      bottom.scale.set(frameWidth - frameThickness * 2, frameThickness, frameDepth);

      left.position.set(-frameWidth / 2 + frameThickness / 2, 0, 0);
      right.position.set(frameWidth / 2 - frameThickness / 2, 0, 0);
      top.position.set(0, frameHeight / 2 - frameThickness / 2, 0);
      bottom.position.set(0, -frameHeight / 2 + frameThickness / 2, 0);
    }

    const columns = layout.cols;
    const rows = layout.rows;
    const availableWidth = clamp(innerWidth - muntin * (columns - 1), 0.12);
    const availableHeight = clamp(innerHeight - muntin * (rows - 1), 0.12);
    const paneWidth = availableWidth / columns;
    const paneHeight = availableHeight / rows;

    paneRefs.current.forEach((pane, index) => {
      if (!pane) return;
      const column = index % columns;
      const row = Math.floor(index / columns);
      const x =
        -innerWidth / 2 + paneWidth / 2 + column * (paneWidth + muntin);
      const y =
        innerHeight / 2 - paneHeight / 2 - row * (paneHeight + muntin);
      pane.scale.set(paneWidth, paneHeight, glassDepth);
      pane.position.set(x, y, 0);
    });

    muntinRefs.current.vertical.forEach((bar, index) => {
      if (!bar) return;
      const x = -innerWidth / 2 + (paneWidth + muntin) * (index + 1) - muntin / 2;
      bar.scale.set(muntin, innerHeight, frameDepth * 0.9);
      bar.position.set(x, 0, 0);
    });

    muntinRefs.current.horizontal.forEach((bar, index) => {
      if (!bar) return;
      const y = innerHeight / 2 - (paneHeight + muntin) * (index + 1) + muntin / 2;
      bar.scale.set(innerWidth, muntin, frameDepth * 0.9);
      bar.position.set(0, y, 0);
    });

    const glassZ = frameDepth * 0.08;
    let pivotTarget = { x: 0, y: 0, z: glassZ };
    let localTarget = { x: 0, y: 0, z: 0 };
    let rotTarget = { x: 0, y: 0, z: 0 };

    // Opening animations are applied by moving/rotating a pivot group.
    if (config.opening === 'sliding') {
      localTarget = { x: innerWidth * 0.12, y: 0, z: 0 };
    }

    if (config.opening === 'casement') {
      pivotTarget = { x: -innerWidth / 2, y: 0, z: glassZ };
      localTarget = { x: innerWidth / 2, y: 0, z: 0 };
      rotTarget = { x: 0, y: -0.35, z: 0 };
    }

    if (config.opening === 'tilt') {
      pivotTarget = { x: 0, y: innerHeight / 2, z: glassZ };
      localTarget = { x: 0, y: -innerHeight / 2, z: 0 };
      rotTarget = { x: -0.28, y: 0, z: 0 };
    }

    s.pivotX = damp(s.pivotX, pivotTarget.x, 6, delta);
    s.pivotY = damp(s.pivotY, pivotTarget.y, 6, delta);
    s.pivotZ = damp(s.pivotZ, pivotTarget.z, 6, delta);
    s.localX = damp(s.localX, localTarget.x, 6, delta);
    s.localY = damp(s.localY, localTarget.y, 6, delta);
    s.localZ = damp(s.localZ, localTarget.z, 6, delta);
    s.rotX = damp(s.rotX, rotTarget.x, 6, delta);
    s.rotY = damp(s.rotY, rotTarget.y, 6, delta);
    s.rotZ = damp(s.rotZ, rotTarget.z, 6, delta);

    if (pivotRef.current) {
      pivotRef.current.position.set(s.pivotX, s.pivotY, s.pivotZ);
      pivotRef.current.rotation.set(s.rotX, s.rotY, s.rotZ);
    }
    if (glassGroupRef.current) {
      glassGroupRef.current.position.set(s.localX, s.localY, s.localZ);
    }
  });

  paneRefs.current = [];
  muntinRefs.current.vertical = [];
  muntinRefs.current.horizontal = [];

  return (
    <group>
      <group>
        <mesh ref={(el) => (frameRefs.current.left = el)} castShadow receiveShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial {...frameMaterialProps} />
        </mesh>
        <mesh ref={(el) => (frameRefs.current.right = el)} castShadow receiveShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial {...frameMaterialProps} />
        </mesh>
        <mesh ref={(el) => (frameRefs.current.top = el)} castShadow receiveShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial {...frameMaterialProps} />
        </mesh>
        <mesh ref={(el) => (frameRefs.current.bottom = el)} castShadow receiveShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial {...frameMaterialProps} />
        </mesh>
      </group>

      <group>
        {verticalIndices.map((index) => (
          <mesh
            key={`v-${index}`}
            ref={(el) => (muntinRefs.current.vertical[index] = el)}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial {...frameMaterialProps} />
          </mesh>
        ))}
        {horizontalIndices.map((index) => (
          <mesh
            key={`h-${index}`}
            ref={(el) => (muntinRefs.current.horizontal[index] = el)}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial {...frameMaterialProps} />
          </mesh>
        ))}
      </group>

      <group ref={pivotRef}>
        <group ref={glassGroupRef}>
          {paneIndices.map((index) => (
            <mesh
              key={`pane-${index}`}
              ref={(el) => (paneRefs.current[index] = el)}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[1, 1, 1]} />
              <meshPhysicalMaterial
                color={glassProps.color}
                roughness={glassProps.roughness}
                transmission={glassProps.transmission}
                opacity={glassProps.opacity}
                transparent
                thickness={config.glassThickness}
                ior={1.5}
                attenuationColor={glassProps.attenuationColor || '#ffffff'}
                attenuationDistance={1.2}
                clearcoat={0.2}
              />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}
