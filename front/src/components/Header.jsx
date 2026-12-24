const Logotipo = () => {
  return (
    <div className="flex gap-2">
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        shapeRendering="crispEdges"
        className="h-8 w-8 text-primary"
        aria-hidden="true"
      >
        <path d="M16,9V8h-1V6h-1V4h-1V2h-2v2h-1v2H9v2H8v1H2v2h1v1h1v1h1v1h1v4H5v2H4v2h3v-1h2v-1h1v-1h4v1h1v1h2v1h3v-2h-1v-2h-1v-4h1v-1h1v-1h1v-1h1V9H16z M16,12v1h-1v2h1v2h-2v-1h-4v1H8v-2h1v-2H8v-1H7v-1h3v-1h1V8h2v2h1v1h3v1H16z" />
      </svg>

      <h2 className="text-primary font-ishmeria text-2xl">Radio Sensation</h2>
    </div>
  );
};

const BotonHamburguesa = () => {
  return (
    <button
      type="button"
      className="border border-outline rounded-xl py-1 px-1 bg-primary-container"
    >
      <svg
        className="h-6 w-6 text-accent"
        fill="currentColor"
        version="1.1"
        id="Layer_1"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        viewBox="0 0 24 24"
        xml:space="preserve"
      >
        <g>
          <rect x="3" y="5" width="18" height="2" />
          <rect x="3" y="9" width="18" height="2" />
          <rect x="3" y="13" width="18" height="2" />
          <rect x="3" y="17" width="18" height="2" />
        </g>
      </svg>
    </button>
  );
};

const BotonUsuario = () => {
  return (
    <button className="bg-primary-container ml-auto w-8 h-8 rounded-full font-chikare  flex justify-center items-center text-primary border ">
      J
    </button>
  );
};

const Header = () => {
  return (
    <header className="bg-surface-container-low flex gap-4 py-2 px-4 items-center border-b border-b-outline ">
      <Logotipo />
      <BotonUsuario/>
      <BotonHamburguesa />
    </header>
  );
};

export default Header;
