import { create } from "zustand";

const useSongActualStore = create(set => ({
  song: {
    nombre: "Creative Control",
    autor: "SMG3",
    url: "/public/audio/Creative Control.mp3",
    img: "https://i.pinimg.com/736x/91/c2/b7/91c2b78922618bdea53b511be50d35a5.jpg"
  },
  actions: {
    setSongActual: (newSong) => set({song: newSong}),
   }  
}))


export const useSongActual = () => useSongActualStore(state => state.song)
export const useSongActualControls = () => useSongActualStore(state => state.actions)