/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, Suspense, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  OrbitControls, 
  Sky, 
  Stars, 
  PerspectiveCamera, 
  Box, 
  Plane, 
  Environment,
  ContactShadows,
  Sparkles,
  Float
} from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';

// --- Components ---

const VoxelCharacter = ({ color, position, rotation = [0, 0, 0], isWalking = false, isGirl = false, isSitting = false }: any) => {
  const group = useRef<THREE.Group>(null);
  const headGroup = useRef<THREE.Group>(null);
  const leftLeg = useRef<THREE.Group>(null);
  const rightLeg = useRef<THREE.Group>(null);
  const leftArm = useRef<THREE.Group>(null);
  const rightArm = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    
    if (isWalking && !isSitting) {
      const walkTime = t * 10;
      const swing = Math.sin(walkTime) * 0.8;
      if (leftLeg.current) leftLeg.current.rotation.x = swing;
      if (rightLeg.current) rightLeg.current.rotation.x = -swing;
      if (leftArm.current) leftArm.current.rotation.x = -swing;
      if (rightArm.current) rightArm.current.rotation.x = swing;
      
      // Head bobbing
      if (headGroup.current) {
        headGroup.current.position.y = 1.3 + Math.abs(Math.sin(walkTime * 2)) * 0.05;
        headGroup.current.rotation.z = Math.sin(walkTime) * 0.05;
      }
      
      // Body bounce
      if (group.current && group.current.children[1]) { // Body is usually index 1 or 2 depending on structure
        // We'll just apply a slight bounce to the whole group's inner parts if needed, 
        // but head bobbing is usually enough for "cute"
      }
    } else if (!isSitting) {
      if (leftLeg.current) leftLeg.current.rotation.x = THREE.MathUtils.lerp(leftLeg.current.rotation.x, 0, 0.2);
      if (rightLeg.current) rightLeg.current.rotation.x = THREE.MathUtils.lerp(rightLeg.current.rotation.x, 0, 0.2);
      if (leftArm.current) leftArm.current.rotation.x = THREE.MathUtils.lerp(leftArm.current.rotation.x, 0, 0.2);
      if (rightArm.current) rightArm.current.rotation.x = THREE.MathUtils.lerp(rightArm.current.rotation.x, 0, 0.2);
      if (headGroup.current) {
        headGroup.current.position.y = THREE.MathUtils.lerp(headGroup.current.position.y, 1.3, 0.1);
        headGroup.current.rotation.z = THREE.MathUtils.lerp(headGroup.current.rotation.z, 0, 0.1);
      }
    }
    
    // Idle breathing
    if (!isWalking && !isSitting && headGroup.current) {
      headGroup.current.position.y = 1.3 + Math.sin(t * 2) * 0.02;
    }
  });

  return (
    <group ref={group} position={position} rotation={rotation}>
      {/* Head - Larger for Chibi style */}
      <group ref={headGroup} position={[0, 1.3, 0]}>
        <Box args={[0.65, 0.6, 0.6]} position={[0, 0.3, 0]} castShadow>
          <meshStandardMaterial color="#ffccbc" />
          {/* Eyes - Larger and cuter */}
          <Box args={[0.14, 0.14, 0.05]} position={[-0.18, 0.05, 0.31]}>
            <meshStandardMaterial color="black" />
            {/* Eye Highlight */}
            <Box args={[0.05, 0.05, 0.01]} position={[0.04, 0.04, 0.03]}>
              <meshStandardMaterial color="white" />
            </Box>
          </Box>
          <Box args={[0.14, 0.14, 0.05]} position={[0.18, 0.05, 0.31]}>
            <meshStandardMaterial color="black" />
            {/* Eye Highlight */}
            <Box args={[0.05, 0.05, 0.01]} position={[0.04, 0.04, 0.03]}>
              <meshStandardMaterial color="white" />
            </Box>
          </Box>
          {/* Blush */}
          <Box args={[0.15, 0.08, 0.05]} position={[-0.22, -0.1, 0.31]}>
            <meshStandardMaterial color="#ff8a80" transparent opacity={0.7} />
          </Box>
          <Box args={[0.15, 0.08, 0.05]} position={[0.22, -0.1, 0.31]}>
            <meshStandardMaterial color="#ff8a80" transparent opacity={0.7} />
          </Box>
          {/* Small Smile */}
          <Box args={[0.12, 0.04, 0.05]} position={[0, -0.15, 0.31]}>
            <meshStandardMaterial color="#d32f2f" />
          </Box>
        </Box>
        
        {/* Hair for Girl */}
        {isGirl && (
          <group position={[0, 0.3, 0]}>
            <Box args={[0.75, 0.25, 0.75]} position={[0, 0.3, 0]} castShadow>
              <meshStandardMaterial color="#4e342e" />
            </Box>
            <Box args={[0.75, 0.8, 0.2]} position={[0, -0.1, -0.3]} castShadow>
              <meshStandardMaterial color="#4e342e" />
            </Box>
            <Box args={[0.15, 0.7, 0.7]} position={[-0.35, -0.1, 0]} castShadow>
              <meshStandardMaterial color="#4e342e" />
            </Box>
            <Box args={[0.15, 0.7, 0.7]} position={[0.35, -0.1, 0]} castShadow>
              <meshStandardMaterial color="#4e342e" />
            </Box>
            {/* Pigtails/Bows - Larger */}
            <Box args={[0.3, 0.3, 0.3]} position={[-0.45, 0.25, -0.1]} castShadow>
              <meshStandardMaterial color="#ff4081" />
            </Box>
            <Box args={[0.3, 0.3, 0.3]} position={[0.45, 0.25, -0.1]} castShadow>
              <meshStandardMaterial color="#ff4081" />
            </Box>
            {/* Small Crown */}
            <group position={[0, 0.45, 0]}>
              <Box args={[0.2, 0.1, 0.2]} position={[0, 0, 0]}>
                <meshStandardMaterial color="#ffd700" metalness={0.8} roughness={0.2} />
              </Box>
              {/* Spikes */}
              <Box args={[0.05, 0.1, 0.05]} position={[0.08, 0.08, 0.08]}>
                <meshStandardMaterial color="#ffd700" />
              </Box>
              <Box args={[0.05, 0.1, 0.05]} position={[-0.08, 0.08, 0.08]}>
                <meshStandardMaterial color="#ffd700" />
              </Box>
              <Box args={[0.05, 0.1, 0.05]} position={[0, 0.08, -0.1]}>
                <meshStandardMaterial color="#ffd700" />
              </Box>
            </group>
            {/* Ear detail */}
            <Box args={[0.1, 0.15, 0.1]} position={[-0.33, -0.05, 0.05]}>
              <meshStandardMaterial color="#ffccbc" />
            </Box>
            <Box args={[0.1, 0.15, 0.1]} position={[0.33, -0.05, 0.05]}>
              <meshStandardMaterial color="#ffccbc" />
            </Box>
          </group>
        )}
        
        {/* Hair for Boy */}
        {!isGirl && (
          <group position={[0, 0.3, 0]}>
            <Box args={[0.7, 0.4, 0.7]} position={[0, 0.2, 0]} castShadow>
              <meshStandardMaterial color="#1a1a1a" />
            </Box>
            <Box args={[0.15, 0.3, 0.1]} position={[-0.25, -0.05, 0.33]} rotation={[0.2, 0, 0]} castShadow>
              <meshStandardMaterial color="#1a1a1a" />
            </Box>
            <Box args={[0.15, 0.4, 0.1]} position={[0, -0.1, 0.33]} rotation={[0.1, 0, 0]} castShadow>
              <meshStandardMaterial color="#1a1a1a" />
            </Box>
            <Box args={[0.15, 0.3, 0.1]} position={[0.25, -0.05, 0.33]} rotation={[0.2, 0, 0]} castShadow>
              <meshStandardMaterial color="#1a1a1a" />
            </Box>
            {/* Ear detail */}
            <Box args={[0.1, 0.15, 0.1]} position={[-0.28, -0.05, 0.05]}>
              <meshStandardMaterial color="#ffccbc" />
            </Box>
            <Box args={[0.1, 0.15, 0.1]} position={[0.28, -0.05, 0.05]}>
              <meshStandardMaterial color="#ffccbc" />
            </Box>
            {/* Cap for Boy - More stylized */}
            <Box args={[0.6, 0.15, 0.5]} position={[0, 0.4, 0.1]} castShadow>
              <meshStandardMaterial color="#42a5f5" />
            </Box>
            <Box args={[0.4, 0.05, 0.3]} position={[0, 0.45, 0.1]} castShadow>
              <meshStandardMaterial color="#1e88e5" />
            </Box>
            {/* Small Bowtie for Boy */}
            <Box args={[0.15, 0.08, 0.05]} position={[0, -0.2, 0.31]} castShadow>
              <meshStandardMaterial color="#d32f2f" />
            </Box>
          </group>
        )}
      </group>

      {/* Body - Shorter and rounder for Chibi */}
      <group position={[0, 0.7, 0]}>
        <Box args={[0.55, 0.6, 0.35]} castShadow>
          <meshStandardMaterial color={color} />
          {/* Detail on clothes */}
          {isGirl ? (
            <Box args={[0.35, 0.15, 0.05]} position={[0, 0.05, 0.18]}>
              <meshStandardMaterial color="white" />
            </Box>
          ) : (
            <Box args={[0.2, 0.25, 0.05]} position={[0, 0.05, 0.18]}>
              <meshStandardMaterial color="white" />
            </Box>
          )}
        </Box>
        {/* Girl Skirt */}
        {isGirl && (
          <Box args={[0.7, 0.3, 0.5]} position={[0, -0.2, 0]} castShadow>
             <meshStandardMaterial color={color} />
          </Box>
        )}
      </group>

      {/* Legs - Shorter */}
      <group ref={leftLeg} position={[-0.15, 0.4, isSitting ? 0.3 : 0]} rotation={[isSitting ? -Math.PI / 2 : 0, 0, 0]}>
        <Box args={[0.22, 0.4, 0.22]} position={[0, -0.2, 0]} castShadow>
          <meshStandardMaterial color="#333" />
        </Box>
      </group>
      <group ref={rightLeg} position={[0.15, 0.4, isSitting ? 0.3 : 0]} rotation={[isSitting ? -Math.PI / 2 : 0, 0, 0]}>
        <Box args={[0.22, 0.4, 0.22]} position={[0, -0.2, 0]} castShadow>
          <meshStandardMaterial color="#333" />
        </Box>
      </group>

      {/* Arms - Shorter */}
      <group ref={leftArm} position={[-0.35, 0.9, 0]} rotation={[isSitting ? -0.8 : 0, 0, 0]}>
        <Box args={[0.18, 0.5, 0.18]} position={[0, -0.25, 0]} castShadow>
          <meshStandardMaterial color={color} />
        </Box>
      </group>
      <group ref={rightArm} position={[0.35, 0.9, 0]} rotation={[isSitting ? -0.8 : 0, 0, 0]}>
        <Box args={[0.18, 0.5, 0.18]} position={[0, -0.25, 0]} castShadow>
          <meshStandardMaterial color={color} />
        </Box>
      </group>
    </group>
  );
};

