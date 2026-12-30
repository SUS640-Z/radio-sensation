import { create } from "zustand";
import { useSongs } from "./useSongsStore";


interface Song {
  nombre: string
  autor: string
  url: string
  img: string
}


const useSongActualStore = create(set => ({
  song: null,
  actions: {
    setSongActual: (newSong : Song) => set({song: newSong}),
   }  
}))


export const useSongActual = () => useSongActualStore(state => state.song)
export const useSongActualControls = () => useSongActualStore(state => state.actions)