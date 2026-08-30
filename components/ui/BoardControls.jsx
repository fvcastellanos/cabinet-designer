// components/ui/BoardControls.jsx
'use client';
import { useState } from 'react';
import { 
  Card, 
  Form, 
  FormControl, 
  Button 
} from 'react-bootstrap';

export default function BoardControls({ onBoardCreated }) {
  const [height, setHeight] = useState(1000); // Default 1000mm (1m)
  const [width, setWidth] = useState(800);   // Default 800mm
  const [thickness, setThickness] = useState(18); // Default 18mm
  
  const handleCreateBoard = () => {
    // Convertir mm a metros para Three.js
    const board = {
      id: Date.now(),
      position: [0, thickness / 2, 0], // Centrar en eje Y
      dimensions: {
        x: width / 1000, // Ancho a metros
        y: height / 1000, // Alto a metros
        z: thickness / 1000 // Grosor a metros
      },
      color: '#8B4513' // Marrón básico (si no seleccionas un material de textura)
    };

    
    onBoardCreated(board);
    // Resetear valores
    setHeight(1000);
    setWidth(800);
    setThickness(18);
  };
  
  const handleReset = () => {
    setHeight(1000);
    setWidth(800);
    setThickness(18);
  };
  
  return (
    <Card style={{ backgroundColor: '#1e1e1e', color: '#e0e0e0', borderColor: '#2a2a2a' }}>
      <Card.Body>
        <h5 className="card-title mb-3">Crear Tablero de Madera</h5>
        
        <div className="mb-3">
          <Form.Label className="text-secondary">Altura (mm)</Form.Label>
          <FormControl 
            type="number" 
            value={height} 
            onChange={(e) => setHeight(Number(e.target.value))}
          />
        </div>
        
        <div className="mb-3">
          <Form.Label className="text-secondary">Ancho (mm)</Form.Label>
          <FormControl 
            type="number" 
            value={width} 
            onChange={(e) => setWidth(Number(e.target.value))}
          />
        </div>
        
        <div className="mb-3">
          <Form.Label className="text-secondary">Grosor (mm)</Form.Label>
          <FormControl 
            type="number" 
            value={thickness} 
            onChange={(e) => setThickness(Number(e.target.value))}
          />
          <div className="form-text">Default: 18mm</div>
        </div>
        
        <div className="d-grid gap-2">
          <Button 
            variant="primary" 
            style={{ backgroundColor: '#20c997', borderColor: '#20c997' }}
            onClick={handleCreateBoard}
          >
            Agregar Tablero
          </Button>
          <Button 
            variant="secondary" 
            style={{ backgroundColor: '#495057', borderColor: '#495057' }}
            onClick={handleReset}
          >
            Resetear
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