const FallingPetals = ({ count = 60 }) => {
  const petals = useMemo(() => {
    return Array.from({ length: count }).map(() => ({
      position: [
        (Math.random() - 0.5) * 20,
        10 + Math.random() * 10,
        (Math.random() - 0.5) * 20 - 8
      ] as [number, number, number],
      speed: 0.02 + Math.random() * 0.03,
      rotationSpeed: Math.random() * 0.05,
      offset: Math.random() * Math.PI * 2
    }));
  }, [count]);

  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.children.forEach((child, i) => {
        const p = petals[i];
        child.position.y -= p.speed;
        child.position.x += Math.sin(state.clock.getElapsedTime() + p.offset) * 0.01;
        child.rotation.x += p.rotationSpeed;
        child.rotation.z += p.rotationSpeed;

        if (child.position.y < 0) {
          child.position.y = 15;
          child.position.x = (Math.random() - 0.5) * 20;
        }
      });
    }
  });

  return (
    <group ref={group}>
      {petals.map((p, i) => (
        <Box key={i} args={[0.1, 0.1, 0.1]} position={p.position}>
          <meshStandardMaterial color="#ffb7c5" />
        </Box>
      ))}
    </group>
  );
};

const FloatingHearts = ({ count = 15 }) => {
  const hearts = useMemo(() => {
    return Array.from({ length: count }).map(() => ({
      position: [
        (Math.random() - 0.5) * 4,
        1 + Math.random() * 3,
        -8 + (Math.random() - 0.5) * 2
      ] as [number, number, number],
      speed: 0.01 + Math.random() * 0.02,
      scale: 0.2 + Math.random() * 0.3,
      offset: Math.random() * Math.PI * 2
    }));
  }, [count]);

  return (
    <group>
      {hearts.map((h, i) => (
        <Float key={i} speed={2} rotationIntensity={1} floatIntensity={1}>
          <Box args={[0.2, 0.2, 0.1]} position={h.position} scale={h.scale}>
            <meshStandardMaterial color="#ff4081" emissive="#ff4081" emissiveIntensity={0.5} />
          </Box>
        </Float>
      ))}
    </group>
  );
};

