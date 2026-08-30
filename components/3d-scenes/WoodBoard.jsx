// components/3d-scenes/WoodBoard.jsx
'use client';

import { useRef } from 'react';

// Componente de un tablero individual
export default function WoodBoard({ dimensions, color, position }) {
  const meshRef = useRef();
  
  return (
    <mesh 
      ref={meshRef} 
      position={position}
      receiveShadow={true} // Si deseas sombras
      castShadow={true} // Si deseas que proyecte sombras
    >
      <boxGeometry 
        args={[
          dimensions.x, // Ancho
          dimensions.y, // Alto
          dimensions.z  // Grosor
        ]} 
      />
      
      {/* Materiales de madera simulada */}
      <meshPhysicalMaterial 
        color={color}
        roughness={0.5} // Brillo
        metalness={0.1}
        transparent={false}
        clearcoat={0.8} // Acabado brillante tipo madera
        clearcoatRoughness={0.2}
      />
    </mesh>
  );
}

