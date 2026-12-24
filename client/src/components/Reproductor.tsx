import { useSongActual } from "../stores/useSongActualStore"

const Reproductor = () => {
  const songActual = useSongActual()
  
  return (<div className="border-2 border-outline absolute bottom-0 right-0 left-0 flex">
    <img
      src={songActual.img ?? "https://via.placeholder.com/50"}
      className="rounded-xl border border-outline w-12 h-12"
    />
    <div>
      <p className="text-white">{songActual.nombre}</p>
      <span className="text-primary text-xs">{songActual.autor}</span>
    </div>
    <div>

    </div>
    <audio controls>
      <source src={songActual.url} type="audio/mpeg" />
    </audio>
    

  </div>)
}

export default Reproductor