const VoxelTree = ({ position }: any) => {
  return (
    <group position={position}>
      {/* Main Trunk - Massive */}
      <Box args={[1.5, 8, 1.5]} position={[0, 4, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#4e342e" />
      </Box>
      
      {/* Branches */}
      <group position={[0, 6, 0]}>
        {/* Main side branch for swing */}
        <Box args={[5, 0.8, 0.8]} position={[3, 1, 0]} rotation={[0, 0, 0.1]} castShadow receiveShadow>
          <meshStandardMaterial color="#4e342e" />
        </Box>
        
        <Box args={[4, 0.8, 0.8]} position={[-2.5, 1, 0]} rotation={[0, 0, -0.3]} castShadow receiveShadow>
          <meshStandardMaterial color="#4e342e" />
        </Box>
        <Box args={[0.8, 0.8, 4]} position={[0, 1.5, 2.5]} rotation={[-0.3, 0, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#4e342e" />
        </Box>
        <Box args={[0.8, 0.8, 4]} position={[0, 0.8, -2.5]} rotation={[0.3, 0, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#4e342e" />
        </Box>
      </group>

      {/* Massive Leaves */}
      <group position={[0, 8, 0]}>
        <Box args={[10, 4, 10]} position={[0, 1, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#ffb7c5" transparent opacity={0.8} />
        </Box>
        <Box args={[8, 3, 8]} position={[0, 3, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#ffc0cb" transparent opacity={0.7} />
        </Box>
        <Box args={[12, 2, 12]} position={[0, -1, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#ffb7c5" transparent opacity={0.6} />
        </Box>
      </group>
    </group>
  );
};

const VoxelCat = ({ position }: any) => {
  const group = useRef<THREE.Group>(null);
  const tail = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (group.current) {
      group.current.position.x += 0.03;
      if (group.current.position.x > 20) group.current.position.x = -20;
      group.current.rotation.y = Math.PI / 2;
    }
    if (tail.current) {
      tail.current.rotation.z = 0.5 + Math.sin(state.clock.getElapsedTime() * 4) * 0.3;
    }
  });

  return (
    <group ref={group} position={position} scale={0.4}>
      {/* Body */}
      <Box args={[1.2, 0.7, 0.6]} position={[0, 0.35, 0]} castShadow>
        <meshStandardMaterial color="#444" />
      </Box>
      {/* Head */}
      <Box args={[0.6, 0.6, 0.6]} position={[0.7, 0.7, 0]} castShadow>
        <meshStandardMaterial color="#444" />
        {/* Ears */}
        <Box args={[0.2, 0.2, 0.1]} position={[0.1, 0.35, 0.15]}>
            <meshStandardMaterial color="#444" />
        </Box>
        <Box args={[0.2, 0.2, 0.1]} position={[0.1, 0.35, -0.15]}>
            <meshStandardMaterial color="#444" />
        </Box>
        {/* Eyes */}
        <Box args={[0.05, 0.08, 0.05]} position={[0.31, 0.1, 0.15]}>
            <meshStandardMaterial color="#bef264" />
        </Box>
        <Box args={[0.05, 0.08, 0.05]} position={[0.31, 0.1, -0.15]}>
            <meshStandardMaterial color="#bef264" />
        </Box>
      </Box>
      {/* Tail */}
      <group ref={tail} position={[-0.6, 0.5, 0]}>
        <Box args={[0.15, 0.8, 0.15]} position={[0, 0.35, 0]} rotation={[0, 0, 0.5]}>
          <meshStandardMaterial color="#444" />
        </Box>
      </group>
      {/* Legs */}
      <Box args={[0.2, 0.4, 0.2]} position={[0.4, 0.1, 0.2]} castShadow>
        <meshStandardMaterial color="#444" />
      </Box>
      <Box args={[0.2, 0.4, 0.2]} position={[0.4, 0.1, -0.2]} castShadow>
        <meshStandardMaterial color="#444" />
      </Box>
      <Box args={[0.2, 0.4, 0.2]} position={[-0.4, 0.1, 0.2]} castShadow>
        <meshStandardMaterial color="#444" />
      </Box>
      <Box args={[0.2, 0.4, 0.2]} position={[-0.4, 0.1, -0.2]} castShadow>
        <meshStandardMaterial color="#444" />
      </Box>
    </group>
  );
};

const Swing = ({ position, rotation = [0, 0, 0], onSit }: any) => {
  return (
    <group position={position} rotation={rotation}>
      {/* Ropes hanging from branch */}
      <Box args={[0.05, 6, 0.05]} position={[-1.2, 4, 0]}>
        <meshStandardMaterial color="#6d4c41" />
      </Box>
      <Box args={[0.05, 6, 0.05]} position={[1.2, 4, 0]}>
        <meshStandardMaterial color="#6d4c41" />
      </Box>
      {/* Seat */}
      <Box 
        args={[2.8, 0.15, 1]} 
        position={[0, 1, 0]} 
        onClick={(e) => {
          e.stopPropagation();
          onSit && onSit();
        }}
      >
        <meshStandardMaterial color="#8d6e63" />
      </Box>
    </group>
  );
};

const VoxelBush = ({ position, color = "#2e7d32" }: any) => (
  <group position={position}>
    <Box args={[0.8, 0.6, 0.8]} position={[0, 0.3, 0]} castShadow receiveShadow>
      <meshStandardMaterial color={color} />
    </Box>
    <Box args={[0.5, 0.4, 0.5]} position={[0.2, 0.5, 0.2]} castShadow>
      <meshStandardMaterial color={color} />
    </Box>
  </group>
);

const VoxelFlower = ({ position, color }: any) => (
  <group position={position}>
    <Box args={[0.05, 0.4, 0.05]} position={[0, 0.2, 0]}>
      <meshStandardMaterial color="#4caf50" />
    </Box>
    <Box args={[0.2, 0.2, 0.2]} position={[0, 0.4, 0]} castShadow>
      <meshStandardMaterial color={color} />
    </Box>
  </group>
);

const EnvironmentDecor = () => {
  const decor = useMemo(() => {
    const items: { type: 'bush' | 'flower', pos: [number, number, number], color?: string }[] = [];
    for (let i = 0; i < 60; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 5 + Math.random() * 15;
      const pos: [number, number, number] = [Math.cos(angle) * radius, 0, Math.sin(angle) * radius];
      
      if (Math.random() > 0.4) {
        const colors = ["#f06292", "#ba68c8", "#ffd54f", "#4fc3f7", "#ffffff"];
        items.push({ type: 'flower', pos, color: colors[Math.floor(Math.random() * colors.length)] });
      } else {
        items.push({ type: 'bush', pos });
      }
    }
    return items;
  }, []);

  return (
    <group>
      {decor.map((item, i) => (
        item.type === 'bush' ? (
          <VoxelBush key={i} position={item.pos} />
        ) : (
          <VoxelFlower key={i} position={item.pos} color={item.color} />
        )
      ))}
    </group>
  );
};

const MagicalWorld = ({ scene, bothSitting, onSit, playerPos }: { scene: string, bothSitting?: boolean, onSit?: () => void, playerPos: { x: number, z: number } }) => {
  return (
    <>
      <color attach="background" args={["#1a0a0a"]} />
      <fog attach="fog" args={["#1a0a0a", 10, 50]} />
      
      {/* Sunset Sky */}
      <Sky 
        sunPosition={[100, 1, -100]} 
        turbidity={15} 
        rayleigh={3} 
        mieCoefficient={0.005} 
        mieDirectionalG={0.8} 
      />
      <Stars radius={100} depth={50} count={3000} factor={6} saturation={0.5} fade speed={1} />
      
      <ambientLight intensity={0.8} color="#ffd1dc" />
      <directionalLight 
        position={[30, 20, -30]} 
        intensity={3} 
        color="#ff4500"
        castShadow 
        shadow-mapSize={[4096, 4096]}
        shadow-bias={-0.0005}
        shadow-normalBias={0.04}
        shadow-camera-left={-40}
        shadow-camera-right={40}
        shadow-camera-top={40}
        shadow-camera-bottom={-40}
      />
      
      {/* Ground */}
      <Plane args={[150, 150]} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <meshStandardMaterial color="#1b4d1b" />
      </Plane>

      {/* Low-lying Environment Decor */}
      <EnvironmentDecor />

      {/* The Single Large Hero Tree */}
      <VoxelTree position={[0, 0, -8]} />
      
      {/* Swing moved to side branch at x=4 */}
      <Swing position={[4, 0, -8]} onSit={onSit} />
      
      {/* Boy facing girl in walking scene */}
      {scene === 'walking' && <BoyNPC playerPos={playerPos} />}

      <FallingPetals count={120} />
      
      {scene === 'sitting' && (
        <>
          <Sparkles count={300} scale={20} size={4} speed={0.4} color="#ffb7c5" />
          <FloatingHearts count={25} />
          <VoxelCat position={[-12, 0, 8]} />
          
          {bothSitting ? (
            <>
              {/* Both sitting on swing */}
              <VoxelCharacter color="#42a5f5" position={[4.7, 0.6, -8]} rotation={[0, 0, 0]} isSitting={true} />
              <VoxelCharacter color="#ec407a" position={[3.3, 0.6, -8]} rotation={[0, 0, 0]} isGirl={true} isSitting={true} />
            </>
          ) : (
            <>
              {/* Only girl sitting, boy standing on right */}
              <VoxelCharacter color="#42a5f5" position={[6.5, 0, -8]} rotation={[0, -Math.PI / 2, 0]} />
              <VoxelCharacter color="#ec407a" position={[4, 0.6, -8]} rotation={[0, 0, 0]} isGirl={true} isSitting={true} />
            </>
          )}
        </>
      )}
    </>
  );
};

const BoyNPC = ({ playerPos }: { playerPos: { x: number, z: number } }) => {
  const group = useRef<THREE.Group>(null);
  
  useFrame(() => {
    if (group.current) {
      // Always face the player
      const dx = playerPos.x - group.current.position.x;
      const dz = playerPos.z - group.current.position.z;
      group.current.rotation.y = Math.atan2(dx, dz);
    }
  });

  return (
    <group ref={group} position={[6.5, 0, -8]}>
      <VoxelCharacter color="#42a5f5" position={[0, 0, 0]} rotation={[0, 0, 0]} />
    </group>
  );
};

// --- Player Controller Component ---
const PlayerController = ({ 
  gameState, 
  scene, 
  dialogueIndex, 
  playerPos, 
  setPlayerPos, 
  playerRot, 
  setPlayerRot, 
  setIsMoving,
  onNearBoy
}: any) => {
  const keys = useRef<Record<string, boolean>>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => { keys.current[e.key.toLowerCase()] = true; };
    const handleKeyUp = (e: KeyboardEvent) => { keys.current[e.key.toLowerCase()] = false; };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useFrame((state, delta) => {
    if (gameState !== 'playing' || scene !== 'walking' || dialogueIndex !== -1) {
      setIsMoving(false);
      return;
    }

    let dx = 0;
    let dz = 0;
    let moving = false;
    let targetRot = playerRot;

    const speed = 8 * delta; // Speed adjusted for frame delta

    if (keys.current['w']) { dz -= speed; moving = true; }
    if (keys.current['s']) { dz += speed; moving = true; }
    if (keys.current['a']) { dx -= speed; moving = true; }
    if (keys.current['d']) { dx += speed; moving = true; }
    
    if (moving) {
      // Calculate target rotation from movement vector
      targetRot = Math.atan2(dx, dz);

      const factor = (dx !== 0 && dz !== 0) ? 1 / Math.sqrt(2) : 1;
      dx *= factor;
      dz *= factor;
    }

    if (moving) {
      const nextX = playerPos.x + dx;
      const nextZ = playerPos.z + dz;
      
      // Collision detection
      const distToTree = Math.sqrt(nextX ** 2 + (nextZ - (-8)) ** 2);
      const isCollidingTree = distToTree < 1.5;
      const isCollidingSwing = nextX > 2.2 && nextX < 5.8 && nextZ > -9.2 && nextZ < -6.8;

      if (!isCollidingTree && !isCollidingSwing) {
        const distFromCenter = Math.sqrt(nextX * nextX + nextZ * nextZ);
        if (distFromCenter < 30) {
          setPlayerPos({ x: nextX, z: nextZ });
        }
      }

      // Rotation
      let diff = targetRot - playerRot;
      while (diff < -Math.PI) diff += Math.PI * 2;
      while (diff > Math.PI) diff -= Math.PI * 2;
      setPlayerRot(playerRot + diff * 0.2);
      setIsMoving(true);
    } else {
      setIsMoving(false);
    }

    // Near boy check
    const distToBoy = Math.sqrt((playerPos.x - 6.5) ** 2 + (playerPos.z - (-8)) ** 2);
    onNearBoy && onNearBoy(distToBoy < 3);
  });

  return null;
};

// --- Camera Follow Component ---
const CameraController = ({ playerPos, scene, cameraMode }: { playerPos: { x: number, z: number }, scene: string, cameraMode: 'firstPerson' | 'thirdPerson' }) => {
  const cameraTarget = useRef(new THREE.Vector3());
  const cameraPosition = useRef(new THREE.Vector3());

  useFrame((state) => {
    if (scene === 'walking') {
      if (cameraMode === 'thirdPerson') {
        // Smoothly follow player with spring-like feel
        const targetX = playerPos.x;
        const targetZ = playerPos.z + 12;
        const targetY = 5;
        
        cameraPosition.current.set(targetX, targetY, targetZ);
        state.camera.position.lerp(cameraPosition.current, 0.08);
        
        cameraTarget.current.set(playerPos.x, 1.2, playerPos.z);
        // We don't use lookAt directly with lerp easily without a dummy object, 
        // but simple lerp on position + lookAt is usually enough.
        state.camera.lookAt(playerPos.x, 1.2, playerPos.z);
      } else {
        // First Person - very direct
        state.camera.position.x = playerPos.x;
        state.camera.position.y = 1.65;
        state.camera.position.z = playerPos.z;
        
        // Look ahead with slight smoothing
        const lookAtX = playerPos.x;
        const lookAtZ = playerPos.z - 10;
        cameraTarget.current.set(lookAtX, 1.6, lookAtZ);
        state.camera.lookAt(cameraTarget.current);
      }
    }
  });
  return null;
};

// --- Main App ---

export default function App() {
  const [gameState, setGameState] = useState<'menu' | 'playing'>('menu');
  const [scene, setScene] = useState<'walking' | 'sitting'>('walking');
  const [cameraMode, setCameraMode] = useState<'firstPerson' | 'thirdPerson'| 'menu'>('thirdPerson');
  const [playerPos, setPlayerPos] = useState({ x: 0, z: 15 });
  const [playerRot, setPlayerRot] = useState(0);
  const [isMoving, setIsMoving] = useState(false);
  const [dialogueIndex, setDialogueIndex] = useState(-1);
  const [isNearBoy, setIsNearBoy] = useState(false);
  const [showPostDialogueOptions, setShowPostDialogueOptions] = useState(false);
  const [bothSitting, setBothSitting] = useState(false);
  
  const dialogues = [
    { speaker: "女孩", text: "在无数个梦境的缝隙里，我终于捕捉到了你的身影。是你吗，那个等在时光尽头的人？" },
    { speaker: "男孩", text: "风吹过一万棵树，只为把我的思念带到你身边。坐下来吧，让这片森林见证我们的重逢。" },
    { speaker: "女孩", text: "我曾以为，这片森林只是我孤独的避难所，直到你的出现，让每一片落叶都染上了思念的颜色。" },
    { speaker: "男孩", text: "如果时间是一场永无止境的漂泊，那么你就是我唯一的终点。在这秋千上，我们能听见星辰的私语吗？" },
    { speaker: "女孩", text: "听，那是风在替我诉说，那些藏在岁月深处，从未说出口的温柔。" }
  ];

  // Camera Toggle Logic
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        setCameraMode(prev => prev === 'firstPerson' ? 'thirdPerson' : 'firstPerson');
      }
      if (e.key === 'Enter' && dialogueIndex >= 0) {
        if (dialogueIndex < dialogues.length - 1) {
          setDialogueIndex(prev => prev + 1);
        } else {
          setDialogueIndex(-1);
          setShowPostDialogueOptions(true);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dialogueIndex]);

  // Movement Logic - Removed old interval based logic in favor of PlayerController
  const triggerDialogue = () => {
    if (dialogueIndex === -1 && scene === 'walking') {
      setDialogueIndex(0);
      setIsNearBoy(false);
    }
  };

  const checkSit = () => {
    setScene('sitting');
    setBothSitting(false);
    setDialogueIndex(-1);
    setShowPostDialogueOptions(false);
  };

  const sitTogether = () => {
    setScene('sitting');
    setBothSitting(true);
    setDialogueIndex(-1);
    setShowPostDialogueOptions(false);
  };

  const leave = () => {
    setShowPostDialogueOptions(false);
    setDialogueIndex(-1);
  };

  return (
    <div className="w-full h-screen bg-black relative overflow-hidden font-sans">
      <Canvas shadows>
        <Suspense fallback={null}>
          <MagicalWorld scene={scene} bothSitting={bothSitting} onSit={checkSit} playerPos={playerPos} />
          
          {gameState === 'playing' && scene === 'walking' && (
            <>
              <CameraController playerPos={playerPos} scene={scene} cameraMode={cameraMode as any} />
              <PlayerController 
                gameState={gameState}
                scene={scene}
                dialogueIndex={dialogueIndex}
                playerPos={playerPos}
                setPlayerPos={setPlayerPos}
                playerRot={playerRot}
                setPlayerRot={setPlayerRot}
                setIsMoving={setIsMoving}
                onNearBoy={setIsNearBoy}
              />
              <VoxelCharacter 
                color="#ec407a" 
                position={[playerPos.x, 0, playerPos.z]} 
                rotation={[0, playerRot, 0]} 
                isWalking={isMoving}
                isGirl={true}
              />
              
              <PerspectiveCamera 
                makeDefault 
                position={[0, 5, 25]} 
                fov={45} 
              />
              {cameraMode === 'thirdPerson' && (
                <OrbitControls 
                  enablePan={false} 
                  enableZoom={false} 
                  maxPolarAngle={Math.PI / 2.1} 
                  minPolarAngle={0.5}
                  target={[playerPos.x, 1, playerPos.z]}
                />
              )}
            </>
          )}

          {gameState === 'playing' && scene === 'sitting' && (
            <>
              <PerspectiveCamera makeDefault position={[4, 3, 4]} fov={35} />
              <OrbitControls 
                autoRotate 
                autoRotateSpeed={0.3} 
                enableZoom={true} 
                enablePan={false}
                maxPolarAngle={Math.PI / 2.1}
                minPolarAngle={0.5}
                target={[4, 1.5, -8]} 
              />
            </>
          )}

          {gameState === 'menu' && (
            <>
              <PerspectiveCamera makeDefault position={[15, 10, 15]} fov={45} />
              <OrbitControls autoRotate autoRotateSpeed={0.5} enableZoom={false} enablePan={false} target={[0, 4, -8]} />
            </>
          )}

          <EffectComposer>
            <Bloom intensity={1.5} luminanceThreshold={0.2} luminanceSmoothing={0.9} />
            <ChromaticAberration offset={new THREE.Vector2(0.0008, 0.0008)} />
            <Vignette eskil={false} offset={0.2} darkness={1.1} />
          </EffectComposer>
          
          <ContactShadows resolution={1024} scale={40} blur={2} opacity={0.4} far={20} color="#000000" />
        </Suspense>
      </Canvas>

      {/* UI Overlay */}
      <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-between p-10">
        <AnimatePresence>
          {gameState === 'menu' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 backdrop-blur-[2px] pointer-events-auto"
            >
              <motion.h1 
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="text-7xl font-black text-white mb-12 tracking-tighter drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)]"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                VOXEL <span className="text-pink-500">FOREST</span>
              </motion.h1>
              <button 
                onClick={() => setGameState('playing')}
                className="group relative px-12 py-4 bg-white text-black font-bold text-xl rounded-none border-b-4 border-gray-400 hover:bg-gray-100 hover:border-gray-300 active:border-b-0 active:translate-y-1 transition-all"
              >
                进入游戏
                <div className="absolute -inset-1 border border-white/30 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <p className="mt-8 text-white/40 text-sm tracking-widest uppercase">Minecraft Style Adventure</p>
            </motion.div>
          )}

          {gameState === 'playing' && scene === 'walking' && dialogueIndex === -1 && !showPostDialogueOptions && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-4"
            >
              <div className="bg-black/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/10">
                <p className="text-pink-200 text-sm font-medium tracking-widest uppercase">探索森林寻找秋千</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-4 py-1 rounded text-[10px] text-white/60 uppercase tracking-widest">
                空格键切换视角
              </div>
              
              <div className="flex gap-4 pointer-events-auto">
                {isNearBoy && (
                  <motion.button
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    onClick={triggerDialogue}
                    className="px-10 py-3 bg-blue-500/80 backdrop-blur-sm rounded-full text-white font-bold hover:bg-blue-600 shadow-lg transition-all"
                  >
                    开始对话
                  </motion.button>
                )}

                {Math.sqrt((playerPos.x - 4) ** 2 + (playerPos.z - (-8)) ** 2) < 2.5 && (
                  <motion.button
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    onClick={checkSit}
                    className="px-10 py-3 bg-pink-500/80 backdrop-blur-sm rounded-full text-white font-bold hover:bg-pink-600 shadow-lg transition-all"
                  >
                    坐下
                  </motion.button>
                )}
              </div>
            </motion.div>
          )}

          {showPostDialogueOptions && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute bottom-32 flex gap-4 pointer-events-auto"
            >
              <button 
                onClick={leave}
                className="px-10 py-3 bg-gray-800/80 backdrop-blur-md text-white font-bold rounded-full shadow-xl hover:bg-gray-700 transition-colors"
              >
                离开
              </button>
              <button 
                onClick={sitTogether}
                className="px-10 py-3 bg-pink-500/80 backdrop-blur-md text-white font-bold rounded-full shadow-xl hover:bg-pink-600 transition-colors"
              >
                坐上秋千
              </button>
            </motion.div>
          )}

          {dialogueIndex >= 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-2xl px-6 pointer-events-auto"
            >
              <div className="bg-black/80 backdrop-blur-xl border-2 border-white/20 p-6 rounded-2xl shadow-2xl relative">
                <div className="absolute -top-4 left-6 bg-pink-500 px-4 py-1 rounded-full text-white text-xs font-bold uppercase tracking-tighter">
                  {dialogues[dialogueIndex].speaker}
                </div>
                <p className="text-white text-xl font-medium leading-relaxed">
                  {dialogues[dialogueIndex].text}
                </p>
                <div className="mt-4 flex justify-end items-center gap-2 text-white/40 text-[10px] uppercase tracking-widest">
                  <span>按回车键继续</span>
                  <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-pulse" />
                </div>
              </div>
            </motion.div>
          )}

          {gameState === 'playing' && scene === 'sitting' && dialogueIndex === -1 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="absolute bottom-20 text-center"
            >
              <div className="flex flex-col items-center gap-2">
                <Heart className="text-red-400 fill-red-400 animate-pulse" size={48} />
                <p className="text-white/50 text-xs italic">鼠标拖动旋转画面，感受这份宁静</p>
                <button 
                  onClick={() => setScene('walking')}
                  className="mt-4 px-6 py-2 bg-white/10 hover:bg-white/20 text-white text-xs rounded-full border border-white/20 pointer-events-auto transition-colors"
                >
                  站起来
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
