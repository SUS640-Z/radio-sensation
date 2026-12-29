import { useSongActualControls } from "../stores/useSongActualStore";
import SongsList from "./SongsList";


const Main = () => {
  return (
    <main className="flex flex-col px-4 py-2 gap-4">
      <div className="flex flex-col border-b border-b-outline py-2">
        <h1 className="text-5xl font-pixolde text-primary">Home</h1>
        <div className="flex justify-between items-center">
          <span className="font-chikare text-primary">
            Catalogo de 8 canciones
          </span>
          <div className="flex gap-2 ">
            <button className="border border-outline rounded-xl px-2 py-0.5 bg-surface-container-low text-primary font-chikare">
              Grid
            </button>
            <button className="border border-outline rounded-xl px-2 py-1 bg-surface-container-low text-primary font-chikare">
              List
            </button>
          </div>
        </div>
      </div>
      <SongsList />
    </main>
  );
};

export default Main;
