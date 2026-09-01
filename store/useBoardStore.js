// store/useBoardStore.js
import { create } from 'zustand';

const MM_PER_METER = 1000;

// Calcula los 8 vértices de un tablero en espacio local (metros).
// Cada vértice queda a media dimensión en cada eje, según su signo.
function buildConnectionPoints(widthInMeters, heightInMeters, depthInMeters) {
  const halfWidth = widthInMeters / 2;
  const halfHeight = heightInMeters / 2;
  const halfDepth = depthInMeters / 2;

  const corners = [];
  let cornerId = 0;

  for (const widthSign of [-1, 1]) {
    for (const heightSign of [-1, 1]) {
      for (const depthSign of [-1, 1]) {
        corners.push({
          id: cornerId++,
          position: [
            widthSign * halfWidth,
            heightSign * halfHeight,
            depthSign * halfDepth,
          ],
        });
      }
    }
  }

  return { corners };
}

export const useBoardStore = create((set, get) => ({
  boards: [],
  selectedBoardIds: [],
  selectionAnchorId: null,
  boardNameCounter: 1,

  // Acción para agregar un tablero
  addBoard: (dimensionsInMillimeters, color = '#DEB887') => {
    const widthInMeters = dimensionsInMillimeters.x / MM_PER_METER;
    const heightInMeters = dimensionsInMillimeters.y / MM_PER_METER;
    const depthInMeters = dimensionsInMillimeters.z / MM_PER_METER;

    set(state => {
      const newBoard = {
        id: crypto.randomUUID(),                       // Id interno, nunca se muestra
        name: `Tablero ${state.boardNameCounter}`,     // Nombre legible y único
        position: [0, 0, 0],
        rotation: [0, 0, 0],
        dimensions: {
          x: widthInMeters,
          y: heightInMeters,
          z: depthInMeters,
        },
        color,
        connectionPoints: buildConnectionPoints(widthInMeters, heightInMeters, depthInMeters),
      };

      return {
        boards: [...state.boards, newBoard],
        boardNameCounter: state.boardNameCounter + 1,
      };
    });
  },

  // Selección de tableros.
  // - Clic normal: selecciona un único tablero.
  // - Shift + clic: selecciona el rango entre el ancla y el tablero clicado.
  selectBoard: (boardId, additive = false) => set(state => {
    if (!additive) {
      return {
        selectedBoardIds: [boardId],
        selectionAnchorId: boardId,
      };
    }

    const orderedIds = state.boards.map(board => board.id);
    const anchorIndex = orderedIds.indexOf(state.selectionAnchorId);
    const clickedIndex = orderedIds.indexOf(boardId);

    if (anchorIndex === -1 || clickedIndex === -1) {
      return {
        selectedBoardIds: [boardId],
        selectionAnchorId: boardId,
      };
    }

    const rangeStart = Math.min(anchorIndex, clickedIndex);
    const rangeEnd = Math.max(anchorIndex, clickedIndex);

    return {
      selectedBoardIds: orderedIds.slice(rangeStart, rangeEnd + 1),
    };
  }),

  clearSelection: () => set({ selectedBoardIds: [], selectionAnchorId: null }),

  // Renombra un tablero validando que el nombre no esté vacío ni duplicado.
  renameBoard: (boardId, newName) => {
    const trimmedName = newName.trim();
    if (!trimmedName) return false;

    const isDuplicate = get().boards.some(
      board => board.id !== boardId && board.name === trimmedName
    );
    if (isDuplicate) return false;

    set(state => ({
      boards: state.boards.map(board =>
        board.id === boardId ? { ...board, name: trimmedName } : board
      ),
    }));
    return true;
  },

  // Edita atributos de un tablero (dimensiones, posición, rotación, color, etc.)
  updateBoard: (boardId, partialUpdate) => set(state => ({
    boards: state.boards.map(board =>
      board.id === boardId ? { ...board, ...partialUpdate } : board
    ),
  })),

  // Acción para eliminar un tablero
  removeBoard: (id) => set(state => ({
    boards: state.boards.filter(board => board.id !== id),
    selectedBoardIds: state.selectedBoardIds.filter(boardId => boardId !== id),
    selectionAnchorId: state.selectionAnchorId === id ? null : state.selectionAnchorId,
  })),

  // Acción para resetear todo
  resetScene: () => set({
    boards: [],
    selectedBoardIds: [],
    selectionAnchorId: null,
    boardNameCounter: 1,
  }),

  // Action para importar JSON (o cargar desde archivo)
  loadPresets: () => {
    // Lógica para cargar tableros predefinidos
  },
}));
