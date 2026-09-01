// components/3d-scenes/WoodBoard.jsx
'use client';

import { useRef } from 'react';
import { useBoardStore } from '../../store/useBoardStore';

// Componente de un tablero individual
export default function WoodBoard({ id, dimensions, color, position }) {
  const meshRef = useRef();
  const selectBoard = useBoardStore(state => state.selectBoard);
  const isSelected = useBoardStore(state => state.selectedBoardIds.includes(id));

  function handlePointerDown(event) {
    event.stopPropagation();
    selectBoard(id, event.shiftKey);
  }

  return (
    <mesh 
      ref={meshRef} 
      position={position}
      receiveShadow={true} // Si deseas sombras
      castShadow={true} // Si deseas que proyecte sombras
      onPointerDown={handlePointerDown}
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
        emissive={isSelected ? '#555555' : '#000000'}
      />
    </mesh>
  );
}

