import { create } from "zustand";

const useSongsStore = create((set) => ({
  songs: [
    {
      id: 1,
      nombre: "Creative Control",
      autor: "SMG3",
      url: "/public/audio/Creative Control.mp3",
      img: "https://i.pinimg.com/736x/91/c2/b7/91c2b78922618bdea53b511be50d35a5.jpg",
    },
    {
      id: 2,
      nombre: "La Bestia",
      autor: "SMG3",
      url: "/public/audio/La Bestia.mp3",
    },
    {
      id: 3,
      nombre: "Rock Ain't Dead",
      autor: "SMG3",
      url: "/public/audio/Rock Ain't Dead.mp3",
    },
  ],
  actions: {},
}));

export const useSongs = () => useSongsStore((state) => state.songs);
export const useSongsControls = () => useSongsStore((state) => state.actions);
