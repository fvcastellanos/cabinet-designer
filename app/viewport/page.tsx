'use client';

import { Box, Grid, OrbitControls, Sphere } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

export default function index() {

    return (
        // <div style={{ width: '50vw', height: '50vw'}}>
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
        </Canvas>            
        // </div>
    )
}