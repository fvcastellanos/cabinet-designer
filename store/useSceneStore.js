// store/useSceneStore.js
import { create } from 'zustand';

export const useSceneStore = create(set => ({
  objects: [],
  sceneColor: '#151515',
  addObject: (obj) => set(state => ({ objects: [...state.objects, obj] })),
  setSceneColor: (color) => set(state => ({ sceneColor: color })),
  
  // Persistencia (opcional)
  resetScene: () => set(state => ({ objects: [], sceneColor: '#151515' }))
}));
