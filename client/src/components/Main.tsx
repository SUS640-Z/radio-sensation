import { useSongs } from "../stores/useSongsStore";
import { useSongActualControls } from "../stores/useSongActualStore";

const Song = ({ song }) => {
  const {setSongActual} = useSongActualControls()
  return (
    <article onClick={()=>{setSongActual(song)}} className="flex bg-surface-container border border-outline py-2 px-4 gap-2 rounded-2xl hover:border-accent items-center">
      <img
        src={song.img ?? "https://via.placeholder.com/50"}
        className="rounded-xl border border-outline w-12 h-12"
      />
      <div>
        <p className="text-white">{song.nombre}</p>
        <span className="text-primary text-xs">{song.autor}</span>
      </div>
    </article>
  );
};

const Songs = () => {
  const songs = useSongs();

  return (
    <div className="flex flex-col">
      {songs.map((song) => (
        <Song song={song} />
      ))}
    </div>
  );
};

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
      <Songs />
    </main>
  );
};

export default Main;
