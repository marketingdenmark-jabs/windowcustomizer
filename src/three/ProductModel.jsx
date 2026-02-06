import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { MathUtils } from 'three';
import { templates } from '../catalog/templates.js';
import { materials } from '../catalog/options.js';

const clamp = (value, min) => Math.max(value, min);

const getFrameMaterialProps = (materialId, color) => {
  const material = materials.find((item) => item.id === materialId) || materials[0];
  return { color, metalness: material.metalness, roughness: material.roughness };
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
        color: '#e5e7eb',
        roughness: 0.12,
        transmission: opacity,
        opacity,
      };
  }
};

const getMuntinStyle = (style) => {
  switch (style) {
    case 'raised':
      return { thicknessScale: 1.35, zOffset: 0.08 };
    case 'cross':
      return { thicknessScale: 1.2, zOffset: 0.02 };
    case 'new-yorker':
      return { thicknessScale: 0.85, zOffset: 0.02 };
    case 'standard':
    default:
      return { thicknessScale: 1, zOffset: 0 };
  }
};

const createIndices = (count) => Array.from({ length: count }, (_, index) => index);

export default function ProductModel({ config }) {
  const template = templates[config.templateId] || templates['window-fastkarm'];
  const isDoor = template.kind === 'door';

  const frameRefs = useRef({});
  const mullionRefs = useRef([]);
  const sashRefs = useRef([]);
  const sashInnerRefs = useRef([]);
  const sashFrameRefs = useRef([]);
  const sashMuntinRefs = useRef([]);
  const paneRefs = useRef([]);
  const handleRefs = useRef([]);
  const thresholdRef = useRef(null);
  const trackRefs = useRef({ top: null, bottom: null });

  const columns = config.layout.columns;
  const rows = config.layout.rows;

  const columnIndices = useMemo(() => createIndices(columns), [columns]);
  const rowIndices = useMemo(() => createIndices(rows), [rows]);

  const frameMaterialProps = useMemo(
    () => getFrameMaterialProps(config.frame.material, config.frame.color),
    [config.frame.material, config.frame.color]
  );

  const glassProps = useMemo(
    () => getGlassProps(config.glass.type, config.glass.opacity),
    [config.glass.type, config.glass.opacity]
  );

  const smooth = useRef({
    w: config.dimensions.width,
    h: config.dimensions.height,
    d: config.dimensions.depth,
    t: config.dimensions.frameThickness,
    gt: config.glass.thickness,
  });

  useFrame((state, delta) => {
    // Dampen geometry changes for smooth transitions.
    const s = smooth.current;

    s.w = MathUtils.damp(s.w, config.dimensions.width, 6, delta);
    s.h = MathUtils.damp(s.h, config.dimensions.height, 6, delta);
    s.d = MathUtils.damp(s.d, config.dimensions.depth, 6, delta);
    s.t = MathUtils.damp(s.t, config.dimensions.frameThickness, 6, delta);
    s.gt = MathUtils.damp(s.gt, config.glass.thickness, 6, delta);

    const frameWidth = clamp(s.w, 0.6);
    const frameHeight = clamp(s.h, 0.6);
    const frameDepth = clamp(s.d, 0.05);
    const frameThickness = clamp(Math.min(s.t, frameWidth * 0.3, frameHeight * 0.3), 0.02);

    const innerWidth = clamp(frameWidth - frameThickness * 2, 0.2);
    const innerHeight = clamp(frameHeight - frameThickness * 2, 0.2);

    const sashFrame = clamp(frameThickness * (isDoor ? 0.7 : 0.55), 0.02);
    const sashDepth = frameDepth * (isDoor ? 0.9 : 0.7);
    const sashInset = frameDepth * 0.06;

    const glassDepth = clamp(Math.min(s.gt, frameDepth * 0.7), 0.004);
    const glassInset = -frameDepth * 0.08;

    const muntinBase = clamp(config.muntins.thickness, 0.01);
    const muntinStyle = getMuntinStyle(config.muntins.style);
    const muntin = muntinBase * muntinStyle.thicknessScale;
    const muntinZ = frameDepth * muntinStyle.zOffset;

    const mullion = columns > 1 ? clamp(frameThickness * 0.65, 0.03) : 0;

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

    const availableWidth = clamp(innerWidth - mullion * Math.max(columns - 1, 0), 0.12);

    const ratios = Array.isArray(config.layout.columnRatios)
      ? config.layout.columnRatios
      : null;
    const ratioSum = ratios ? ratios.reduce((sum, value) => sum + value, 0) : columns;
    const columnWidths = columnIndices.map((index) => {
      const ratio = ratios ? ratios[index] ?? 1 : 1;
      return (availableWidth * ratio) / ratioSum;
    });

    const columnCenters = [];
    let cursorX = -innerWidth / 2;
    columnWidths.forEach((width, index) => {
      cursorX += width / 2;
      columnCenters.push(cursorX);
      cursorX += width / 2 + (index < columns - 1 ? mullion : 0);
    });

    const sashInnerHeight = clamp(innerHeight - 2 * sashFrame, 0.12);
    const paneStackHeight = clamp(sashInnerHeight - muntin * Math.max(rows - 1, 0), 0.12);
    const rowHeight = paneStackHeight / rows;

    const rowCenters = [];
    let cursorY = sashInnerHeight / 2;
    for (let row = 0; row < rows; row += 1) {
      cursorY -= rowHeight / 2;
      rowCenters.push(cursorY);
      cursorY -= rowHeight / 2 + muntin;
    }

    mullionRefs.current.forEach((bar, index) => {
      if (!bar) return;
      const x = -innerWidth / 2 + columnWidths.slice(0, index + 1).reduce((sum, w) => sum + w, 0) +
        mullion * index + mullion / 2;
      bar.scale.set(mullion, innerHeight, frameDepth * 0.95);
      bar.position.set(x, 0, 0);
    });

    const sashInnerWidths = columnWidths.map((width) => clamp(width - 2 * sashFrame, 0.12));

    paneRefs.current.forEach((pane) => {
      if (!pane) return;
      const { col, row } = pane.userData;
      const width = sashInnerWidths[col];
      const height = rowHeight;
      pane.scale.set(width, height, glassDepth);
      const panelInset = pane.userData.solid ? -frameDepth * 0.18 : glassInset;
      pane.position.set(0, rowCenters[row], panelInset);
    });

    columnIndices.forEach((col) => {
      const columnWidth = columnWidths[col];
      const sashWidth = columnWidth;
      const sashHeight = innerHeight;
      const sashInnerWidth = sashInnerWidths[col];

      const frameGroup = sashFrameRefs.current[col];
      if (frameGroup) {
        const { left: leftFrame, right: rightFrame, top: topFrame, bottom: bottomFrame } = frameGroup;
        if (leftFrame && rightFrame && topFrame && bottomFrame) {
          leftFrame.scale.set(sashFrame, sashHeight, sashDepth);
          rightFrame.scale.set(sashFrame, sashHeight, sashDepth);
          topFrame.scale.set(sashWidth - sashFrame * 2, sashFrame, sashDepth);
          bottomFrame.scale.set(sashWidth - sashFrame * 2, sashFrame, sashDepth);

          leftFrame.position.set(-sashWidth / 2 + sashFrame / 2, 0, sashInset);
          rightFrame.position.set(sashWidth / 2 - sashFrame / 2, 0, sashInset);
          topFrame.position.set(0, sashHeight / 2 - sashFrame / 2, sashInset);
          bottomFrame.position.set(0, -sashHeight / 2 + sashFrame / 2, sashInset);
        }
      }

      const muntins = sashMuntinRefs.current[col] || [];
      muntins.forEach((bar, index) => {
        if (!bar) return;
        const y = sashInnerHeight / 2 - rowHeight * (index + 1) - muntin * index - muntin / 2;
        bar.scale.set(sashInnerWidth, muntin, sashDepth * 0.75);
        bar.position.set(0, y, muntinZ);
      });

      const handleGroup = handleRefs.current[col];
      if (handleGroup) {
        const role = config.layout.columnRoles?.[col] || 'sash';
        const isOpenable = role !== 'sidepanel' && role !== 'fixed';
        handleGroup.visible = isDoor && isOpenable;
        const hingeSide = col < columns / 2 ? -1 : 1;
        const handleX = (sashWidth / 2 - sashFrame * 0.6) * -hingeSide;
        handleGroup.position.set(handleX, 0, sashInset + sashDepth * 0.45);
        handleGroup.rotation.set(0, 0, 0);
      }
    });

    const openType = config.openings.type;
    const openAmount = config.openings.amount ?? 0.4;
    const openSashes = Array.isArray(config.openings.openSashes)
      ? config.openings.openSashes
      : [];

    sashRefs.current.forEach((sash, index) => {
      const innerGroup = sashInnerRefs.current[index];
      if (!sash || !innerGroup) return;

      const columnWidth = columnWidths[index];
      const columnCenter = columnCenters[index];
      const role = config.layout.columnRoles?.[index] || 'sash';
      const isOpenable = role !== 'sidepanel' && role !== 'fixed';
      const isOpen = isOpenable && openSashes.includes(index) && openType !== 'fixed';

      let hingeOffsetX = 0;
      let hingeOffsetY = 0;
      let targetRotX = 0;
      let targetRotY = 0;
      let targetRotZ = 0;
      let slideOffset = 0;

      if (isOpen) {
        if (openType === 'side-hung') {
          const hingeSide = index < columns / 2 ? -1 : 1;
          hingeOffsetX = (columnWidth / 2) * hingeSide;
          targetRotY = -hingeSide * openAmount * 0.6;
        }
        if (openType === 'top-hung') {
          hingeOffsetY = innerHeight / 2 - sashFrame;
          targetRotX = -openAmount * 0.55;
        }
        if (openType === 'tilt-turn') {
          hingeOffsetY = innerHeight / 2 - sashFrame;
          targetRotX = -openAmount * 0.4;
          targetRotY = openAmount * 0.25;
        }
        if (openType === 'turn') {
          targetRotY = openAmount * 0.65;
        }
        if (openType === 'sliding' || openType === 'lift-slide') {
          slideOffset = columnWidth * (openType === 'lift-slide' ? 0.6 : 0.4) * openAmount;
        }
      }

      const targetX = columnCenter + hingeOffsetX + slideOffset;
      const targetY = hingeOffsetY;
      sash.position.x = MathUtils.damp(sash.position.x, targetX, 6, delta);
      sash.position.y = MathUtils.damp(sash.position.y, targetY, 6, delta);
      sash.position.z = MathUtils.damp(sash.position.z, 0, 6, delta);

      sash.rotation.x = MathUtils.damp(sash.rotation.x, targetRotX, 6, delta);
      sash.rotation.y = MathUtils.damp(sash.rotation.y, targetRotY, 6, delta);
      sash.rotation.z = MathUtils.damp(sash.rotation.z, targetRotZ, 6, delta);

      innerGroup.position.set(-hingeOffsetX, -hingeOffsetY, 0);
    });

    if (thresholdRef.current) {
      const thresholdHeight = frameThickness * 0.18;
      thresholdRef.current.visible = isDoor;
      thresholdRef.current.scale.set(innerWidth, thresholdHeight, frameDepth * 0.6);
      thresholdRef.current.position.set(0, -frameHeight / 2 + thresholdHeight / 2, frameDepth * 0.1);
    }

    const showTrack = openType === 'sliding' || openType === 'lift-slide';
    if (trackRefs.current.top) {
      trackRefs.current.top.visible = showTrack;
      trackRefs.current.top.scale.set(innerWidth, frameThickness * 0.12, frameDepth * 0.6);
      trackRefs.current.top.position.set(0, innerHeight / 2 - frameThickness * 0.2, frameDepth * 0.2);
    }
    if (trackRefs.current.bottom) {
      trackRefs.current.bottom.visible = showTrack;
      trackRefs.current.bottom.scale.set(innerWidth, frameThickness * 0.12, frameDepth * 0.6);
      trackRefs.current.bottom.position.set(0, -innerHeight / 2 + frameThickness * 0.2, frameDepth * 0.2);
    }
  });

  mullionRefs.current = [];
  paneRefs.current = [];
  sashMuntinRefs.current = [];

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
        {createIndices(Math.max(columns - 1, 0)).map((index) => (
          <mesh
            key={`mullion-${index}`}
            ref={(el) => (mullionRefs.current[index] = el)}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial {...frameMaterialProps} />
          </mesh>
        ))}
      </group>

      {columnIndices.map((col) => (
        <group key={`sash-${col}`} ref={(el) => (sashRefs.current[col] = el)}>
          <group ref={(el) => (sashInnerRefs.current[col] = el)}>
            <group
              ref={(el) => {
                if (!el) return;
                sashFrameRefs.current[col] = {
                  left: el.children[0],
                  right: el.children[1],
                  top: el.children[2],
                  bottom: el.children[3],
                };
              }}
            >
              <mesh castShadow receiveShadow>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial {...frameMaterialProps} />
              </mesh>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial {...frameMaterialProps} />
              </mesh>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial {...frameMaterialProps} />
              </mesh>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial {...frameMaterialProps} />
              </mesh>
            </group>

            {createIndices(Math.max(rows - 1, 0)).map((row) => (
              <mesh
                key={`muntin-${col}-${row}`}
                ref={(el) => {
                  if (!el) return;
                  if (!sashMuntinRefs.current[col]) {
                    sashMuntinRefs.current[col] = [];
                  }
                  sashMuntinRefs.current[col][row] = el;
                }}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial {...frameMaterialProps} />
              </mesh>
            ))}

            {rowIndices.map((row) => {
              const paneKey = `pane-${col}-${row}`;
              const isSolidPanel = template.panelType === 'solid';
              const isSplitSolid = template.panelType === 'split' && row === rows - 1;
              const shouldUseSolid = isSolidPanel || isSplitSolid;
              return (
                <mesh
                  key={paneKey}
                  ref={(el) => {
                    if (!el) return;
                    el.userData.col = col;
                    el.userData.row = row;
                    el.userData.solid = shouldUseSolid;
                    paneRefs.current.push(el);
                  }}
                  castShadow
                  receiveShadow
                >
                  <boxGeometry args={[1, 1, 1]} />
                  {shouldUseSolid ? (
                    <meshStandardMaterial {...frameMaterialProps} />
                  ) : (
                    <meshPhysicalMaterial
                      color={glassProps.color}
                      roughness={glassProps.roughness}
                      transmission={glassProps.transmission}
                      opacity={glassProps.opacity}
                      transparent
                      thickness={config.glass.thickness}
                      ior={1.5}
                      attenuationColor={glassProps.attenuationColor || '#ffffff'}
                      attenuationDistance={1.2}
                      clearcoat={0.2}
                    />
                  )}
                </mesh>
              );
            })}

            {isDoor ? (
              <group ref={(el) => (handleRefs.current[col] = el)}>
                <mesh castShadow receiveShadow>
                  <boxGeometry args={[0.035, 0.12, 0.02]} />
                  <meshStandardMaterial color="#d1d5db" metalness={0.6} roughness={0.2} />
                </mesh>
                <mesh castShadow receiveShadow position={[0, 0, 0.03]}>
                  <boxGeometry args={[0.12, 0.02, 0.02]} />
                  <meshStandardMaterial color="#e5e7eb" metalness={0.7} roughness={0.2} />
                </mesh>
              </group>
            ) : null}
          </group>
        </group>
      ))}

      <mesh ref={thresholdRef} castShadow receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#e5e7eb" metalness={0.2} roughness={0.4} />
      </mesh>

      <group>
        <mesh ref={(el) => (trackRefs.current.top = el)} castShadow receiveShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#cbd5f5" metalness={0.1} roughness={0.5} />
        </mesh>
        <mesh ref={(el) => (trackRefs.current.bottom = el)} castShadow receiveShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#cbd5f5" metalness={0.1} roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
}
