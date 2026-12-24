const Main = () => {
  return (<main className="flex flex-col px-4 py-2 gap-4">
    <div className="flex flex-col border-b border-b-outline py-2">
      <h1 className="text-5xl font-pixolde text-primary">Home</h1>
      <div className="flex justify-between items-center">
        <span className="font-chikare text-primary">
          Catalogo de 8 canciones
        </span>
        <div className="flex gap-2 ">
          <button className="border border-outline rounded-xl px-2 py-0.5 bg-surface-container-low text-primary font-chikare">Grid</button>
          <button className="border border-outline rounded-xl px-2 py-1 bg-surface-container-low text-primary font-chikare">List</button>
        </div>
      </div>
    </div>

    <div className="flex flex-col">
      <article className="flex bg-surface-container border border-outline py-2 px-4 gap-2 rounded-2xl hover:border-accent">
        <img src="https://via.placeholder.com/50" className="rounded-xl border border-outline" />
        <div>
          <p className="text-white">Creative Control</p>
          <span className="text-primary text-xs">SMG4</span>
        </div>
      </article>
    </div>
    
  </main>)
}

export default Main;