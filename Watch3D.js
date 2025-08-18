import React, { Suspense, useRef, useEffect } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, Stage, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader';

function WatchModel() {
  const meshRef = useRef();
  const obj = useLoader(OBJLoader, '/base.obj');
  
  // Load textures
  const diffuseTexture = useLoader(THREE.TextureLoader, '/texture_diffuse.png');
  const normalTexture = useLoader(THREE.TextureLoader, '/texture_normal.png');
  const metallicTexture = useLoader(THREE.TextureLoader, '/texture_metallic.png');
  const roughnessTexture = useLoader(THREE.TextureLoader, '/texture_roughness.png');

  // Auto-rotate the model
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  useEffect(() => {
    if (obj) {
      obj.traverse((child) => {
        if (child.isMesh) {
          // Apply PBR material with textures
          child.material = new THREE.MeshStandardMaterial({
            map: diffuseTexture,
            normalMap: normalTexture,
            metalnessMap: metallicTexture,
            roughnessMap: roughnessTexture,
            metalness: 0.8,
            roughness: 0.2,
          });
          
          // Enable shadows
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });
    }
  }, [obj, diffuseTexture, normalTexture, metallicTexture, roughnessTexture]);

  return (
    <primitive 
      ref={meshRef}
      object={obj} 
      scale={[0.8, 0.8, 0.8]}
      position={[0, -1, 0]}
    />
  );
}

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-cyan-400"></div>
    </div>
  );
}

const Watch3D = ({ className = "" }) => {
  return (
    <div className={`relative ${className}`} style={{ height: '600px', width: '100%' }}>
      <Canvas
        shadows
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ preserveDrawingBuffer: true }}
      >
        <Suspense fallback={null}>
          {/* Lighting setup */}
          <ambientLight intensity={0.3} />
          <directionalLight
            position={[10, 10, 5]}
            intensity={1}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          
          {/* Environment for better reflections */}
          <Environment preset="studio" />
          
          {/* 3D Watch Model */}
          <WatchModel />
          
          {/* Ground plane for shadows */}
          <mesh receiveShadow position={[0, -3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[20, 20]} />
            <shadowMaterial opacity={0.2} />
          </mesh>
          
          {/* Controls */}
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            enableRotate={true}
            minDistance={5}
            maxDistance={15}
            maxPolarAngle={Math.PI / 1.5}
            minPolarAngle={Math.PI / 6}
          />
        </Suspense>
      </Canvas>
      
      {/* Loading overlay */}
      <Suspense fallback={<LoadingSpinner />}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-4 right-4 text-xs text-gray-400 bg-black/50 px-2 py-1 rounded">
            اسحب للتحكم • اسكرول للتكبير
          </div>
        </div>
      </Suspense>
    </div>
  );
};

export default Watch3D;