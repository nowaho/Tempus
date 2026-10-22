export function App() {
  return (
    <>
      <h1>Tempus</h1>
      <button onClick={() => window.electron.menu.minimize()}>&#8211;</button>
      <button onClick={() => window.electron.menu.toggleMaximize()}>
        &#9633;
      </button>
      <button onClick={() => window.electron.menu.close()}>&#10005;</button>
    </>
  );
}
