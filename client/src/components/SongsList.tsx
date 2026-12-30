import SongCard from "./SongCard";
import { useSongs } from "../stores/useSongsStore";


interface Song {
  id: number
  nombre: string
  autor: string
  url: string
  img: string
}

const SongsList = () => {
  const songs = useSongs();

  return (
    <div className="flex flex-col gap-4">
      {songs.map((song : Song) => (
        <SongCard song={song} key={song.id} />
      ))}
    </div>
  );
};

export default SongsList