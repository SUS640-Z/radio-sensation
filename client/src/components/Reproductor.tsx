import { useSongActual } from "../stores/useSongActualStore";
import { useRef, useEffect, useState } from "react";
import PlayIcon from "./icons/PlayIcon";
import PauseIcon from "./icons/PauseIcon";

const Reproductor = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const songActual = useSongActual();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    !isPlaying ? reproducir() : pausar();
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    audioRef.current?.load();
  }, [songActual?.url]);

  const reproducir = () => {
    audioRef.current?.play();
  };

  const pausar = () => {
    audioRef.current?.pause();
  };

  return (
    <div className="border-t-2 border-outline fixed bottom-0 right-0 left-0 flex py-2 px-4">
      <div className="flex gap-2">
        <img
          src={songActual.img ?? "https://via.placeholder.com/50"}
          className="rounded-xl border border-outline w-12 h-12 object-cover"
        />
        <div>
          <p className="text-white">{songActual.nombre}</p>
          <span className="text-primary text-xs">{songActual.autor}</span>
        </div>
      </div>
      <div className="ml-auto text-primary flex gap-4">
        <audio ref={audioRef} src={songActual.url} />
        <button>Anterior</button>
        <button
          className="flex items-center justify-center cursor-pointer"
          onClick={togglePlay}
        >
          {!isPlaying ? <PlayIcon /> : <PauseIcon />}
        </button>
        <button>Siguiente</button>
      </div>
    </div>
  );
};

export default Reproductor;
