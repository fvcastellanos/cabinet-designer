// components/ThreeScene.tsx
'use client';

import { useEffect } from 'react';
import { useSceneStore } from '@/store/useSceneStore';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid } from '@react-three/drei';
import WoodBoard from "./3d-scenes/WoodBoard";
import {useBoardStore} from "../store/useBoardStore";


export default function ThreeScene() {

  const { objects, sceneColor } = useSceneStore();
  const { boards } = useBoardStore();

  useEffect(() => {
    // Sincronizar sceneColor del canvas
    const canvas = document.getElementById('three-canvas');
    // canvas.style.backgroundColor = sceneColor;
  }, [sceneColor]);

    useEffect(() => {
        console.log('board added');
    }, [boards]);

  return (
    <Canvas camera={{ position: [5, 5, 5] }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
    
        {/* Aquí va el Grid con sus propiedades */}
        <Grid 
            position={[0, -0.01, 0]} // Lo colocamos justo debajo de nuestros objetos
            cellSize={0.6} 
            cellColor="#6f6f6f"
            sectionSize={3.3}
            sectionThickness={1.5}
            sectionColor="#9d4b4b"
            fadeDistance={80}
            fadeStrength={1}
            infiniteGrid={true} // Para un efecto de grid infinito
        />
        {
            boards.map(board => (
                <WoodBoard
                    key={board.id}
                    position={board.position}
                    dimensions={board.dimensions}
                    color={board.color}
                />
            ))
        }
        <OrbitControls />
    </Canvas>            
  );
}
