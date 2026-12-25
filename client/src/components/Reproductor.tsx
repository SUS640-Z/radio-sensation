import { useSongActual } from "../stores/useSongActualStore";
import { useRef, useEffect,} from "react";

const Reproductor = () => {
  const songActual = useSongActual();
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current?.load();
  },[songActual?.url])

  const reproducir = () => {
    audioRef.current?.load();
    audioRef.current?.play();
  };

  const pausar = () => {
    audioRef.current?.load();
    audioRef.current?.pause();
  };

  return (
    <div className="border-2 border-outline absolute bottom-0 right-0 left-0 flex py-2 px-4">
      <img
        src={songActual.img ?? "https://via.placeholder.com/50"}
        className="rounded-xl border border-outline w-12 h-12"
      />
      <div>
        <p className="text-white">{songActual.nombre}</p>
        <span className="text-primary text-xs">{songActual.autor}</span>
      </div>
      <div></div>
      <div className="ml-auto text-primary flex gap-4">
        <audio ref={audioRef}>
          <source src={songActual.url} type="audio/mpeg" />
        </audio>
        <button>Anterior</button>
        <button onClick={reproducir}>
          <svg
            className="w-10 h-10"
            fill="currentColor"
            height="800px"
            width="800px"
            version="1.1"
            id="Layer_1"
            xmlns="http://www.w3.org/2000/svg"
            xmlns:xlink="http://www.w3.org/1999/xlink"
            viewBox="0 0 24 24"
            xml:space="preserve"
          >
            <path d="M18,11v-1h-1V9h-2V7h-2V5h-2V3H5v18h6v-1v-1h2v-2h2v-2h2v-1h1v-1h1v-2H18z M13,13v2h-2v2H9v2H7V5h2v2h2v2h2v2h2v2H13z" />
          </svg>
        </button>
        <button onClick={pausar}>Pausar</button>
        <button>Siguiente</button>
      </div>
    </div>
  );
};

export default Reproductor;
