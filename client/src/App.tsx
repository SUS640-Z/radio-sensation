import Header from "./components/Header"
import Main from "./components/Main"
import Reproductor from "./components/Reproductor"

function App() {
  return (
    <div className="bg-surface min-h-screen relative">
      <Header/>
      <Main />
      <Reproductor/>
    </div>
  );
}

export default App;
