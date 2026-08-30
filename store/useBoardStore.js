// store/useBoardStore.js
import { create } from 'zustand';

const MM_PER_METER = 1000;

export const useBoardStore = create(set => ({
  boards: [],
  
  // Acción para agregar un tablero
  addBoard: (dimensions, color = '#DEB887') => {
    const newBoard = {
      id: Date.now(),
      position: [0, 0, 0],
      dimensions: {
        x: dimensions.x / MM_PER_METER,
        y: dimensions.y / MM_PER_METER,
        z: dimensions.z / MM_PER_METER,
      },
      color: color
    };
    
    set(state => ({ 
      boards: [...state.boards, newBoard] 
    }));
  },
  
  // Acción para eliminar un tablero
  removeBoard: (id) => {
    set(state => ({
      boards: state.boards.filter(board => board.id !== id)
    }));
  },
  
  // Acción para resetear todo
  resetScene: () => {
    set(state => ({
      boards: []
    }));
  },
  
  // Action para importar JSON (o cargar desde archivo)
  loadPresets: () => {
    // Lógica para cargar tableros predefinidos
  }
}));
