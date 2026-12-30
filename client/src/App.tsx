import Header from "./components/Header"
import Main from "./components/Main"
import Reproductor from "./components/Reproductor"
import { useSongActual } from "./stores/useSongActualStore";

function App() {
  const songActual = useSongActual()
  return (
    <div className="bg-surface min-h-screen relative">
      <Header/>
      <Main />
      {songActual && <Reproductor/> }
    </div>
  );
}

export default App;
