import { useSongActualControls } from "../stores/useSongActualStore";

const SongCard = ({ song }) => {
  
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

export default SongCard
