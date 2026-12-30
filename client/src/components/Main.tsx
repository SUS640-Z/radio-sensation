import SongsList from "./SongsList";
import { useSongs } from "../stores/useSongsStore";

const ToggleButton = ({opcion}) => (
  <button className="border border-outline rounded-xl px-2 py-0.5 bg-surface-container-low text-primary font-chikare">
    {opcion}
  </button>
);

const Main = () => {
  const songs = useSongs()
  return (
    <main className="flex flex-col px-4 py-2 gap-4">
      <div className="flex flex-col border-b border-b-outline py-2">
        <h1 className="text-5xl font-pixolde text-primary">Home</h1>
        <div className="flex justify-between items-center">
          <span className="font-chikare text-primary">
            Catalogo de {songs.length} canciones
          </span>
          <div className="flex gap-2 ">
            <ToggleButton opcion="Grid" />
            <ToggleButton opcion="Lista" />
          </div>
        </div>
      </div>
      <SongsList />
    </main>
  );
};

export default Main;
